"use client";

import { useMenu } from "@/contexts/MenuContext";
import { useServices } from "@/contexts/ServiceContext";
import { useBlog } from "@/contexts/BlogContext";
import { useState, useMemo } from "react";
import { MenuItem } from "@/types/menu";

// Dnd-kit imports
import {
    DndContext,
    closestCenter,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors,
    DragOverlay,
    defaultDropAnimationSideEffects,
    DragStartEvent,
    DragMoveEvent,
    DragEndEvent,
    DragOverEvent,
} from '@dnd-kit/core';
import {
    arrayMove,
    SortableContext,
    sortableKeyboardCoordinates,
    verticalListSortingStrategy,
    useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

type TabType = 'tr' | 'en' | 'ru' | 'de' | 'ar';

// --- Tree Logic Helpers ---
const INDENTATION_WIDTH = 40;

interface FlatItem extends MenuItem {
    depth: number;
}

// Reconstructs the tree structure into a flat array with depth info
function getFlattenedTree(items: MenuItem[], parentId: string | null = null, depth = 0): FlatItem[] {
    const level = items
        .filter(item => {
            const itemParentId = item.parentId || null;
            const targetParentId = parentId || null;
            return itemParentId === targetParentId;
        })
        .sort((a, b) => a.order - b.order);

    let result: FlatItem[] = [];
    for (const item of level) {
        result.push({ ...item, depth });
        result = [...result, ...getFlattenedTree(items, item.id, depth + 1)];
    }
    return result;
}

// --- Sortable Item Component ---
interface SortableItemProps {
    item: FlatItem;
    onEdit: (item: MenuItem) => void;
    onDelete: (id: string) => void;
    indentationWidth: number;
    isChildCandidate?: boolean;
}

function SortableMenuItem({ item, onEdit, onDelete, indentationWidth, isChildCandidate }: SortableItemProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: item.id });

    const style = {
        transform: CSS.Translate.toString(transform),
        transition,
        opacity: isDragging ? 0.3 : 1,
        paddingLeft: `${item.depth * indentationWidth}px`,
    };

    return (
        <div ref={setNodeRef} style={style} className="mb-2">
            <div
                className={`cs_menu_item d-flex align-items-center justify-content-between p-3 border cs_radius_12 bg-white shadow-sm transition-all`}
                style={{
                    borderColor: item.depth > 0 ? '#0077D4' : 'rgba(0,0,0,0.05)',
                    borderLeft: item.depth > 0 ? '4px solid #0077D4' : '1px solid rgba(0,0,0,0.05)',
                    background: isDragging ? '#f8fafc' : 'white'
                }}
            >
                <div className="d-flex align-items-center gap-3">
                    <div {...attributes} {...listeners} className="cs_drag_handle text-muted px-2" style={{ cursor: 'grab' }}>
                        <i className="fa-solid fa-grip-vertical"></i>
                    </div>
                    <div>
                        <div className="d-flex align-items-center gap-2">
                            <h4 className="cs_fs_16 cs_bold mb-0 text-dark">
                                {item.label}
                            </h4>
                            {item.depth > 0 && <span className="badge bg-light text-primary cs_fs_10">Alt Menü</span>}
                        </div>
                        <span className="cs_fs_12 text-muted">{item.href}</span>
                    </div>
                </div>
                <div className="d-flex gap-2">
                    <button onClick={() => onEdit(item)} className="btn btn-sm text-primary hover_bg_light cs_radius_8">
                        <i className="fa-solid fa-pen"></i>
                    </button>
                    <button onClick={() => onDelete(item.id)} className="btn btn-sm text-danger hover_bg_light cs_radius_8">
                        <i className="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function AdminMenuPage() {
    const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem, reorderMenuItems, resetMenu } = useMenu();
    const { services } = useServices();
    const { posts } = useBlog();

    const [isAdding, setIsAdding] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [activeLangTab, setActiveLangTab] = useState<TabType>('tr');
    const [quickAddType, setQuickAddType] = useState<'service' | 'blog'>('service');

    // Drag state
    const [activeId, setActiveId] = useState<string | null>(null);
    const [overId, setOverId] = useState<string | null>(null);
    const [offsetLeft, setOffsetLeft] = useState(0);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: {
                distance: 8,
            },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        })
    );

    const [formData, setFormData] = useState<Omit<MenuItem, 'id'>>({
        label: '',
        href: '',
        parentId: null,
        order: menuItems.length + 1,
        translations: {
            en: { label: '' },
            ru: { label: '' },
            de: { label: '' },
            ar: { label: '' }
        }
    });

    const flattenedItems = useMemo(() => getFlattenedTree(menuItems), [menuItems]);

    const activeItem = activeId ? flattenedItems.find(i => i.id === activeId) : null;

    // Projection logic: calculates new position and depth during drag
    const projection = useMemo(() => {
        if (!activeId || !overId || !activeItem) return null;

        const overIndex = flattenedItems.findIndex(i => i.id === overId);
        const activeIndex = flattenedItems.findIndex(i => i.id === activeId);
        const newIndex = overIndex;

        const previousItem = flattenedItems[newIndex - 1];

        // If the item just moved in place or over another, calculate depth based on offset
        let depth = activeItem.depth;

        if (previousItem) {
            // Can be at most 1 depth level deeper than previous item
            const maxDepth = previousItem.depth + 1;
            const minDepth = 0;

            // Calculate proposed depth based on X offset
            const proposedDepth = activeItem.depth + Math.floor(offsetLeft / INDENTATION_WIDTH);
            depth = Math.max(minDepth, Math.min(maxDepth, proposedDepth));
        } else {
            // First item must be depth 0
            depth = 0;
        }

        return { newIndex, depth };
    }, [activeId, overId, offsetLeft, flattenedItems, activeItem]);

    const handleDragStart = ({ active }: DragStartEvent) => {
        setActiveId(active.id as string);
        setOverId(active.id as string);
        document.body.style.cursor = 'grabbing';
    };

    const handleDragMove = ({ delta }: DragMoveEvent) => {
        setOffsetLeft(delta.x);
    };

    const handleDragOver = ({ over }: DragOverEvent) => {
        setOverId(over?.id as string || null);
    };

    const handleDragEnd = ({ active, over }: DragEndEvent) => {
        const finalProjection = projection;

        resetDragState();
        document.body.style.cursor = 'default';

        if (over && finalProjection) {
            const { newIndex, depth } = finalProjection;
            const newFlattened = [...flattenedItems];
            const oldIndex = newFlattened.findIndex(i => i.id === active.id);

            // Move the item in the flat array
            const [movedItem] = newFlattened.splice(oldIndex, 1);
            newFlattened.splice(newIndex, 0, movedItem);

            // Reconstruct the hierarchy based on the new order and depths
            const updatedItems: MenuItem[] = [];
            const parentStack: { id: string | null, depth: number }[] = [{ id: null, depth: -1 }];

            newFlattened.forEach((item, index) => {
                // Use the projected depth for the active item, otherwise use its original depth
                const itemDepth = item.id === active.id ? depth : item.depth;

                // Pop parents that are "deeper" or at same level as current item
                while (parentStack.length > 1 && parentStack[parentStack.length - 1].depth >= itemDepth) {
                    parentStack.pop();
                }

                const parentId = parentStack[parentStack.length - 1].id;

                updatedItems.push({
                    ...item,
                    parentId: parentId,
                    order: index + 1
                });

                parentStack.push({ id: item.id, depth: itemDepth });
            });

            reorderMenuItems(updatedItems);
        }
    };

    const resetDragState = () => {
        setActiveId(null);
        setOverId(null);
        setOffsetLeft(0);
    };

    const quickAdd = (item: { title: string, slug: string, translations?: any, type: 'service' | 'blog' }) => {
        const href = item.type === 'service' ? `/hizmetler/${item.slug}` : `/blog/${item.slug}`;

        if (menuItems.find(m => m.href === href)) {
            alert('Bu öğe zaten menüde ekli!');
            return;
        }

        const menuData: Omit<MenuItem, 'id'> = {
            label: item.title,
            href: href,
            parentId: null,
            order: menuItems.length + 1,
            translations: {
                en: { label: item.translations?.en?.title || item.title },
                ru: { label: item.translations?.ru?.title || item.title },
                de: { label: item.translations?.de?.title || item.title },
                ar: { label: item.translations?.ar?.title || item.title }
            }
        };

        addMenuItem(menuData);
    };

    const startEdit = (item: MenuItem) => {
        setEditingId(item.id);
        const translations = item.translations || {
            en: { label: '' },
            ru: { label: '' },
            de: { label: '' },
            ar: { label: '' }
        };

        setFormData({
            label: item.label,
            href: item.href,
            parentId: item.parentId || null,
            order: item.order,
            translations: translations
        });
        setIsAdding(true);
    };

    const handleSave = () => {
        if (editingId) {
            updateMenuItem(editingId, formData);
            setEditingId(null);
        } else {
            addMenuItem(formData);
            setIsAdding(false);
        }
        resetForm();
    };

    const resetForm = () => {
        setFormData({
            label: '',
            href: '',
            parentId: null,
            order: menuItems.length + 1,
            translations: {
                en: { label: '' },
                ru: { label: '' },
                de: { label: '' },
                ar: { label: '' }
            }
        });
    };

    const updateTranslation = (lang: TabType, field: string, value: string) => {
        if (lang === 'tr') {
            setFormData({ ...formData, [field]: value });
            return;
        }
        const translations = { ...formData.translations };
        if (!translations[lang as 'en' | 'ru' | 'de' | 'ar']) {
            translations[lang as 'en' | 'ru' | 'de' | 'ar'] = {};
        }
        (translations[lang as 'en' | 'ru' | 'de' | 'ar'] as any)[field] = value;
        setFormData({ ...formData, translations });
    };

    const getTranslationValue = (lang: TabType, field: string) => {
        if (lang === 'tr') return (formData as any)[field] || '';
        const translations = formData.translations || {};
        return (translations[lang as 'en' | 'ru' | 'de' | 'ar'] as any)?.[field] || '';
    };

    return (
        <div className="cs_admin_menu_management">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="cs_fs_32 cs_bold mb-0">Menü Yönetimi</h2>
                <div className="d-flex gap-2">
                    {!isAdding && (
                        <>
                            <button
                                onClick={resetMenu}
                                className="btn btn-outline-danger cs_radius_10 px-4 py-2 cs_bold shadow-sm"
                            >
                                <i className="fa-solid fa-rotate-left me-2"></i> Varsayılana Dön
                            </button>
                            <button
                                onClick={() => { setIsAdding(true); resetForm(); }}
                                className="btn cs_accent_bg text-white cs_radius_10 px-4 py-2 cs_bold shadow-sm"
                            >
                                <i className="fa-solid fa-plus me-2"></i> Yeni Menü Ekle
                            </button>
                        </>
                    )}
                </div>
            </div>

            <div className="row g-4">
                {/* Quick Add Section */}
                {!isAdding && (
                    <div className="col-12 mb-2">
                        <div className="cs_admin_card p-4 bg-white cs_radius_20 shadow-sm border-0">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <div className="d-flex align-items-center gap-2">
                                    <i className="fa-solid fa-bolt cs_accent_color"></i>
                                    <h3 className="cs_fs_20 cs_bold mb-0">Hızlı Ekle</h3>
                                </div>
                                <div className="btn-group cs_radius_10 overflow-hidden border">
                                    <button
                                        className={`btn px-3 py-1 cs_fs_14 border-0 ${quickAddType === 'service' ? 'cs_accent_bg text-white shadow-none' : 'bg-white text-muted shadow-none'}`}
                                        onClick={() => setQuickAddType('service')}
                                    >Hizmetler</button>
                                    <button
                                        className={`btn px-3 py-1 cs_fs_14 border-0 ${quickAddType === 'blog' ? 'cs_accent_bg text-white shadow-none' : 'bg-white text-muted shadow-none'}`}
                                        onClick={() => setQuickAddType('blog')}
                                    >Blog Yazıları</button>
                                </div>
                            </div>
                            <div className="d-flex flex-wrap gap-2">
                                {quickAddType === 'service' ? (
                                    services.map(s => (
                                        <button
                                            key={s.id}
                                            onClick={() => quickAdd({ ...s, type: 'service' })}
                                            className="btn btn-sm btn-outline-primary cs_radius_10 px-3 py-2 cs_fs_13 transition-all"
                                        >
                                            <i className="fa-solid fa-plus me-1"></i> {s.title}
                                        </button>
                                    ))
                                ) : (
                                    posts.filter(p => p.status === 'Yayımlandı').map(p => (
                                        <button
                                            key={p.id}
                                            onClick={() => quickAdd({ ...p, type: 'blog' })}
                                            className="btn btn-sm btn-outline-primary cs_radius_10 px-3 py-2 cs_fs_13 transition-all"
                                        >
                                            <i className="fa-solid fa-plus me-1"></i> {p.title}
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>
                )}

                {/* Menu List */}
                <div className={isAdding ? "col-lg-6" : "col-12"}>
                    <div className="cs_admin_card p-1 bg-white cs_radius_20 shadow-sm border-0 overflow-hidden">
                        <div className="p-4 bg-light border-bottom mb-3">
                            <h3 className="cs_fs_18 cs_bold mb-1">Menü Yapısı</h3>
                            <p className="cs_fs_12 text-muted mb-0">
                                <i className="fa-solid fa-info-circle me-1"></i>
                                Öğeyi tutup <strong>sağa kaydırarak</strong> alt menü yapabilirsiniz.
                            </p>
                        </div>
                        <div className="p-3">
                            <DndContext
                                sensors={sensors}
                                collisionDetection={closestCenter}
                                onDragStart={handleDragStart}
                                onDragMove={handleDragMove}
                                onDragOver={handleDragOver}
                                onDragEnd={handleDragEnd}
                            >
                                <div className="cs_menu_list">
                                    <SortableContext items={flattenedItems.map(i => i.id)} strategy={verticalListSortingStrategy}>
                                        {flattenedItems.map((item) => (
                                            <SortableMenuItem
                                                key={item.id}
                                                item={item}
                                                onEdit={startEdit}
                                                onDelete={deleteMenuItem}
                                                indentationWidth={INDENTATION_WIDTH}
                                            />
                                        ))}
                                    </SortableContext>
                                </div>

                                <DragOverlay dropAnimation={defaultDropAnimationSideEffects as any}>
                                    {activeId && activeItem ? (
                                        <div className="cs_menu_item d-flex align-items-center justify-content-between p-3 border cs_radius_12 bg-white shadow-lg"
                                            style={{
                                                cursor: 'grabbing',
                                                zIndex: 9999,
                                                paddingLeft: `${(projection?.depth ?? activeItem.depth) * INDENTATION_WIDTH}px`,
                                                width: '100%',
                                                boxSizing: 'border-box'
                                            }}>
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="text-muted px-2">
                                                    <i className="fa-solid fa-grip-vertical"></i>
                                                </div>
                                                <div>
                                                    <h4 className="cs_fs_16 cs_bold mb-0">{activeItem.label}</h4>
                                                    <span className="cs_fs_12 text-muted">{activeItem.href}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : null}
                                </DragOverlay>
                            </DndContext>
                            {menuItems.length === 0 && (
                                <div className="text-center py-5 text-muted">
                                    <i className="fa-solid fa-list-check cs_fs_40 mb-3 opacity-20"></i>
                                    <p>Henüz menü öğesi eklenmemiş.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Add/Edit Form */}
                {isAdding && (
                    <div className="col-lg-6">
                        <div className="cs_admin_card p-4 bg-white cs_radius_20 shadow-sm border-0 position-sticky" style={{ top: '100px' }}>
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h3 className="cs_fs_20 cs_bold mb-0">{editingId ? 'Menüyü Düzenle' : 'Yeni Menü Ekle'}</h3>
                            </div>

                            <div className="d-flex bg-light border-bottom mb-4 cs_radius_8 overflow-hidden">
                                <button type="button" onClick={() => setActiveLangTab('tr')} className={`px-3 py-2 border-0 flex-grow-1 cs_fs_13 cs_medium transition-all ${activeLangTab === 'tr' ? 'bg-white cs_accent_color border-bottom border-primary border-2' : 'text-muted bg-light'}`}>🇹🇷 TR</button>
                                <button type="button" onClick={() => setActiveLangTab('en')} className={`px-3 py-2 border-0 flex-grow-1 cs_fs_13 cs_medium transition-all ${activeLangTab === 'en' ? 'bg-white cs_accent_color border-bottom border-primary border-2' : 'text-muted bg-light'}`}>🇺🇸 EN</button>
                                <button type="button" onClick={() => setActiveLangTab('ru')} className={`px-3 py-2 border-0 flex-grow-1 cs_fs_13 cs_medium transition-all ${activeLangTab === 'ru' ? 'bg-white cs_accent_color border-bottom border-primary border-2' : 'text-muted bg-light'}`}>🇷🇺 RU</button>
                                <button type="button" onClick={() => setActiveLangTab('de')} className={`px-3 py-2 border-0 flex-grow-1 cs_fs_13 cs_medium transition-all ${activeLangTab === 'de' ? 'bg-white cs_accent_color border-bottom border-primary border-2' : 'text-muted bg-light'}`}>🇩🇪 DE</button>
                                <button type="button" onClick={() => setActiveLangTab('ar')} className={`px-3 py-2 border-0 flex-grow-1 cs_fs_13 cs_medium transition-all ${activeLangTab === 'ar' ? 'bg-white cs_accent_color border-bottom border-primary border-2' : 'text-muted bg-light'}`}>🇸🇦 AR</button>
                            </div>

                            <div className="mb-3">
                                <label className="cs_fs_14 cs_medium mb-2">Menü Etiketi ({activeLangTab.toUpperCase()})</label>
                                <input
                                    type="text"
                                    className="form-control cs_radius_10 p-2"
                                    value={getTranslationValue(activeLangTab, 'label')}
                                    onChange={(e) => updateTranslation(activeLangTab, 'label', e.target.value)}
                                    placeholder="Örn: Hizmetlerimiz"
                                />
                            </div>

                            {activeLangTab === 'tr' && (
                                <>
                                    <div className="mb-3">
                                        <label className="cs_fs_14 cs_medium mb-2">Bağlantı URL (Href)</label>
                                        <input
                                            type="text"
                                            className="form-control cs_radius_10 p-2"
                                            value={formData.href}
                                            onChange={(e) => setFormData({ ...formData, href: e.target.value })}
                                            placeholder="Örn: /hizmetler veya #hizmetler"
                                        />
                                    </div>
                                </>
                            )}

                            <div className="d-flex gap-2 mt-4">
                                <button onClick={() => { setIsAdding(false); setEditingId(null); resetForm(); }} className="btn btn-light cs_radius_10 flex-grow-1 py-2">İptal</button>
                                <button onClick={handleSave} className="btn cs_accent_bg text-white cs_radius_10 flex-grow-1 py-2 shadow-sm">{editingId ? 'Güncelle' : 'Ekle'}</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <style jsx>{`
                .cs_menu_item:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.08) !important; }
                .cursor-move { cursor: grab; }
                .cursor-move:active { cursor: grabbing; }
                .hover_bg_light:hover { background: rgba(0, 119, 212, 0.05); }
                .transition-all { transition: all 0.2s ease; }
            `}</style>
        </div>
    );
}

"use client";

import { useState, useRef, useEffect } from 'react';

interface MediaItem {
    id: number | string;
    url: string;
    name: string;
}

interface MediaModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSelect: (url: string) => void;
}

export default function MediaModal({ isOpen, onClose, onSelect }: MediaModalProps) {
    const [activeTab, setActiveTab] = useState<'library' | 'upload'>('library');
    const [selectedId, setSelectedId] = useState<number | string | null>(null);
    const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            fetchMedia();
        }
    }, [isOpen]);

    const fetchMedia = async () => {
        setIsLoading(true);
        try {
            const response = await fetch('/api/media');
            if (response.ok) {
                const data = await response.json();
                setMediaItems(data);
            }
        } catch (error) {
            console.error('Error fetching media:', error);
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    const handleSelect = () => {
        const selectedItem = mediaItems.find(item => item.id === selectedId);
        if (selectedItem) {
            onSelect(selectedItem.url);
            onClose();
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const formData = new FormData();
            formData.append('file', file);

            try {
                const response = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });

                if (response.ok) {
                    const data = await response.json();
                    await fetchMedia(); // Refresh list from server
                    setActiveTab('library');
                    // Find the newly added item to select it (it should be the one with this URL)
                    const newItem = mediaItems.find(item => item.url === data.url);
                    if (newItem) setSelectedId(newItem.id);
                } else {
                    const error = await response.json();
                    alert('Yükleme hatası: ' + error.error);
                }
            } catch (error) {
                console.error('Error uploading file:', error);
                alert('Dosya yüklenirken bir ağ hatası oluştu.');
            }
        }
    };

    return (
        <div className="cs_media_modal_overlay" style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            background: 'rgba(0,0,0,0.7)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(5px)'
        }}>
            <div className="cs_media_modal_content animate__animated animate__fadeInUp" style={{
                background: 'white', borderRadius: '24px', width: '90%', maxWidth: '1100px', height: '85vh',
                display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
            }}>
                {/* Header */}
                <div className="p-4 border-bottom d-flex justify-content-between align-items-center">
                    <div>
                        <h3 className="cs_fs_24 cs_bold mb-0">Media Picker Modal</h3>
                        <p className="text-muted cs_fs_14 mb-0">İçeriğiniz için görsel seçin veya yükleyin.</p>
                    </div>
                    <button onClick={onClose} className="btn-close shadow-none"></button>
                </div>

                {/* Tabs */}
                <div className="px-4 border-bottom d-flex gap-4">
                    <button
                        onClick={() => setActiveTab('library')}
                        className={`py-3 cs_fs_16 cs_bold border-0 bg-transparent transition-all ${activeTab === 'library' ? 'text-primary border-bottom border-primary border-3' : 'text-muted'}`}
                    >
                        Media Library
                    </button>
                    <button
                        onClick={() => setActiveTab('upload')}
                        className={`py-3 cs_fs_16 cs_bold border-0 bg-transparent transition-all ${activeTab === 'upload' ? 'text-primary border-bottom border-primary border-3' : 'text-muted'}`}
                    >
                        Upload Media
                    </button>
                </div>

                {/* Content */}
                <div className="flex-grow-1 overflow-hidden d-flex">
                    {activeTab === 'library' ? (
                        <div className="flex-grow-1 p-4 overflow-auto">
                            <div className="row g-3">
                                {mediaItems.map((item) => (
                                    <div key={item.id} className="col-lg-2 col-md-3 col-sm-4 col-6">
                                        <div
                                            onClick={() => setSelectedId(item.id)}
                                            className={`cs_media_item position-relative rounded-3 overflow-hidden cursor-pointer border-3 transition-all ${selectedId === item.id ? 'border-primary' : 'border-transparent'}`}
                                            style={{ paddingTop: '100%', cursor: 'pointer', border: '3px solid' }}
                                        >
                                            <img
                                                src={item.url}
                                                alt={item.name}
                                                className="position-absolute top-0 left-0 w-100 h-100 object-fit-cover"
                                            />
                                            {selectedId === item.id && (
                                                <div className="position-absolute top-0 right-0 p-1 bg-primary text-white">
                                                    <i className="fa-solid fa-check cs_fs_12"></i>
                                                </div>
                                            )}
                                        </div>
                                        <p className="cs_fs_12 text-muted text-truncate mt-1 mb-0">{item.name}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="flex-grow-1 d-flex align-items-center justify-content-center p-5">
                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="cs_upload_area border-2 border-dashed border-primary-subtle rounded-4 p-5 text-center cursor-pointer transition-all"
                                style={{ width: '100%', maxWidth: '500px', cursor: 'pointer', background: '#f8fafc' }}
                                onMouseOver={(e) => e.currentTarget.style.background = '#f1f5f9'}
                                onMouseOut={(e) => e.currentTarget.style.background = '#f8fafc'}
                            >
                                <div className="cs_upload_icon mb-4">
                                    <i className="fa-solid fa-cloud-arrow-up cs_fs_60 text-primary opacity-50"></i>
                                </div>
                                <h4 className="cs_fs_20 cs_bold mb-2">Görsel Yüklemek İçin Tıklayın</h4>
                                <p className="text-muted cs_fs_14 mb-4">Veya dosyayı buraya sürükleyip bırakın (Max 5MB)</p>
                                <button className="btn btn-primary cs_radius_12 px-4 py-2">Bilgisayardan Seç</button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    className="d-none"
                                    accept="image/*"
                                    onChange={handleFileUpload}
                                />
                            </div>
                        </div>
                    )}

                    {/* Sidebar Info (Only for Library) */}
                    {activeTab === 'library' && (
                        <div className="cs_media_sidebar border-start p-4 bg-light d-none d-md-block" style={{ width: '300px' }}>
                            {selectedId ? (
                                <div className="animate__animated animate__fadeIn">
                                    <h4 className="cs_fs_16 cs_bold mb-3 border-bottom pb-2">Attachment Details</h4>
                                    <div className="rounded-3 overflow-hidden shadow-sm mb-3">
                                        <img
                                            src={mediaItems.find(i => i.id === selectedId)?.url}
                                            className="w-100"
                                            alt="Preview"
                                        />
                                    </div>
                                    <p className="cs_fs_14 cs_bold mb-1">File Name:</p>
                                    <p className="cs_fs_13 text-muted mb-3 text-break">{mediaItems.find(i => i.id === selectedId)?.name}</p>
                                    <p className="cs_fs_14 cs_bold mb-1">File Type:</p>
                                    <p className="cs_fs_13 text-muted mb-3">image/jpeg</p>
                                    <div className="mt-4 pt-4 border-top">
                                        <button className="btn btn-outline-danger btn-sm w-100 cs_radius_8">
                                            Permanently Delete
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-100 d-flex align-items-center justify-content-center text-center">
                                    <p className="text-muted cs_fs_14">Detayları görmek için bir görsel seçin.</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-4 border-top d-flex justify-content-between align-items-center bg-light">
                    <p className="mb-0 cs_fs_14 text-muted">
                        {selectedId ? "1 görsel seçildi" : "Henüz bir seçim yapılmadı"}
                    </p>
                    <div className="d-flex gap-2">
                        <button onClick={onClose} className="btn btn-light cs_radius_12 px-4 py-2 cs_semibold border">İptal</button>
                        <button
                            onClick={handleSelect}
                            disabled={!selectedId}
                            className={`btn cs_radius_12 px-5 py-2 cs_bold border-0 shadow-sm ${selectedId ? 'btn-primary' : 'btn-secondary opacity-50'}`}
                        >
                            Görseli Seç
                        </button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .cs_media_item {
                    border-color: transparent;
                }
                .cs_media_item:hover {
                    transform: scale(0.98);
                    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
                }
                .cs_upload_area:hover {
                    border-color: #0077D4 !important;
                }
            `}</style>
        </div>
    );
}

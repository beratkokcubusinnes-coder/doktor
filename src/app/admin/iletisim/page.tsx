"use client";

import { useContact, ContactMessage } from "../../../contexts/ContactContext";
import { useState } from "react";

export default function ContactManagement() {
    const { messages, updateMessageStatus, deleteMessage } = useContact();
    const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

    const getStatusStyle = (status: ContactMessage['status']) => {
        switch (status) {
            case 'Yeni': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'Okundu': return 'bg-gray-100 text-gray-700 border-gray-200';
            case 'Yanıtlandı': return 'bg-green-100 text-green-700 border-green-200';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const handleViewMessage = (msg: ContactMessage) => {
        setSelectedMessage(msg);
        if (msg.status === 'Yeni') {
            updateMessageStatus(msg.id, 'Okundu');
        }
    };

    return (
        <div className="p-4 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">İletişim Mesajları</h1>
                    <p className="text-gray-600">İletişim formundan gelen tüm mesajları buradan yönetebilirsiniz.</p>
                </div>
                <div className="flex gap-2 text-sm">
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-blue-500"></span> Yeni</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-gray-400"></span> Okundu</span>
                    <span className="flex items-center gap-1"><span className="w-3 h-3 rounded-full bg-green-500"></span> Yanıtlandı</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Message List */}
                <div className="lg:col-span-1 space-y-4 max-h-[70vh] overflow-y-auto pr-2">
                    {messages.length === 0 ? (
                        <div className="bg-white p-8 text-center rounded-xl border border-dashed border-gray-300 text-gray-500">
                            Henüz mesaj bulunmuyor.
                        </div>
                    ) : (
                        messages.map(msg => (
                            <div
                                key={msg.id}
                                onClick={() => handleViewMessage(msg)}
                                className={`p-4 rounded-xl border transition-all cursor-pointer ${selectedMessage?.id === msg.id ? 'bg-blue-50 border-blue-300 shadow-sm' : 'bg-white border-gray-100 hover:border-gray-200 shadow-sm'}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full border ${getStatusStyle(msg.status)}`}>
                                        {msg.status}
                                    </span>
                                    <span className="text-[10px] text-gray-400 font-medium">{msg.date}</span>
                                </div>
                                <h4 className="font-bold text-gray-800 line-clamp-1">{msg.firstName} {msg.lastName}</h4>
                                <p className="text-xs text-gray-500 mb-2 truncate">{msg.subject}</p>
                                <p className="text-xs text-gray-400 line-clamp-2 italic">"{msg.message}"</p>
                            </div>
                        ))
                    )}
                </div>

                {/* Message Detail */}
                <div className="lg:col-span-2">
                    {selectedMessage ? (
                        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden flex flex-col h-full">
                            <div className="p-6 border-b border-gray-50 bg-gray-50/50 flex justify-between items-center">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-800">{selectedMessage.subject}</h2>
                                    <p className="text-sm text-gray-500">{selectedMessage.date}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => updateMessageStatus(selectedMessage.id, 'Yanıtlandı')}
                                        className="bg-green-600 hover:bg-green-700 text-white p-2 px-4 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2"
                                    >
                                        <i className="fa-solid fa-reply text-xs"></i>
                                        Yanıtla (Simüle)
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (confirm('Bu mesajı silmek istediğinize emin misiniz?')) {
                                                deleteMessage(selectedMessage.id);
                                                setSelectedMessage(null);
                                            }
                                        }}
                                        className="bg-red-50 text-red-600 hover:bg-red-100 p-2 px-3 rounded-lg text-sm transition-colors"
                                    >
                                        <i className="fa-solid fa-trash-can"></i>
                                    </button>
                                </div>
                            </div>
                            <div className="p-8 space-y-8 flex-grow overflow-y-auto">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Gönderen</label>
                                        <div className="text-gray-800 font-medium">{selectedMessage.firstName} {selectedMessage.lastName}</div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">E-posta</label>
                                        <div className="text-blue-600 font-medium hover:underline cursor-pointer">
                                            <a href={`mailto:${selectedMessage.email}`}>{selectedMessage.email}</a>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Telefon</label>
                                        <div className="text-gray-800 font-medium">
                                            <a href={`tel:${selectedMessage.phone}`}>{selectedMessage.phone}</a>
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Durum</label>
                                        <div>
                                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusStyle(selectedMessage.status)}`}>
                                                {selectedMessage.status}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Mesaj İçeriği</label>
                                    <div className="bg-gray-50 p-6 rounded-xl text-gray-700 leading-relaxed italic border border-gray-100">
                                        "{selectedMessage.message}"
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-dashed border-gray-200 flex flex-col items-center justify-center p-20 text-center h-full min-h-[500px]">
                            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
                                <i className="fa-regular fa-envelope-open text-4xl"></i>
                            </div>
                            <h3 className="text-lg font-bold text-gray-700 mb-2">Mesaj Seçilmedi</h3>
                            <p className="text-gray-400 max-w-xs">Görüntülemek ve yanıtlamak için soldaki listeden bir mesaj seçin.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

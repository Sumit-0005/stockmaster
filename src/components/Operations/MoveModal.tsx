import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useInventoryStore, Move, Product } from '../../store/inventoryStore';

interface MoveModalProps {
    isOpen: boolean;
    onClose: () => void;
    type: 'receipt' | 'delivery' | 'internal' | 'adjustment';
}

export default function MoveModal({ isOpen, onClose, type }: MoveModalProps) {
    const { products, addMove, updateProduct } = useInventoryStore();
    const [formData, setFormData] = useState({
        productId: '',
        quantity: 0,
        from: '',
        to: '',
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const product = products.find(p => p.id === formData.productId);
        if (!product) return;

        const move: Move = {
            id: Math.random().toString(36).substr(2, 9),
            type,
            productId: product.id,
            productName: product.name,
            quantity: formData.quantity,
            from: formData.from || (type === 'receipt' ? 'Vendor' : 'Main Warehouse'),
            to: formData.to || (type === 'delivery' ? 'Customer' : 'Main Warehouse'),
            date: new Date().toISOString(),
            status: 'waiting',
            reference: `WH/${type.toUpperCase().substring(0, 3)}/${Math.floor(Math.random() * 1000)}`,
        };

        addMove(move);

        // Auto-validate for simplicity if needed, or keep as waiting
        // For this demo, let's keep it as waiting so user can validate in the list

        onClose();
    };

    const getTitle = () => {
        switch (type) {
            case 'receipt': return 'Receive Goods';
            case 'delivery': return 'Deliver Goods';
            case 'internal': return 'Internal Transfer';
            case 'adjustment': return 'Stock Adjustment';
            default: return 'New Operation';
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-card w-full max-w-lg rounded-xl shadow-lg border border-border flex flex-col">
                <div className="flex items-center justify-between p-6 border-b border-border">
                    <h2 className="text-xl font-bold">{getTitle()}</h2>
                    <button onClick={onClose} className="p-2 hover:bg-accent rounded-lg transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Product</label>
                        <select
                            required
                            className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            value={formData.productId}
                            onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                        >
                            <option value="">Select Product</option>
                            {products.map(p => (
                                <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity} {p.unit})</option>
                            ))}
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Quantity</label>
                        <input
                            type="number"
                            min="1"
                            required
                            className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                            value={formData.quantity}
                            onChange={(e) => setFormData({ ...formData, quantity: parseFloat(e.target.value) })}
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Source Location</label>
                            <input
                                type="text"
                                required
                                placeholder={type === 'receipt' ? 'Vendor' : 'Main Warehouse'}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                                value={formData.from}
                                onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Destination Location</label>
                            <input
                                type="text"
                                required
                                placeholder={type === 'delivery' ? 'Customer' : 'Main Warehouse'}
                                className="w-full px-3 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                                value={formData.to}
                                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="px-4 py-2 rounded-lg border border-input hover:bg-accent transition-colors font-medium"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
                        >
                            Create Operation
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

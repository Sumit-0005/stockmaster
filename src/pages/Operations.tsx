import React, { useState } from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import {
    ArrowDownLeft,
    ArrowUpRight,
    TrendingUp,
    Plus,
    History
} from 'lucide-react';
import MoveList from '../components/Operations/MoveList';
import MoveModal from '../components/Operations/MoveModal';

export default function Operations() {
    const { moves, validateMove, updateMove } = useInventoryStore();
    const [activeTab, setActiveTab] = useState<'receipt' | 'delivery' | 'adjustment' | 'internal' | 'all'>('receipt');
    const [isModalOpen, setIsModalOpen] = useState(false);

    const filteredMoves = activeTab === 'all'
        ? moves
        : moves.filter(m => m.type === activeTab);

    const tabs = [
        { id: 'receipt', label: 'Receipts', icon: ArrowDownLeft },
        { id: 'delivery', label: 'Deliveries', icon: ArrowUpRight },
        { id: 'internal', label: 'Internal Transfers', icon: TrendingUp },
        { id: 'adjustment', label: 'Adjustments', icon: TrendingUp },
        { id: 'all', label: 'All Operations', icon: History },
    ] as const;

    const handleStatusChange = (id: string, status: string) => {
        if (status === 'done') {
            validateMove(id);
        } else if (status === 'cancelled') {
            updateMove(id, { status });
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Operations</h1>
                    <p className="text-muted-foreground">Manage stock movements</p>
                </div>
                {activeTab !== 'all' && (
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors font-medium"
                    >
                        <Plus className="w-4 h-4 mr-2" />
                        Create {tabs.find(t => t.id === activeTab)?.label.slice(0, -1)}
                    </button>
                )}
            </div>

            {/* Tabs */}
            <div className="flex overflow-x-auto pb-2 gap-2 border-b border-border">
                {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as any)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-t-lg border-b-2 transition-colors whitespace-nowrap ${activeTab === tab.id
                                ? 'border-primary text-primary bg-primary/5'
                                : 'border-transparent text-muted-foreground hover:text-foreground hover:bg-accent'
                                }`}
                        >
                            <Icon className="w-4 h-4" />
                            <span className="font-medium">{tab.label}</span>
                        </button>
                    );
                })}
            </div>

            {/* Content */}
            <MoveList
                moves={filteredMoves}
                type={activeTab as any}
                onStatusChange={handleStatusChange as any}
            />

            {activeTab !== 'all' && (
                <MoveModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    type={activeTab as any}
                />
            )}
        </div>
    );
}

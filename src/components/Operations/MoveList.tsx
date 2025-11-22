import React from 'react';
import { format } from 'date-fns';
import { Move } from '../../store/inventoryStore';
import {
    ArrowDownLeft,
    ArrowUpRight,
    TrendingUp,
    CheckCircle2,
    Clock,
    XCircle,
    MoreHorizontal
} from 'lucide-react';

interface MoveListProps {
    moves: Move[];
    type: 'receipt' | 'delivery' | 'internal' | 'adjustment' | 'all';
    onStatusChange: (id: string, status: Move['status']) => void;
}

export default function MoveList({ moves, type, onStatusChange }: MoveListProps) {
    const getIcon = (moveType: string) => {
        switch (moveType) {
            case 'receipt': return <ArrowDownLeft className="w-4 h-4 text-green-600" />;
            case 'delivery': return <ArrowUpRight className="w-4 h-4 text-orange-600" />;
            case 'internal': return <TrendingUp className="w-4 h-4 text-blue-600" />;
            case 'adjustment': return <TrendingUp className="w-4 h-4 text-purple-600" />;
            default: return <TrendingUp className="w-4 h-4" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'done': return 'bg-green-100 text-green-800';
            case 'waiting': return 'bg-yellow-100 text-yellow-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground font-medium">
                        <tr>
                            <th className="px-6 py-4">Reference</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Product</th>
                            <th className="px-6 py-4">From / To</th>
                            <th className="px-6 py-4 text-right">Quantity</th>
                            <th className="px-6 py-4 text-center">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {moves.map((move) => (
                            <tr key={move.id} className="hover:bg-muted/50 transition-colors">
                                <td className="px-6 py-4 font-medium flex items-center gap-2">
                                    <div className={`p-1.5 rounded-md bg-muted`}>
                                        {getIcon(move.type)}
                                    </div>
                                    {move.reference}
                                </td>
                                <td className="px-6 py-4 text-muted-foreground">
                                    {format(new Date(move.date), 'MMM d, yyyy')}
                                </td>
                                <td className="px-6 py-4">{move.productName}</td>
                                <td className="px-6 py-4 text-muted-foreground">
                                    <div className="flex flex-col text-xs">
                                        <span>From: {move.from}</span>
                                        <span>To: {move.to}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-right font-medium">
                                    {move.quantity}
                                </td>
                                <td className="px-6 py-4 text-center">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${getStatusColor(move.status)}`}>
                                        {move.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    {move.status === 'waiting' && (
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => onStatusChange(move.id, 'done')}
                                                className="p-1.5 rounded-lg hover:bg-green-100 text-green-600 transition-colors"
                                                title="Validate"
                                            >
                                                <CheckCircle2 className="w-4 h-4" />
                                            </button>
                                            <button
                                                onClick={() => onStatusChange(move.id, 'cancelled')}
                                                className="p-1.5 rounded-lg hover:bg-red-100 text-red-600 transition-colors"
                                                title="Cancel"
                                            >
                                                <XCircle className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {moves.length === 0 && (
                            <tr>
                                <td colSpan={7} className="px-6 py-12 text-center text-muted-foreground">
                                    No operations found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

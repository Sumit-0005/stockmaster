import React from 'react';
import { useInventoryStore } from '../store/inventoryStore';
import {
    Package,
    AlertTriangle,
    ArrowDownLeft,
    ArrowUpRight,
    Clock,
    TrendingUp
} from 'lucide-react';
import { format } from 'date-fns';

export default function Dashboard() {
    const { products, moves } = useInventoryStore();

    // KPI Calculations
    const totalProducts = products.length;
    const lowStockItems = products.filter(p => p.quantity <= p.minStock).length;
    const pendingReceipts = moves.filter(m => m.type === 'receipt' && m.status === 'waiting').length;
    const pendingDeliveries = moves.filter(m => m.type === 'delivery' && m.status === 'waiting').length;

    const recentMoves = [...moves]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

    const stats = [
        {
            name: 'Total Products',
            value: totalProducts,
            icon: Package,
            color: 'text-blue-600',
            bg: 'bg-blue-100',
        },
        {
            name: 'Low Stock Alerts',
            value: lowStockItems,
            icon: AlertTriangle,
            color: 'text-red-600',
            bg: 'bg-red-100',
        },
        {
            name: 'Pending Receipts',
            value: pendingReceipts,
            icon: ArrowDownLeft,
            color: 'text-green-600',
            bg: 'bg-green-100',
        },
        {
            name: 'Pending Deliveries',
            value: pendingDeliveries,
            icon: ArrowUpRight,
            color: 'text-orange-600',
            bg: 'bg-orange-100',
        },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                <p className="text-muted-foreground mt-2">Overview of your inventory status</p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.name} className="p-6 bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
                                    <p className="text-3xl font-bold mt-2">{stat.value}</p>
                                </div>
                                <div className={`p-3 rounded-lg ${stat.bg}`}>
                                    <Icon className={`w-6 h-6 ${stat.color}`} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Recent Activity */}
                <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <Clock className="w-5 h-5 text-muted-foreground" />
                            Recent Activity
                        </h3>
                        <button className="text-sm text-primary hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {recentMoves.map((move) => (
                            <div key={move.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2 rounded-full ${move.type === 'receipt' ? 'bg-green-100 text-green-600' :
                                            move.type === 'delivery' ? 'bg-orange-100 text-orange-600' :
                                                'bg-blue-100 text-blue-600'
                                        }`}>
                                        {move.type === 'receipt' ? <ArrowDownLeft className="w-4 h-4" /> :
                                            move.type === 'delivery' ? <ArrowUpRight className="w-4 h-4" /> :
                                                <TrendingUp className="w-4 h-4" />}
                                    </div>
                                    <div>
                                        <p className="font-medium">{move.productName}</p>
                                        <p className="text-sm text-muted-foreground">
                                            {move.reference} • {format(new Date(move.date), 'MMM d, HH:mm')}
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">
                                        {move.type === 'delivery' ? '-' : '+'}{move.quantity}
                                    </p>
                                    <span className={`text-xs px-2 py-1 rounded-full capitalize ${move.status === 'done' ? 'bg-green-100 text-green-700' :
                                            move.status === 'waiting' ? 'bg-yellow-100 text-yellow-700' :
                                                'bg-gray-100 text-gray-700'
                                        }`}>
                                        {move.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Low Stock Alert Widget */}
                <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                            Low Stock Alerts
                        </h3>
                        <button className="text-sm text-primary hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {products
                            .filter(p => p.quantity <= p.minStock)
                            .slice(0, 5)
                            .map((product) => (
                                <div key={product.id} className="flex items-center justify-between p-4 rounded-lg border border-red-100 bg-red-50/50">
                                    <div>
                                        <p className="font-medium">{product.name}</p>
                                        <p className="text-sm text-muted-foreground">SKU: {product.sku}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-red-600">{product.quantity} {product.unit}</p>
                                        <p className="text-xs text-muted-foreground">Min: {product.minStock}</p>
                                    </div>
                                </div>
                            ))}
                        {products.filter(p => p.quantity <= p.minStock).length === 0 && (
                            <div className="text-center py-8 text-muted-foreground">
                                No low stock items. Good job!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

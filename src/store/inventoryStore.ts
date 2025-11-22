import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Product {
    id: string;
    name: string;
    sku: string;
    category: string;
    quantity: number;
    minStock: number;
    unit: string;
    price: number;
}

export interface Move {
    id: string;
    type: 'receipt' | 'delivery' | 'internal' | 'adjustment';
    productId: string;
    productName: string;
    quantity: number;
    from: string;
    to: string;
    date: string;
    status: 'draft' | 'waiting' | 'ready' | 'done' | 'cancelled';
    reference: string;
}

interface InventoryState {
    products: Product[];
    moves: Move[];
    addProduct: (product: Product) => void;
    updateProduct: (id: string, updates: Partial<Product>) => void;
    addMove: (move: Move) => void;
    updateMove: (id: string, updates: Partial<Move>) => void;
    validateMove: (id: string) => void;
}

// Mock Data
const initialProducts: Product[] = [
    { id: '1', name: 'Steel Rod 10mm', sku: 'ST-10', category: 'Raw Material', quantity: 150, minStock: 50, unit: 'kg', price: 120 },
    { id: '2', name: 'Steel Rod 12mm', sku: 'ST-12', category: 'Raw Material', quantity: 30, minStock: 100, unit: 'kg', price: 140 },
    { id: '3', name: 'Office Chair', sku: 'FUR-CH-01', category: 'Furniture', quantity: 12, minStock: 10, unit: 'pcs', price: 4500 },
    { id: '4', name: 'Wooden Desk', sku: 'FUR-DK-01', category: 'Furniture', quantity: 5, minStock: 5, unit: 'pcs', price: 8000 },
];

const initialMoves: Move[] = [
    { id: '1', type: 'receipt', productId: '1', productName: 'Steel Rod 10mm', quantity: 100, from: 'Vendor', to: 'Main Warehouse', date: new Date().toISOString(), status: 'done', reference: 'WH/IN/001' },
    { id: '2', type: 'delivery', productId: '3', productName: 'Office Chair', quantity: 2, from: 'Main Warehouse', to: 'Customer', date: new Date().toISOString(), status: 'done', reference: 'WH/OUT/001' },
    { id: '3', type: 'internal', productId: '1', productName: 'Steel Rod 10mm', quantity: 50, from: 'Main Warehouse', to: 'Production', date: new Date().toISOString(), status: 'done', reference: 'WH/INT/001' },
    { id: '4', type: 'receipt', productId: '2', productName: 'Steel Rod 12mm', quantity: 200, from: 'Vendor', to: 'Main Warehouse', date: new Date().toISOString(), status: 'waiting', reference: 'WH/IN/002' },
];

export const useInventoryStore = create<InventoryState>()(
    persist(
        (set) => ({
            products: initialProducts,
            moves: initialMoves,
            addProduct: (product) => set((state) => ({ products: [...state.products, product] })),
            updateProduct: (id, updates) => set((state) => ({
                products: state.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
            })),
            addMove: (move) => set((state) => ({ moves: [...state.moves, move] })),
            updateMove: (id, updates) => set((state) => ({
                moves: state.moves.map((m) => (m.id === id ? { ...m, ...updates } : m)),
            })),
            validateMove: (id) => set((state) => {
                const move = state.moves.find((m) => m.id === id);
                if (!move || move.status === 'done') return state;

                const product = state.products.find((p) => p.id === move.productId);
                if (!product) return state;

                let newQuantity = product.quantity;
                if (move.type === 'receipt') {
                    newQuantity += move.quantity;
                } else if (move.type === 'delivery') {
                    newQuantity -= move.quantity;
                } else if (move.type === 'adjustment') {
                    // For adjustment, we assume the move quantity is the difference to apply
                    newQuantity += move.quantity;
                }

                return {
                    moves: state.moves.map((m) => (m.id === id ? { ...m, status: 'done' } : m)),
                    products: state.products.map((p) => (p.id === move.productId ? { ...p, quantity: newQuantity } : p)),
                };
            }),
        }),
        {
            name: 'inventory-storage',
        }
    )
);

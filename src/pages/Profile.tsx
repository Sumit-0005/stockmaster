import React from 'react';
import { useAuthStore } from '../store/authStore';
import { User, Mail, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
    const { user, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="max-w-2xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">My Profile</h1>
                <p className="text-muted-foreground">Manage your account settings</p>
            </div>

            <div className="bg-card rounded-xl border border-border shadow-sm overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-600"></div>
                <div className="px-8 pb-8">
                    <div className="relative -mt-12 mb-6">
                        <div className="w-24 h-24 rounded-full bg-card p-1">
                            <div className="w-full h-full rounded-full bg-primary/10 flex items-center justify-center text-3xl font-bold text-primary uppercase">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <h2 className="text-2xl font-bold">{user?.name}</h2>
                            <p className="text-muted-foreground">{user?.role === 'manager' ? 'Inventory Manager' : 'Warehouse Staff'}</p>
                        </div>

                        <div className="grid gap-4">
                            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                                <Mail className="w-5 h-5 text-muted-foreground" />
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Email Address</p>
                                    <p className="font-medium">{user?.email}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
                                <Shield className="w-5 h-5 text-muted-foreground" />
                                <div>
                                    <p className="text-sm font-medium text-muted-foreground">Role</p>
                                    <p className="font-medium capitalize">{user?.role}</p>
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 border-t border-border">
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-red-600 hover:text-red-700 font-medium"
                            >
                                <LogOut className="w-5 h-5" />
                                Sign Out
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

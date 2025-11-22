import React from 'react';
import { Warehouse, Users, Bell, Shield } from 'lucide-react';

export default function Settings() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
                <p className="text-muted-foreground">Manage your application preferences</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                            <Warehouse className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Warehouses</h3>
                            <p className="text-sm text-muted-foreground">Manage locations and zones</p>
                        </div>
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <span className="font-medium">Main Warehouse</span>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                            <span className="font-medium">Production Floor</span>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
                        </div>
                        <button className="w-full py-2 text-sm text-primary hover:underline mt-2">
                            + Add New Location
                        </button>
                    </div>
                </div>

                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">User Management</h3>
                            <p className="text-sm text-muted-foreground">Manage staff access and roles</p>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-4">
                        You are currently logged in as an Administrator. You can invite new users and assign roles.
                    </p>
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium">
                        Manage Users
                    </button>
                </div>

                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                            <Bell className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Notifications</h3>
                            <p className="text-sm text-muted-foreground">Configure alerts and emails</p>
                        </div>
                    </div>
                    <div className="space-y-3">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded border-input" />
                            <span className="text-sm">Low stock alerts</span>
                        </label>
                        <label className="flex items-center gap-2">
                            <input type="checkbox" defaultChecked className="rounded border-input" />
                            <span className="text-sm">New order notifications</span>
                        </label>
                    </div>
                </div>

                <div className="p-6 bg-card rounded-xl border border-border shadow-sm">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-2 bg-gray-100 text-gray-600 rounded-lg">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Security</h3>
                            <p className="text-sm text-muted-foreground">Password and authentication</p>
                        </div>
                    </div>
                    <button className="text-sm text-primary hover:underline">Change Password</button>
                </div>
            </div>
        </div>
    );
}

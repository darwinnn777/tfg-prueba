import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { LayoutDashboard, Users, ChefHat, Package, Factory, ShoppingCart, Truck, LogOut } from 'lucide-react';

const SidebarItem = ({ to, icon: Icon, label }) => (
    <NavLink
        to={to}
        className={({ isActive }) =>
            `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-100'
            }`
        }
    >
        <Icon size={20} />
        <span className="font-medium">{label}</span>
    </NavLink>
);

const Sidebar = () => {
    const { user, logout } = useAuth();

    return (
        <div className="w-64 bg-white border-r h-screen flex flex-col fixed left-0 top-0">
            <div className="p-6 border-b flex items-center space-x-2">
                <ChefHat className="text-indigo-600 w-8 h-8" />
                <h1 className="text-xl font-bold text-gray-800">Panadería ERP</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                <SidebarItem to="/" icon={LayoutDashboard} label="Dashboard" />
                <SidebarItem to="/employees" icon={Users} label="Empleados" />
                <SidebarItem to="/recipes" icon={ChefHat} label="Recetas" />
                <SidebarItem to="/inventory" icon={Package} label="Inventario" />
                <SidebarItem to="/production" icon={Factory} label="Producción" />
                <SidebarItem to="/sales" icon={ShoppingCart} label="Ventas" />
                <SidebarItem to="/suppliers" icon={Truck} label="Proveedores" />
            </nav>

            <div className="p-4 border-t bg-gray-50">
                <div className="mb-4">
                    <p className="text-sm font-semibold text-gray-700">{user?.name}</p>
                    <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
                </div>
                <button
                    onClick={logout}
                    className="flex items-center space-x-2 text-red-600 hover:text-red-700 w-full px-2 py-1 rounded"
                >
                    <LogOut size={18} />
                    <span>Cerrar Sesión</span>
                </button>
            </div>
        </div>
    );
};

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-50 pl-64">
            <Sidebar />
            <main className="p-8">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;

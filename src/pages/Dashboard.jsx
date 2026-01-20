import React from 'react';
import { useStore } from '../context/StoreContext';
import { TrendingUp, AlertTriangle, Users, ChefHat } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center space-x-4">
        <div className={`p-4 rounded-full ${color}`}>
            <Icon size={24} className="text-white" />
        </div>
        <div>
            <p className="text-sm text-gray-500 font-medium">{title}</p>
            <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
        </div>
    </div>
);

const Dashboard = () => {
    const { sales, inventory, employees, recipes } = useStore();

    // KPIs
    const today = new Date().toISOString().split('T')[0];
    const todaySales = sales
        .filter(s => s.date.startsWith(today))
        .reduce((acc, curr) => acc + curr.total, 0);

    const lowStockCount = inventory.filter(i => i.stock < i.minStock).length;
    const totalEmployees = employees.length;
    const totalRecipes = recipes.length;

    // Chart Data
    const last7Days = [...Array(7)].map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        return d.toISOString().split('T')[0];
    }).reverse();

    const salesTrend = last7Days.map(date => {
        const daySales = sales.filter(s => s.date.startsWith(date));
        return {
            date: date.slice(5), // MM-DD
            total: daySales.reduce((acc, s) => acc + s.total, 0)
        };
    });

    const topProducts = sales.reduce((acc, sale) => {
        const existing = acc.find(p => p.name === sale.recipeName);
        if (existing) {
            existing.value += sale.quantity;
        } else {
            acc.push({ name: sale.recipeName, value: sale.quantity });
        }
        return acc;
    }, []).sort((a, b) => b.value - a.value).slice(0, 5);

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Ventas Hoy"
                    value={`€${todaySales.toFixed(2)}`}
                    icon={TrendingUp}
                    color="bg-green-500"
                />
                <StatCard
                    title="Stock Bajo"
                    value={lowStockCount}
                    icon={AlertTriangle}
                    color="bg-red-500"
                />
                <StatCard
                    title="Empleados"
                    value={totalEmployees}
                    icon={Users}
                    color="bg-blue-500"
                />
                <StatCard
                    title="Recetas Activas"
                    value={totalRecipes}
                    icon={ChefHat}
                    color="bg-orange-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Tendencia de Ventas (Últimos 7 días)</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesTrend}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Area type="monotone" dataKey="total" stroke="#4F46E5" fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-6">Top Productos Vendidos</h3>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topProducts} layout="vertical">
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                <XAxis type="number" />
                                <YAxis dataKey="name" type="category" width={100} />
                                <Tooltip />
                                <Bar dataKey="value" fill="#F59E0B" radius={[0, 4, 4, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {lowStockCount > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r shadow-sm">
                    <div className="flex">
                        <div className="flex-shrink-0">
                            <AlertTriangle className="h-5 w-5 text-red-500" />
                        </div>
                        <div className="ml-3">
                            <p className="text-sm text-red-700">
                                <span className="font-bold">Alerta de Stock:</span> Hay {lowStockCount} ingredientes por debajo del nivel mínimo. Revise el inventario.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;

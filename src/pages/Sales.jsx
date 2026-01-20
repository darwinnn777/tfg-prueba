import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingCart, TrendingUp } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';

const Sales = () => {
    const { sales, recipes, addSale } = useStore();
    const [formData, setFormData] = useState({
        recipeId: '',
        quantity: '',
        date: new Date().toISOString().split('T')[0]
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        const recipe = recipes.find(r => r.id === parseInt(formData.recipeId));
        if (recipe) {
            addSale({
                ...formData,
                quantity: parseInt(formData.quantity),
                price: recipe.price,
                total: recipe.price * parseInt(formData.quantity),
                recipeName: recipe.name
            });
            setFormData({ ...formData, quantity: '' }); // keep recipe/date selected
            alert("Venta registrada");
        }
    };

    // Prepare Chart Data
    const salesByProduct = sales.reduce((acc, sale) => {
        const existing = acc.find(item => item.name === sale.recipeName);
        if (existing) {
            existing.quantity += sale.quantity;
            existing.revenue += sale.total;
        } else {
            acc.push({ name: sale.recipeName, quantity: sale.quantity, revenue: sale.total });
        }
        return acc;
    }, []);

    const salesByDate = sales.reduce((acc, sale) => {
        // Simple grouping by date string
        const date = sale.date.split('T')[0];
        const existing = acc.find(item => item.date === date);
        if (existing) {
            existing.total += sale.total;
        } else {
            acc.push({ date, total: sale.total });
        }
        return acc;
    }, []).sort((a, b) => new Date(a.date) - new Date(b.date));


    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sales Form */}
            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-4">
                    <h2 className="text-xl font-bold mb-6 flex items-center">
                        <ShoppingCart className="mr-2 text-indigo-600" /> Registrar Venta
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
                            <select
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                                value={formData.recipeId}
                                onChange={(e) => setFormData({ ...formData, recipeId: e.target.value })}
                            >
                                <option value="">Seleccionar Producto</option>
                                {recipes.map(r => (
                                    <option key={r.id} value={r.id}>{r.name} (€{r.price})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad</label>
                            <input
                                type="number"
                                min="1"
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                                value={formData.quantity}
                                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha</label>
                            <input
                                type="date"
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
                            Confirmar Venta
                        </button>
                    </form>
                </div>
            </div>

            {/* Charts */}
            <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                        <TrendingUp className="mr-2 text-green-600" /> Ventas por Producto
                    </h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesByProduct}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="revenue" name="Ingresos (€)" fill="#4F46E5" />
                                <Bar dataKey="quantity" name="Unidades" fill="#10B981" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Ingresos Diarios</h3>
                    <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={salesByDate}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="date" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="total" name="Total Ventas (€)" stroke="#F59E0B" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Sales;

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Factory, Calendar, User, ChefHat } from 'lucide-react';

const Production = () => {
    const { employees, recipes, logProduction, productions } = useStore();

    const [formData, setFormData] = useState({
        employeeId: '',
        recipeId: '',
        quantity: '',
        date: new Date().toISOString().split('T')[0]
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        logProduction({
            ...formData,
            quantity: parseFloat(formData.quantity)
        });
        setFormData({
            employeeId: '',
            recipeId: '',
            quantity: '',
            date: new Date().toISOString().split('T')[0]
        });
        alert('Producción registrada correctamente');
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 sticky top-4">
                    <h2 className="text-xl font-bold mb-6 flex items-center">
                        <Factory className="mr-2 text-indigo-600" /> Registrar Producción
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Empleado</label>
                            <select
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                                value={formData.employeeId}
                                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                            >
                                <option value="">Seleccionar Empleado</option>
                                {employees.map(e => (
                                    <option key={e.id} value={e.id}>{e.name} ({e.role})</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Producto</label>
                            <select
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                                value={formData.recipeId}
                                onChange={(e) => setFormData({ ...formData, recipeId: e.target.value })}
                            >
                                <option value="">Seleccionar Receta</option>
                                {recipes.map(r => (
                                    <option key={r.id} value={r.id}>{r.name}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Cantidad Producida</label>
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
                        <button
                            type="submit"
                            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium"
                        >
                            Registrar
                        </button>
                    </form>
                </div>
            </div>

            <div className="lg:col-span-2">
                <h2 className="text-xl font-bold mb-6">Historial de Producción</h2>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600">Fecha</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Producto</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Cantidad</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Responsable</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[...productions].reverse().map((prod) => {
                                const recipe = recipes.find(r => r.id === parseInt(prod.recipeId));
                                const emp = employees.find(e => e.id === parseInt(prod.employeeId));
                                return (
                                    <tr key={prod.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-gray-600 flex items-center">
                                            <Calendar size={16} className="mr-2 text-gray-400" />
                                            {prod.date}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            {recipe?.name || 'Desconocido'}
                                        </td>
                                        <td className="px-6 py-4 bg-indigo-50 text-indigo-700 font-bold">
                                            {prod.quantity}
                                        </td>
                                        <td className="px-6 py-4 text-gray-600 flex items-center">
                                            <User size={16} className="mr-2 text-gray-400" />
                                            {emp?.name || 'Desconocido'}
                                        </td>
                                    </tr>
                                );
                            })}
                            {productions.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                                        No hay registros de producción.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Production;

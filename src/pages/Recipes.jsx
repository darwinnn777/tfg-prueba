import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Edit2, Trash2, ChefHat, Trash, Calculator } from 'lucide-react';
import Modal from '../components/common/Modal';

const Recipes = () => {
    const { recipes, inventory, addRecipe, updateRecipe, deleteRecipe } = useStore();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentRecipe, setCurrentRecipe] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        ingredients: [] // { id, amount }
    });

    const calculateCost = (ingredientsList) => {
        return ingredientsList.reduce((total, ingRef) => {
            const invItem = inventory.find(i => i.id === parseInt(ingRef.id));
            if (!invItem) return total;
            return total + (invItem.cost * ingRef.amount);
        }, 0);
    };

    const handleOpenModal = (recipe = null) => {
        if (recipe) {
            setCurrentRecipe(recipe);
            setFormData({
                name: recipe.name,
                price: recipe.price,
                ingredients: recipe.ingredients || []
            });
        } else {
            setCurrentRecipe(null);
            setFormData({ name: '', price: 0, ingredients: [] });
        }
        setIsModalOpen(true);
    };

    const handleAddIngredient = () => {
        setFormData({
            ...formData,
            ingredients: [...formData.ingredients, { id: inventory[0]?.id || '', amount: 0 }]
        });
    };

    const handleUpdateIngredient = (index, field, value) => {
        const newIngredients = [...formData.ingredients];
        newIngredients[index][field] = value;
        setFormData({ ...formData, ingredients: newIngredients });
    };

    const handleRemoveIngredient = (index) => {
        const newIngredients = formData.ingredients.filter((_, i) => i !== index);
        setFormData({ ...formData, ingredients: newIngredients });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentRecipe) {
            updateRecipe(currentRecipe.id, formData);
        } else {
            addRecipe(formData);
        }
        setIsModalOpen(false);
    };

    const currentCost = calculateCost(formData.ingredients);
    const margin = formData.price - currentCost;

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Catálogo de Recetas</h2>
                <button
                    onClick={() => handleOpenModal()}
                    className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    <Plus size={20} />
                    <span>Nueva Receta</span>
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recipes.map((recipe) => {
                    const cost = calculateCost(recipe.ingredients);
                    const profit = recipe.price - cost;

                    return (
                        <div key={recipe.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center space-x-3">
                                    <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
                                        <ChefHat size={24} />
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800">{recipe.name}</h3>
                                </div>
                                <div className="flex space-x-1">
                                    <button onClick={() => handleOpenModal(recipe)} className="p-1 text-gray-400 hover:text-indigo-600"><Edit2 size={18} /></button>
                                    <button onClick={() => deleteRecipe(recipe.id)} className="p-1 text-gray-400 hover:text-red-600"><Trash2 size={18} /></button>
                                </div>
                            </div>

                            <div className="space-y-2 mb-4">
                                <p className="text-sm text-gray-500 flex justify-between">
                                    <span>Costo Producción:</span>
                                    <span className="font-medium text-gray-700">€{cost.toFixed(2)}</span>
                                </p>
                                <p className="text-sm text-gray-500 flex justify-between">
                                    <span>Precio Venta:</span>
                                    <span className="font-medium text-gray-700">€{Number(recipe.price).toFixed(2)}</span>
                                </p>
                                <div className="pt-2 border-t flex justify-between items-center">
                                    <span className="text-sm font-semibold text-gray-600">Margen:</span>
                                    <span className={`font-bold ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                        €{profit.toFixed(2)} ({profit > 0 ? ((profit / recipe.price) * 100).toFixed(0) : 0}%)
                                    </span>
                                </div>
                            </div>

                            <div className="bg-gray-50 p-3 rounded-lg">
                                <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Ingredientes</p>
                                <ul className="space-y-1">
                                    {recipe.ingredients.map((ing, idx) => {
                                        const item = inventory.find(i => i.id === parseInt(ing.id));
                                        return (
                                            <li key={idx} className="text-sm text-gray-600 flex justify-between">
                                                <span>{item?.name || 'Desconocido'}</span>
                                                <span>{ing.amount} {item?.unit}</span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div>
                    );
                })}
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentRecipe ? 'Editar Receta' : 'Nueva Receta'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-1">Nombre del Producto</label>
                            <input
                                type="text"
                                required
                                className="w-full px-3 py-2 border rounded-lg"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700 block mb-1">Precio Venta (€)</label>
                            <input
                                type="number"
                                step="0.01"
                                required
                                className="w-full px-3 py-2 border rounded-lg"
                                value={formData.price}
                                onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                            />
                        </div>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-gray-700">Ingredientes</label>
                            <button
                                type="button"
                                onClick={handleAddIngredient}
                                className="text-xs text-indigo-600 font-medium hover:text-indigo-800 flex items-center"
                            >
                                <Plus size={14} className="mr-1" /> Añadir Ingrediente
                            </button>
                        </div>

                        <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                            {formData.ingredients.map((ing, index) => (
                                <div key={index} className="flex space-x-2 items-center">
                                    <select
                                        className="flex-1 px-3 py-2 border rounded-lg text-sm"
                                        value={ing.id}
                                        onChange={(e) => handleUpdateIngredient(index, 'id', e.target.value)}
                                    >
                                        {inventory.map(item => (
                                            <option key={item.id} value={item.id}>{item.name} ({item.unit})</option>
                                        ))}
                                    </select>
                                    <input
                                        type="number"
                                        step="0.001"
                                        placeholder="Cant."
                                        className="w-24 px-3 py-2 border rounded-lg text-sm"
                                        value={ing.amount}
                                        onChange={(e) => handleUpdateIngredient(index, 'amount', parseFloat(e.target.value))}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleRemoveIngredient(index)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        <Trash size={16} />
                                    </button>
                                </div>
                            ))}
                            {formData.ingredients.length === 0 && (
                                <p className="text-sm text-gray-400 text-center py-2 italic">No hay ingredientes asignados</p>
                            )}
                        </div>
                    </div>

                    <div className="bg-indigo-50 p-4 rounded-lg flex items-center justify-between">
                        <div className="flex items-center space-x-2 text-indigo-900">
                            <Calculator size={20} />
                            <div className="flex flex-col">
                                <span className="text-xs font-semibold uppercase">Coste Estimado</span>
                                <span className="font-bold text-lg">€{currentCost.toFixed(2)}</span>
                            </div>
                        </div>
                        <div className={`text-right ${margin >= 0 ? 'text-green-700' : 'text-red-700'}`}>
                            <span className="text-xs font-semibold uppercase block">Margen</span>
                            <span className="font-bold text-lg">€{margin.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="pt-2 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                        >
                            Guardar Receta
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Recipes;

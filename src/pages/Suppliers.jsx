import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Truck, Plus, CheckCircle, Clock } from 'lucide-react';
import Modal from '../components/common/Modal';

const Suppliers = () => {
    const { suppliers, setSuppliers, inventory, orders, addOrder, receiveOrder } = useStore();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newOrder, setNewOrder] = useState({ supplierId: '', items: [] });

    const [supplierForm, setSupplierForm] = useState({ name: '', contact: '' });
    const [isSupplierModalOpen, setIsSupplierModalOpen] = useState(false);

    const handleAddSupplier = (e) => {
        e.preventDefault();
        setSuppliers([...suppliers, { ...supplierForm, id: Date.now() }]);
        setIsSupplierModalOpen(false);
        setSupplierForm({ name: '', contact: '' });
    };

    const handleCreateOrder = (e) => {
        e.preventDefault();
        addOrder({
            ...newOrder,
            date: new Date().toISOString().split('T')[0]
        });
        setNewOrder({ supplierId: '', items: [] });
        setIsModalOpen(false);
    };

    const addLineItem = () => {
        setNewOrder({
            ...newOrder,
            items: [...newOrder.items, { ingredientId: '', amount: 0 }]
        });
    };

    const updateLineItem = (index, field, value) => {
        const items = [...newOrder.items];
        items[index][field] = value;
        setNewOrder({ ...newOrder, items });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Proveedores</h2>
                    <button
                        onClick={() => setIsSupplierModalOpen(true)}
                        className="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-lg transition-colors"
                    >
                        + Proveedor
                    </button>
                </div>
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-8">
                    <ul className="divide-y divide-gray-100">
                        {suppliers.map(s => (
                            <li key={s.id} className="p-4 flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-gray-800">{s.name}</p>
                                    <p className="text-sm text-gray-500">{s.contact}</p>
                                </div>
                                <Truck className="text-gray-300" />
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Pedidos a Proveedores</h2>
                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        <Plus size={20} />
                        <span>Nuevo Pedido</span>
                    </button>
                </div>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-6">Historial de Pedidos</h2>
                <div className="space-y-4">
                    {[...orders].reverse().map(order => {
                        const supplier = suppliers.find(s => s.id === parseInt(order.supplierId));
                        return (
                            <div key={order.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-bold uppercase tracking-wide ${order.status === 'received' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {order.status === 'received' ? <CheckCircle size={12} className="mr-1" /> : <Clock size={12} className="mr-1" />}
                                            {order.status === 'received' ? 'Recibido' : 'Pendiente'}
                                        </span>
                                        <h3 className="font-bold text-gray-800 mt-1">{supplier?.name || "Proveedor eliminado"}</h3>
                                    </div>
                                    <span className="text-sm text-gray-500">{order.date}</span>
                                </div>
                                <div className="bg-gray-50 p-3 rounded-lg text-sm mb-3">
                                    <ul className="space-y-1">
                                        {order.items.map((item, idx) => {
                                            const inv = inventory.find(i => i.id === parseInt(item.ingredientId));
                                            return (
                                                <li key={idx} className="flex justify-between text-gray-600">
                                                    <span>{inv?.name || 'Item'}</span>
                                                    <span>{item.amount} {inv?.unit}</span>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </div>
                                {order.status === 'pending' && (
                                    <button
                                        onClick={() => receiveOrder(order.id)}
                                        className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors"
                                    >
                                        Marcar como Recibido (Actualizar Stock)
                                    </button>
                                )}
                            </div>
                        );
                    })}
                    {orders.length === 0 && <p className="text-gray-500 text-center py-8">No hay pedidos registrados.</p>}
                </div>
            </div>

            {/* Modal Nuevo Pedido */}
            <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Nuevo Pedido">
                <form onSubmit={handleCreateOrder} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Proveedor</label>
                        <select
                            required
                            className="w-full px-3 py-2 border rounded-lg"
                            value={newOrder.supplierId}
                            onChange={(e) => setNewOrder({ ...newOrder, supplierId: e.target.value })}
                        >
                            <option value="">Seleccionar Proveedor</option>
                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-2">
                            <label className="text-sm font-medium text-gray-700">Items</label>
                            <button type="button" onClick={addLineItem} className="text-xs text-indigo-600 font-bold">+ Agregar Item</button>
                        </div>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                            {newOrder.items.map((item, idx) => (
                                <div key={idx} className="flex space-x-2">
                                    <select
                                        required
                                        className="flex-1 px-3 py-2 border rounded-lg text-sm"
                                        value={item.ingredientId}
                                        onChange={(e) => updateLineItem(idx, 'ingredientId', e.target.value)}
                                    >
                                        <option value="">Ingrediente</option>
                                        {inventory.map(i => <option key={i.id} value={i.id}>{i.name}</option>)}
                                    </select>
                                    <input
                                        type="number"
                                        placeholder="Cant"
                                        className="w-20 px-3 py-2 border rounded-lg text-sm"
                                        value={item.amount}
                                        onChange={(e) => updateLineItem(idx, 'amount', parseFloat(e.target.value))}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded-lg">Crear Pedido</button>
                </form>
            </Modal>

            {/* Modal Nuevo Proveedor */}
            <Modal isOpen={isSupplierModalOpen} onClose={() => setIsSupplierModalOpen(false)} title="Nuevo Proveedor">
                <form onSubmit={handleAddSupplier} className="space-y-4">
                    <input
                        placeholder="Nombre"
                        className="w-full px-3 py-2 border rounded-lg"
                        value={supplierForm.name}
                        onChange={e => setSupplierForm({ ...supplierForm, name: e.target.value })}
                    />
                    <input
                        placeholder="Contacto"
                        className="w-full px-3 py-2 border rounded-lg"
                        value={supplierForm.contact}
                        onChange={e => setSupplierForm({ ...supplierForm, contact: e.target.value })}
                    />
                    <button type="submit" className="w-full py-2 bg-indigo-600 text-white rounded-lg">Guardar</button>
                </form>
            </Modal>
        </div>
    );
};

export default Suppliers;

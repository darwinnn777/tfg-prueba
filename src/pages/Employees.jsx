import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Trash2, Edit2, User } from 'lucide-react';
import Modal from '../components/common/Modal';

const Employees = () => {
    const { employees, addEmployee, deleteEmployee, updateEmployee } = useStore();
    const { isAdmin } = useAuth();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentEmployee, setCurrentEmployee] = useState(null); // For editing
    const [formData, setFormData] = useState({
        name: '',
        role: 'Panadero',
        hireDate: '',
        salary: ''
    });

    const handleOpenModal = (employee = null) => {
        if (employee) {
            setCurrentEmployee(employee);
            setFormData({
                name: employee.name,
                role: employee.role,
                hireDate: employee.hireDate,
                salary: employee.salary
            });
        } else {
            setCurrentEmployee(null);
            setFormData({ name: '', role: 'Panadero', hireDate: '', salary: '' });
        }
        setIsModalOpen(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (currentEmployee) {
            updateEmployee(currentEmployee.id, formData);
        } else {
            addEmployee(formData);
        }
        setIsModalOpen(false);
    };

    const handleDelete = (id) => {
        if (window.confirm('¿Estás seguro de eliminar este empleado?')) {
            deleteEmployee(id);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Gestión de Empleados</h2>
                {isAdmin && (
                    <button
                        onClick={() => handleOpenModal()}
                        className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                    >
                        <Plus size={20} />
                        <span>Nuevo Empleado</span>
                    </button>
                )}
            </div>

            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b">
                        <tr>
                            <th className="px-6 py-4 font-semibold text-gray-600">Nombre</th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Puesto</th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Fecha Contratación</th>
                            <th className="px-6 py-4 font-semibold text-gray-600">Salario</th>
                            {isAdmin && <th className="px-6 py-4 font-semibold text-gray-600 text-right">Acciones</th>}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {employees.map((employee) => (
                            <tr key={employee.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 flex items-center space-x-3">
                                    <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600">
                                        <User size={16} />
                                    </div>
                                    <span className="font-medium text-gray-900">{employee.name}</span>
                                </td>
                                <td className="px-6 py-4 text-gray-600">{employee.role}</td>
                                <td className="px-6 py-4 text-gray-600">{employee.hireDate}</td>
                                <td className="px-6 py-4 text-gray-900 font-medium">€{Number(employee.salary).toLocaleString()}</td>
                                {isAdmin && (
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <button
                                            onClick={() => handleOpenModal(employee)}
                                            className="text-indigo-600 hover:text-indigo-800 p-1 bg-indigo-50 rounded"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDelete(employee.id)}
                                            className="text-red-500 hover:text-red-700 p-1 bg-red-50 rounded"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}
                        {employees.length === 0 && (
                            <tr>
                                <td colSpan={isAdmin ? 5 : 4} className="px-6 py-8 text-center text-gray-500">
                                    No hay empleados registrados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={currentEmployee ? 'Editar Empleado' : 'Nuevo Empleado'}
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Nombre Completo</label>
                        <input
                            type="text"
                            required
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Puesto</label>
                        <select
                            className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                            value={formData.role}
                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="Panadero">Panadero</option>
                            <option value="Pastelero">Pastelero</option>
                            <option value="Vendedor">Vendedor</option>
                            <option value="Gerente">Gerente</option>
                        </select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Fecha Contratación</label>
                            <input
                                type="date"
                                required
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                value={formData.hireDate}
                                onChange={(e) => setFormData({ ...formData, hireDate: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Salario (€)</label>
                            <input
                                type="number"
                                required
                                min="0"
                                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                                value={formData.salary}
                                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="pt-4 flex justify-end space-x-3">
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Cancelar
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                        >
                            {currentEmployee ? 'Guardar Cambios' : 'Crear Empleado'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Employees;

import React, { createContext, useContext, useState, useEffect } from 'react';
import storage from '../utils/storage';

const StoreContext = createContext(null);

const SEED_DATA = {
    employees: [
        { id: 1, name: 'Juan Pérez', role: 'Panadero', hireDate: '2025-01-01', salary: 1500, productsProduced: [] },
    ],
    inventory: [
        { id: 1, name: 'Harina de Trigo', unit: 'kg', stock: 50, cost: 0.8, minStock: 10 },
        { id: 2, name: 'Azúcar', unit: 'kg', stock: 20, cost: 1.2, minStock: 5 },
        { id: 3, name: 'Huevos', unit: 'u', stock: 100, cost: 0.1, minStock: 24 },
    ],
    recipes: [
        { id: 1, name: 'Pan de Molde', ingredients: [{ id: 1, amount: 0.5 }, { id: 2, amount: 0.05 }], price: 2.5 },
    ],
    suppliers: [
        { id: 1, name: 'Harinas del Sur', contact: '555-1234', products: [1] },
    ],
    sales: [],
};

export const StoreProvider = ({ children }) => {
    // Initialize state lazily from storage or seed data
    const [employees, setEmployees] = useState(() => storage.get('employees:data') || SEED_DATA.employees);
    const [inventory, setInventory] = useState(() => storage.get('inventory:data') || SEED_DATA.inventory);
    const [recipes, setRecipes] = useState(() => storage.get('recipes:data') || SEED_DATA.recipes);
    const [suppliers, setSuppliers] = useState(() => storage.get('suppliers:data') || SEED_DATA.suppliers);
    const [sales, setSales] = useState(() => storage.get('sales:data') || SEED_DATA.sales);
    const [productions, setProductions] = useState(() => storage.get('productions:data') || []);
    const [orders, setOrders] = useState(() => storage.get('orders:data') || []);

    // Persistence effects - run only when dependencies change
    useEffect(() => storage.set('employees:data', employees), [employees]);
    useEffect(() => storage.set('inventory:data', inventory), [inventory]);
    useEffect(() => storage.set('recipes:data', recipes), [recipes]);
    useEffect(() => storage.set('suppliers:data', suppliers), [suppliers]);
    useEffect(() => storage.set('sales:data', sales), [sales]);
    useEffect(() => storage.set('productions:data', productions), [productions]);
    useEffect(() => storage.set('orders:data', orders), [orders]);

    // Actions
    const addEmployee = (emp) => setEmployees([...employees, { ...emp, id: Date.now() }]);
    const updateEmployee = (id, data) => setEmployees(employees.map(e => e.id === id ? { ...e, ...data } : e));
    const deleteEmployee = (id) => setEmployees(employees.filter(e => e.id !== id));

    const addRecipe = (recipe) => setRecipes([...recipes, { ...recipe, id: Date.now() }]);
    const updateRecipe = (id, data) => setRecipes(recipes.map(r => r.id === id ? { ...r, ...data } : r));
    const deleteRecipe = (id) => setRecipes(recipes.filter(r => r.id !== id));

    const logProduction = (production) => {
        // 1. Add to production history
        // production: { id, employeeId, recipeId, quantity, date }
        const newProduction = { ...production, id: Date.now() };

        // Manage history if I were saving it, but for now just updating stock
        // Ideally we should save a 'productions' array in store too.
        // Let's add 'productions' state.

        // 2. Deduct inventory
        const recipe = recipes.find(r => r.id === parseInt(production.recipeId));
        if (recipe) {
            const newInventory = inventory.map(item => {
                const ing = recipe.ingredients.find(i => parseInt(i.id) === item.id);
                if (ing) {
                    return { ...item, stock: item.stock - (ing.amount * production.quantity) };
                }
                return item;
            });
            setInventory(newInventory);
        }
    };

    const addOrder = (order) => {
        // order: { supplierId, items: [{ingredientId, amount}], date, status: 'pending' }
        setOrders([...orders, { ...order, id: Date.now(), status: 'pending' }]);
    };

    const receiveOrder = (orderId) => {
        const order = orders.find(o => o.id === orderId);
        if (order && order.status === 'pending') {
            // Update order status
            setOrders(orders.map(o => o.id === orderId ? { ...o, status: 'received' } : o));

            // Update inventory
            const newInventory = [...inventory];
            order.items.forEach(item => {
                const invItemIndex = newInventory.findIndex(i => i.id === parseInt(item.ingredientId));
                if (invItemIndex >= 0) {
                    newInventory[invItemIndex] = {
                        ...newInventory[invItemIndex],
                        stock: newInventory[invItemIndex].stock + item.amount
                    };
                }
            });
            setInventory(newInventory);
        }
    };

    const addSale = (sale) => setSales([...sales, { ...sale, id: Date.now(), date: new Date().toISOString() }]);

    // Inventory & Production logic
    const updateStock = (id, delta) => {
        setInventory(inv => inv.map(item => item.id === id ? { ...item, stock: item.stock + delta } : item));
    };

    return (
        <StoreContext.Provider value={{
            employees, addEmployee, updateEmployee, deleteEmployee,
            inventory, updateStock, setInventory,
            recipes, addRecipe, updateRecipe, deleteRecipe,
            suppliers, setSuppliers,
            sales, addSale,
            productions, logProduction,
            orders, addOrder, receiveOrder
        }}>
            {children}
        </StoreContext.Provider>
    );
};

export const useStore = () => useContext(StoreContext);

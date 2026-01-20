import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ChefHat } from 'lucide-react';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleLogin = (role) => {
        login(role);
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md text-center">
                <div className="flex justify-center mb-6">
                    <div className="p-4 bg-indigo-100 rounded-full">
                        <ChefHat className="w-12 h-12 text-indigo-600" />
                    </div>
                </div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Bienvenido</h2>
                <p className="text-gray-500 mb-8">Sistema de Gestión de Panadería</p>

                <div className="space-y-4">
                    <button
                        onClick={() => handleLogin('admin')}
                        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors shadow-lg shadow-indigo-200"
                    >
                        Entrar como Administrador
                    </button>
                    <button
                        onClick={() => handleLogin('supervisor')}
                        className="w-full py-3 px-4 bg-white border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-50 rounded-lg font-medium transition-colors"
                    >
                        Entrar como Supervisor
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;

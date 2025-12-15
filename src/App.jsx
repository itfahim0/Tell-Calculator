import React, { useState, useEffect } from 'react';
import { Droplets, CalculatorIcon, TrendingUp, Scale, Settings2 } from './components/icons';
import ProductCard from './components/ProductCard';
import SalesRegister from './components/SalesRegister';

const App = () => {
    const [activeTab, setActiveTab] = useState('calculator'); // 'calculator' | 'sales'

    // --- Global Inputs State ---
    const [inputs, setInputs] = useState({
        superCost: 169,
        superBarrel: 185,
        soyCost: 188,
        soyBarrel: 185,
    });

    // --- Selling Prices State (Calculator Defaults) ---
    const [prices, setPrices] = useState({
        super: 172,
        soy: 195,
        mix: 188
    });

    // --- Sales History State ---
    // Structure: { id, date, type, quantity, sellPrice, costPrice, profit }
    const [sales, setSales] = useState([]);

    // Load sales from local storage on mount (Optional enhancement)
    useEffect(() => {
        const savedSales = localStorage.getItem('soySales');
        if (savedSales) {
            setSales(JSON.parse(savedSales));
        }
    }, []);

    // Save sales to local storage whenever they change
    useEffect(() => {
        localStorage.setItem('soySales', JSON.stringify(sales));
    }, [sales]);

    // --- Derived Calculations ---
    const totalStockInvestment = (inputs.superCost * inputs.superBarrel) + (inputs.soyCost * inputs.soyBarrel);
    const totalStockWeight = parseFloat(inputs.superBarrel) + parseFloat(inputs.soyBarrel);

    // Helper to get cost per kg for a specific type
    const getCostPrice = (type) => {
        if (type === 'super') return inputs.superCost;
        if (type === 'soy') return inputs.soyCost;
        if (type === 'mix') return (inputs.superCost * 0.16) + (inputs.soyCost * 0.84);
        return 0;
    };

    const handleInputChange = (field, value) => {
        setInputs(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
    };

    const handlePriceChange = (field, value) => {
        setPrices(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
    };

    const addSale = (newSale) => {
        setSales(prev => [newSale, ...prev]);
    };

    const deleteSale = (id) => {
        setSales(prev => prev.filter(s => s.id !== id));
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-6 font-sans text-slate-800">
            <div className="max-w-6xl mx-auto space-y-6">

                {/* --- Header & Navigation --- */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-4 flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="bg-emerald-50 p-3 rounded-xl">
                            <Droplets className="w-8 h-8 text-emerald-600" />
                        </div>
                        <div>
                            <h1 className="text-xl md:text-2xl font-bold text-emerald-900">Soybean Profit Manager</h1>
                            <p className="text-slate-500 text-sm">Fixed recipe profit calculator</p>
                        </div>
                    </div>

                    <div className="flex bg-slate-100 p-1 rounded-lg w-full md:w-auto">
                        <button onClick={() => setActiveTab('calculator')}
                            className={`flex-1 md:flex-none px-6 py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'calculator' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <CalculatorIcon className="w-4 h-4" />
                            Calculator
                        </button>
                        <button onClick={() => setActiveTab('sales')}
                            className={`flex-1 md:flex-none px-6 py-2 rounded-md text-sm font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'sales' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                        >
                            <TrendingUp className="w-4 h-4" />
                            Daily Sales
                        </button>
                    </div>
                </div>

                {/* --- Content Switching --- */}
                {activeTab === 'calculator' ? (
                    <div className="space-y-6 animate-in">
                        {/* Total Investment Summary */}
                        <div className="flex justify-end">
                            <div className="text-right bg-white px-6 py-3 rounded-xl border border-slate-200 shadow-sm inline-block">
                                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Total Stock Investment</p>
                                <div className="text-2xl font-bold text-slate-800">
                                    BDT {totalStockInvestment.toLocaleString()}
                                </div>
                                <p className="text-xs text-slate-400">for {totalStockWeight} kg total</p>
                            </div>
                        </div>

                        {/* Buying Cost Inputs */}
                        <div className="space-y-3">
                            <div className="flex items-center gap-2 text-emerald-800 font-semibold px-1">
                                <Scale className="w-5 h-5" />
                                <h2>Buying Cost (Input)</h2>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-amber-50 rounded-xl border border-amber-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-center mb-4 border-b border-amber-200/50 pb-2">
                                        <h3 className="font-bold text-amber-900">Super (Cheap)</h3>
                                        <span className="text-xs font-medium px-2 py-1 bg-white rounded border border-amber-200 text-amber-700">Barrel 1</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-bold text-amber-700 mb-1.5 block">Cost (Tk/kg)</label>
                                            <input type="number" value={inputs.superCost} onChange={(e) => handleInputChange('superCost', e.target.value)}
                                                className="w-full bg-white border border-amber-200 rounded-lg px-3 py-2 text-lg font-bold text-slate-800 focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-amber-700 mb-1.5 block">Barrel Size (Kg)</label>
                                            <input type="number" value={inputs.superBarrel} onChange={(e) => handleInputChange('superBarrel', e.target.value)}
                                                className="w-full bg-white border border-amber-200 rounded-lg px-3 py-2 text-lg font-medium text-slate-600 focus:ring-2 focus:ring-amber-400 focus:border-transparent outline-none shadow-sm"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-indigo-50 rounded-xl border border-indigo-100 p-5 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex justify-between items-center mb-4 border-b border-indigo-200/50 pb-2">
                                        <h3 className="font-bold text-indigo-900">Soyabean (Exp)</h3>
                                        <span className="text-xs font-medium px-2 py-1 bg-white rounded border border-indigo-200 text-indigo-700">Barrel 2</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-bold text-indigo-700 mb-1.5 block">Cost (Tk/kg)</label>
                                            <input type="number" value={inputs.soyCost} onChange={(e) => handleInputChange('soyCost', e.target.value)}
                                                className="w-full bg-white border border-indigo-200 rounded-lg px-3 py-2 text-lg font-bold text-slate-800 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none shadow-sm"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-indigo-700 mb-1.5 block">Barrel Size (Kg)</label>
                                            <input type="number" value={inputs.soyBarrel} onChange={(e) => handleInputChange('soyBarrel', e.target.value)}
                                                className="w-full bg-white border border-indigo-200 rounded-lg px-3 py-2 text-lg font-medium text-slate-600 focus:ring-2 focus:ring-indigo-400 focus:border-transparent outline-none shadow-sm"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Product Cards Grid */}
                        <div className="grid lg:grid-cols-3 gap-6">
                            <ProductCard
                                title="Super Brand (Regular)"
                                badge="PURE SUPER"
                                badgeColor="bg-amber-300 text-amber-900"
                                composition={{ super: 100, soy: 0 }}
                                inputs={inputs}
                                sellingPrice={prices.super}
                                onPriceChange={(v) => handlePriceChange('super', v)}
                                barrelSize={inputs.superBarrel}
                            />
                            <ProductCard
                                title="Soyabean Oil (Regular)"
                                badge="PURE SOYBEAN"
                                badgeColor="bg-indigo-200 text-indigo-900"
                                composition={{ super: 0, soy: 100 }}
                                inputs={inputs}
                                sellingPrice={prices.soy}
                                onPriceChange={(v) => handlePriceChange('soy', v)}
                                barrelSize={inputs.soyBarrel}
                            />
                            <ProductCard
                                title="Special Mix Oil"
                                badge="MIXED"
                                badgeColor="bg-emerald-200 text-emerald-900"
                                icon={<Settings2 className="w-3 h-3 mr-1" />}
                                composition={{ super: 16, soy: 84 }}
                                inputs={inputs}
                                sellingPrice={prices.mix}
                                onPriceChange={(v) => handlePriceChange('mix', v)}
                                barrelSize={185}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="animate-in slide-in-from-bottom-4 duration-300">
                        <SalesRegister
                            inputs={inputs}
                            defaultPrices={prices}
                            getCostPrice={getCostPrice}
                            sales={sales}
                            addSale={addSale}
                            deleteSale={deleteSale}
                        />
                    </div>
                )}

            </div>
        </div>
    );
};

export default App;

import React, { useState } from 'react';
import { Plus, Calendar, Save, HistoryIcon, Trash2 } from './icons';

const SalesRegister = ({ inputs, defaultPrices, getCostPrice, sales, addSale, deleteSale }) => {
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    // Local state for the entry form
    const [entry, setEntry] = useState({
        type: 'super', // super, soy, mix
        quantity: '',
        price: defaultPrices.super
    });

    const productOptions = [
        { id: 'super', label: 'Super Brand (Regular)', defaultPrice: defaultPrices.super, color: 'text-amber-700' },
        { id: 'soy', label: 'Soyabean Oil (Regular)', defaultPrice: defaultPrices.soy, color: 'text-indigo-700' },
        { id: 'mix', label: 'Special Mix Oil', defaultPrice: defaultPrices.mix, color: 'text-emerald-700' }
    ];

    // Update default price when type changes
    const handleTypeChange = (e) => {
        const newType = e.target.value;
        const option = productOptions.find(o => o.id === newType);
        setEntry({
            ...entry,
            type: newType,
            price: option ? option.defaultPrice : 0
        });
    };

    const handleSave = () => {
        if (!entry.quantity || !entry.price) return;

        const costPrice = getCostPrice(entry.type);
        const profit = (parseFloat(entry.price) - costPrice) * parseFloat(entry.quantity);

        addSale({
            id: Date.now(),
            date: date,
            type: entry.type,
            typeName: productOptions.find(o => o.id === entry.type).label,
            quantity: parseFloat(entry.quantity),
            sellPrice: parseFloat(entry.price),
            costPrice: costPrice,
            profit: profit
        });

        // Reset quantity only, keep date/type for rapid entry
        setEntry(prev => ({ ...prev, quantity: '' }));
    };

    // Calculate stats
    const totalProfit = sales.reduce((acc, curr) => acc + curr.profit, 0);
    const totalVolume = sales.reduce((acc, curr) => acc + curr.quantity, 0);

    // Group sales by date
    const salesByDate = sales.reduce((groups, sale) => {
        const date = sale.date;
        if (!groups[date]) {
            groups[date] = [];
        }
        groups[date].push(sale);
        return groups;
    }, {});

    // Sort dates descending
    const sortedDates = Object.keys(salesByDate).sort((a, b) => new Date(b) - new Date(a));

    return (
        <div className="grid lg:grid-cols-3 gap-6">

            {/* Input Form Column */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                    <div className="flex items-center gap-2 mb-4 text-emerald-800 border-b border-slate-100 pb-2">
                        <Plus className="w-5 h-5" />
                        <h3 className="font-bold">Add New Sale</h3>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Date</label>
                            <div className="relative">
                                <div className="absolute left-3 top-3 text-slate-400 pointer-events-none">
                                    <Calendar className="w-4 h-4" />
                                </div>
                                <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-shadow"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Oil Type</label>
                            <select value={entry.type} onChange={handleTypeChange}
                                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-shadow">
                                {productOptions.map(opt => (
                                    <option key={opt.id} value={opt.id}>{opt.label}</option>
                                ))}
                            </select>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Quantity (kg)</label>
                                <input type="number" placeholder="0" value={entry.quantity} onChange={(e) => setEntry({ ...entry, quantity: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-shadow"
                                />
                            </div>
                            <div>
                                <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Sell Price (Tk)</label>
                                <input type="number" placeholder="0" value={entry.price} onChange={(e) => setEntry({ ...entry, price: e.target.value })}
                                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-shadow"
                                />
                            </div>
                        </div>

                        <button onClick={handleSave}
                            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors mt-2 shadow-md hover:shadow-lg active:scale-95 transform duration-150">
                            <Save className="w-4 h-4" />
                            Save Record
                        </button>
                    </div>
                </div>

                {/* Mini Stats */}
                <div className="bg-slate-900 rounded-xl p-5 text-white shadow-lg">
                    <h4 className="text-slate-400 text-xs font-bold uppercase mb-4">Total Session Stats</h4>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-slate-400 text-xs">Total Profit</p>
                            <p className="text-2xl font-bold text-emerald-400">৳ {Math.round(totalProfit).toLocaleString()}</p>
                        </div>
                        <div>
                            <p className="text-slate-400 text-xs">Volume Sold</p>
                            <p className="text-xl font-bold text-white">{totalVolume} kg</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* History Table Column */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
                    <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
                        <div className="flex items-center gap-2 text-slate-700">
                            <HistoryIcon className="w-5 h-5" />
                            <h3 className="font-bold">Sales History</h3>
                        </div>
                        <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2 py-1 rounded-full">{sales.length} records</span>
                    </div>

                    <div className="overflow-x-auto flex-1">
                        {sales.length === 0 ? (
                            <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                                <HistoryIcon className="w-12 h-12 mb-2 opacity-20" />
                                <p>No sales recorded yet</p>
                            </div>
                        ) : (
                            <table className="w-full text-sm text-left">
                                <thead className="text-xs text-slate-500 uppercase bg-slate-50/80 border-b border-slate-100">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold">Date</th>
                                        <th className="px-4 py-3 font-semibold">Product</th>
                                        <th className="px-4 py-3 font-semibold text-right">Qty</th>
                                        <th className="px-4 py-3 font-semibold text-right">Price</th>
                                        <th className="px-4 py-3 font-semibold text-right">Profit</th>
                                        <th className="px-4 py-3 font-semibold text-center">Action</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {sortedDates.map(dateKey => {
                                        const daySales = salesByDate[dateKey];
                                        const dayQty = daySales.reduce((sum, s) => sum + s.quantity, 0);
                                        const dayProfit = daySales.reduce((sum, s) => sum + s.profit, 0);

                                        return (
                                            <React.Fragment key={dateKey}>
                                                {daySales.map((sale) => (
                                                    <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                                                        <td className="px-4 py-3 font-medium text-slate-600 whitespace-nowrap">{sale.date}</td>
                                                        <td className="px-4 py-3">
                                                            <span className={`font-bold ${sale.type === 'super' ? 'text-amber-700' : sale.type === 'soy' ? 'text-indigo-700' : 'text-emerald-700'}`}>
                                                                {sale.typeName}
                                                            </span>
                                                        </td>
                                                        <td className="px-4 py-3 text-right text-slate-600">{sale.quantity}</td>
                                                        <td className="px-4 py-3 text-right text-slate-600">{sale.sellPrice}</td>
                                                        <td className={`px-4 py-3 text-right font-bold ${sale.profit >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                                                            {Math.round(sale.profit)}
                                                        </td>
                                                        <td className="px-4 py-3 text-center">
                                                            <button onClick={() => deleteSale(sale.id)}
                                                                className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                                {/* Daily Summary */}
                                                <tr className="bg-slate-50/80 font-semibold text-slate-600 border-t border-slate-200">
                                                    <td colSpan="2" className="px-4 py-2 text-right text-xs uppercase tracking-wide">Total ({dateKey})</td>
                                                    <td className="px-4 py-2 text-right">{dayQty}</td>
                                                    <td className="px-4 py-2 text-right">-</td>
                                                    <td className={`px-4 py-2 text-right ${dayProfit >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                                                        {Math.round(dayProfit)}
                                                    </td>
                                                    <td className="px-4 py-2"></td>
                                                </tr>
                                            </React.Fragment>
                                        );
                                    })}
                                    {/* Grand Total Row */}
                                    <tr className="bg-slate-900 text-white font-bold border-t-2 border-slate-300">
                                        <td colSpan="2" className="px-4 py-3 text-right uppercase tracking-wider text-xs">Grand Total</td>
                                        <td className="px-4 py-3 text-right text-emerald-400">{totalVolume}</td>
                                        <td className="px-4 py-3 text-right">-</td>
                                        <td className="px-4 py-3 text-right text-emerald-400">{Math.round(totalProfit)}</td>
                                        <td className="px-4 py-3"></td>
                                    </tr>
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>

        </div>
    );
};

export default SalesRegister;

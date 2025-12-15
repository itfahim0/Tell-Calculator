import React from 'react';

const ProductCard = ({ title, badge, badgeColor, icon, composition, inputs, sellingPrice, onPriceChange, barrelSize }) => {
    // Calculations
    const effectiveCost = (
        (inputs.superCost * (composition.super / 100)) +
        (inputs.soyCost * (composition.soy / 100))
    ).toFixed(2);

    const netProfitUnit = sellingPrice - effectiveCost;
    const margin = sellingPrice > 0 ? (netProfitUnit / sellingPrice) * 100 : 0;

    const totalSales = sellingPrice * barrelSize;
    const totalCost = effectiveCost * barrelSize;
    const profitPerBarrel = totalSales - totalCost;

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
            {/* Card Header */}
            <div className="p-5 border-b border-slate-100 flex justify-between items-start bg-slate-50/50">
                <h3 className="font-bold text-slate-800 text-lg leading-tight w-2/3">{title}</h3>
                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide flex items-center ${badgeColor}`}>
                    {icon}{badge}
                </span>
            </div>

            <div className="p-5 flex-1 flex flex-col gap-5">

                {/* Composition Block */}
                <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 text-sm">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-2">Composition</p>
                    <div className="space-y-1 mb-3">
                        <div className="flex justify-between">
                            <span className="text-slate-600">Super (Cheap)</span>
                            <span className="font-bold text-slate-800">{composition.super}%</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-slate-600">Soyabean (Exp)</span>
                            <span className="font-bold text-slate-800">{composition.soy}%</span>
                        </div>
                    </div>
                    <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
                        <span className="text-slate-500 font-medium">Effective Cost</span>
                        <span className="font-bold text-slate-800">{effectiveCost} Tk/kg</span>
                    </div>
                </div>

                {/* Inputs */}
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Selling Price</label>
                        <div className="relative">
                            <span className="absolute left-2 top-2 text-slate-400 text-xs font-bold">Tk</span>
                            <input type="number" value={sellingPrice} onChange={(e) => onPriceChange(e.target.value)}
                                className="w-full bg-white border border-slate-200 rounded-lg pl-6 pr-2 py-1.5 font-bold text-slate-800 focus:ring-2 focus:ring-emerald-500 outline-none transition-shadow"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Unit Size</label>
                        <select className="w-full bg-slate-100 border border-slate-200 rounded-lg px-2 py-1.5 font-medium text-slate-600 text-sm outline-none cursor-not-allowed" disabled>
                            <option>1 kg</option>
                        </select>
                    </div>
                </div>

                {/* Profit Highlight */}
                <div className={`rounded-xl p-4 flex justify-between items-center transition-colors ${netProfitUnit >= 0 ? 'bg-slate-900 text-white' : 'bg-red-50 text-red-700 border border-red-100'}`}>
                    <div>
                        <p className="text-[10px] font-medium opacity-60 uppercase mb-0.5">Net Profit / Unit</p>
                        <div className={`text-2xl font-bold tracking-tight ${netProfitUnit >= 0 ? 'text-emerald-400' : 'text-red-600'}`}>
                            {netProfitUnit > 0 ? '+' : ''}{netProfitUnit.toFixed(1)} Tk
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-[10px] font-medium opacity-60 uppercase mb-0.5">Margin</p>
                        <div className={`text-lg font-bold ${netProfitUnit >= 0 ? 'text-emerald-400' : 'text-red-600'}`}>
                            {margin.toFixed(1)}%
                        </div>
                    </div>
                </div>

                {/* Barrel Stats */}
                <div className="mt-auto pt-2">
                    <p className="text-[10px] font-bold text-slate-400 uppercase mb-1">Profit Per Barrel ({barrelSize}kg)</p>
                    <div className="flex justify-between items-baseline mb-2">
                        <span className="text-xs text-slate-400">Net Return</span>
                        <span className={`text-xl font-bold ${profitPerBarrel >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                            BDT {Math.round(profitPerBarrel).toLocaleString()}
                        </span>
                    </div>
                    <div className="text-[10px] text-slate-400 text-right flex flex-col gap-0.5">
                        <span>Total Sales: BDT {Math.round(totalSales).toLocaleString()}</span>
                        <span>Total Cost: BDT {Math.round(totalCost).toLocaleString()}</span>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductCard;

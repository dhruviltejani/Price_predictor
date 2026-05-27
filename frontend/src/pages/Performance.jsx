import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Percent, 
  Award, 
  Download, 
  Info, 
  Search, 
  CheckCircle2, 
  HelpCircle 
} from 'lucide-react';

export default function ModelDashboard() {
  // Mock Data for the Detailed Comparison Table
  const modelsData = [
    { name: 'XGBoost', accuracy: 0.924, precision: 0.912, recall: 0.931, status: 'Production Ready' },
    { name: 'Random Forest', accuracy: 0.887, precision: 0.875, recall: 0.892, status: 'Candidate' },
  ];

  // Mock Data for the Accuracy Gap
  const accuracyGapData = [
    { name: 'XGBoost', percentage: 92, color: 'bg-slate-900' },
    { name: 'Random Forest', percentage: 88, color: 'bg-blue-200' },
    { name: 'Decision Tree', percentage: 76, color: 'bg-slate-300' },
    { name: 'Linear Regression', percentage: 65, color: 'bg-slate-200' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-800">
      {/* Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Model Performance Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Real-time analysis of predictive accuracy and machine learning model metrics.</p>
      </header>

      {/* Top Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
        {/* R2 Score */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">R2 Score</span>
            <BarChart3 className="w-5 h-5 text-slate-900" />
          </div>
          <div className="text-4xl font-bold text-slate-900 mb-2">0.92</div>
          <div className="flex items-center text-xs font-medium text-emerald-600 gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>+2.4% vs last training</span>
          </div>
        </div>

        {/* MAE */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">MAE</span>
            <TrendingUp className="w-5 h-5 text-slate-900" />
          </div>
          <div className="text-4xl font-bold text-slate-900 mb-1">$12.4k</div>
          <div className="text-xs text-slate-400 font-medium">Mean Absolute Error</div>
        </div>

        {/* RMSE */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">RMSE</span>
            <BarChart3 className="w-5 h-5 text-slate-900" />
          </div>
          <div className="text-4xl font-bold text-slate-900 mb-1">$18.9k</div>
          <div className="text-xs text-slate-400 font-medium">Root Mean Squared Error</div>
        </div>

        {/* Best Model */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Best Model</span>
            <div className="w-5 h-5 rounded-full bg-amber-100 flex items-center justify-center">
              <Award className="w-3.5 h-3.5 text-amber-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900 mb-3">XGBoost</div>
          <div className="inline-block bg-orange-50 text-orange-700 text-[11px] font-semibold px-2 py-1 rounded-md border border-orange-100">
            AI Confidence: 98%
          </div>
        </div>
      </div>

      {/* Main Analysis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Scatter Plot Card */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-900 text-base">Actual vs Predicted Prices</h3>
            <button className="text-slate-400 hover:text-slate-600 transition-colors">
              <Download className="w-4 h-4" />
            </button>
          </div>
          
          {/* Chart Canvas Area */}
          <div className="flex-1 min-h-[300px] bg-slate-50 rounded-xl relative border border-slate-100 flex items-center justify-center overflow-hidden">
            {/* Simulated Grid Background */}
            <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none">
              {[...Array(36)].map((_, i) => (
                <div key={i} className="border-b border-r border-slate-200/60" />
              ))}
            </div>

            {/* Simulated Trend Line */}
            <div className="absolute w-[140%] h-[2px] bg-amber-400 rotate-[-35deg] transform origin-center z-10" />

            {/* Conceptual Scatter cloud simulation overlay */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#0284c7_1px,transparent_1px)] [background-size:8px_8px] clip-diagonal" />

            {/* Interactive Alert Badge */}
            <div className="z-20 bg-white/90 backdrop-blur-sm px-4 py-2.5 rounded-xl shadow-md border border-slate-200 text-center max-w-xs">
              <p className="text-xs font-bold text-slate-800">Interactive Plot View</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Zoom to inspect outliers</p>
            </div>
          </div>
        </div>

        {/* Accuracy Gap Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-900 text-base">Accuracy Gap</h3>
              <Info className="w-4 h-4 text-slate-400" />
            </div>

            {/* Progress Bars */}
            <div className="space-y-5">
              {accuracyGapData.map((item) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-slate-700">{item.name}</span>
                    <span className="text-slate-900">{item.percentage}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${item.color}`} 
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Callout */}
          <div className="mt-6 pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-600 font-medium px-4">
              Ensemble methods outperform linear baselines by <span className="font-bold text-slate-900">27%</span>.
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Model Comparison Table Section */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-5 flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-base">Detailed Model Comparison</h3>
          
          {/* Search Bar */}
          <div className="relative max-w-xs w-full">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search models..." 
              className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-4 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-slate-400 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Table Container */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/75 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-6 font-semibold">Model Name</th>
                <th className="py-3 px-4 font-semibold">Accuracy</th>
                <th className="py-3 px-4 font-semibold">Precision</th>
                <th className="py-3 px-4 font-semibold">Recall</th>
                <th className="py-3 px-6 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {modelsData.map((model) => (
                <tr key={model.name} className="hover:bg-slate-50/50 transition-colors">
                  {/* Model Name */}
                  <td className="py-3.5 px-6 font-semibold text-slate-800 flex items-center gap-2">
                    {model.name === 'XGBoost' ? (
                      <span className="text-amber-500 font-bold text-sm">✦</span>
                    ) : (
                      <span className="text-slate-400 font-bold text-xs">⏃</span>
                    )}
                    {model.name}
                  </td>
                  {/* Stats */}
                  <td className="py-3.5 px-4 font-medium text-slate-600">{model.accuracy.toFixed(3)}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-600">{model.precision.toFixed(3)}</td>
                  <td className="py-3.5 px-4 font-medium text-slate-600">{model.recall.toFixed(3)}</td>
                  {/* Status Badges */}
                  <td className="py-3.5 px-6">
                    {model.status === 'Production Ready' ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-100">
                        Production Ready
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-100 text-slate-600 border border-slate-200">
                        Candidate
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
import React from 'react';
import { 
  CloudDownload, Brush, Cog, RotateCw, BarChart3, Radio, 
  Ruler, BedDouble, MapPin, TrendingUp, CheckCircle2, Database,
  Terminal, Code2, Table2, BrainCircuit
} from 'lucide-react';

const HousePredictFullDashboard = () => {
  // Top Pipeline Steps
  const pipelineSteps = [
    {
      icon: <CloudDownload className="w-6 h-6 text-indigo-600" />,
      title: "Data Collection",
      desc: "Sourcing 50k+ local real estate API records."
    },
    {
      icon: <Brush className="w-6 h-6 text-indigo-600" />,
      title: "Data Cleaning",
      desc: "Handling null values and outlier detection."
    },
    {
      icon: <Cog className="w-6 h-6 text-indigo-600" />,
      title: "Feature Engineering",
      desc: "Extracting spatial and temporal variables."
    },
    {
      icon: <RotateCw className="w-6 h-6 text-indigo-600" />,
      title: "Model Training",
      desc: "XGBoost and Neural Network ensembles."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-indigo-600" />,
      title: "Evaluation",
      desc: "R-squared and MAE validation cycles."
    },
    {
      icon: <Radio className="w-6 h-6 text-amber-600" />,
      title: "API Integration",
      desc: "Flask microservice deployment.",
      highlight: true
    }
  ];

  // Tech Stack Data
  const techStack = [
    { name: "React.js", short: "JS" },
    { name: "Tailwind CSS", short: "CSS" },
    { name: "Flask", icon: <Terminal className="w-5 h-5 text-slate-700" /> },
    { name: "Python", icon: <Code2 className="w-5 h-5 text-slate-700" /> },
    { name: "Pandas", icon: <Table2 className="w-5 h-5 text-slate-700" /> },
    { name: "Scikit-learn", icon: <BrainCircuit className="w-5 h-5 text-slate-700" /> }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased p-6 md:p-12 max-w-7xl mx-auto space-y-16">
      
      {/* ========================================================================= */}
      {/* SECTION 1: HERO & STATS                                                   */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Content and Stats */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-8">
          <div>
            <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
              Mission Brief
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-950 mb-6">
              The Science Behind <br />Property Valuation.
            </h1>
            <p className="text-slate-600 leading-relaxed text-base md:text-lg">
              HousePredict AI bridges the gap between raw real estate data and actionable 
              investment insights. By leveraging advanced machine learning architectures, 
              we transform complex market variables into accurate, reliable price predictions 
              that empower homeowners and institutional investors alike.
            </p>
          </div>

          {/* Stats blocks */}
          <div className="flex flex-col sm:flex-row gap-6 pt-4">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex-1">
              <span className="block text-4xl font-extrabold text-slate-950 tracking-tight">99.2%</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1 block">
                Model Accuracy
              </span>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex-1">
              <span className="block text-4xl font-extrabold text-slate-950 tracking-tight">50k+</span>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1 block">
                Records Analyzed
              </span>
            </div>
          </div>
        </div>

        {/* Right column: Main Image Showcase */}
        <div className="lg:col-span-6">
          <div className="relative bg-slate-900 rounded-3xl p-6 shadow-xl overflow-hidden aspect-[4/3] flex items-center justify-center border border-slate-800">
            <div className="w-full h-full rounded-2xl overflow-hidden relative group">
              <img 
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern luxury interior rendering"
                className="w-full h-full object-cover brightness-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6">
                <span className="text-white font-medium text-sm tracking-widest opacity-80">HOUSEPREDICT.AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* ========================================================================= */}
      {/* SECTION 2: PREDICTIVE PIPELINE WORKFLOW                                   */}
      {/* ========================================================================= */}
      <div>
        <h2 className="text-2xl md:text-3xl font-bold text-center text-slate-950 mb-10">
          Predictive Pipeline Workflow
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {pipelineSteps.map((step, index) => (
            <div 
              key={index}
              className={`flex flex-col items-center text-center p-5 rounded-2xl bg-white border shadow-sm transition-all duration-200 hover:-translate-y-1 ${
                step.highlight 
                  ? 'border-amber-400 ring-2 ring-amber-400/20' 
                  : 'border-slate-100'
              }`}
            >
              <div className={`p-3 rounded-2xl mb-4 ${step.highlight ? 'bg-amber-50' : 'bg-indigo-50'}`}>
                {step.icon}
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-[160px]">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SECTION 3: FEATURES & BIG DATA ENGINE (ADDED NEW)                        */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        
        {/* Core Predictive Features */}
        <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-8 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-950 mb-4">Core Predictive Features</h2>
            <p className="text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl mb-8">
              The model consumes a multidimensional dataset consisting of physical, demographic, and economic factors.
            </p>
            
            {/* Features Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
              <div className="flex items-center space-x-2 text-slate-700">
                <Ruler className="w-5 h-5 text-amber-500/70" />
                <span className="text-sm font-semibold">Total Sq Ft</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <BedDouble className="w-5 h-5 text-amber-500/70" />
                <span className="text-sm font-semibold">Bedroom Count</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <MapPin className="w-5 h-5 text-amber-500/70" />
                <span className="text-sm font-semibold">Proximity Score</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700">
                <TrendingUp className="w-5 h-5 text-amber-500/70" />
                <span className="text-sm font-semibold">Market Index</span>
              </div>
            </div>
          </div>

          {/* Card Footer Line */}
          <div className="border-t border-slate-100 pt-5 mt-auto flex justify-between items-center">
            <span className="text-xs italic font-medium text-slate-400">
              Data updated daily from 12+ MLS sources.
            </span>
            <CheckCircle2 className="w-5 h-5 text-slate-950 fill-slate-950 stroke-white" />
          </div>
        </div>

        {/* Big Data Engine Box */}
        <div className="lg:col-span-4 bg-[#0d1527] text-white rounded-3xl p-8 shadow-md flex flex-col items-center justify-center text-center border border-slate-900">
          <div className="bg-amber-50/10 p-4 rounded-2xl mb-5">
            <Database className="w-7 h-7 text-amber-200" />
          </div>
          <h3 className="text-xl font-bold text-white mb-3">Big Data Engine</h3>
          <p className="text-slate-400 text-xs md:text-sm leading-relaxed max-w-xs">
            Processing massive transactional histories to identify subtle micro-market trends often missed by human appraisal.
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* SECTION 4: ENGINEERED WITH PRECISION (ADDED NEW)                        */}
      {/* ========================================================================= */}
      <div className="pt-8">
        <h2 className="text-3xl font-bold text-center text-slate-950 mb-10">
          Engineered with Precision
        </h2>

        {/* Tech Badges Stack */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {techStack.map((tech, index) => (
            <div 
              key={index} 
              className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              {/* Box Icon Container */}
              <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-xs text-slate-500 mb-4">
                {tech.short ? tech.short : tech.icon}
              </div>
              <span className="text-xs font-bold text-slate-800 tracking-wide">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default HousePredictFullDashboard;
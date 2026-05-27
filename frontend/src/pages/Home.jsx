import React from 'react';
import { 
  ArrowUpRight, 
  TrendingUp, 
  Sparkles, 
  Rocket, 
  MapPin, 
  BarChart3, 
  LayoutDashboard,
  Menu,
  X,
  Building2,
  Globe,
  Share2
} from 'lucide-react';

export default function HomePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans antialiased selection:bg-indigo-500 selection:text-white">
      


      {/* HERO SECTION */}
      <section className="flex items-center justify-center px-6 py-16 md:px-12 lg:px-24 max-w-7xl mx-auto">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          <div className="space-y-6 max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-[#EEF2FF] border border-[#E0E7FF] text-[#6366F1] px-3 py-1 rounded-full text-xs font-semibold tracking-wide shadow-sm">
              <Sparkles className="w-3 h-3 fill-current" />
              AI-Powered Analysis
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-[#0F172A] leading-[1.15]">
              Predict House <br />
              <span className="text-[#8B9BB4]">Prices</span> with AI
            </h1>

            <p className="text-[#64748B] text-base sm:text-lg leading-relaxed font-normal">
              Estimate property prices instantly using machine learning and real estate data. 
              Our visionary models provide informed confidence for your next investment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="inline-flex items-center justify-center gap-2 bg-[#0B132B] hover:bg-[#1C2541] text-white px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 shadow-md group">
                Predict Now
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <a href="#performance" className="inline-flex items-center justify-center border-2 border-[#0B132B] bg-white text-[#0B132B] hover:bg-slate-50 px-6 py-3.5 rounded-xl font-semibold transition-all duration-200">
                View Model Performance
              </a>
            </div>
          </div>

          <div className="relative w-full aspect-[4/3] sm:aspect-square lg:aspect-[1.1/1] max-w-2xl mx-auto">
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/80">
              <img 
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80" 
                alt="Modern villa architecture" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute bottom-6 left-6 sm:-left-8 bg-white border border-slate-100 p-4 rounded-2xl shadow-xl shadow-slate-900/10 flex items-center gap-4">
              <div className="bg-[#FFEEDB] p-3 rounded-xl flex items-center justify-center text-[#F59E0B]">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium tracking-wide">AI Accuracy</p>
                <p className="text-xl font-bold text-slate-800">98.4%</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* FEATURES GRID */}
      <section id="features" className="px-6 py-16 md:px-12 lg:px-24 max-w-7xl mx-auto space-y-12 scroll-mt-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
            Smarter Data, Better Decisions
          </h2>
          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Leveraging deep neural networks to decode complex real estate patterns for professionals and homeowners alike.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="bg-[#0B132B] text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <Rocket className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">AI-Based Price Prediction</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">Our algorithms analyze thousands of variables to deliver precise valuations in seconds.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="bg-[#0B132B] text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Location-Based Insights</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">Deep neighborhood analysis including school ratings, crime stats, and future development.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="bg-[#0B132B] text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <BarChart3 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Accurate Market Estimation</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">Real-time market tracking ensures your predictions reflect current economic shifts.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
            <div className="bg-[#0B132B] text-white w-12 h-12 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-[#0F172A]">Clean ML Dashboard</h3>
            <p className="text-[#64748B] text-sm leading-relaxed">View complex data through beautifully simplified visualizations and interactive charts.</p>
          </div>
        </div>
      </section>

      {/* STEP WORKFLOW SECTION */}
      <section id="workflow" className="px-6 py-16 md:px-12 lg:px-24 max-w-7xl mx-auto scroll-mt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-8">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Your Path to Intelligent Valuation
            </h2>
            
            <div className="space-y-6">
              <div className="flex gap-4 items-start">
                <div className="bg-[#0B132B] text-white min-w-[36px] h-9 rounded-full flex items-center justify-center font-bold text-sm">1</div>
                <div className="space-y-1">
                  <h4 className="font-bold text-[#0F172A] text-lg">Enter Property Details</h4>
                  <p className="text-[#64748B] text-sm leading-relaxed">Provide the address, square footage, amenities, and condition of the property.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-[#0B132B] text-white min-w-[36px] h-9 rounded-full flex items-center justify-center font-bold text-sm">2</div>
                <div className="space-y-1">
                  <h4 className="font-bold text-[#0F172A] text-lg">ML Model Predicts Price</h4>
                  <p className="text-[#64748B] text-sm leading-relaxed">Our neural network processes the data against millions of comparative sales records.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="bg-[#0B132B] text-white min-w-[36px] h-9 rounded-full flex items-center justify-center font-bold text-sm">3</div>
                <div className="space-y-1">
                  <h4 className="font-bold text-[#0F172A] text-lg">View Estimated Price</h4>
                  <p className="text-[#64748B] text-sm leading-relaxed">Get a comprehensive report with price ranges, confidence scores, and market trends.</p>
                </div>
              </div>
            </div>
          </div>

          {/* ENGINE CONSOLE */}
          <div id="performance" className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-xl space-y-6 scroll-mt-24">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <span className="text-xs font-mono font-bold tracking-wider text-slate-500 uppercase">PREDICTION_ENGINE_v4.2</span>
              <span className="bg-[#FCD34D] text-[#78350F] text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">LIVE PROCESSING</span>
            </div>

            <div className="space-y-3">
              <div className="bg-slate-100/80 h-10 w-full rounded-lg animate-pulse" />
              <div className="bg-slate-100/80 h-8 w-2/3 rounded-lg animate-pulse" />
            </div>

            <div className="bg-[#0B132B] text-white py-6 px-8 rounded-xl flex items-center justify-center border border-slate-800 shadow-inner">
              <span className="text-2xl sm:text-3xl font-bold tracking-wide font-mono">₹10,000,000</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="bg-slate-100/80 h-10 rounded-lg animate-pulse" />
              <div className="bg-slate-100/80 h-10 rounded-lg animate-pulse" />
              <div className="bg-slate-100/80 h-10 rounded-lg animate-pulse" />
            </div>
          </div>

        </div>
      </section>



    </div>
  );
}
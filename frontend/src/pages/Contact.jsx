import React from 'react';

import {
  Mail,
  Code2,
  BarChart3,
  Rocket,
  MessageSquare,
  Bug,
  Share2,
  Globe,
} from 'lucide-react';

export default function ContactDeveloper() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] py-16 px-4 font-sans text-[#333333]">

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center mb-12">

        <span className="text-xs font-bold tracking-widest text-[#b89266] uppercase block mb-2">
          Get In Touch
        </span>

        <h1 className="text-4xl font-extrabold text-[#0f172a] mb-4">
          Contact the Developer
        </h1>

        <p className="text-gray-600 max-w-xl mx-auto text-sm leading-relaxed">
          Have questions about the HousePredict AI algorithm or looking to
          collaborate on high-stakes financial data projects? Let's connect.
        </p>

      </div>

      {/* Main Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden md:flex mb-6">

        {/* Left Side */}
        <div className="bg-[#fcfcfd] p-8 md:w-1/3 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-gray-100">

          <div className="relative w-28 h-28 rounded-full overflow-hidden border-2 border-gray-100 mb-4">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
              alt="Developer"
              className="w-full h-full object-cover"
            />
          </div>

          <h2 className="text-xl font-bold text-[#0f172a]">
            Alex Chen
          </h2>

          <p className="text-xs font-semibold text-gray-500 mb-6">
            Full-Stack AI Engineer
          </p>

          {/* Contact Links */}
          <div className="w-full space-y-3">

            <a
              href="mailto:alex.chen@housepredict.ai"
              className="flex items-center space-x-3 p-2.5 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition text-xs font-medium text-gray-700"
            >
              <Mail size={16} className="text-gray-500 shrink-0" />

              <span className="truncate">
                alex.chen@housepredict.ai
              </span>
            </a>

            <a
              href="https://github.com/alexchen-dev"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-3 p-2.5 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition text-xs font-medium text-gray-700"
            >
              <Globe size={16} className="text-gray-500 shrink-0" />

              <span className="truncate">
                github.com/alexchen-dev
              </span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-3 p-2.5 bg-white border border-gray-200 rounded-xl hover:shadow-sm transition text-xs font-medium text-gray-700"
            >
              <Globe size={16} className="text-gray-500 shrink-0" />

              <span className="truncate">
                linkedin.com/in/alexchen
              </span>
            </a>

          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 md:w-2/3 flex flex-col justify-between">

          <div>

            <div className="flex items-center space-x-2 mb-3">

              <div className="h-[1px] w-6 bg-[#b89266]"></div>

              <span className="text-[10px] font-bold tracking-wider text-[#b89266] uppercase">
                Professional Bio
              </span>

            </div>

            <p className="text-sm text-gray-600 leading-relaxed mb-6">
              Passionate about the intersection of real estate and predictive
              analytics. I built HousePredict AI to empower modern investors
              with machine learning tools.
            </p>

            {/* Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">

              <div className="bg-[#f4f5f7] p-4 rounded-xl">

                <div className="flex items-center space-x-2 text-[#0f172a] mb-2">
                  <Code2 size={16} />

                  <h3 className="text-sm font-bold">
                    Tech Stack
                  </h3>
                </div>

                <p className="text-xs text-gray-500 leading-normal">
                  React, Tailwind, Flask, Scikit-learn, AWS
                </p>

              </div>

              <div className="bg-[#f4f5f7] p-4 rounded-xl">

                <div className="flex items-center space-x-2 text-[#0f172a] mb-2">
                  <BarChart3 size={16} />

                  <h3 className="text-sm font-bold">
                    ML Expertise
                  </h3>
                </div>

                <p className="text-xs text-gray-500 leading-normal">
                  Regression models, Time-series, Geo-spatial data
                </p>

              </div>

            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">

            <button className="flex-1 bg-[#0f172a] hover:bg-slate-800 text-white font-medium text-sm py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition shadow-sm">

              <Rocket size={16} />

              <span>
                Explore Live Project
              </span>

            </button>

            <button className="flex-1 bg-white hover:bg-gray-50 text-[#0f172a] font-medium text-sm py-3 px-4 rounded-xl border border-gray-300 flex items-center justify-center space-x-2 transition shadow-sm">

              <Globe size={16} />

              <span>
                GitHub Repository
              </span>

            </button>

          </div>
        </div>
      </div>

      {/* Bottom Cards */}
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Card 1 */}
        <div className="bg-white p-5 border border-gray-100 rounded-2xl shadow-sm">

          <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 mb-4">
            <MessageSquare size={16} />
          </div>

          <h4 className="text-sm font-bold text-[#0f172a] mb-1">
            Consultation
          </h4>

          <p className="text-xs text-gray-500 leading-normal">
            Schedule a 15-minute sync regarding AI integrations.
          </p>

        </div>

        {/* Card 2 */}
        <div className="bg-white p-5 border border-gray-100 rounded-2xl shadow-sm">

          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4">
            <Bug size={16} />
          </div>

          <h4 className="text-sm font-bold text-[#0f172a] mb-1">
            Issue Tracking
          </h4>

          <p className="text-xs text-gray-500 leading-normal">
            Report bugs or request specific prediction features.
          </p>

        </div>

        {/* Card 3 */}
        <div className="bg-white p-5 border border-gray-100 rounded-2xl shadow-sm">

          <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600 mb-4">
            <Share2 size={16} />
          </div>

          <h4 className="text-sm font-bold text-[#0f172a] mb-1">
            Press & Media
          </h4>

          <p className="text-xs text-gray-500 leading-normal">
            Resources for publications featuring HousePredict.
          </p>

        </div>

      </div>
    </div>
  );
}
import React, { useState } from 'react';

import {
  MapPin,
  Maximize2,
  BedDouble,
  Bath,
  Layers,
  SquareParking,
  Armchair,
  CalendarDays,
  TrendingUp,
  Sparkles
} from 'lucide-react';

// ==========================================
// LOCALITY OPTIONS
// ==========================================

const localityOptions = {

  Mumbai: [

    "South Mumbai",
    "Bandra",
    "Andheri",
    "Powai",
    "Navi Mumbai",
    "Thane",
    "Borivali",
    "Goregaon",
    "Dadar",
    "Chembur",

    // NEW AREAS

    "Malad",
    "Kandivali",
    "Mulund",
    "Vikhroli",
    "Kurla",
    "Santacruz",
    "Juhu",
    "Lower Parel",
    "Worli",
    "Byculla",
    "Colaba",
    "Matunga",
    "Bhandup",
    "Airoli",
    "Panvel"
  ]
};

export default function PropertyPredictor() {

  // ==========================================
  // FORM STATE
  // ==========================================

  const [formData, setFormData] = useState({

    city: '',
    locality: '',
    area: '',
    bedrooms: '2',
    bathrooms: '2',
    balcony: '0',
    parking: 'No Parking',
    furnishing: 'Unfurnished',
    age: ''
  });

  // ==========================================
  // RESULT STATE
  // ==========================================

  const [result, setResult] = useState({

    estimatedPrice: '₹0',

    range: 'Waiting for prediction',

    avgPerSqft: '₹0/sqft',

    confidence: 87,

    marketContext:
      'Fill property details and click Predict Price.'
  });

  // ==========================================
  // HANDLE INPUT CHANGE
  // ==========================================

  const handleInputChange = (e) => {

    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // ==========================================
  // HANDLE SUBMIT
  // ==========================================

  const handleSubmit = async (e) => {

    e.preventDefault();

    // VALIDATION

    if (
      !formData.city ||
      !formData.locality ||
      Number(formData.area) <= 0 ||
      Number(formData.bedrooms) <= 0 ||
      Number(formData.bathrooms) <= 0 ||
      Number(formData.age) < 0
    ) {

      alert(
        'Please enter valid property details.'
      );

      return;
    }

    try {

      const response = await fetch(
        'http://127.0.0.1:5000/predict',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json'
          },

          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();

      console.log(data);

      setResult({

        estimatedPrice:
          `₹${Number(
            data.predicted_price
          ).toLocaleString('en-IN')}`,

        range: 'AI Generated Estimate',

        avgPerSqft:
          `₹${Math.round(
            data.predicted_price / formData.area
          ).toLocaleString('en-IN')} / sqft`,

        confidence: 91,

        marketContext:
          `Predicted using trained Random Forest model for ${formData.locality}, Mumbai.`
      });

    } catch (error) {

      console.error(error);

      alert(
        'Prediction Failed. Make sure Flask backend is running.'
      );
    }
  };

  return (

    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 font-sans">

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">

          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Property Price Prediction
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Predict Mumbai property prices using AI-powered machine learning.
          </p>

        </div>

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">

          {/* FORM SECTION */}

          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                {/* CITY */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <MapPin
                      size={14}
                      className="text-gray-500"
                    />

                    City

                  </label>

                  <select
                    name="city"
                    value={formData.city}
                    onChange={(e) => {

                      setFormData({
                        ...formData,
                        city: e.target.value,
                        locality: ''
                      });
                    }}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  >

                    <option value="">
                      Select city
                    </option>

                    <option value="Mumbai">
                      Mumbai
                    </option>

                  </select>

                </div>

                {/* LOCALITY */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <MapPin
                      size={14}
                      className="text-gray-500"
                    />

                    Locality

                  </label>

                  <select
                    name="locality"
                    value={formData.locality}
                    onChange={handleInputChange}
                    required
                    disabled={!formData.city}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800 disabled:bg-gray-100 disabled:cursor-not-allowed"
                  >

                    <option value="">
                      {formData.city
                        ? 'Select locality'
                        : 'Select city first'}
                    </option>

                    {formData.city &&
                      localityOptions[
                        formData.city
                      ]?.map((locality) => (

                        <option
                          key={locality}
                          value={locality}
                        >
                          {locality}
                        </option>

                      ))}

                  </select>

                </div>

                {/* AREA */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <Maximize2
                      size={14}
                      className="text-gray-500"
                    />

                    Area (sqft)

                  </label>

                  <input
                    type="number"
                    min="200"
                    max="10000"
                    name="area"
                    placeholder="e.g. 1200"
                    value={formData.area}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  />

                </div>

                {/* BEDROOMS */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <BedDouble
                      size={14}
                      className="text-gray-500"
                    />

                    Bedrooms

                  </label>

                  <input
                    type="number"
                    min="1"
                    max="10"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  />

                </div>

                {/* BATHROOMS */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <Bath
                      size={14}
                      className="text-gray-500"
                    />

                    Bathrooms

                  </label>

                  <input
                    type="number"
                    min="1"
                    max="10"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  />

                </div>

                {/* BALCONY */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <Layers
                      size={14}
                      className="text-gray-500"
                    />

                    Balcony

                  </label>

                  <select
                    name="balcony"
                    value={formData.balcony}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  >

                    <option value="0">0</option>
                    <option value="1">1</option>
                    <option value="2">2+</option>

                  </select>

                </div>

                {/* PARKING */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <SquareParking
                      size={14}
                      className="text-gray-500"
                    />

                    Parking

                  </label>

                  <select
                    name="parking"
                    value={formData.parking}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  >

                    <option value="No Parking">
                      No Parking
                    </option>

                    <option value="1 Slot">
                      1 Covered Slot
                    </option>

                    <option value="2 Slots">
                      2 Covered Slots
                    </option>

                  </select>

                </div>

                {/* FURNISHING */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <Armchair
                      size={14}
                      className="text-gray-500"
                    />

                    Furnishing Status

                  </label>

                  <select
                    name="furnishing"
                    value={formData.furnishing}
                    onChange={handleInputChange}
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  >

                    <option value="Unfurnished">
                      Unfurnished
                    </option>

                    <option value="Semi-Furnished">
                      Semi-Furnished
                    </option>

                    <option value="Fully Furnished">
                      Fully Furnished
                    </option>

                  </select>

                </div>

                {/* PROPERTY AGE */}

                <div>

                  <label className="flex items-center text-xs font-semibold text-gray-600 mb-1.5 gap-1.5">

                    <CalendarDays
                      size={14}
                      className="text-gray-500"
                    />

                    Property Age (Years)

                  </label>

                  <input
                    type="number"
                    min="0"
                    max="80"
                    name="age"
                    placeholder="e.g. 5"
                    value={formData.age}
                    onChange={handleInputChange}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-slate-800"
                  />

                </div>

              </div>

              {/* SUBMIT BUTTON */}

              <div className="flex justify-end pt-4">

                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-[#111827] hover:bg-slate-800 text-white font-medium text-sm px-6 py-3 rounded-xl transition duration-200 shadow-sm"
                >

                  <Sparkles size={16} />

                  Predict Price

                </button>

              </div>

            </form>

          </div>

          {/* RESULT SECTION */}

          <div className="space-y-6">

            {/* AI RESULT CARD */}

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative overflow-hidden">

              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>

              <div className="flex items-center gap-2 text-[11px] font-bold text-gray-700 tracking-wider uppercase mb-4">

                <div className="border border-gray-400 rounded-full p-0.5">

                  <Sparkles
                    size={10}
                    className="text-gray-700 fill-current"
                  />

                </div>

                AI Analysis Result

              </div>

              <div className="mb-5">

                <p className="text-xs text-gray-400 font-medium">
                  Estimated Price
                </p>

                <p className="text-4xl font-extrabold text-gray-900 tracking-tight mt-1">
                  {result.estimatedPrice}
                </p>

              </div>

              <hr className="border-gray-100 my-4" />

              <div className="grid grid-cols-2 gap-4 mb-6">

                <div>

                  <p className="text-xs text-gray-400 font-medium">
                    Price Range
                  </p>

                  <p className="text-sm font-bold text-gray-800 mt-0.5">
                    {result.range}
                  </p>

                </div>

                <div>

                  <p className="text-xs text-gray-400 font-medium">
                    Avg per Sqft
                  </p>

                  <p className="text-sm font-bold text-gray-800 mt-0.5">
                    {result.avgPerSqft}
                  </p>

                </div>

              </div>

              {/* CONFIDENCE */}

              <div className="bg-gray-50 rounded-xl p-3.5 flex items-center gap-4">

                <div className="bg-[#111827] text-white p-2 rounded-lg">

                  <TrendingUp size={18} />

                </div>

                <div className="flex-1">

                  <div className="flex justify-between items-center mb-1">

                    <span className="text-xs font-semibold text-gray-700">
                      Confidence Score
                    </span>

                    <span className="text-xs font-bold text-gray-900">
                      {result.confidence}%
                    </span>

                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">

                    <div
                      className="bg-amber-400 h-2 rounded-full transition-all duration-500"
                      style={{
                        width: `${result.confidence}%`
                      }}
                    ></div>

                  </div>

                </div>

              </div>

            </div>

            {/* MARKET CONTEXT */}

            <div className="bg-[#111827] text-white rounded-2xl p-6 shadow-sm overflow-hidden flex flex-col justify-between min-h-[260px]">

              <div>

                <h3 className="text-base font-semibold text-gray-100">
                  Market Context
                </h3>

                <p className="text-xs text-gray-400 leading-relaxed mt-2.5">
                  {result.marketContext}
                </p>

              </div>

              <div className="mt-5 -mx-6 -mb-6 rounded-b-2xl overflow-hidden h-32 relative">

                <img
                  src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=600&q=80"
                  alt="Modern Residential Property"
                  className="w-full h-full object-cover opacity-80"
                />

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
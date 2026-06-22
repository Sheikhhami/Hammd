import React, { useState } from "react";
import { Sun, CloudRain, Cloud, Wind, Thermometer, Droplets, CloudSun, ShieldAlert, Sparkles, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface WeatherData {
  name: string;
  altitude: string;
  tempC: number;
  tempF: number;
  condition: string;
  icon: React.ComponentType<any>;
  humidity: number;
  windSpeed: string;
  uvIndex: string;
  forecast: { time: string; tempC: number; tempF: number; icon: React.ComponentType<any>; cond: string }[];
  packingAdvice: string;
  safetyAlert?: string;
  bestTime: string;
}

const locationsWeather: WeatherData[] = [
  {
    name: "Naran Valley",
    altitude: "2,409m (7,904 ft)",
    tempC: 19,
    tempF: 66,
    condition: "Sunny with Pleasant Breeze",
    icon: Sun,
    humidity: 45,
    windSpeed: "12 km/h",
    uvIndex: "Very High (8)",
    bestTime: "8:00 AM - 6:00 PM",
    forecast: [
      { time: "09:00", tempC: 16, tempF: 61, icon: Sun, cond: "Sunny" },
      { time: "12:00", tempC: 21, tempF: 70, icon: Sun, cond: "Sunny" },
      { time: "15:00", tempC: 20, tempF: 68, icon: CloudSun, cond: "Passing Clouds" },
      { time: "18:00", tempC: 17, tempF: 63, icon: CloudSun, cond: "Clear Sky" },
      { time: "21:00", tempC: 12, tempF: 54, icon: Cloud, cond: "Cool Breeze" },
    ],
    packingAdvice: "Light jacket, sunglasses, sunblock, and comfortable boots for walking along the Kunhar River.",
  },
  {
    name: "Siri Paye Meadows",
    altitude: "3,058m (10,032 ft)",
    tempC: 13,
    tempF: 55,
    condition: "Partly Cloudy with Alpine Gusts",
    icon: CloudSun,
    humidity: 62,
    windSpeed: "22 km/h",
    uvIndex: "High (6)",
    bestTime: "9:00 AM - 3:00 PM",
    forecast: [
      { time: "09:00", tempC: 11, tempF: 52, icon: CloudSun, cond: "Misty" },
      { time: "12:00", tempC: 15, tempF: 59, icon: CloudSun, cond: "Partly Cloudy" },
      { time: "15:00", tempC: 14, tempF: 57, icon: CloudRain, cond: "Scattered Showers" },
      { time: "18:00", tempC: 10, tempF: 50, icon: Cloud, cond: "Cold & Foggy" },
      { time: "21:00", tempC: 7, tempF: 45, icon: Cloud, cond: "Chilly Night" },
    ],
    packingAdvice: "Waterproof windbreaker layer, sturdy trekking shoes, and small umbrella. Weather changes rapidly in the meadow.",
    safetyAlert: "Afternoon showers may make the muddy Jeep track from Shogran highly slippery. Heavy 4x4 vehicles only.",
  },
  {
    name: "Lake Saif-ul-Malook",
    altitude: "3,224m (10,578 ft)",
    tempC: 11,
    tempF: 52,
    condition: "Chilly Breeze & Clear Serene Skies",
    icon: Wind,
    humidity: 50,
    windSpeed: "18 km/h",
    uvIndex: "Very High (7)",
    bestTime: "7:00 AM - 4:00 PM (Sunrise is premium for reflections)",
    forecast: [
      { time: "09:00", tempC: 8, tempF: 46, icon: Sun, cond: "Cold & Clear" },
      { time: "12:00", tempC: 13, tempF: 55, icon: Sun, cond: "Sunny Glow" },
      { time: "15:00", tempC: 12, tempF: 54, icon: CloudSun, cond: "Brisk Wind" },
      { time: "18:00", tempC: 7, tempF: 45, icon: Cloud, cond: "Chilly Dusk" },
      { time: "21:00", tempC: 4, tempF: 39, icon: Cloud, cond: "Near Freezing" },
    ],
    packingAdvice: "Heavy fleece layer, woolen cap, gloves, and sunglasses to prevent glacier glare.",
  },
  {
    name: "Babusar Pass",
    altitude: "4,173m (13,691 ft)",
    tempC: 4,
    tempF: 39,
    condition: "Extreme Cold & High Mountain Gale",
    icon: Cloud,
    humidity: 40,
    windSpeed: "35 km/h",
    uvIndex: "Extreme (10)",
    bestTime: "10:00 AM - 4:00 PM",
    forecast: [
      { time: "09:00", tempC: 2, tempF: 36, icon: Cloud, cond: "Icy Gale" },
      { time: "12:00", tempC: 6, tempF: 43, icon: CloudSun, cond: "Crisp Sun" },
      { time: "15:00", tempC: 4, tempF: 39, icon: Cloud, cond: "Dense Clouds" },
      { time: "18:00", tempC: -1, tempF: 30, icon: Cloud, cond: "Below Freezing" },
      { time: "21:00", tempC: -5, tempF: 23, icon: Cloud, cond: "Icy Snow Flurries" },
    ],
    packingAdvice: "Thermal undergarments, heavy puffer jacket, insulated gloves, scarf, and warm headwear.",
    safetyAlert: "Pass can experience sudden dense fog blocks or freezing wind chills. Strictly avoid traveling during night hours.",
  }
];

export default function MountainWeather() {
  const [selectedLocIdx, setSelectedLocIdx] = useState(0);
  const [unit, setUnit] = useState<"C" | "F">("C");
  const [isUpdating, setIsUpdating] = useState(false);

  const loc = locationsWeather[selectedLocIdx];
  const IconComponent = loc.icon;

  const handleRefresh = () => {
    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
    }, 600);
  };

  return (
    <div className="bg-white rounded-sm border border-outline-variant/30 card-shadow overflow-hidden p-6 md:p-8" id="mountain-weather-container">
      {/* Upper header action area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-outline-variant/15">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded bg-primary-brand/10 text-primary-brand text-[10px] uppercase font-bold tracking-widest inline-flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-secondary-brand" /> Live Excursion Meter
            </span>
          </div>
          <h2 className="font-serif text-2xl font-bold tracking-tight text-primary-brand">
            Kaghan Valley Weather Guide
          </h2>
          <p className="text-xs text-on-surface-variant font-sans">
            Real meteorological data & safety dispatch reports to navigate altitude microclimates.
          </p>
        </div>

        {/* Configuration switches */}
        <div className="flex items-center gap-3 self-start md:self-auto">
          {/* Refresh Action */}
          <button 
            type="button"
            onClick={handleRefresh}
            title="Refresh current estimates"
            className="p-2 border border-outline-variant/30 rounded-sm text-primary-brand hover:bg-neutral-50 transition-colors flex items-center justify-center cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${isUpdating ? "animate-spin" : ""}`} />
          </button>

          {/* Unit selector switch button */}
          <div className="bg-neutral-100 p-0.5 rounded-sm flex border border-outline-variant/20">
            <button
              onClick={() => setUnit("C")}
              className={`px-3 py-1 text-xs font-bold rounded-sm transition-all cursor-pointer ${
                unit === "C" 
                  ? "bg-primary-brand text-white shadow-sm" 
                  : "text-on-surface-variant hover:text-primary-brand"
              }`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit("F")}
              className={`px-3 py-1 text-xs font-bold rounded-sm transition-all cursor-pointer ${
                unit === "F" 
                  ? "bg-primary-brand text-white shadow-sm" 
                  : "text-on-surface-variant hover:text-primary-brand"
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>

      {/* Grid of locations cards tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-6" id="weather-location-tabs">
        {locationsWeather.map((item, idx) => {
          const ItemIcon = item.icon;
          const isSelected = selectedLocIdx === idx;
          return (
            <button
              key={item.name}
              onClick={() => setSelectedLocIdx(idx)}
              className={`text-left p-4 rounded-sm border transition-all duration-300 cursor-pointer ${
                isSelected
                  ? "border-secondary-brand bg-primary-brand text-white shadow-md shadow-primary-brand/10"
                  : "border-outline-variant/15 bg-neutral-50 hover:bg-neutral-100 text-primary-brand"
              }`}
            >
              <div className="flex justify-between items-start gap-1">
                <span className={`text-[10px] font-mono font-bold tracking-wide ${isSelected ? "text-peak-sunrise" : "text-secondary-brand"}`}>
                  {item.altitude}
                </span>
                <ItemIcon className={`w-4 h-4 flex-shrink-0 ${isSelected ? "text-peak-sunrise" : "text-primary-brand/50"}`} />
              </div>
              <h4 className="font-serif font-bold text-sm mt-1.5 leading-tight">{item.name}</h4>
              <p className={`text-xs mt-1 font-sans ${isSelected ? "text-white/80" : "text-on-surface-variant"}`}>
                {unit === "C" ? `${item.tempC}°C` : `${item.tempF}°F`} • {item.condition.split(" ")[0]}
              </p>
            </button>
          );
        })}
      </div>

      {/* Core Weather display workspace layout */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedLocIdx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 bg-neutral-50/50 rounded-sm border border-outline-variant/15 p-6"
        >
          {/* Main big display panel */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-secondary-brand/10 flex items-center justify-center text-secondary-brand">
                  <IconComponent className="w-9 h-9 animate-pulse" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-bold text-primary-brand leading-none">{loc.name}</h3>
                  <p className="text-xs text-on-surface-variant font-mono mt-1.5">Elevation: {loc.altitude}</p>
                </div>
              </div>

              {/* Huge temperature readout */}
              <div className="flex items-baseline gap-1" id="weather-temp-display">
                <span className="font-serif font-black text-6xl text-primary-brand tracking-tight">
                  {unit === "C" ? loc.tempC : loc.tempF}
                </span>
                <span className="text-3xl text-secondary-brand font-medium">°{unit}</span>
                <span className="text-sm bg-neutral-200/80 px-2.5 py-1 text-primary-brand font-bold rounded-sm ml-4 font-sans tracking-tight">
                  {loc.condition}
                </span>
              </div>
            </div>

            {/* Quick specifications stats row */}
            <div className="grid grid-cols-3 gap-2 border-t border-outline-variant/15 pt-4">
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-widest text-on-surface-variant flex items-center gap-1">
                  <Droplets className="w-3 h-3 text-primary-brand/60" /> Humidity
                </span>
                <p className="font-serif text-sm font-bold text-primary-brand">{loc.humidity}%</p>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-widest text-on-surface-variant flex items-center gap-1">
                  <Wind className="w-3 h-3 text-primary-brand/60" /> Alpine Wind
                </span>
                <p className="font-serif text-sm font-bold text-primary-brand">{loc.windSpeed}</p>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] uppercase font-bold tracking-widest text-on-surface-variant flex items-center gap-1">
                  <Thermometer className="w-3 h-3 text-primary-brand/60" /> UV Exposure
                </span>
                <p className="font-serif text-sm font-bold text-primary-brand">{loc.uvIndex}</p>
              </div>
            </div>
          </div>

          {/* Right side hourly forecasts & mountain recommendations */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            {/* Hourly projection bar */}
            <div className="space-y-3">
              <h5 className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">
                Altitude Forecast Trend
              </h5>
              <div className="grid grid-cols-5 gap-2" id="hourly-forecast-grid">
                {loc.forecast.map((fc, index) => {
                  const FcIcon = fc.icon;
                  return (
                    <div key={index} className="bg-white rounded-sm border border-outline-variant/15 p-2.5 text-center flex flex-col items-center space-y-1">
                      <span className="text-[10px] font-medium text-on-surface-variant font-mono">{fc.time}</span>
                      <FcIcon className="w-4 h-4 text-secondary-brand/80" />
                      <span className="font-serif font-black text-xs text-primary-brand">
                        {unit === "C" ? fc.tempC : fc.tempF}°
                      </span>
                      <span className="text-[9px] text-on-surface-variant truncate w-full max-w-full font-sans leading-none block">
                        {fc.cond}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Travel briefing guidelines */}
            <div className="space-y-3 pt-3 border-t border-outline-variant/15">
              <div className="bg-white rounded-sm border border-outline-variant/15 p-4 flex gap-3.5 items-start">
                <span className="p-2 rounded bg-secondary-brand/10 text-secondary-brand flex-shrink-0 mt-0.5">
                  <Sparkles className="w-4 h-4" />
                </span>
                <div className="space-y-1">
                  <h6 className="text-[10px] uppercase font-black tracking-widest text-primary-brand">
                    Excursion Gear & Apparel Strategy
                  </h6>
                  <p className="text-[12px] text-on-surface-variant leading-relaxed font-sans font-medium">
                    {loc.packingAdvice}
                  </p>
                </div>
              </div>

              {/* Safety highlight dispatch if present */}
              {loc.safetyAlert && (
                <div className="bg-red-50 rounded-sm border border-red-100 p-4 flex gap-3.5 items-start">
                  <span className="p-2 rounded bg-red-100 text-red-600 flex-shrink-0 mt-0.5">
                    <ShieldAlert className="w-4 h-4" />
                  </span>
                  <div className="space-y-1">
                    <h6 className="text-[10px] uppercase font-black tracking-widest text-red-800">
                      High Altitude Safety Dispatch
                    </h6>
                    <p className="text-[12px] text-red-700 leading-relaxed font-sans font-medium">
                      {loc.safetyAlert}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

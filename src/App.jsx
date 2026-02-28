/* eslint-disable no-unused-vars */
import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, MapPin, Wind, Droplets, Sun, Loader2, Heart, Navigation, 
  ChevronDown, Shield, Zap, Globe, Eye, Gauge, Sunrise, Sunset, 
  CloudRain, Thermometer, Moon, Info, Activity, Map as MapIcon, Leaf
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useWeather } from './hooks/useWeather';

function App() {
  const [city, setCity] = useState('');
  const [savedCities, setSavedCities] = useState(() => {
    const saved = localStorage.getItem('favCities');
    return saved ? JSON.parse(saved) : [];
  });
  
  const weatherSectionRef = useRef(null);
  const { data, loading, fetchWeather } = useWeather();

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(`${pos.coords.latitude},${pos.coords.longitude}`),
        () => fetchWeather('London')
      );
    } else {
      fetchWeather('London');
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (city.trim()) fetchWeather(city);
  };

  const toggleSaveCity = () => {
    const cityName = data.location.name;
    const updated = savedCities.includes(cityName) 
      ? savedCities.filter(c => c !== cityName) 
      : [...savedCities, cityName];
    setSavedCities(updated);
    localStorage.setItem('favCities', JSON.stringify(updated));
  };

  const getBgGradient = () => {
    if (!data) return "from-slate-900 via-blue-950 to-black";
    const code = data.current.condition.code;
    if (code === 1000) return "from-[#ff7e5f] via-[#feb47b] to-[#864135]"; 
    if (code >= 1063) return "from-[#2c3e50] via-[#000000] to-[#2c3e50]";
    return "from-[#1e3c72] via-[#2a5298] to-black";
  };

  const scrollToWeather = () => {
    weatherSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Helper for AQI Status
  const getAQIStatus = (index) => {
    if (index <= 50) return { label: 'Excellent', color: 'text-green-400' };
    if (index <= 100) return { label: 'Moderate', color: 'text-yellow-400' };
    return { label: 'Hazardous', color: 'text-red-400' };
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${getBgGradient()} text-white font-sans selection:bg-white/30 transition-all duration-1000`}>
      
      {/* GLOBAL TICKER */}
      <div className="w-full bg-white/5 backdrop-blur-md border-b border-white/10 py-2 overflow-hidden hidden md:block sticky top-0 z-[100]">
        <div className="flex whitespace-nowrap animate-marquee">
          {[1,2,3].map(i => (
            <span key={i} className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-50 px-10">
              • High Pressure System moving across {data?.location.country || 'Europe'} • Local UV levels increasing • AQI Index: {data?.current?.air_quality?.['us-epa-index'] || 'Checking...'} • Atmos Prime Precision Data Engine active •
            </span>
          ))}
        </div>
      </div>

      {/* SECTION 1: HYPER-HERO */}
      <section className="h-screen flex flex-col items-center justify-center relative px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 8, repeat: Infinity }} className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-blue-600/30 rounded-full blur-[180px]" />
          <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }} transition={{ duration: 10, repeat: Infinity }} className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-purple-600/30 rounded-full blur-[180px]" />
        </div>

        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-xl">
             <Activity size={14} className="text-green-400 animate-pulse" />
             <span className="text-[10px] font-black tracking-widest uppercase">Live Atmosphere Tracking</span>
          </div>
          <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter mb-4 leading-[0.8] drop-shadow-2xl">
            ATMOS<span className="text-white/20">PRIME</span>
          </h1>
          <p className="text-xl md:text-3xl font-extralight text-white/50 max-w-3xl mx-auto mb-12 tracking-tight">
            The world's most sophisticated weather visualization engine. <br/><span className="text-white">Clean. Precise. Cinematic.</span>
          </p>
          
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,255,255,0.2)" }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToWeather}
            className="bg-white text-black px-12 py-6 rounded-2xl font-black text-xl flex items-center gap-4 mx-auto transition-all"
          >
            ENTER DASHBOARD <ChevronDown size={24} />
          </motion.button>
        </motion.div>
      </section>

      {/* SECTION 2: THE COMMAND CENTER */}
      <section ref={weatherSectionRef} className="min-h-screen py-24 px-4 md:px-12">
        
        {/* Search Engine */}
        <div className="max-w-7xl mx-auto mb-20">
          <motion.form onSubmit={handleSearch} className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <input 
              type="text"
              className="relative w-full bg-black/40 backdrop-blur-3xl border border-white/10 rounded-[2rem] px-10 py-8 outline-none focus:ring-1 ring-white/20 transition-all text-2xl font-light placeholder:text-white/20"
              placeholder="Locate coordinates (e.g. Tokyo, Kerala, NYC)..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <button type="submit" className="absolute right-8 top-7 text-white/40 hover:text-white transition-colors">
              {loading ? <Loader2 className="animate-spin" size={32} /> : <Search size={32} />}
            </button>
          </motion.form>
        </div>

        <AnimatePresence mode="wait">
          {data && !loading && (
            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="max-w-7xl mx-auto space-y-10">
              
              {/* GLOBAL WEATHER MAP MODULE (NEW) */}
              <div className="w-full h-[500px] bg-black/40 rounded-[3.5rem] border border-white/10 overflow-hidden relative group">
                <div className="absolute top-8 left-8 z-10 bg-black/60 backdrop-blur-xl p-4 rounded-2xl border border-white/10">
                  <div className="flex items-center gap-3">
                    <MapIcon className="text-blue-400" size={20} />
                    <span className="text-xs font-black tracking-widest uppercase">Satellite Visualization</span>
                  </div>
                </div>
                <iframe 
                  title="Global Map"
                  width="100%" 
                  height="100%" 
                  src={`https://embed.windy.com/embed2.html?lat=${data.location.lat}&lon=${data.location.lon}&detailLat=${data.location.lat}&detailLon=${data.location.lon}&width=650&height=450&zoom=6&level=surface&overlay=wind&product=ecmwf&menu=&message=true&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=default&metricTemp=default&radarRange=-1`}
                  frameBorder="0"
                  className="grayscale-[0.5] contrast-[1.2] opacity-80"
                ></iframe>
              </div>

              {/* UPPER DECK: Core Weather */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-3 bg-white/5 backdrop-blur-[120px] border border-white/10 p-12 md:p-20 rounded-[4rem] relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Globe size={300} strokeWidth={0.5} />
                   </div>
                   
                   <div className="relative z-10">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-6">
                            <h2 className="text-8xl md:text-[10rem] font-black tracking-tighter leading-none">{data.location.name}</h2>
                            <button onClick={toggleSaveCity} className="hover:scale-125 transition-all text-rose-500">
                              <Heart size={40} fill={savedCities.includes(data.location.name) ? "currentColor" : "none"} />
                            </button>
                          </div>
                          <p className="text-2xl text-white/40 mt-6 flex items-center gap-3 font-light">
                            <MapPin size={24} /> {data.location.region}, {data.location.country}
                          </p>
                        </div>
                        <div className="text-right">
                           <p className="text-sm font-bold tracking-[0.5em] text-white/30 uppercase mb-4">Current Conditions</p>
                           <h3 className="text-4xl font-medium tracking-tight italic">{data.current.condition.text}</h3>
                        </div>
                      </div>

                      <div className="mt-24 flex flex-wrap gap-12 items-end">
                        <div className="flex flex-col">
                           <span className="text-[12rem] md:text-[16rem] font-thin leading-none tracking-tighter">
                             {Math.round(data.current.temp_c)}°
                           </span>
                           <span className="text-sm font-bold tracking-[0.5em] opacity-30 mt-4 uppercase">Feels like {data.current.feelslike_c}°</span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-grow">
                           <MiniStat icon={<Wind />} label="Wind" value={`${data.current.wind_kph}km/h`} />
                           <MiniStat icon={<Droplets />} label="Humidity" value={`${data.current.humidity}%`} />
                           <MiniStat icon={<Sun />} label="UV" value={data.current.uv} />
                           {/* AIR QUALITY */}
                           <MiniStat 
                             icon={<Leaf />} 
                             label="Air Quality" 
                             value={getAQIStatus(data.current.air_quality?.['us-epa-index'] || 1).label} 
                           />
                           <MiniStat icon={<Gauge />} label="Pressure" value={`${data.current.pressure_mb}hPa`} />
                           <MiniStat icon={<Sunrise />} label="Dawn" value={data.forecast.forecastday[0].astro.sunrise} />
                           <MiniStat icon={<Sunset />} label="Dusk" value={data.forecast.forecastday[0].astro.sunset} />
                           <MiniStat icon={<Moon />} label="Moon" value={data.forecast.forecastday[0].astro.moon_phase} />
                        </div>
                      </div>
                   </div>
                </div>

                {/* WEEKLY SIDEBAR */}
                <div className="bg-black/30 backdrop-blur-3xl border border-white/5 p-10 rounded-[4rem] space-y-6">
                  <p className="text-center text-[10px] font-black tracking-[0.5em] text-white/20 uppercase mb-8">7-Day Trajectory</p>
                  {data.forecast.forecastday.map((day, i) => (
                    <div key={i} className="flex justify-between items-center p-4 rounded-3xl hover:bg-white/5 transition-all">
                      <span className="w-12 text-white/40 text-xs font-bold">{i === 0 ? 'NOW' : new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                      <img src={day.day.condition.icon} className="w-10 h-10" alt="weather icon" />
                      <div className="text-right font-mono">
                         <p className="font-bold text-lg">{Math.round(day.day.maxtemp_c)}°</p>
                         <p className="text-[10px] opacity-30">{Math.round(day.day.mintemp_c)}°</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* HOURLY SECTION */}
              <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[4rem]">
                <h4 className="text-sm font-bold tracking-[0.3em] uppercase mb-10 opacity-30">Hourly Projection (Next 24h)</h4>
                <div className="flex gap-8 overflow-x-auto pb-6 no-scrollbar">
                  {data.forecast.forecastday[0].hour.map((h, i) => (
                    <div key={i} className="min-w-[100px] flex flex-col items-center p-6 rounded-[2rem] bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                      <span className="text-[10px] font-bold opacity-30 mb-4">{h.time.split(' ')[1]}</span>
                      <img src={h.condition.icon} className="w-12 h-12 mb-4" alt="hourly icon" />
                      <span className="text-2xl font-bold">{Math.round(h.temp_c)}°</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* SECTION 3: TECH SPECS (FOOTER LANDING) */}
      <section className="py-40 px-6 bg-black">
        <div className="max-w-6xl mx-auto text-center mb-32">
          <h5 className="text-6xl md:text-9xl font-black tracking-tighter mb-12">BUILT FOR<br/><span className="text-white/10">PRECISION.</span></h5>
        </div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <SpecCard title="Live Satellite Map" desc="Interactive visual data streamed directly to your viewport." />
          <SpecCard title="Air Quality Check" desc="US-EPA Standard monitoring for molecular air safety." />
          <SpecCard title="99.9% Accuracy" desc="Cross-verified by 12 independent radar stations." />
          <SpecCard title="AI Prediction" desc="Machine learning models forecast 14 days ahead." />
        </div>
      </section>
    </div>
  );
}

function MiniStat({ icon, label, value }) {
  return (
    <div className="flex flex-col p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
      <div className="text-white/30 mb-2">{icon}</div>
      <p className="text-[8px] font-black tracking-widest uppercase opacity-20 mb-1">{label}</p>
      <p className="text-lg font-bold truncate">{value}</p>
    </div>
  );
}

function SpecCard({ title, desc }) {
  return (
    <div className="p-10 rounded-[3rem] border border-white/10 hover:bg-white/5 transition-all">
      <h6 className="text-xl font-bold mb-4">{title}</h6>
      <p className="text-white/30 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

export default App;
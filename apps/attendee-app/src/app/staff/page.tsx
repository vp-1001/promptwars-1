"use client";

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Users, Radio, Activity, Map, Settings, Bell, LayoutDashboard } from 'lucide-react';

interface HeatmapData {
  area: string;
  congestion: number;
}

interface Incident {
  id: number;
  message: string;
  timestamp: string;
}

export default function Dashboard() {
  const [heatmap, setHeatmap] = useState<HeatmapData[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Connect to the local backend
    const socket: Socket = io('http://localhost:3001');

    socket.on('connect', () => {
      setConnected(true);
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('heatmap_update', (data: HeatmapData[]) => {
      setHeatmap(data);
    });

    socket.on('new_incident', (data: Incident) => {
      setIncidents((prev) => [data, ...prev].slice(0, 10)); // keep last 10
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const getCongestionColor = (level: number) => {
    if (level < 40) return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    if (level < 75) return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
  };

  const getCongestionBar = (level: number) => {
    if (level < 40) return 'bg-emerald-400';
    if (level < 75) return 'bg-amber-400';
    return 'bg-rose-500';
  };

  return (
    <div className="min-h-screen flex bg-[#0f1115] text-white">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/5 glass-panel hidden md:flex flex-col">
        <div className="p-6 border-b border-white/5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
            <Radio className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-wide gradient-text">AegisOS</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {[
            { icon: LayoutDashboard, label: 'Overview', active: true },
            { icon: Map, label: 'Live Map', active: false },
            { icon: ShieldAlert, label: 'Incidents', active: false },
            { icon: Users, label: 'Staffing', active: false },
            { icon: Settings, label: 'Settings', active: false },
          ].map((item, i) => (
            <button
              key={i}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                item.active 
                  ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
            <div className={`w-2.5 h-2.5 rounded-full ${connected ? 'bg-emerald-500' : 'bg-rose-500'} animate-pulse`} />
            <span className="text-sm font-medium text-gray-300">
              {connected ? 'System Online' : 'Connecting...'}
            </span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/5 glass-panel flex items-center justify-between px-8 z-10">
          <div>
            <h1 className="text-2xl font-bold text-white">Command Center</h1>
            <p className="text-sm text-gray-400">Real-time venue analytics and coordination</p>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full hover:bg-white/10 transition-colors relative">
              <Bell className="w-6 h-6 text-gray-300" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-[#0f1115]"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10">
              <img src="https://i.pravatar.cc/150?u=admin" alt="User" className="w-10 h-10 rounded-full border-2 border-white/10" />
              <div className="hidden sm:block text-sm">
                <p className="font-medium text-white">Commander Shepard</p>
                <p className="text-gray-400">Security Chief</p>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-8">
          
          {/* Top Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400 mb-1">Total Attendance</p>
                <p className="text-3xl font-bold text-white">52,481</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                <Users className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400 mb-1">Active Incidents</p>
                <p className="text-3xl font-bold text-white">{incidents.length}</p>
              </div>
              <div className="w-12 h-12 rounded-full bg-rose-500/20 flex items-center justify-center border border-rose-500/30">
                <ShieldAlert className="w-6 h-6 text-rose-400" />
              </div>
            </div>
            <div className="glass-panel p-6 rounded-2xl flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-400 mb-1">Staff Deployed</p>
                <p className="text-3xl font-bold text-white">342 <span className="text-sm text-gray-500">/ 350</span></p>
              </div>
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                <Activity className="w-6 h-6 text-emerald-400" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Heatmap Section */}
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  <Map className="w-5 h-5 text-blue-400" /> Live Congestion Map
                </h2>
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10">Level 1</span>
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-blue-500/20 text-blue-400 border border-blue-500/20">Concourse</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AnimatePresence>
                  {heatmap.map((zone, idx) => (
                    <motion.div
                      key={zone.area}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className={`glass-panel p-5 rounded-2xl border ${getCongestionColor(zone.congestion)} transition-colors duration-500`}
                    >
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-white">{zone.area}</h3>
                        <span className="text-lg font-bold">{Math.round(zone.congestion)}%</span>
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-black/40 rounded-full h-2 overflow-hidden">
                        <motion.div 
                          className={`h-full ${getCongestionBar(zone.congestion)}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${zone.congestion}%` }}
                          transition={{ duration: 0.5 }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                {heatmap.length === 0 && (
                  <div className="col-span-2 glass-panel p-8 rounded-2xl flex flex-col items-center justify-center text-gray-500">
                    <Activity className="w-8 h-8 mb-3 animate-pulse" />
                    <p>Awaiting telemetry data...</p>
                  </div>
                )}
              </div>
              
              {/* Stadium Map visualization placeholder */}
              <div className="w-full h-64 glass-panel rounded-2xl relative overflow-hidden flex items-center justify-center border border-white/5">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <div className="text-center">
                  <Map className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-500 font-medium">Interactive 3D Map Rendering</p>
                  <p className="text-xs text-gray-600 mt-1">WebGL Context Initializing...</p>
                </div>
                
                {/* Simulated Heatmap Blurs */}
                {heatmap.map((zone, i) => (
                  <motion.div 
                    key={i}
                    className={`absolute w-32 h-32 rounded-full blur-3xl opacity-30 pointer-events-none ${getCongestionBar(zone.congestion)}`}
                    style={{
                      left: `${10 + (i * 25)}%`,
                      top: `${20 + (i % 2 * 30)}%`
                    }}
                    animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                    transition={{ repeat: Infinity, duration: 4 + i }}
                  />
                ))}
              </div>

            </div>

            {/* Incidents Sidebar */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-rose-400" /> Live Incidents
              </h2>
              
              <div className="glass-panel rounded-2xl p-4 min-h-[400px] flex flex-col">
                <div className="flex-1 space-y-3 overflow-y-auto pr-2">
                  <AnimatePresence>
                    {incidents.length > 0 ? (
                      incidents.map((incident) => (
                        <motion.div
                          key={incident.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          className="bg-white/5 border border-white/10 p-4 rounded-xl relative overflow-hidden group"
                        >
                          <div className="absolute left-0 top-0 bottom-0 w-1 bg-rose-500"></div>
                          <p className="text-sm text-gray-300 font-medium">{incident.message}</p>
                          <p className="text-xs text-gray-500 mt-2">{new Date(incident.timestamp).toLocaleTimeString()}</p>
                        </motion.div>
                      ))
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-center text-gray-500 py-12">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3">
                          <ShieldAlert className="w-6 h-6 text-gray-600" />
                        </div>
                        <p>No active incidents</p>
                        <p className="text-xs mt-1 text-emerald-500/70">All clear</p>
                      </div>
                    )}
                  </AnimatePresence>
                </div>
                
                <div className="pt-4 border-t border-white/5 mt-4">
                  <button className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-medium transition-colors text-white">
                    View All Logs
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}

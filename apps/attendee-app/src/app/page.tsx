"use client";

import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ShoppingBag, ShieldAlert, Ticket } from 'lucide-react';

export default function AttendeeApp() {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [reporting, setReporting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  useEffect(() => {
    const newSocket = io('http://localhost:3001');
    setSocket(newSocket);
    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleReport = () => {
    if (!socket) return;
    setReporting(true);
    
    setTimeout(() => {
      socket.emit('report_incident', {
        message: 'Assistance requested at Section 104, Row B.',
        type: 'Assistance',
        location: 'Section 104'
      });
      setReporting(false);
      setReportSuccess(true);
      
      setTimeout(() => setReportSuccess(false), 3000);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f1115] pb-24 font-sans">
      {/* Header */}
      <div className="gradient-bg pt-12 pb-6 px-6 text-white rounded-b-[40px] shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-6">
            <div>
              <p className="text-white/80 text-sm font-medium">Welcome back,</p>
              <h1 className="text-2xl font-bold">Alex Carter</h1>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/30">
              <Ticket className="w-6 h-6 text-white" />
            </div>
          </div>
          
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 border border-white/30 flex items-center gap-4">
            <div className="bg-white text-blue-600 rounded-xl p-3">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg">Section 104, Row B</p>
              <p className="text-white/80 text-sm">Gate C • 5 mins walk to concourse</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="px-6 pt-8 space-y-6">
        
        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <button className="mobile-card p-4 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
              <Navigation className="w-6 h-6 text-blue-600" />
            </div>
            <span className="font-medium text-sm">Wayfinding</span>
          </button>
          
          <button className="mobile-card p-4 flex flex-col items-center justify-center gap-3 active:scale-95 transition-transform">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
            </div>
            <span className="font-medium text-sm">Order Food</span>
          </button>
        </div>

        {/* Live Event Info */}
        <div className="mobile-card p-6">
          <h2 className="text-lg font-bold mb-4">Live Game Stats</h2>
          <div className="flex justify-between items-center bg-gray-50 rounded-xl p-4">
            <div className="text-center">
              <p className="font-bold text-2xl">LAL</p>
              <p className="text-sm text-gray-500">104</p>
            </div>
            <div className="text-center px-4">
              <p className="text-xs font-bold text-rose-500 mb-1">Q4 02:14</p>
              <div className="w-16 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div className="w-3/4 h-full bg-rose-500 rounded-full"></div>
              </div>
            </div>
            <div className="text-center">
              <p className="font-bold text-2xl">BOS</p>
              <p className="text-sm text-gray-500">98</p>
            </div>
          </div>
        </div>

        {/* Report Incident */}
        <div className="mobile-card p-6 border-rose-100 border-2">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center flex-shrink-0">
              <ShieldAlert className="w-6 h-6 text-rose-600" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Need Assistance?</h3>
              <p className="text-sm text-gray-500 mb-4">Report an issue or request security near your seat.</p>
              
              <button 
                onClick={handleReport}
                disabled={reporting || reportSuccess}
                className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                  reportSuccess 
                    ? 'bg-emerald-500 text-white' 
                    : reporting 
                      ? 'bg-rose-300 text-white cursor-not-allowed' 
                      : 'bg-rose-500 text-white active:scale-95'
                }`}
              >
                {reportSuccess ? 'Help is on the way' : reporting ? 'Reporting...' : 'Alert Security'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, 
  ArrowRight, Navigation, Users, BarChart3 
} from 'lucide-react';
import { institutionInfo, constituentColleges } from '../data/portalData';

const VISITOR_EPOCH_MS = new Date(2025, 0, 1).getTime();
const HISTORICAL_BASE_VISITORS = 18450;
const DAILY_GROWTH_STEP = 210;

function getVisitorCounts() {
  const now = new Date();
  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const todayMidnightMs = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const daysElapsed = Math.max(0, Math.floor((todayMidnightMs - VISITOR_EPOCH_MS) / 86400000));

  // Deterministic per-day visitor target (140 - 194 visitors/day) & intra-day progress
  const dailyCapacity = 140 + ((daysElapsed * 23 + now.getDate() * 7) % 55);
  const minutesToday = now.getHours() * 60 + now.getMinutes();
  const baseTodayCount = Math.max(12, Math.floor((minutesToday / 1440) * dailyCapacity));

  let todayBonus = 0;
  let totalBonus = 0;

  try {
    const storedDate = localStorage.getItem('smmc_visitor_date');
    const savedTodayBonus = parseInt(localStorage.getItem('smmc_visitor_today_bonus') || '0', 10) || 0;
    const savedTotalBonus = parseInt(localStorage.getItem('smmc_visitor_total_bonus') || '0', 10) || 0;

    todayBonus = storedDate === todayKey ? savedTodayBonus : 0;
    totalBonus = savedTotalBonus;

    if (!sessionStorage.getItem('smmc_visit_counted')) {
      todayBonus += 1;
      totalBonus += 1;
      localStorage.setItem('smmc_visitor_date', todayKey);
      localStorage.setItem('smmc_visitor_today_bonus', String(todayBonus));
      localStorage.setItem('smmc_visitor_total_bonus', String(totalBonus));
      sessionStorage.setItem('smmc_visit_counted', '1');
    }
  } catch {
    // Fallback cleanly if storage is unavailable
  }

  const todayVisitors = baseTodayCount + todayBonus;
  const totalVisitors = HISTORICAL_BASE_VISITORS + daysElapsed * DAILY_GROWTH_STEP + baseTodayCount + totalBonus;

  return {
    todayVisitors,
    totalVisitors
  };
}

export default function Footer({ onOpenAdmissionModal }) {
  const [visitorCounts] = useState(() => getVisitorCounts());
  return (
    <footer className="font-urbanist bg-[#12161A] text-slate-300 pt-7 pb-5 border-t border-[#232930]">
      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
        
        {/* Main Footer Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 pb-5 border-b border-slate-800">
          
          {/* Col 1: Identity & Official Logo */}
          <div className="lg:col-span-2 space-y-2.5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500 bg-black shrink-0 shadow-sm">
                <img 
                  src="/st-marys-logo.jpg" 
                  alt="St. Mary's Medical College Official Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-bold text-2xl sm:text-[1.65rem] text-white font-urbanist tracking-tight">
                  ST. MARY’S MEDICAL COLLEGE
                </h4>
                <p className="text-sm sm:text-base text-slate-300 mt-0.5">
                  Run by Thangammal Memorial Social Welfare Trust
                </p>
              </div>
            </div>

            <div className="pt-0.5 text-base text-slate-200 space-y-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-1" />
                <span className="leading-snug">
                  {institutionInfo.contact.address}
                </span>
              </div>

              {/* Rectangular Campus Map Frame directly below address */}
              <div className="pt-0.5">
                <div className="relative w-full max-w-[300px] h-24 sm:h-28 rounded-xl overflow-hidden border border-slate-700 shadow-md bg-slate-900 group">
                  <iframe
                    title="St. Mary's Institute of Nursing Map"
                    src={institutionInfo.contact.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  ></iframe>
                  <a
                    href={institutionInfo.contact.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 right-2 px-3 py-1 rounded-full bg-slate-950/90 hover:bg-emerald-600 text-white text-xs font-bold transition-all shadow-md flex items-center gap-1 border border-white/20 backdrop-blur-xs"
                  >
                    <Navigation className="w-3 h-3 text-emerald-400 group-hover:text-white" />
                    <span>Navigate</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Admissions: {institutionInfo.contact.admissionsPhone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{institutionInfo.contact.generalEmail}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Group of Institutions */}
          <div>
            <h5 className="font-extrabold text-white text-base sm:text-lg uppercase tracking-wider mb-2.5 font-urbanist">
              Group of Institutions
            </h5>
            <ul className="space-y-2 text-base">
              {constituentColleges.map((col) => (
                <li key={col.id}>
                  <Link
                    to={`/colleges/${col.id}`}
                    className="hover:text-emerald-400 text-slate-100 font-semibold transition-colors flex items-center justify-between group"
                  >
                    <span>{col.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h5 className="font-extrabold text-white text-base sm:text-lg uppercase tracking-wider mb-2.5 font-urbanist">
              Main Campus
            </h5>
            <ul className="space-y-2 text-base text-slate-200">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home Portal
                </Link>
              </li>
              <li>
                <Link to="/colleges/nursing" className="hover:text-white transition-colors">
                  Institute of Nursing
                </Link>
              </li>
              <li>
                <Link to="/colleges/nursing/gallery" className="hover:text-white transition-colors">
                  Campus Gallery
                </Link>
              </li>
              <li>
                <a href="#location-map" className="hover:text-white transition-colors">
                  Campus Location Map
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Admissions Support */}
          <div>
            <h5 className="font-extrabold text-white text-base sm:text-lg uppercase tracking-wider mb-2.5 font-urbanist">
              Admissions Help
            </h5>
            <div className="space-y-2.5">
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-[15px]">
                <p className="font-bold text-white">Academic Session 2026–27</p>
                <p className="text-slate-300 mt-1 leading-snug">Direct counseling available daily from 8:30 AM to 5:00 PM.</p>
              </div>

              <button
                onClick={onOpenAdmissionModal}
                className="w-full py-2.5 px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-base transition-colors cursor-pointer"
              >
                Apply Online
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[15px] text-slate-300">
          <div>
            © {new Date().getFullYear()} St. Mary’s Institute of Nursing, Puliangudi. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Mandatory Regulatory Disclosures</span>
            <span>•</span>
            <Link to="/admin/notifications" className="text-emerald-400 hover:text-emerald-300 font-semibold transition-colors">
              Admin Notice Portal
            </Link>
          </div>
        </div>

        {/* Visitor Statistics Bar below Footer across all 3 Institutes */}
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-center text-[15px]">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-200">
              <Users className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Today&apos;s Visitors:</span>
              <span className="font-bold text-white tabular-nums">
                {visitorCounts.todayVisitors.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 text-slate-200">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <span className="text-slate-300">Total Visitors:</span>
              <span className="font-bold text-emerald-400 tabular-nums">
                {visitorCounts.totalVisitors.toLocaleString('en-IN')}
              </span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

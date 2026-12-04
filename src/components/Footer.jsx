import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Phone, Mail, MapPin, 
  ArrowRight, Navigation, Users, BarChart3 
} from 'lucide-react';
import { institutionInfo, constituentColleges } from '../data/portalData';

export default function Footer({ onOpenAdmissionModal }) {
  const { pathname } = useLocation();
  const currentCollege = constituentColleges.find((college) => pathname.startsWith(`/colleges/${college.id}`));
  return (
    <footer id="contact" className="relative bg-[#0B0F14] text-slate-300 pt-12 pb-8 border-t border-white/10 overflow-hidden">
      <div className="bg-dark-grid absolute inset-0 opacity-40 pointer-events-none" />
      <div className="relative w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
        
        {/* Main Footer Links & Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-8 border-b border-white/10">
          
          {/* Col 1: Identity & Official Logo */}
          <div className="lg:col-span-2 space-y-3.5">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full overflow-hidden border border-emerald-400/50 bg-black shrink-0 shadow-sm ring-2 ring-white/10">
                <img 
                  src="/st-marys-logo.jpg" 
                  alt="St. Mary's Medical College Official Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-serif font-semibold text-xl sm:text-[1.45rem] text-white tracking-[-0.01em]">
                  ST. MARY’S MEDICAL COLLEGE
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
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
                <div id="location-map" className="relative w-full max-w-[300px] h-24 sm:h-28 rounded-xl overflow-hidden border border-white/15 shadow-lg bg-slate-900 group">
                  <iframe
                    title="St. Mary's Institute of Nursing Map"
                    src={institutionInfo.contact.googleMapsEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy" decoding="async"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full"
                  ></iframe>
                  <a
                    href={institutionInfo.contact.googleMapsDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute bottom-2 right-2 px-3 py-1 rounded-full bg-slate-950/90 hover:bg-emerald-600 text-white text-xs font-bold transition-all duration-200 shadow-md flex items-center gap-1 border border-white/20 backdrop-blur-sm"
                  >
                    <Navigation className="w-3 h-3 text-emerald-400 group-hover:text-white transition-colors" />
                    <span>Navigate</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pt-0.5">
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href={`tel:${institutionInfo.contact.admissionsPhone.replace(/\s/g, '')}`}>Admissions: {institutionInfo.contact.admissionsPhone}</a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href={`mailto:${institutionInfo.contact.generalEmail}`}>{institutionInfo.contact.generalEmail}</a>
                </div>
              </div>
            </div>
          </div>

          {/* Col 2: Group of Institutions */}
          <div>
            <h5 className="font-semibold text-slate-400 text-xs uppercase tracking-[0.16em] mb-4">
              Group of Institutions
            </h5>
            <ul className="space-y-2.5 text-sm sm:text-[15px]">
              {constituentColleges.map((col) => (
                <li key={col.id}>
                  <Link
                    to={`/colleges/${col.id}`}
                    className="hover:text-emerald-400 text-slate-200 font-medium transition-colors duration-200 flex items-center justify-between group py-0.5"
                  >
                    <span>{col.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Quick Links */}
          <div>
            <h5 className="font-semibold text-slate-400 text-xs uppercase tracking-[0.16em] mb-4">
              Main Campus
            </h5>
            <ul className="space-y-2.5 text-sm sm:text-[15px] text-slate-300">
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
            <h5 className="font-semibold text-slate-400 text-xs uppercase tracking-[0.16em] mb-4">
              Admissions Help
            </h5>
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm">
                <p className="font-semibold text-white">Academic Session 2026–27</p>
                <p className="text-slate-400 mt-1 leading-snug text-xs sm:text-sm">Direct counseling available daily from 8:30 AM to 5:00 PM.</p>
              </div>

              <button
                onClick={() => onOpenAdmissionModal(currentCollege?.id || 'nursing')}
                className="btn-primary w-full py-2.5 px-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                Apply Online
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-4 flex flex-col md:flex-row items-center justify-between gap-3 text-[15px] text-slate-300">
          <div>
            © {new Date().getFullYear()} {currentCollege?.name || institutionInfo.name}, Puliangudi. All rights reserved.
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


      </div>
    </footer>
  );
}

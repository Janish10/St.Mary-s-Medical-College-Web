import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronDown, Menu, X, Search, GraduationCap, ArrowRight, 
  Home as HomeIcon, PhoneCall, Sparkles, Building2, Image as ImageIcon,
  BookOpen, Info, Phone
} from 'lucide-react';
import { constituentColleges, institutionInfo } from '../data/portalData';
import { useNotifications } from '../context/NotificationContext';
import { INSTITUTION_CONFIG } from '../data/notificationsData';

export default function Header({ onOpenAdmissionModal }) {
  const { headerSliderNotifications, openNotificationDetail } = useNotifications();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [switchCollegeDropdownOpen, setSwitchCollegeDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const switchDropdownRef = useRef(null);
  const [activeCollegeNav, setActiveCollegeNav] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  const isHomePage = location.pathname === '/' || location.pathname === '';
  const showNotificationSlider = !isHomePage;
  const isCollegePage = location.pathname.startsWith('/colleges/');
  const currentCollegeId = isCollegePage ? location.pathname.split('/')[2] : null;
  const currentCollege = constituentColleges.find(c => c.id === currentCollegeId) || constituentColleges[0];
  const isNursingHome =
    location.pathname === '/colleges/nursing' || location.pathname === '/colleges/nursing/';

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  // Close dropdowns on route change or click outside
  useEffect(() => {
    setMobileMenuOpen(false);
    setSwitchCollegeDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (switchDropdownRef.current && !switchDropdownRef.current.contains(event.target)) {
        setSwitchCollegeDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Detect scroll to apply sticky header elevation
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to section for college navigation items
  const handleCollegeNavClick = (sectionId, e) => {
    if (e) e.preventDefault();
    setActiveCollegeNav(sectionId);
    setMobileMenuOpen(false);
    
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 140;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else if (sectionId === 'admissions') {
      onOpenAdmissionModal(currentCollege?.id || 'nursing');
    } else if (sectionId === 'contact') {
      const footerEl = document.querySelector('footer');
      if (footerEl) {
        footerEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Handle Home redirection
  const handleHomeClick = (e) => {
    setMobileMenuOpen(false);
    setActiveCollegeNav('home');
    // If in dev or on preview, navigate cleanly to '/'
    if (
      window.location.hostname === 'localhost' || 
      window.location.hostname === '127.0.0.1' || 
      window.location.hostname.includes('loca.lt')
    ) {
      e.preventDefault();
      navigate('/');
    }
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#FAF7EF] shadow-[0_4px_25px_rgba(0,0,0,0.18)] border-b border-[#D8CEBC]' 
          : 'bg-[#FAF7EF] border-b border-[#E6DECE]'
      }`}>
      
      {/* =========================================================================
          MAIN NAVBAR ROW
          ========================================================================= */}
      <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
        <div className="flex items-center justify-between h-20 sm:h-24">
          
          {/* Brand Logo with Official Circular Crest */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3.5 group shrink-0">
            <div className={`relative w-11 h-11 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 shadow-sm shrink-0 group-hover:scale-105 transition-transform ${
              isCollegePage && currentCollege.id === 'nursing' ? 'border-[#0C2D57] bg-white p-0.5' :
              isCollegePage && currentCollege.id === 'pharmacy' ? 'border-emerald-600 bg-black' :
              isCollegePage && currentCollege.id === 'allied-health' ? 'border-blue-600 bg-black' :
              'border-emerald-600 bg-black'
            }`}>
              <img 
                src={isCollegePage && currentCollege.id === 'nursing' ? '/nursing-logo.png' : '/st-marys-logo.jpg'} 
                alt={isCollegePage && currentCollege.id === 'nursing' ? "St. Mary's Institute of Nursing Official Logo" : "St. Mary's Medical College Official Logo"} 
                className="w-full h-full object-contain"
              />
            </div>

            {isCollegePage ? (
              <div className="leading-tight">
                <span className="block font-extrabold text-xl sm:text-2xl text-[#12161A] font-display tracking-tight group-hover:text-emerald-800 transition-colors">
                  St. Mary’s
                </span>
                <span className={`block text-xs sm:text-sm font-bold -mt-0.5 tracking-tight uppercase ${currentCollege.themeClasses.accentText}`}>
                  {currentCollege.name.replace("St. Mary’s ", "")}
                </span>
              </div>
            ) : (
              <span className="font-urbanist font-extrabold text-[17px] sm:text-2xl lg:text-[1.85rem] xl:text-[2.15rem] 2xl:text-[2.35rem] text-[#12161A] tracking-tight whitespace-nowrap group-hover:text-emerald-800 transition-colors">
                St. Mary’s Medical College
              </span>
            )}
          </Link>

          {/* =====================================================================
              DESKTOP NAVIGATION: DEDICATED COLLEGE MENU OR MAIN CAMPUS MENU
              ===================================================================== */}
          <div className="hidden lg:flex items-center gap-3 xl:gap-5 2xl:gap-7">
            
            {isCollegePage ? (
              /* -------------------------------------------------------------
                 DEDICATED CONSTITUENT COLLEGE NAVIGATION MENU
                 ------------------------------------------------------------- */
              <>
                {currentCollege.id === 'nursing' ? (
                  /* =========================================================
                     ST. MARY'S INSTITUTE OF NURSING DEDICATED SEPARATE PAGES:
                     Home | About | Academics | Admissions | Committees | Gallery | Contact
                     ========================================================= */
                  <>
                    <Link
                      to={isNursingHome ? '/' : '/colleges/nursing'}
                      title={
                        isNursingHome
                          ? 'Return to Main Campus Home Page'
                          : 'Go to Nursing Home Page'
                      }
                      className={`text-sm font-semibold transition-colors py-2 flex items-center gap-1.5 ${
                        isNursingHome
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      <HomeIcon className="w-3.5 h-3.5" />
                      <span>Home</span>
                    </Link>

                    <Link
                      to="/colleges/nursing/about"
                      className={`text-sm font-semibold transition-colors py-2 ${
                        location.pathname.startsWith('/colleges/nursing/about')
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      About
                    </Link>

                    <Link
                      to="/colleges/nursing/academics"
                      className={`text-sm font-semibold transition-colors py-2 ${
                        location.pathname.startsWith('/colleges/nursing/academics')
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      Academics
                    </Link>

                    <Link
                      to="/colleges/nursing/admissions"
                      className={`text-sm font-semibold transition-colors py-2 ${
                        location.pathname.startsWith('/colleges/nursing/admissions')
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      Admissions
                    </Link>

                    <Link
                      to="/colleges/nursing/committees"
                      className={`text-sm font-semibold transition-colors py-2 flex items-center gap-1 ${
                        location.pathname.startsWith('/colleges/nursing/committees')
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      <span>Committees</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                    </Link>

                    <Link
                      to="/colleges/nursing/gallery"
                      className={`text-sm font-semibold transition-colors py-2 ${
                        location.pathname.startsWith('/colleges/nursing/gallery')
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      Gallery
                    </Link>

                    <Link
                      to="/colleges/nursing/contact"
                      className={`text-sm font-semibold transition-colors py-2 ${
                        location.pathname.startsWith('/colleges/nursing/contact')
                          ? 'text-[#0C2D57] font-bold border-b-2 border-[#0C2D57]'
                          : 'text-[#12161A] hover:text-[#0C2D57]'
                      }`}
                    >
                      Contact
                    </Link>
                  </>
                ) : (
                  /* =========================================================
                     PHARMACY & ALLIED HEALTH COLLEGES (Preserved as Section Scrolling)
                     ========================================================= */
                  <>
                    <a
                      href="https://stmary-medical-college.netlify.app/"
                      onClick={handleHomeClick}
                      className={`text-sm font-semibold transition-colors py-2 flex items-center gap-1.5 ${
                        activeCollegeNav === 'home' 
                          ? `${currentCollege.themeClasses.accentText} font-bold border-b-2 ${currentCollege.id === 'pharmacy' ? 'border-emerald-600' : 'border-blue-600'}`
                          : 'text-[#12161A] hover:text-slate-900'
                      }`}
                      title="Return to Main St. Mary's Medical College Portal"
                    >
                      <HomeIcon className="w-3.5 h-3.5" />
                      <span>Home</span>
                    </a>

                    <a
                      href="#about"
                      onClick={(e) => handleCollegeNavClick('about', e)}
                      className={`text-sm font-semibold transition-colors py-2 cursor-pointer ${
                        activeCollegeNav === 'about'
                          ? `${currentCollege.themeClasses.accentText} font-bold border-b-2 ${currentCollege.id === 'pharmacy' ? 'border-emerald-600' : 'border-blue-600'}`
                          : 'text-[#12161A] hover:text-slate-900'
                      }`}
                    >
                      About
                    </a>

                    <a
                      href="#academics"
                      onClick={(e) => handleCollegeNavClick('academics', e)}
                      className={`text-sm font-semibold transition-colors py-2 cursor-pointer ${
                        activeCollegeNav === 'academics'
                          ? `${currentCollege.themeClasses.accentText} font-bold border-b-2 ${currentCollege.id === 'pharmacy' ? 'border-emerald-600' : 'border-blue-600'}`
                          : 'text-[#12161A] hover:text-slate-900'
                      }`}
                    >
                      Academics
                    </a>

                    <a
                      href="#admissions"
                      onClick={(e) => handleCollegeNavClick('admissions', e)}
                      className={`text-sm font-semibold transition-colors py-2 cursor-pointer ${
                        activeCollegeNav === 'admissions'
                          ? `${currentCollege.themeClasses.accentText} font-bold border-b-2 ${currentCollege.id === 'pharmacy' ? 'border-emerald-600' : 'border-blue-600'}`
                          : 'text-[#12161A] hover:text-slate-900'
                      }`}
                    >
                      Admissions
                    </a>

                    <a
                      href="#gallery"
                      onClick={(e) => handleCollegeNavClick('gallery', e)}
                      className={`text-sm font-semibold transition-colors py-2 cursor-pointer ${
                        activeCollegeNav === 'gallery'
                          ? `${currentCollege.themeClasses.accentText} font-bold border-b-2 ${currentCollege.id === 'pharmacy' ? 'border-emerald-600' : 'border-blue-600'}`
                          : 'text-[#12161A] hover:text-slate-900'
                      }`}
                    >
                      Gallery
                    </a>

                    <a
                      href="#contact"
                      onClick={(e) => handleCollegeNavClick('contact', e)}
                      className={`text-sm font-semibold transition-colors py-2 cursor-pointer ${
                        activeCollegeNav === 'contact'
                          ? `${currentCollege.themeClasses.accentText} font-bold border-b-2 ${currentCollege.id === 'pharmacy' ? 'border-emerald-600' : 'border-blue-600'}`
                          : 'text-[#12161A] hover:text-slate-900'
                      }`}
                    >
                      Contact
                    </a>
                  </>
                )}

                {/* College Switcher Dropdown (Click to toggle) */}
                <div className="relative" ref={switchDropdownRef}>
                  <button
                    type="button"
                    onClick={() => setSwitchCollegeDropdownOpen(!switchCollegeDropdownOpen)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E6DECE] bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 hover:text-black hover:border-slate-400 transition-all cursor-pointer shadow-xs"
                    aria-expanded={switchCollegeDropdownOpen}
                  >
                    <span>Switch College</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${switchCollegeDropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {switchCollegeDropdownOpen && (
                    <div 
                      className="absolute top-full right-0 w-72 bg-white rounded-2xl shadow-xl border border-[#E6DECE] p-2 mt-2 grid gap-1.5 animate-fadeIn z-50"
                    >
                      {constituentColleges.map((col) => {
                        const isCurrent = col.id === currentCollege.id;
                        return (
                          <Link
                            key={col.id}
                            to={`/colleges/${col.id}`}
                            onClick={() => setSwitchCollegeDropdownOpen(false)}
                            className={`p-2.5 rounded-xl transition-all flex items-center justify-between text-xs font-semibold ${
                              isCurrent 
                                ? `${col.themeClasses.pill} font-bold` 
                                : 'hover:bg-[#FAF7EF] text-slate-700'
                            }`}
                          >
                            <span>{col.shortTitle}</span>
                            {isCurrent && <span className="text-[10px] font-bold">Active</span>}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Apply for Current College Button */}
                <button
                  onClick={() => onOpenAdmissionModal(currentCollege.id)}
                  className={`btn-primary px-5 py-2.5 rounded-full text-xs font-bold shadow-sm transition-all cursor-pointer ${currentCollege.themeClasses.primary}`}
                >
                  Apply Now
                </button>
              </>
            ) : (
              /* -------------------------------------------------------------
                 MAIN ST. MARY'S MEDICAL COLLEGE HOMEPAGE NAVIGATION MENU
                 Home | Nursing | Pharmacy | Medical Science | Notice Board | [Admissions]
                 ------------------------------------------------------------- */
              <>
                <Link
                  to="/"
                  className={`font-urbanist text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold whitespace-nowrap transition-colors py-2 ${
                    isActive('/') 
                      ? 'text-emerald-700 border-b-2 border-emerald-700' 
                      : 'text-[#12161A] hover:text-emerald-700'
                  }`}
                >
                  Home
                </Link>

                <Link
                  to="/colleges/nursing"
                  className={`font-urbanist text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold whitespace-nowrap transition-colors py-2 ${
                    isActive('/colleges/nursing') 
                      ? 'text-emerald-700 border-b-2 border-emerald-700' 
                      : 'text-[#12161A] hover:text-emerald-700'
                  }`}
                >
                  Nursing
                </Link>

                <Link
                  to="/colleges/pharmacy"
                  className={`font-urbanist text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold whitespace-nowrap transition-colors py-2 ${
                    isActive('/colleges/pharmacy') 
                      ? 'text-emerald-700 border-b-2 border-emerald-700' 
                      : 'text-[#12161A] hover:text-emerald-700'
                  }`}
                >
                  Pharmacy
                </Link>

                <Link
                  to="/colleges/allied-health"
                  className={`font-urbanist text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold whitespace-nowrap transition-colors py-2 ${
                    isActive('/colleges/allied-health') 
                      ? 'text-emerald-700 border-b-2 border-emerald-700' 
                      : 'text-[#12161A] hover:text-emerald-700'
                  }`}
                >
                  Medical Science
                </Link>

                <a
                  href="/#news-notices"
                  className="font-urbanist text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold whitespace-nowrap text-[#12161A] hover:text-emerald-700 transition-colors py-2 flex items-center gap-1.5"
                >
                  <span>Notice Board</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenAdmissionModal()}
                  className="font-urbanist px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-[15px] xl:text-[17px] 2xl:text-[18px] font-bold shadow-sm hover:shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  Admissions
                </button>
              </>
            )}

          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => onOpenAdmissionModal(isCollegePage ? currentCollege.id : 'nursing')}
              className={`px-3.5 py-1.5 rounded-full text-white text-xs font-bold shadow-sm ${
                isCollegePage ? currentCollege.themeClasses.primary : 'bg-[#12161A]'
              }`}
            >
              Apply
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#12161A] hover:bg-[#F1ECE0] transition-colors"
              aria-label="Toggle Mobile Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* =========================================================================
          CENTRALIZED HEADER NOTIFICATION SLIDER (Hidden on Home and About Pages)
          ========================================================================= */}
      {showNotificationSlider && (
        <div className="border-t border-b border-[#E6DECE] bg-[#FAF7EF] py-2 overflow-hidden text-xs">
          <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 flex items-center gap-4">
            
            {/* Static Left Label */}
            <div className="shrink-0 font-bold text-[#12161A] flex items-center gap-2 border-r border-[#E6DECE] pr-4">
              <span className={`w-2 h-2 rounded-full animate-pulse ${
                isCollegePage && currentCollege.id === 'nursing' ? 'bg-[#0C2D57]' :
                isCollegePage && currentCollege.id === 'pharmacy' ? 'bg-emerald-600' :
                isCollegePage && currentCollege.id === 'allied-health' ? 'bg-indigo-600' :
                'bg-rose-600'
              }`}></span>
              <span className="tracking-tight">
                {isCollegePage ? `${currentCollege.shortTitle} Updates:` : 'Campus Alerts:'}
              </span>
            </div>

            {/* Interactive Clickable Notification Marquee */}
            <div className="overflow-hidden flex-1 relative whitespace-nowrap group">
              <div className="animate-marquee flex items-center gap-8 text-slate-700 font-medium">
                {[...headerSliderNotifications, ...headerSliderNotifications].map((notif, idx) => {
                  const instMeta = INSTITUTION_CONFIG[notif.institution] || INSTITUTION_CONFIG.all;
                  const isUrgent = notif.priority === 'urgent';
                  const isImportant = notif.priority === 'important';
                  return (
                    <button
                      key={`${notif.id}-${idx}`}
                      type="button"
                      onClick={() => openNotificationDetail(notif)}
                      className="inline-flex items-center gap-2 hover:text-[#0C2D57] transition-colors cursor-pointer py-0.5 focus:outline-none group/item"
                      title="Click to view full notification details"
                    >
                      {/* Priority Beacon */}
                      {isUrgent && (
                        <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[9px] font-extrabold uppercase tracking-wider animate-pulse">
                          Urgent
                        </span>
                      )}
                      {isImportant && !isUrgent && (
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                      )}

                      {/* Institution Short Pill */}
                      <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold border ${instMeta.pillClass}`}>
                        {instMeta.shortLabel}
                      </span>

                      {/* Notification Title */}
                      <span className="font-semibold text-[#12161A] group-hover/item:underline decoration-2 underline-offset-2">
                        {notif.title}
                      </span>

                      <span className="text-[10px] font-bold text-emerald-700 opacity-80 group-hover/item:opacity-100">
                        Read →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* =========================================================================
          MOBILE DRAWER: DEDICATED COLLEGE MENU OR MAIN CAMPUS MENU
          ========================================================================= */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6DECE] px-6 py-6 space-y-3 shadow-xl animate-fadeIn">
          
          {isCollegePage ? (
            /* Dedicated College Mobile Navigation */
            <>
              <div className="pb-2 border-b border-[#E6DECE] flex items-center justify-between">
                <span className={`text-xs font-bold uppercase tracking-wider ${currentCollege.themeClasses.accentText}`}>
                  {currentCollege.shortTitle} Navigation
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                  Est. 2024
                </span>
              </div>

              {currentCollege.id === 'nursing' ? (
                /* Nursing Dedicated Routed Mobile Pages */
                <>
                  <Link
                    to={isNursingHome ? '/' : '/colleges/nursing'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    <span>Home</span>
                    {isNursingHome && (
                      <span className="text-[10px] bg-slate-100 text-slate-600 font-semibold px-2 py-0.5 rounded-full">
                        Main Home
                      </span>
                    )}
                  </Link>

                  <Link
                    to="/colleges/nursing/about"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    About
                  </Link>

                  <Link
                    to="/colleges/nursing/academics"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    Academics
                  </Link>

                  <Link
                    to="/colleges/nursing/admissions"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    Admissions
                  </Link>

                  <Link
                    to="/colleges/nursing/committees"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    <span>Committees</span>
                    <span className="text-[10px] bg-blue-100 text-[#0C2D57] font-bold px-2 py-0.5 rounded-full">New</span>
                  </Link>

                  <Link
                    to="/colleges/nursing/gallery"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    Gallery
                  </Link>

                  <Link
                    to="/colleges/nursing/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-[#0C2D57]"
                  >
                    Contact
                  </Link>
                </>
              ) : (
                /* Pharmacy & Allied Health Mobile Anchors */
                <>
                  {/* 1. Home */}
                  <a
                    href="https://stmary-medical-college.netlify.app/"
                    onClick={handleHomeClick}
                    className="flex items-center gap-2 py-2 text-base font-bold text-slate-800 hover:text-emerald-700"
                  >
                    <HomeIcon className="w-4 h-4 text-slate-400" />
                    <span>Home (Main Campus)</span>
                  </a>

                  {/* 2. About */}
                  <a
                    href="#about"
                    onClick={(e) => handleCollegeNavClick('about', e)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-emerald-700"
                  >
                    About
                  </a>

                  {/* 3. Academics */}
                  <a
                    href="#academics"
                    onClick={(e) => handleCollegeNavClick('academics', e)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-emerald-700"
                  >
                    Academics
                  </a>

                  {/* 4. Admissions */}
                  <a
                    href="#admissions"
                    onClick={(e) => handleCollegeNavClick('admissions', e)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-emerald-700"
                  >
                    Admissions
                  </a>

                  {/* 5. Gallery */}
                  <a
                    href="#gallery"
                    onClick={(e) => handleCollegeNavClick('gallery', e)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-emerald-700"
                  >
                    Gallery
                  </a>

                  {/* 6. Contact */}
                  <a
                    href="#contact"
                    onClick={(e) => handleCollegeNavClick('contact', e)}
                    className="block py-2 text-base font-bold text-slate-800 hover:text-emerald-700"
                  >
                    Contact
                  </a>
                </>
              )}

              {/* Switch to Other Colleges in Mobile */}
              <div className="pt-3 border-t border-[#E6DECE]">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-2">
                  Switch Constituent College
                </span>
                <div className="space-y-1.5">
                  {constituentColleges.map((col) => (
                    <Link
                      key={col.id}
                      to={`/colleges/${col.id}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-1.5 px-3 rounded-lg text-xs font-semibold ${
                        col.id === currentCollege.id 
                          ? `${col.themeClasses.pill} font-bold` 
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {col.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-[#E6DECE]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmissionModal(currentCollege.id);
                  }}
                  className={`w-full py-3 rounded-full text-white font-bold text-sm shadow ${currentCollege.themeClasses.primary}`}
                >
                  Apply for {currentCollege.shortTitle}
                </button>
              </div>
            </>
          ) : (
            /* Main Campus Mobile Navigation */
            <>
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="font-urbanist block py-2 text-lg font-bold text-emerald-700"
              >
                Home
              </Link>

              <Link
                to="/colleges/nursing"
                onClick={() => setMobileMenuOpen(false)}
                className="font-urbanist block py-2 text-lg font-bold text-[#12161A] hover:text-emerald-700"
              >
                Nursing
              </Link>

              <Link
                to="/colleges/pharmacy"
                onClick={() => setMobileMenuOpen(false)}
                className="font-urbanist block py-2 text-lg font-bold text-[#12161A] hover:text-emerald-700"
              >
                Pharmacy
              </Link>

              <Link
                to="/colleges/allied-health"
                onClick={() => setMobileMenuOpen(false)}
                className="font-urbanist block py-2 text-lg font-bold text-[#12161A] hover:text-emerald-700"
              >
                Medical Science
              </Link>

              <a
                href="/#news-notices"
                onClick={() => setMobileMenuOpen(false)}
                className="font-urbanist block py-2 text-lg font-bold text-[#12161A] hover:text-emerald-700"
              >
                Notice Board
              </a>

              <div className="pt-2 border-t border-[#E6DECE]">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenAdmissionModal();
                  }}
                  className="font-urbanist w-full py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base shadow transition-colors"
                >
                  Admissions
                </button>
              </div>
            </>
          )}

        </div>
      )}

      </header>

      {/* Spacer to guarantee underlying page content NEVER hides beneath fixed header */}
      <div
        className={`${showNotificationSlider ? 'h-[118px] sm:h-[134px]' : 'h-20 sm:h-24'} w-full shrink-0`}
        aria-hidden="true"
      />
    </>
  );
}

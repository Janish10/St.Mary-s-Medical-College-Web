import React, { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowRight, ShieldCheck, CheckCircle2, 
  GraduationCap, ChevronLeft, ChevronRight, 
  X, ZoomIn, Bell
} from 'lucide-react';
import { 
  constituentColleges, 
  nursingSkillLabImages,
  pharmacySkillLabImages,
  alliedHealthSkillLabImages, 
  collegeGalleries 
} from '../data/portalData';
import { useNotifications } from '../context/NotificationContext';
import { 
  CATEGORY_BADGE_STYLES, 
  formatNotificationDate 
} from '../data/notificationsData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import NursingAbout from './nursing/NursingAbout';
import NursingCommittees from './nursing/NursingCommittees';
import NursingAcademics from './nursing/NursingAcademics';
import NursingAdmissions from './nursing/NursingAdmissions';
import NursingGallery from './nursing/NursingGallery';
import NursingContact from './nursing/NursingContact';

export default function CollegePreview({ onOpenAdmissionModal, onSelectCollegeForModal }) {
  useScrollReveal();
  const { id, subpage } = useParams();
  const college = constituentColleges.find(c => c.id === id) || constituentColleges[0];

  const isNursing = college.id === 'nursing';
  const isPharmacy = college.id === 'pharmacy';

  // React Rules of Hooks: Hooks MUST be executed unconditionally on every render
  const { getCollegeNotifications, openNotificationDetail } = useNotifications();
  const galleryScrollRef = useRef(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [nursingProgramTab, setNursingProgramTab] = useState('all');
  const [currentSlide, setCurrentSlide] = useState(0);

  const collegeNotifications = getCollegeNotifications(college.id);

  // Automatic Background Image Slider for Nursing College Hero
  useEffect(() => {
    if (!isNursing) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === 0 ? 1 : 0));
    }, 5500); // 5.5s auto transition
    return () => clearInterval(interval);
  }, [isNursing]);

  const nursingSlides = college.heroSlides || [
    {
      src: "/nursing-hero-v3.jpg",
      title: "St. Mary's Institute of Nursing Campus Building",
      caption: "St. Mary's Institute of Nursing, Chinthamani, Puliangudi",
      badge: "Campus Building"
    },
    {
      src: "/nursing-hero-hd-2.jpg",
      title: "St. Mary's Nursing Scholars & Clinical Team",
      caption: "Empowering Future Nursing Leaders at St. Mary's Institute of Nursing",
      badge: "Nursing Scholars"
    }
  ];

  // Dedicated Route Pages for St. Mary's Institute of Nursing
  if (isNursing && subpage) {
    if (subpage === 'about') {
      return (
        <div className="min-h-screen text-[#12161A] pb-24 bg-slate-50">
          <NursingAbout onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'committees') {
      return (
        <div className="min-h-screen text-[#12161A] pb-24 bg-slate-50">
          <NursingCommittees onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'academics') {
      return (
        <div className="min-h-screen text-[#12161A] pb-24 bg-slate-50">
          <NursingAcademics onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'admissions') {
      return (
        <div className="min-h-screen text-[#12161A] pb-24 bg-slate-50">
          <NursingAdmissions onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'gallery') {
      return (
        <div className="min-h-screen text-[#12161A] pb-24 bg-slate-50">
          <NursingGallery />
        </div>
      );
    }
    if (subpage === 'contact') {
      return (
        <div className="min-h-screen text-[#12161A] pb-24 bg-slate-50">
          <NursingContact />
        </div>
      );
    }
  }

  const skillLabImages = isNursing 
    ? nursingSkillLabImages 
    : isPharmacy 
      ? pharmacySkillLabImages 
      : alliedHealthSkillLabImages;

  // Gallery list for the currently selected college
  const currentGalleryList = collegeGalleries[college.id] || [];

  const scrollGallery = (direction) => {
    if (galleryScrollRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      galleryScrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className={`min-h-screen text-[#12161A] pb-24 ${
      isNursing 
        ? 'bg-slate-50' 
        : isPharmacy 
          ? 'bg-[#F0FDF4] bg-gradient-to-b from-[#F0FDF4] via-[#DCFCE7]/30 to-[#F0FDF4]'
          : 'bg-[#EFF6FF] bg-gradient-to-b from-[#EFF6FF] via-[#DBEAFE]/30 to-[#EFF6FF]'
    }`}>
      
      {/* =========================================================================
          1. ABOUT SECTION / HERO BANNER (With Official Crest & Distinction)
          ========================================================================= */}
      <section 
        id="about" 
        className="relative w-full overflow-hidden scroll-mt-24"
      >
        <div className={`relative w-full flex items-center ${
          isNursing 
            ? 'min-h-[500px] sm:min-h-[580px] lg:min-h-[640px]' 
            : 'min-h-[500px] sm:min-h-[580px] lg:min-h-[640px]'
        }`}>
          
          {/* Background Images / Auto Slider */}
          {isNursing ? (
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              {nursingSlides.map((slide, sIdx) => (
                <div
                  key={sIdx}
                  className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-in-out ${
                    currentSlide === sIdx 
                      ? 'opacity-100 scale-100 z-0' 
                      : 'opacity-0 scale-105 pointer-events-none -z-10'
                  }`}
                >
                  <img 
                    src={slide.src} 
                    alt={slide.title} 
                    className={`w-full h-full object-cover brightness-[1.02] contrast-[1.03] saturate-[1.04] ${
                      sIdx === 0 
                        ? 'object-center' 
                        : 'object-[center_20%] sm:object-[center_22%]'
                    }`}
                    loading={sIdx === 0 ? "eager" : "lazy"}
                  />
                </div>
              ))}

              {/* Smooth left-focused readability gradient so text is crystal clear without a separate box or dulling the campus view */}
              <div
                className="absolute inset-0 z-1 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(7, 24, 46, 0.82) 0%, rgba(7, 24, 46, 0.48) 34%, rgba(7, 24, 46, 0) 62%)'
                }}
              ></div>
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent z-1 pointer-events-none"></div>
            </div>
          ) : (
            <>
              {/* Distinct Hero Image */}
              <img 
                src={college.heroImage} 
                alt={college.name} 
                className="absolute inset-0 w-full h-full object-cover object-center"
                loading="eager"
              />

              {/* Theme Gradient Overlay */}
              <div className={`absolute inset-0 ${
                isPharmacy 
                  ? 'bg-gradient-to-r from-[#022c22]/80 via-[#022c22]/45 to-transparent' 
                  : 'bg-gradient-to-r from-[#031b3e]/80 via-[#031b3e]/45 to-transparent'
              }`}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"></div>
            </>
          )}

          {/* Overlaid Hero Content */}
          <div className={`relative w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 z-10 flex flex-col justify-between ${
            isNursing 
              ? 'py-10 sm:py-14 min-h-[500px] sm:min-h-[580px] lg:min-h-[640px]' 
              : 'py-12 sm:py-16 min-h-[500px] sm:min-h-[580px]'
          }`}>
            
            {/* Top Seal Badge */}
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-full overflow-hidden border-2 border-white/80 shrink-0 shadow-md ${
                isNursing ? 'bg-white p-0.5' : 'bg-black'
              }`}>
                <img 
                  src={isNursing ? '/nursing-logo.png' : '/st-marys-logo.jpg'} 
                  alt={isNursing ? "St. Mary's Institute of Nursing Official Crest" : "St. Mary's Crest"} 
                  className="w-full h-full object-contain"
                />
              </div>
              <span className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md text-white font-semibold text-xs tracking-wider border border-white/20 ${
                isNursing ? 'bg-[#07182E]/70 shadow-md' : 'bg-black/40'
              }`}>
                <span className={`w-2 h-2 rounded-full animate-pulse ${
                  isNursing ? 'bg-emerald-400' : isPharmacy ? 'bg-emerald-300' : 'bg-blue-300'
                }`}></span>
                <span>
                  {isNursing 
                    ? "Govt. of Tamil Nadu Approved • INC New Delhi • TNC Chennai • TN Dr. M.G.R. Univ" 
                    : `${college.approval.split('|')[0]} • Est. ${college.establishedYear}`
                  }
                </span>
              </span>
            </div>

            {/* Headline & Description */}
            <div className={`${isNursing ? 'max-w-xl lg:max-w-2xl' : 'max-w-3xl 2xl:max-w-4xl'} space-y-4 my-6`}>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-display leading-[1.15] drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">
                {college.name}
              </h1>
              
              <p className="text-sm sm:text-base text-slate-100 font-medium max-w-xl leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                {college.tagline}
              </p>

              <p className="text-xs sm:text-sm text-slate-100 max-w-lg leading-relaxed drop-shadow-[0_1px_6px_rgba(0,0,0,0.6)]">
                {college.description}
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onSelectCollegeForModal(college.id)}
                  className={`px-7 py-3 rounded-full font-bold text-xs uppercase tracking-wider shadow-lg transition-all cursor-pointer ${college.themeClasses.primary}`}
                >
                  Apply for {college.shortTitle} 2026
                </button>
                <a
                  href="#academics"
                  className={`px-6 py-3 rounded-full text-white font-semibold text-xs backdrop-blur-sm border border-white/40 transition-all cursor-pointer ${
                    isNursing ? 'bg-[#07182E]/70 hover:bg-[#07182E]/90' : 'bg-white/20 hover:bg-white/30'
                  }`}
                >
                  Explore Programs
                </a>
              </div>
            </div>

            {/* Minimal Arrow Controls Only (Nursing College) */}
            {isNursing && (
              <div className="pt-4 flex items-center justify-end gap-3 border-t border-white/15 mt-2">
                <div className="flex items-center gap-1.5">
                  {nursingSlides.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        currentSlide === idx ? 'w-6 bg-white' : 'w-2 bg-white/40 hover:bg-white/70'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev === 0 ? nursingSlides.length - 1 : prev - 1))}
                    className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 border border-white/25 flex items-center justify-center text-white cursor-pointer transition-all shadow-sm"
                    aria-label="Previous Slide"
                    title="Previous Slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setCurrentSlide((prev) => (prev === nursingSlides.length - 1 ? 0 : prev + 1))}
                    className="w-8 h-8 rounded-full bg-black/45 hover:bg-black/75 border border-white/25 flex items-center justify-center text-white cursor-pointer transition-all shadow-sm"
                    aria-label="Next Slide"
                    title="Next Slide"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* =========================================================================
          PRINCIPAL SECTION (Specifically for St. Mary's Institute of Nursing)
          ========================================================================= */}
      {isNursing && (
        <section id="principal" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-14 pb-6 scroll-mt-24">
          <div className="bg-white rounded-3xl p-6 sm:p-12 border border-slate-200 shadow-sm flex flex-col items-center text-center">
            
            <div className="max-w-2xl mx-auto mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5 text-[#0C2D57]" />
                <span>Academic Leadership • Institute of Nursing</span>
              </span>
            </div>

            {/* Principal Official Portrait */}
            <div className="relative group mb-6">
              <div className="w-64 h-76 sm:w-80 sm:h-96 md:w-96 md:h-[430px] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-50 transition-all duration-300">
                <img
                  src="/principal-nursing.jpg"
                  alt="Dr. Shermila Jones - Principal, St. Mary's Institute of Nursing"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  style={{ imageRendering: '-webkit-optimize-contrast' }}
                />
              </div>
            </div>

            {/* Concise Message Placed Directly UNDER the Photo */}
            <div className="max-w-2xl space-y-2.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold font-display text-[#12161A] tracking-tight">
                Dr. Shermila Jones
              </h3>
              <p className="text-sm sm:text-base font-bold text-[#0C2D57] tracking-wide">
                M.Sc (N)., M.Sc(Psy)., Ph.D(N)., D.Sc.
              </p>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                Principal, St. Mary’s Institute of Nursing
              </p>

              <blockquote className="text-slate-600 text-sm sm:text-base leading-relaxed italic bg-blue-50/50 rounded-2xl p-5 sm:p-6 border border-blue-200/60 mt-4">
                "At St. Mary’s Institute of Nursing, we unite academic precision with compassionate clinical practice across high-fidelity simulation labs and hospital rotations."
              </blockquote>

              {/* Link to Dedicated About & Faculty Roster Page */}
              <div className="pt-4">
                <Link
                  to="/colleges/nursing/about"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-xs shadow-md transition-all cursor-pointer group"
                >
                  <span>Meet Our Faculty & Leadership (14 Members)</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </section>
      )}

      {/* =========================================================================
          CAMPUS COMMITTEES BANNER (Specifically for St. Mary's Institute of Nursing)
          ========================================================================= */}
      {isNursing && (
        <section className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-6 pb-6">
          <div className="bg-gradient-to-r from-[#0C2D57] via-[#123B70] to-[#0A2344] text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20">
                <ShieldCheck className="w-4 h-4 text-blue-200" />
                <span>Statutory Campus Governance</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
                Statutory Student & Campus Committees
              </h3>
              <p className="text-sm text-blue-100 leading-relaxed">
                St. Mary’s Institute of Nursing maintains 6 active statutory bodies ensuring zero-tolerance anti-ragging compliance, campus discipline, sports excellence, religious inclusivity, residential hostel welfare, and student healthcare.
              </p>
              <div className="flex flex-wrap gap-2 pt-2 justify-center lg:justify-start">
                {['Anti-Ragging', 'Disciplinary', 'Sports', 'Religious Activity', 'Hostel', 'Health'].map((name, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/10 backdrop-blur-sm text-white border border-white/15">
                    {name} Committee
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0">
              <Link
                to="/colleges/nursing/committees"
                className="px-7 py-3.5 rounded-full bg-white text-[#0C2D57] font-bold text-xs hover:bg-blue-50 shadow-md transition-all flex items-center gap-2"
              >
                <span>View All Committee Members</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          2. ACADEMICS SECTION: DEGREE PATHWAYS & SPECIALIZED DEPARTMENTS
          ========================================================================= */}
      <section id="academics" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-16 scroll-mt-24">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${college.themeClasses.accentText}`}>
              Curriculum & Degrees
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-[#12161A] mt-1">
              Degree Pathways & Programs
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Affiliated with The Tamil Nadu Dr. M.G.R. Medical University & statutory councils.
            </p>
          </div>

          <button
            onClick={() => onSelectCollegeForModal(college.id)}
            className="btn-primary px-6 py-3 rounded-full bg-[#12161A] hover:bg-black text-white font-bold text-xs uppercase tracking-wider self-start md:self-auto shadow-sm cursor-pointer"
          >
            Admissions Enquiry
          </button>
        </div>

        {/* Programs Filter Tabs for Nursing */}
        {isNursing ? (
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <button
              onClick={() => setNursingProgramTab('all')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                nursingProgramTab === 'all'
                  ? 'bg-[#0C2D57] text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-blue-50/70 hover:text-[#0C2D57]'
              }`}
            >
              All Academic Programs ({college.keyPrograms.length})
            </button>
            <button
              onClick={() => setNursingProgramTab('available')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                nursingProgramTab === 'available'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'bg-white text-emerald-800 border border-emerald-200 hover:bg-emerald-50'
              }`}
            >
              Currently Available (1)
            </button>
            <button
              onClick={() => setNursingProgramTab('upcoming')}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                nursingProgramTab === 'upcoming'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'bg-white text-amber-800 border border-amber-200 hover:bg-amber-50'
              }`}
            >
              Upcoming Course (1)
            </button>
          </div>
        ) : null}

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(isNursing 
            ? (nursingProgramTab === 'all' 
                ? college.keyPrograms 
                : college.keyPrograms.filter(p => p.status === nursingProgramTab))
            : college.keyPrograms
          ).map((prog, idx) => (
            <div 
              key={idx}
              className={`p-7 rounded-3xl bg-white border ${college.themeClasses.cardBorder} shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6 ${
                isNursing ? 'hover:border-slate-300' : ''
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    prog.status === 'upcoming' 
                      ? 'bg-amber-100 text-amber-800 border border-amber-200' 
                      : college.themeClasses.pill
                  }`}>
                    {prog.badge || prog.duration}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                    {prog.seats}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-bold font-display text-[#12161A]">
                    {prog.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    <strong className="text-slate-700">Eligibility:</strong> {prog.eligibility}
                  </p>
                </div>

                <div className="pt-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                    Key Highlights
                  </span>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {prog.highlights.map((h, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 ${college.themeClasses.accentText}`} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectCollegeForModal(college.id)}
                  className={`font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors ${college.themeClasses.accentText}`}
                >
                  <span>Enquire Seat for this Program</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          3. INFRASTRUCTURE SECTION: "Hands-On Infrastructure"
             (Pure high-quality clinical/lab images for all 3 constituent colleges)
          ========================================================================= */}
      <section id="infrastructure" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-16 scroll-mt-24">
        <div className={`p-8 sm:p-12 rounded-3xl bg-white border ${college.themeClasses.cardBorder} shadow-sm ${
          isNursing ? 'border-slate-200 shadow-md' :
          isPharmacy ? 'border-emerald-200/90 shadow-[0_12px_40px_rgba(5,150,105,0.08)]' :
          'border-blue-200/90 shadow-[0_12px_40px_rgba(37,99,235,0.08)]'
        }`}>
          
          {/* Preserved Section Heading & Subheading */}
          <div className="max-w-2xl mb-8">
            <span className={`text-xs font-bold uppercase tracking-wider ${college.themeClasses.accentText}`}>
              Hands-On Infrastructure
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#12161A] mt-1">
              Advanced Skill Labs & Training Stations
            </h3>
          </div>

          {/* =====================================================================
              CLEAN CARD-BASED IMAGE GRID (Photo + Lab Title Only)
              ===================================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(isNursing ? skillLabImages.slice(0, 6) : skillLabImages.slice(0, 3)).map((lab, idx) => (
              <div 
                key={idx}
                className={`group relative rounded-2xl overflow-hidden bg-white border shadow-sm hover:shadow-xl transition-all duration-300 ${
                  isNursing ? 'border-blue-200/80 hover:border-blue-400' :
                  isPharmacy ? 'border-emerald-200/80 hover:border-emerald-400' :
                  'border-blue-200/80 hover:border-blue-400'
                }`}
              >
                <div className={`relative aspect-[16/10] overflow-hidden ${
                  isNursing ? 'bg-blue-50' : isPharmacy ? 'bg-emerald-50' : 'bg-blue-50'
                }`}>
                  <img 
                    src={lab.image} 
                    alt={lab.alt || lab.title}
                    title={lab.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"></div>
                  
                  {/* Lab Name Only */}
                  <div className="absolute bottom-3 left-4 right-4 text-white">
                    <h4 className="font-bold text-sm sm:text-base leading-snug drop-shadow-sm font-display text-white">
                      {lab.title}
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Nursing Dedicated Link to Full Photographic Gallery */}
          {isNursing && (
            <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-500">
                Featuring real-time operational training suites, simulation mannequins, and central library stacks.
              </span>
              <Link
                to="/colleges/nursing/gallery"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-xs shadow-sm transition-all"
              >
                <span>View Full Photo Gallery (16 Photos)</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* =========================================================================
          4. ENHANCED COLLEGE PHOTO GALLERY SECTION (Events & Celebrations Carousel)
          ========================================================================= */}
      <section id="gallery" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-16 scroll-mt-24">
        
        {/* Section Header with Left / Right Scroll Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className={`text-xs font-bold uppercase tracking-wider ${college.themeClasses.accentText}`}>
              Campus Moments & Culture
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold font-display text-[#12161A] mt-1">
              Events & Celebrations Gallery
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              Vibrant campus celebrations, clinical ceremonies, festive gatherings, and student achievements.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {isNursing && (
              <Link
                to="/colleges/nursing/gallery"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white hover:bg-slate-50 text-[#0C2D57] font-bold text-xs border border-slate-200 shadow-xs transition-all"
              >
                <span>View All 25 Photos</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            )}

            {/* Dedicated Events & Celebrations Active Badge */}
            <span className={`px-4 py-1.5 rounded-full text-xs font-bold shadow-xs border ${college.themeClasses.primary}`}>
              Events & Celebrations
            </span>

            {/* Scroll Navigation Arrows */}
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => scrollGallery('left')}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-[#E6DECE] flex items-center justify-center text-slate-700 shadow-xs transition-all cursor-pointer active:scale-95"
                title="Scroll Left"
                aria-label="Scroll gallery left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollGallery('right')}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-[#E6DECE] flex items-center justify-center text-slate-700 shadow-xs transition-all cursor-pointer active:scale-95"
                title="Scroll Right"
                aria-label="Scroll gallery right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Scroll Gallery Container (Scroll Type - No Congested Rows) */}
        <div
          ref={galleryScrollRef}
          className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-6 pt-2 no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {currentGalleryList.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className={`w-[280px] sm:w-[340px] lg:w-[360px] shrink-0 snap-start group relative rounded-2xl overflow-hidden bg-white border ${college.themeClasses.cardBorder} shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col`}
            >
              {/* Clean Photo */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  title={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Single Line Caption */}
              <div className="px-4 py-3 bg-white">
                <h4 className="text-xs sm:text-sm font-bold font-display text-[#12161A] group-hover:text-[#0C2D57] transition-colors truncate">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div 
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setLightboxImage(null)}
          >
            <div 
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-white/20 my-auto text-[#12161A]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close enlarged preview"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-black">
                <img
                  src={lightboxImage.image}
                  alt={lightboxImage.title}
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="p-6 sm:p-8 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700">
                    {lightboxImage.category}
                  </span>
                  <span className="text-xs text-slate-500 font-medium">
                    {lightboxImage.date}
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold font-display text-[#12161A]">
                  {lightboxImage.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {lightboxImage.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* =========================================================================
          4B. INSTITUTION-SPECIFIC CIRCULARS & NOTIFICATIONS
          ========================================================================= */}
      <section id="notices" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-16 scroll-mt-24">
        <div className={`p-8 sm:p-10 rounded-3xl bg-white border ${college.themeClasses.cardBorder} shadow-sm`}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-[#0C2D57] text-xs font-bold uppercase tracking-wider mb-2">
                <Bell className="w-3.5 h-3.5 text-emerald-600" />
                <span>Notice Board</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold font-display text-[#12161A]">
                {college.shortTitle} Notice Board
              </h3>
            </div>
            <Link
              to="/#news-notices"
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border ${college.themeClasses.pill} hover:shadow-xs transition-all self-start md:self-auto`}
            >
              <span>All Institutions Notice Board</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {collegeNotifications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              {collegeNotifications.slice(0, 4).map((notice) => {
                const catBadge = CATEGORY_BADGE_STYLES[notice.category] || CATEGORY_BADGE_STYLES.General;
                const dateParts = formatNotificationDate(notice.publishDate);
                const isUrgent = notice.priority === 'urgent';
                const isImportant = notice.priority === 'important';

                return (
                  <article
                    key={notice.id}
                    onClick={() => openNotificationDetail(notice)}
                    className={`p-4 sm:p-5 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between gap-3 ${
                      isUrgent
                        ? 'border-rose-200 bg-rose-50/30 hover:bg-rose-50/60'
                        : isImportant
                          ? 'border-amber-200 bg-amber-50/20 hover:bg-amber-50/45'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-white hover:shadow-md'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${catBadge}`}>
                            {notice.category}
                          </span>
                          {isUrgent && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase bg-rose-600 text-white">
                              Urgent
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] font-bold text-slate-500 shrink-0">
                          {dateParts.month} {dateParts.day}
                        </span>
                      </div>

                      <h4 className="text-sm sm:text-base font-bold font-display text-[#12161A] group-hover:text-[#0C2D57] leading-snug line-clamp-2">
                        {notice.title}
                      </h4>
                    </div>

                    <div className="flex items-center justify-end text-[11px]">
                      <span className={`font-bold flex items-center gap-1 ${college.themeClasses.accentText}`}>
                        <span>Read Details</span>
                        <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="py-10 text-center text-slate-500 text-sm">
              No active notifications for {college.shortTitle} right now.
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

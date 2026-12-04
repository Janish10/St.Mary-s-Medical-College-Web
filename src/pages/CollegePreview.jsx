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
import CollegeIntroduction from '../components/CollegeIntroduction';
import ProgramDirectory from '../components/ProgramDirectory';
import NursingCommittees from './nursing/NursingCommittees';
import NursingAcademics from './nursing/NursingAcademics';
import NursingAdmissions from './nursing/NursingAdmissions';
import NursingGallery from './nursing/NursingGallery';
import NursingContact from './nursing/NursingContact';

export default function CollegePreview({ onOpenAdmissionModal, onSelectCollegeForModal }) {
  const { id, subpage } = useParams();
  useScrollReveal(`${id || 'nursing'}-${subpage || 'main'}`);
  const college = constituentColleges.find(c => c.id === id) || constituentColleges[0];

  const isNursing = college.id === 'nursing';
  const isPharmacy = college.id === 'pharmacy';

  // React Rules of Hooks: Hooks MUST be executed unconditionally on every render
  const { getCollegeNotifications, openNotificationDetail } = useNotifications();
  const galleryScrollRef = useRef(null);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [nursingProgramTab, setNursingProgramTab] = useState('all');

  const collegeNotifications = getCollegeNotifications(college.id);

  useEffect(() => {
    if (!lightboxImage) return;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setLightboxImage(null); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [lightboxImage]);

  // Dedicated Route Pages for St. Mary's Institute of Nursing
  if (isNursing && subpage) {
    if (subpage === 'about') {
      return (
        <div className="min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]">
          <NursingAbout onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'committees') {
      return (
        <div className="min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]">
          <NursingCommittees onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'academics') {
      return (
        <div className="min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]">
          <NursingAcademics onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'admissions') {
      return (
        <div className="min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]">
          <NursingAdmissions onOpenAdmissionModal={() => onOpenAdmissionModal('nursing')} />
        </div>
      );
    }
    if (subpage === 'gallery') {
      return (
        <div className="min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]">
          <NursingGallery />
        </div>
      );
    }
    if (subpage === 'contact') {
      return (
        <div className="min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]">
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
    <div className={`college-page institute-page institute-${college.id} min-h-screen text-[#11161C] pb-24 bg-[#F5F8FA]`}>
      
      {/* =========================================================================
          1. ABOUT SECTION / HERO BANNER (With Official Crest & Distinction)
          ========================================================================= */}
      <CollegeIntroduction key={college.id} college={college} onApply={onSelectCollegeForModal} />

      {/* =========================================================================
          PRINCIPAL SECTION (Specifically for St. Mary's Institute of Nursing)
          ========================================================================= */}
      {isNursing && (
        <section id="principal" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-14 pb-6 scroll-mt-24">
          <div className="scroll-reveal bg-white rounded-2xl p-6 sm:p-12 border border-[#DCE5EB] shadow-[0_14px_38px_-14px_rgba(17,22,28,0.1)] flex flex-col items-center text-center">
            
            <div className="max-w-2xl mx-auto mb-6">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F8FA] border border-[#DCE5EB] text-[#11161C] text-xs font-bold uppercase tracking-wider mb-2">
                <GraduationCap className="w-3.5 h-3.5 text-[#0C2D57]" />
                <span>Academic Leadership • Institute of Nursing</span>
              </span>
            </div>

            {/* Principal Official Portrait */}
            <div className="relative group mb-6">
              <div className="w-64 h-76 sm:w-80 sm:h-96 md:w-96 md:h-[430px] rounded-2xl overflow-hidden shadow-[0_18px_40px_-14px_rgba(17,22,28,0.22)] border border-[#DCE5EB] bg-[#F5F8FA] transition-all duration-300">
                <img
                  src="/principal-nursing.jpg"
                  alt="Dr. Shermila Jones - Principal, St. Mary's Institute of Nursing"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  style={{ imageRendering: '-webkit-optimize-contrast' }}
                />
              </div>
            </div>

            {/* Concise Message Placed Directly UNDER the Photo */}
            <div className="max-w-2xl space-y-2.5">
              <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] tracking-tight">
                Dr. Shermila Jones
              </h3>
              <p className="text-sm sm:text-base font-bold text-[#0C2D57] tracking-wide">
                M.Sc (N)., M.Sc(Psy)., Ph.D(N)., D.Sc.
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-[#55606E] font-semibold">
                Principal, St. Mary’s Institute of Nursing
              </p>

              <blockquote className="font-serif text-[#1E242B] text-base sm:text-lg leading-relaxed italic bg-[#F5F8FA] rounded-2xl p-6 sm:p-7 border border-[#DCE5EB] mt-4">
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
          <div className="scroll-reveal relative overflow-hidden bg-[#0A213F] text-white rounded-2xl p-8 sm:p-10 border border-white/10 shadow-[0_20px_44px_-14px_rgba(10,33,63,0.45)] flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="bg-dark-grid absolute inset-0 opacity-45 pointer-events-none" />
            <div className="relative space-y-3 text-center lg:text-left max-w-2xl">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/15">
                <ShieldCheck className="w-4 h-4 text-blue-200" />
                <span>Statutory Campus Governance</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-white">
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

            <div className="relative shrink-0">
              <Link
                to="/colleges/nursing/committees"
                className="btn-primary px-7 py-3.5 rounded-full bg-white text-[#0A213F] font-semibold text-xs hover:bg-emerald-50 shadow-md flex items-center gap-2"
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
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DCE5EB] pb-5 mb-10">
          <div>
            <span className={`text-xs font-bold uppercase tracking-[0.14em] ${college.themeClasses.accentText}`}>
              Curriculum & Degrees
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-serif text-[#11161C] mt-1 tracking-[-0.02em]">
              Degree Pathways & Programs
            </h2>
            <p className="text-[#55606E] text-sm mt-1">
              Affiliated with The Tamil Nadu Dr. M.G.R. Medical University & statutory councils.
            </p>
          </div>

          <button
            onClick={() => onSelectCollegeForModal(college.id)}
            className="btn-primary px-6 py-3 rounded-full bg-[#11161C] hover:bg-[#087E83] text-white font-semibold text-xs uppercase tracking-wider self-start md:self-auto shadow-sm cursor-pointer"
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

        <ProgramDirectory college={college} onApply={onSelectCollegeForModal} programs={isNursing && nursingProgramTab !== 'all' ? college.keyPrograms.filter((program) => program.status === nursingProgramTab) : college.keyPrograms} />
      </section>

      <section id="departments" className="department-section">
        <div className="section-heading"><span className="eyebrow">Academic Departments</span><h2>Specialist education. Clinical expertise.</h2></div>
        <div className="department-grid">{college.departments.map((department) => <article key={department.name} className="department-card scroll-reveal"><h3>{department.name}</h3><p>{department.desc}</p></article>)}</div>
      </section>

      {/* =========================================================================
          3. INFRASTRUCTURE SECTION: "Hands-On Infrastructure"
             (Pure high-quality clinical/lab images for all 3 constituent colleges)
          ========================================================================= */}
      <section id="infrastructure" className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pt-16 scroll-mt-24">
        <div className="scroll-reveal p-8 sm:p-12 rounded-2xl bg-white border border-[#DCE5EB] shadow-[0_14px_38px_-14px_rgba(17,22,28,0.09)]">
          
          {/* Preserved Section Heading & Subheading */}
          <div className="max-w-2xl border-b border-[#E2E9E4] pb-4 mb-8">
            <span className={`text-xs font-bold uppercase tracking-[0.14em] ${college.themeClasses.accentText}`}>
              Hands-On Infrastructure
            </span>
            <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] mt-1">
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
                style={{ animationDelay: `${idx * 130}ms` }}
                className={`reveal-scale group relative rounded-2xl overflow-hidden bg-white border shadow-sm hover:shadow-xl transition-all duration-300 ${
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
                    loading="lazy" decoding="async"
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
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCE5EB] pb-5 mb-8">
          <div>
            <span className={`text-xs font-bold uppercase tracking-[0.14em] ${college.themeClasses.accentText}`}>
              Campus Moments & Culture
            </span>
            <h3 className="text-3xl sm:text-4xl font-semibold font-serif text-[#11161C] mt-1 tracking-[-0.02em]">
              Events & Celebrations Gallery
            </h3>
            <p className="text-[#55606E] text-sm mt-1">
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
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-[#DCE5EB] flex items-center justify-center text-slate-700 shadow-xs transition-all cursor-pointer active:scale-95"
                title="Scroll Left"
                aria-label="Scroll gallery left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollGallery('right')}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-100 border border-[#DCE5EB] flex items-center justify-center text-slate-700 shadow-xs transition-all cursor-pointer active:scale-95"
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
              onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setLightboxImage(item); } }}
              role="button"
              tabIndex={0}
              aria-label={`View ${item.title}`}
              className={`w-[280px] sm:w-[340px] lg:w-[360px] shrink-0 snap-start group relative rounded-2xl overflow-hidden bg-white border ${college.themeClasses.cardBorder} shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col`}
            >
              {/* Clean Photo */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  title={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy" decoding="async"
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
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-backdropIn"
            onClick={() => setLightboxImage(null)}
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.title}
          >
            <div 
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-[0_32px_70px_-16px_rgba(0,0,0,0.45)] border border-white/20 my-auto text-[#12161A] animate-modalIn"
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
        <div className="scroll-reveal p-8 sm:p-10 rounded-2xl bg-white border border-[#DCE5EB] shadow-[0_14px_38px_-14px_rgba(17,22,28,0.09)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E2E9E4]">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F5F8FA] border border-[#DCE5EB] text-[#0C2D57] text-xs font-bold uppercase tracking-wider mb-2">
                <Bell className="w-3.5 h-3.5 text-emerald-700" />
                <span>Notice Board</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C]">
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

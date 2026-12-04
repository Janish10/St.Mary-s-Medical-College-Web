import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ArrowUp, ArrowUpRight, ShieldCheck, ChevronLeft, ChevronRight, 
  Bell, Calendar, ZoomIn, X, GraduationCap,
  Play, Pause, ExternalLink
} from 'lucide-react';
import { 
  institutionInfo,
  accreditationsList, 
  institutionalLeadership,
  homeHeroSlides,
  campusVideoTour,
  studentTestimonials
} from '../data/portalData';
import { useNotifications } from '../context/NotificationContext';
import { 
  INSTITUTION_CONFIG, 
  formatNotificationDate
} from '../data/notificationsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Home() {
  useScrollReveal('home');
  const [heroPaused, setHeroPaused] = useState(false);
  const [heroInteracting, setHeroInteracting] = useState(false);
  const { noticeBoardNotifications, openNotificationDetail } = useNotifications();
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [infraPage, setInfraPage] = useState(0);
  const [selectedInfraIndex, setSelectedInfraIndex] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const activeHeroSlide = homeHeroSlides[currentHeroSlide] || homeHeroSlides[0];
  const activeTestimonial = studentTestimonials[testimonialIndex] || studentTestimonials[0];

  // Leave time to read; pause during interaction and respect reduced motion.
  useEffect(() => {
    if (heroPaused || heroInteracting || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % homeHeroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [heroPaused, heroInteracting, currentHeroSlide]);

  // Auto-cycle student testimonials cleanly every 7 seconds
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % studentTestimonials.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Close video tour modal on Escape key
  useEffect(() => {
    if (!isVideoModalOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsVideoModalOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVideoModalOpen]);

  const latestNewsNotices = noticeBoardNotifications.filter(n => n.category !== 'Events');
  const upcomingEventNotices = noticeBoardNotifications.filter(n => n.category === 'Events');

  const campusGallery = [
    {
      title: "Clinical Simulation & Nursing Lab",
      tag: "Skill Training",
      image: "/gallery/nursing/st-marys-nursing-foundation-practical-simulation-lab.jpg",
      description: "High-fidelity patient mannequins, bedside nursing stations, and guided clinical skill workstations aligned with INC standards."
    },
    {
      title: "Central Medical Library",
      tag: "Knowledge Hub",
      image: "/gallery/nursing/st-marys-central-medical-library-reading-hall.jpg",
      description: "Spacious quiet reading hall stocked with medical science, nursing, and pharmacy reference volumes and journals."
    },
    {
      title: "Modular OT & Clinical Suites",
      tag: "Advanced Tech",
      image: "/gallery/nursing/st-marys-modular-operation-theatre-c-arm-surgical-suite.jpg",
      description: "Laminar-airflow sterile operation theatre and C-Arm fluoroscopy training suite for hands-on surgical and allied health readiness."
    },
    {
      title: "St. Mary's College Campus",
      tag: "Campus Life",
      image: "/nursing-hero-hd-1.jpg",
      description: "Modern multi-storey academic block and landscaped campus portico in Chinthamani, Puliangudi."
    },
    {
      title: "Obstetrics & Gynaecology Lab",
      tag: "Specialty Lab",
      image: "/gallery/nursing/st-marys-obstetrics-and-gynaecology-nursing-lab.jpg",
      description: "Dedicated maternal-infant clinical simulation bay with newborn care stations and delivery procedure models."
    },
    {
      title: "Smart Digital Classrooms",
      tag: "Interactive Learning",
      image: "/gallery/nursing/st-marys-nursing-smart-digital-classroom-lecture-hall.jpg",
      description: "Bright, well-ventilated lecture halls equipped with interactive smart boards and multimedia teaching aids."
    },
    {
      title: "Digital E-Library & Research",
      tag: "E-Resources",
      image: "/gallery/nursing/st-marys-digital-e-library-medical-book-stacks.jpg",
      description: "Curated digital journal subscriptions, university exam archives, and department-wise textbook stacks."
    },
    {
      title: "Campus Dining & Amenities",
      tag: "Student Facilities",
      image: "/gallery/nursing/st-marys-medical-college-campus-dining-hall-mess.jpg",
      description: "Clean, spacious institutional dining hall providing hygienic meals for hostellers and day scholars."
    }
  ];

  const INFRA_PAGE_SIZE = 4;
  const totalInfraPages = Math.ceil(campusGallery.length / INFRA_PAGE_SIZE);
  const infraStartIndex = infraPage * INFRA_PAGE_SIZE;
  const visibleInfraItems = campusGallery.slice(infraStartIndex, infraStartIndex + INFRA_PAGE_SIZE);

  useEffect(() => {
    if (selectedInfraIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedInfraIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedInfraIndex((prev) => (prev + 1) % campusGallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setSelectedInfraIndex((prev) => (prev - 1 + campusGallery.length) % campusGallery.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedInfraIndex, campusGallery.length]);

  const activeInfraItem =
    selectedInfraIndex !== null ? campusGallery[selectedInfraIndex] : null;

  return (
    <div className="home-page bg-[#F5F8FA] text-[#11161C]">
      
      {/* =========================================================================
          1. HERO SECTION (Editorial Architectural Showcase)
          ========================================================================= */}
      <section className="campus-hero" aria-label="Our institutions" onMouseEnter={() => setHeroInteracting(true)} onMouseLeave={() => setHeroInteracting(false)} onFocusCapture={() => setHeroInteracting(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setHeroInteracting(false); }}>
        <div className="campus-hero-copy">
          <div className="hero-eyebrow hero-stagger-1">St. Mary’s Medical College</div>
          <div key={activeHeroSlide.src} className="campus-hero-story">
            <h1 className="hero-stagger-1">{activeHeroSlide.headline}</h1>
            <p className="hero-stagger-2">{activeHeroSlide.description}</p>
            <a href="#colleges" className="hero-stagger-3 campus-cta">Explore 3 Colleges</a>
          </div>
          <div className="campus-hero-controls">
            <div className="campus-slide-tracks">
              {homeHeroSlides.map((slide, idx) => (
                <button key={slide.src} type="button" onClick={() => setCurrentHeroSlide(idx)} aria-label={`View ${slide.institutionName}`} aria-pressed={currentHeroSlide === idx} title={slide.institutionName}>
                  <span className={currentHeroSlide === idx ? 'active' : ''} style={{ animationPlayState: heroPaused || heroInteracting ? 'paused' : 'running' }} />
                </button>
              ))}
            </div>
            <div className="campus-slide-buttons">
              <button type="button" onClick={() => setCurrentHeroSlide((prev) => (prev - 1 + homeHeroSlides.length) % homeHeroSlides.length)} aria-label="Previous institution slide"><ChevronLeft size={20} /></button>
              <button type="button" onClick={() => setHeroPaused((paused) => !paused)} aria-label={heroPaused ? 'Play institution slideshow' : 'Pause institution slideshow'}>{heroPaused ? <Play size={16} /> : <Pause size={16} />}</button>
              <button type="button" onClick={() => setCurrentHeroSlide((prev) => (prev + 1) % homeHeroSlides.length)} aria-label="Next institution slide"><ChevronRight size={20} /></button>
            </div>
          </div>
        </div>
        <div className="campus-hero-media">
          {homeHeroSlides.map((slide, idx) => (
            <div key={slide.src} className={`campus-hero-frame ${idx === currentHeroSlide ? 'is-active' : ''}`}>
              <img src={slide.src} alt={slide.alt} className={slide.objectPosition || 'object-center'} loading={idx === 0 ? 'eager' : 'lazy'} fetchPriority={idx === 0 ? 'high' : 'auto'} />
            </div>
          ))}
          <div className="campus-image-caption"><span>{activeHeroSlide.institutionName}</span><span className="campus-caption-line" /></div>
        </div>
      </section>

      <section className="campus-overview" aria-label="College overview">
        <div className="section-heading"><span className="eyebrow">St. Mary’s Medical College</span><h2>{institutionInfo.tagline}</h2></div>
        <p>Run by {institutionInfo.contact.trustName}</p>
        <div className="campus-facts">{institutionInfo.stats.map((stat) => <div key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
      </section>

      {/* =========================================================================
          2. GROUP OF INSTITUTIONS (Editorial Architectural Showcase Cards)
          ========================================================================= */}
      <section
        id="colleges"
        className="relative w-full bg-[#EDF3F6] bg-architectural-grid border-y border-[#DCE5EB] py-16 sm:py-24 scroll-mt-20 z-10"
        aria-label="Group of Institutions"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="border-b border-[#CCD8D0] pb-5 mb-10 sm:mb-12 scroll-reveal">
            <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.65rem] lg:text-[3rem] text-[#11161C] tracking-[-0.02em] leading-tight">
              Group of Institutions
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* 01. St. Mary’s Institute of Nursing */}
            <Link
              to="/colleges/nursing"
              className="scroll-reveal college-showcase-card group rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-1.5 w-full bg-[#9E1C56]" />
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src="/group-nursing-card.jpg"
                    alt="St. Mary's Institute of Nursing clinical team"
                    className="w-full h-full object-cover object-top scale-[1.02] group-hover:scale-[1.07] transition-transform duration-700 ease-out"
                    loading="lazy" decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="font-serif font-semibold text-2xl sm:text-[1.6rem] text-[#11161C] tracking-[-0.015em] leading-snug group-hover:text-[#9E1C56] transition-colors duration-200">
                    St. Mary’s Institute of Nursing
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#55606E] leading-relaxed">
                    INC-approved clinical simulation suites, maternal-child care, and 1,200+ bed hospital postings.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E9E4] flex items-center justify-end">
                  <span className="w-10 h-10 rounded-full border border-[#CCD8D0] bg-[#F5F8FA] text-[#11161C] group-hover:bg-[#9E1C56] group-hover:border-[#9E1C56] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.25] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            </Link>

            {/* 02. St. Mary’s Institute of Pharmacy */}
            <Link
              to="/colleges/pharmacy"
              style={{ transitionDelay: '100ms' }}
              className="scroll-reveal college-showcase-card group rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-1.5 w-full bg-[#087E83]" />
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src="/group-pharmacy-card.jpg"
                    alt="St. Mary's Institute of Pharmacy research laboratory"
                    className="w-full h-full object-cover object-top scale-[1.02] group-hover:scale-[1.07] transition-transform duration-700 ease-out"
                    loading="lazy" decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="font-serif font-semibold text-2xl sm:text-[1.6rem] text-[#11161C] tracking-[-0.015em] leading-snug group-hover:text-[#087E83] transition-colors duration-200">
                    St. Mary’s Institute of Pharmacy
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#55606E] leading-relaxed">
                    PCI-approved Pharm.D &amp; B.Pharm education with pharmacology and drug formulation labs.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E9E4] flex items-center justify-end">
                  <span className="w-10 h-10 rounded-full border border-[#CCD8D0] bg-[#F5F8FA] text-[#11161C] group-hover:bg-[#087E83] group-hover:border-[#087E83] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.25] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            </Link>

            {/* 03. St. Mary’s Institute of Medical Science */}
            <Link
              to="/colleges/allied-health"
              style={{ transitionDelay: '200ms' }}
              className="scroll-reveal college-showcase-card group rounded-2xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-1.5 w-full bg-[#122990]" />
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src="/group-medical-card.jpg"
                    alt="St. Mary's Institute of Medical Science diagnostics lab"
                    className="w-full h-full object-cover object-center scale-[1.02] group-hover:scale-[1.07] transition-transform duration-700 ease-out"
                    loading="lazy" decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                <div>
                  <h3 className="font-serif font-semibold text-2xl sm:text-[1.6rem] text-[#11161C] tracking-[-0.015em] leading-snug group-hover:text-[#122990] transition-colors duration-200">
                    St. Mary’s Institute of Medical Science
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-[#55606E] leading-relaxed">
                    Hands-on training in diagnostic imaging, modular operation theatres, and clinical care.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E2E9E4] flex items-center justify-end">
                  <span className="w-10 h-10 rounded-full border border-[#CCD8D0] bg-[#F5F8FA] text-[#11161C] group-hover:bg-[#122990] group-hover:border-[#122990] group-hover:text-white flex items-center justify-center transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.25] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FOUNDER & DIRECTORS (Editorial Portrait Gallery)
          ========================================================================= */}
      <section
        id="leadership" className="leadership-section w-full bg-[#F5F8FA] border-b border-[#DCE5EB] py-16 sm:py-20 relative z-10"
        aria-label="Founder and Directors"
      >
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="border-b border-[#DCE5EB] pb-5 mb-10 sm:mb-12 scroll-reveal">
            <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.65rem] lg:text-[3rem] text-[#11161C] tracking-[-0.02em] leading-tight">
              Founder &amp; Directors
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {institutionalLeadership.map((leader, idx) => {
              const portraitPos =
                idx === 0
                  ? 'object-[center_30%]'
                  : idx === 1
                  ? 'object-top'
                  : 'object-[center_75%]';
              return (
              <article
                key={idx}
                className="reveal-scale group flex flex-col"
                style={{ transitionDelay: `${idx * 100}ms` }}
                aria-label={`${leader.name} - ${leader.role}`}
              >
                <figure className="relative w-full aspect-[4/4.5] rounded-2xl overflow-hidden bg-[#E8EEEA] border border-[#DCE5EB] shadow-[0_14px_34px_-14px_rgba(17,22,28,0.16)] group-hover:shadow-[0_24px_48px_-14px_rgba(17,22,28,0.24)] group-hover:-translate-y-1 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
                  <img
                    src={leader.image}
                    alt={`${leader.name} - ${leader.designation} of St. Mary's Medical College`}
                    title={`${leader.name} (${leader.designation})`}
                    className={`w-full h-full object-cover ${portraitPos} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                    loading="lazy" decoding="async"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl" />
                </figure>

                <figcaption className="pt-4 mt-4 border-t border-[#DCE5EB] px-0.5">
                  <h3 className="font-serif font-semibold text-xl sm:text-[1.4rem] text-[#11161C] tracking-[-0.015em] leading-snug group-hover:text-[#0C2D57] transition-colors">
                    {leader.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#55606E] mt-1">
                    {leader.designation}
                  </p>
                </figcaption>
              </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. LATEST NEWS UPDATES & UPCOMING EVENTS (Two-Column Broadsheet Board)
          ========================================================================= */}
      <section
        id="news-notices"
        className="w-full bg-[#EDF3F6] border-b border-[#DCE5EB] py-16 sm:py-20 scroll-mt-20"
        aria-label="Latest News Updates and Upcoming Events"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="border-b border-[#CCD8D0] pb-5 mb-10 sm:mb-12 scroll-reveal">
            <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.65rem] lg:text-[3rem] text-[#11161C] tracking-[-0.02em] leading-tight">
              News &amp; Notice Board
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Part 1: Latest News Updates */}
            <div className="scroll-reveal bg-white rounded-2xl border border-[#CCD8D0] shadow-[0_14px_34px_-16px_rgba(17,22,28,0.12)] overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-[#0D213D] text-white flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-emerald-400" />
                  <h3 className="font-serif font-semibold text-xl sm:text-[1.35rem] tracking-tight">
                    Latest News Updates
                  </h3>
                </div>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400"></span>
                </span>
              </div>

              {latestNewsNotices.length > 0 ? (
                <div className="vertical-ticker-mask relative h-[310px] sm:h-[330px] overflow-hidden px-4 sm:px-5">
                  <div
                    className="animate-vertical-scroll-slow divide-y divide-[#E8EEEA]"
                    style={{
                      animationDuration: `${Math.max(18, latestNewsNotices.length * 4.8)}s`
                    }}
                  >
                    {[...latestNewsNotices, ...latestNewsNotices].map((notice, idx) => {
                      const instMeta = INSTITUTION_CONFIG[notice.institution] || INSTITUTION_CONFIG.all;
                      const dateParts = formatNotificationDate(notice.publishDate);
                      const isUrgent = notice.priority === 'urgent';

                      return (
                        <button
                          key={`news-${notice.id}-${idx}`}
                          type="button"
                          onClick={() => openNotificationDetail(notice)}
                          className="w-full text-left py-4 px-2.5 flex items-center gap-4 hover:bg-[#F5F8FA] rounded-xl transition-all duration-200 cursor-pointer group"
                        >
                          <div className="shrink-0 w-14 text-center rounded-xl bg-[#F5F8FA] border border-[#DCE5EB] group-hover:border-[#0D213D]/35 py-1.5 px-1 transition-colors">
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#55606E]">
                              {dateParts.month}
                            </span>
                            <span className="block text-lg font-extrabold text-[#0D213D] leading-tight tabular-nums">
                              {dateParts.day}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-xs font-bold text-[#087E83] uppercase tracking-wider">
                                {instMeta.shortLabel}
                              </span>
                              {isUrgent && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-rose-600 text-white">
                                  Urgent
                                </span>
                              )}
                            </div>
                            <h4 className="text-sm sm:text-base font-semibold text-[#11161C] group-hover:text-[#0D213D] leading-snug line-clamp-2 transition-colors">
                              {notice.title}
                            </h4>
                          </div>

                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#087E83] group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-[310px] flex items-center justify-center text-base text-slate-500 px-6 text-center">
                  No active news updates right now.
                </div>
              )}
            </div>

            {/* Part 2: Upcoming Events */}
            <div className="scroll-reveal bg-white rounded-2xl border border-[#CCD8D0] shadow-[0_14px_34px_-16px_rgba(17,22,28,0.12)] overflow-hidden flex flex-col" style={{ transitionDelay: '100ms' }}>
              <div className="px-6 py-4 bg-[#0B4631] text-white flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-emerald-300" />
                  <h3 className="font-serif font-semibold text-xl sm:text-[1.35rem] tracking-tight">
                    Upcoming Events
                  </h3>
                </div>
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
                </span>
              </div>

              {upcomingEventNotices.length > 0 ? (
                <div className="vertical-ticker-mask relative h-[310px] sm:h-[330px] overflow-hidden px-4 sm:px-5">
                  <div
                    className="animate-vertical-scroll-slow divide-y divide-[#E8EEEA]"
                    style={{
                      animationDuration: `${Math.max(
                        15,
                        (upcomingEventNotices.length <= 3
                          ? upcomingEventNotices.length * 2
                          : upcomingEventNotices.length) * 4.2
                      )}s`
                    }}
                  >
                    {(upcomingEventNotices.length <= 3
                      ? [
                          ...upcomingEventNotices,
                          ...upcomingEventNotices,
                          ...upcomingEventNotices,
                          ...upcomingEventNotices
                        ]
                      : [...upcomingEventNotices, ...upcomingEventNotices]
                    ).map((eventItem, idx) => {
                      const instMeta = INSTITUTION_CONFIG[eventItem.institution] || INSTITUTION_CONFIG.all;
                      const dateParts = formatNotificationDate(eventItem.publishDate);

                      return (
                        <button
                          key={`event-${eventItem.id}-${idx}`}
                          type="button"
                          onClick={() => openNotificationDetail(eventItem)}
                          className="w-full text-left py-4 px-2.5 flex items-center gap-4 hover:bg-[#F5F8FA] rounded-xl transition-all duration-200 cursor-pointer group"
                        >
                          <div className="shrink-0 w-14 text-center rounded-xl bg-emerald-50/70 border border-emerald-200/80 group-hover:border-[#0B4631]/40 py-1.5 px-1 transition-colors">
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#087E83]">
                              {dateParts.month}
                            </span>
                            <span className="block text-lg font-extrabold text-emerald-950 leading-tight tabular-nums">
                              {dateParts.day}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <span className="block text-xs font-bold text-[#55606E] uppercase tracking-wider mb-0.5">
                              {instMeta.shortLabel}
                            </span>
                            <h4 className="text-sm sm:text-base font-semibold text-[#11161C] group-hover:text-[#0B4631] leading-snug line-clamp-2 transition-colors">
                              {eventItem.title}
                            </h4>
                          </div>

                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-[#087E83] group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-[310px] flex items-center justify-center text-sm text-slate-500 px-6 text-center">
                  No upcoming events scheduled right now.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. CAMPUS INFRASTRUCTURE (Header-Aligned Controls + Gallery Stage)
          ========================================================================= */}
      <section
        id="campus-life"
        className="w-full bg-[#FCFBF8] border-b border-[#DCE5EB] py-16 sm:py-20 scroll-mt-20"
        aria-label="Campus Infrastructure"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="flex items-end justify-between gap-4 border-b border-[#DCE5EB] pb-5 mb-10 sm:mb-12 scroll-reveal">
            <h2 className="font-serif font-semibold text-[2rem] sm:text-[2.65rem] lg:text-[3rem] text-[#11161C] tracking-[-0.02em] leading-tight">
              Campus Infrastructure
            </h2>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setInfraPage((prev) => (prev - 1 + totalInfraPages) % totalInfraPages)
                }
                aria-label="Show previous campus infrastructure photos"
                title="Previous photos"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#11161C] text-[#11161C] hover:text-white border border-[#CCD8D0] shadow-xs hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setInfraPage((prev) => (prev + 1) % totalInfraPages)}
                aria-label="Show next campus infrastructure photos"
                title="Next photos"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-[#11161C] text-[#11161C] hover:text-white border border-[#CCD8D0] shadow-xs hover:scale-105 active:scale-95 flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            key={infraPage}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-fadeIn"
          >
            {visibleInfraItems.map((item, idx) => (
              <button
                key={`${infraPage}-${idx}`}
                type="button"
                onClick={() => setSelectedInfraIndex(infraStartIndex + idx)}
                className="group relative text-left rounded-2xl overflow-hidden border border-[#DCE5EB] shadow-[0_12px_28px_-14px_rgba(17,22,28,0.18)] hover:shadow-[0_24px_48px_-14px_rgba(17,22,28,0.3)] hover:-translate-y-1 aspect-[4/3] bg-slate-900 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#087E83] transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy" decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 group-hover:bg-[#087E83] text-white border border-white/25 backdrop-blur-md flex items-center justify-center transition-all duration-200 group-hover:scale-110">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-emerald-300 block mb-1">
                    {item.tag}
                  </span>
                  <h3 className="font-serif font-semibold text-lg sm:text-[1.2rem] text-white leading-snug">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          5.5 VIDEO TOUR & STUDENT TESTIMONIALS (Cinematic Documentary Band)
          ========================================================================= */}
      <section
        id="video-tour"
        className="relative w-full overflow-hidden py-18 sm:py-24 border-b border-slate-900/20 scroll-mt-20"
        aria-label="Campus Video Tour and Student Testimonials"
      >
        <img
          src={campusVideoTour.backgroundImage}
          alt="St. Mary's Campus Aerial & Academic Block"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy" decoding="async"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, rgba(7, 13, 22, 0.78) 0%, rgba(10, 17, 28, 0.56) 50%, rgba(7, 13, 22, 0.78) 100%)'
          }}
        />

        <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Side: Interactive Video Tour Trigger */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center py-2 sm:py-4 scroll-reveal">
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                aria-label="Play campus video tour"
                className="group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <span className="relative flex items-center justify-center">
                  <span className="play-ring-pulse absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-white/50" />
                  <span className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/80 bg-slate-950/45 group-hover:bg-[#087E83] group-hover:border-emerald-300 text-white backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-300 ease-out group-hover:scale-105">
                    <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-white translate-x-0.5 transition-transform duration-300 group-hover:scale-105" />
                  </span>
                </span>

                <span className="mt-5 font-serif font-semibold text-2xl sm:text-[2rem] text-white tracking-[-0.015em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                  Video Tour
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-950/55 border border-white/25 text-white text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-md shadow-md group-hover:bg-[#087E83] group-hover:border-emerald-400/60 transition-all duration-200">
                  Watch Campus Film
                </span>
              </button>
            </div>

            {/* Right Side: Testimonial Showcase */}
            <div className="lg:col-span-7 scroll-reveal" style={{ transitionDelay: '100ms' }}>
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-[#087E83]/95 border border-emerald-400/30 text-white text-[11px] font-bold uppercase tracking-[0.16em] mb-2 shadow-sm">
                  Testimonial
                </span>
                <h2 className="font-serif font-semibold text-2xl sm:text-3xl lg:text-[2.45rem] text-white tracking-[-0.02em] drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                  What Students Say
                </h2>
              </div>

              <div
                key={activeTestimonial.id}
                className="relative overflow-hidden bg-[#F5F8FA]/95 backdrop-blur-xl text-[#11161C] rounded-2xl p-6 sm:p-8 shadow-[0_28px_60px_-15px_rgba(0,0,0,0.5)] border border-white/70 animate-fadeIn"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 28"
                  className="w-8 h-6 text-[#087E83]/15 mb-3 fill-current"
                >
                  <path d="M14.4 0C6.4 3.6 1.6 10.2 1.6 18.2c0 5.4 3.4 9.8 8.2 9.8 4.2 0 7.2-3 7.2-7 0-3.8-2.6-6.6-6.2-6.8.6-4.2 3.2-7.8 7.6-10.4L14.4 0zm19.4 0C25.8 3.6 21 10.2 21 18.2c0 5.4 3.4 9.8 8.2 9.8 4.2 0 7.2-3 7.2-7 0-3.8-2.6-6.6-6.2-6.8.6-4.2 3.2-7.8 7.6-10.4L33.8 0z" />
                </svg>

                <p className="relative z-10 font-serif italic text-lg sm:text-[1.25rem] leading-relaxed text-[#1A2027]">
                  {activeTestimonial.quote}
                </p>

                <div className="mt-6 pt-4 border-t border-[#DCE5EB] flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-full ${activeTestimonial.accentBg} text-white font-bold text-sm flex items-center justify-center shadow-sm shrink-0 ring-2 ring-white`}
                    >
                      {activeTestimonial.initials}
                    </div>
                    <div>
                      <p className="font-semibold text-[#11161C] text-base sm:text-lg leading-snug">
                        {activeTestimonial.name}
                      </p>
                      <p className="text-xs sm:text-sm text-[#55606E] font-medium">
                        {activeTestimonial.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {studentTestimonials.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setTestimonialIndex(idx)}
                        aria-label={`View testimonial ${idx + 1}`}
                        className={`relative h-2 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                          idx === testimonialIndex
                            ? 'w-9 bg-[#CCD8D0]'
                            : 'w-2 bg-[#CFC6B2] hover:bg-slate-500'
                        }`}
                      >
                        {idx === testimonialIndex && (
                          <span
                            key={`t-prog-${testimonialIndex}`}
                            className="absolute inset-0 rounded-full bg-[#087E83] animate-testimonial-progress"
                          />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. ACCREDITATIONS & STATUTORY APPROVALS (Institutional Seal Matrix)
          ========================================================================= */}
      <section
        id="accreditations"
        className="w-full bg-[#EDF3F6] py-16 sm:py-20 scroll-mt-20"
        aria-label="Approved and Recognized by Apex Bodies"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="border-b border-[#CCD8D0] pb-5 mb-10 sm:mb-12 scroll-reveal">
            <h2 className="font-serif font-semibold text-[1.9rem] sm:text-[2.45rem] lg:text-[2.75rem] text-[#11161C] tracking-[-0.02em] leading-tight">
              Approved &amp; Recognized by Apex Bodies
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5">
            {accreditationsList.map((item, idx) => (
              <div
                key={idx}
                className={`reveal-scale p-5 sm:p-6 rounded-2xl bg-white border border-[#DCE5EB] text-center shadow-[0_6px_20px_-12px_rgba(17,22,28,0.1)] hover:shadow-[0_18px_36px_-14px_rgba(17,22,28,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between items-center group ${
                  idx === accreditationsList.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                {item.logo ? (
                  <div className="w-16 h-16 rounded-full bg-[#F5F8FA] border border-[#DCE5EB] p-2 mb-3.5 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={item.logo}
                      alt={`${item.name} Official Logo`}
                      className="w-full h-full object-contain"
                      loading="lazy" decoding="async"
                    />
                  </div>
                ) : (
                  <ShieldCheck className="w-8 h-8 text-emerald-600 mb-2" />
                )}
                <div>
                  <p className="font-semibold text-[#11161C] text-base sm:text-[17px]">{item.tag}</p>
                  <p className="text-xs sm:text-sm text-[#55606E] mt-1 leading-snug">{item.name}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center sm:justify-end">
            <a
              href="#colleges"
              className="btn-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#11161C] hover:bg-[#087E83] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_-10px_rgba(17,22,28,0.45)] cursor-pointer w-full sm:w-auto"
            >
              <GraduationCap className="w-5 h-5 text-emerald-400" />
              <span>Explore 3 Colleges</span>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Campus Infrastructure Image + Content */}
      {activeInfraItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-backdropIn"
          onClick={() => setSelectedInfraIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeInfraItem.title}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-[0_32px_70px_-16px_rgba(0,0,0,0.45)] border border-[#DCE5EB] animate-modalIn"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedInfraIndex(null)}
              aria-label="Close infrastructure details"
              className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
              <img
                src={activeInfraItem.image}
                alt={activeInfraItem.title}
                className="w-full h-full object-cover"
              />

              <button
                type="button"
                onClick={() =>
                  setSelectedInfraIndex(
                    (prev) => (prev - 1 + campusGallery.length) % campusGallery.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-[#087E83] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedInfraIndex((prev) => (prev + 1) % campusGallery.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-[#087E83] text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider">
                  {activeInfraItem.tag}
                </span>
                <span className="text-xs font-semibold text-slate-400 tabular-nums">
                  {selectedInfraIndex + 1} / {campusGallery.length}
                </span>
              </div>
              <h3 className="font-serif font-semibold text-xl sm:text-2xl text-[#11161C]">
                {activeInfraItem.title}
              </h3>
              <p className="text-sm sm:text-base text-[#55606E] leading-relaxed">
                {activeInfraItem.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* YouTube Campus Video Tour Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-backdropIn"
          onClick={() => setIsVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={campusVideoTour.title}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0D1014] rounded-2xl overflow-hidden shadow-[0_32px_70px_-16px_rgba(0,0,0,0.65)] border border-white/15 animate-modalIn"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Title Bar */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 bg-[#141920] border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/st-marys-logo.jpg"
                  alt="St. Mary's Crest"
                  className="w-8 h-8 rounded-full object-cover border border-emerald-500/70 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-bold text-white truncate">
                    {campusVideoTour.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 truncate">
                    {campusVideoTour.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsVideoModalOpen(false)}
                aria-label="Close video tour"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-red-600 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* 16:9 Responsive YouTube Embed */}
            <div className="relative w-full aspect-video bg-black">
              <iframe
                src={campusVideoTour.embedUrl}
                title={campusVideoTour.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>

            {/* Modal Bottom Watch on YouTube Link */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-2.5 bg-[#12161C] border-t border-white/10 text-xs sm:text-sm text-slate-300">
              <span>Campus tour playing via YouTube</span>
              <a
                href={campusVideoTour.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 hover:bg-red-500 text-white font-bold transition-colors"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

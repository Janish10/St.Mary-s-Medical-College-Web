import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, ArrowUp, ArrowUpRight, ShieldCheck, ChevronLeft, ChevronRight, 
  Bell, Calendar, ZoomIn, X, GraduationCap,
  Play, ExternalLink
} from 'lucide-react';
import { 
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
  useScrollReveal();
  const { noticeBoardNotifications, openNotificationDetail } = useNotifications();
  const [currentHeroSlide, setCurrentHeroSlide] = useState(0);
  const [infraPage, setInfraPage] = useState(0);
  const [selectedInfraIndex, setSelectedInfraIndex] = useState(null);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  const activeHeroSlide = homeHeroSlides[currentHeroSlide] || homeHeroSlides[0];
  const activeTestimonial = studentTestimonials[testimonialIndex] || studentTestimonials[0];

  // Auto-advance HD institution hero slider every 5.5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroSlide((prev) => (prev + 1) % homeHeroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  // Auto-cycle student testimonials cleanly every 7 seconds
  useEffect(() => {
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
    <div className="font-urbanist space-y-16 sm:space-y-24 bg-[#FAF7EF] text-[#12161A]">
      
      {/* =========================================================================
          1. HERO SECTION (Real Campus Aerial / Drone-View Auto Slider)
          ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-slate-950">
        <div className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-end">
          
          {/* HD Institution & Hospital Background Slides with Smooth Transition */}
          {homeHeroSlides.map((slide, sIdx) => {
            const isActive = currentHeroSlide === sIdx;
            return (
              <div
                key={slide.src}
                className={`absolute inset-0 w-full h-full overflow-hidden transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none z-0'
                }`}
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className={`w-full h-full object-cover brightness-[1.01] contrast-[1.02] ${
                    slide.objectPosition || 'object-center'
                  }`}
                  loading={sIdx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={sIdx === 0 ? 'high' : 'auto'}
                />
              </div>
            );
          })}

          {/* Bottom-anchored dark scrim so building facades and red signage above stay bright & unobstructed */}
          <div
            className="absolute inset-x-0 bottom-0 h-[56%] sm:h-[48%] z-[1] pointer-events-none"
            style={{
              background:
                'linear-gradient(0deg, rgba(8, 16, 28, 0.94) 0%, rgba(8, 16, 28, 0.78) 46%, rgba(8, 16, 28, 0.25) 78%, rgba(8, 16, 28, 0) 100%)'
            }}
          ></div>

          {/* Overlaid Hero Content cleanly anchored at the bottom */}
          <div className="relative w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pb-6 sm:pb-8 pt-44 sm:pt-52 z-10 flex flex-col justify-end min-h-[540px] sm:min-h-[600px] lg:min-h-[660px]">

            {/* Bottom Row: Active Institution Name + Compact Urbanist Content + Slider Controls */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
              <div
                key={activeHeroSlide.src}
                className="w-full max-w-5xl space-y-2.5 sm:space-y-3 font-urbanist animate-fadeIn"
              >
                <h1 className="font-urbanist text-[1.85rem] sm:text-[2.35rem] lg:text-[2.85rem] xl:text-[3.35rem] 2xl:text-[3.65rem] lg:whitespace-nowrap font-extrabold tracking-tight text-white leading-[1.08] drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
                  {activeHeroSlide.headline}
                </h1>
                
                <p className="font-urbanist text-sm sm:text-base lg:text-[18px] text-slate-100 leading-snug font-medium max-w-2xl drop-shadow-[0_1px_8px_rgba(0,0,0,0.75)]">
                  {activeHeroSlide.description}
                </p>

                {/* Action Button */}
                <div className="pt-1 flex flex-wrap items-center gap-3">
                  <a
                    href="#colleges"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-urbanist font-bold text-sm sm:text-base shadow-lg transition-all cursor-pointer"
                  >
                    <span>Explore 3 Colleges</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Sleek Scrolling Slider Controls with Active College Label */}
              <div className="flex flex-col sm:items-end gap-2 shrink-0">
                <div className="px-3.5 py-2 rounded-2xl bg-black/55 backdrop-blur-md border border-white/20 flex items-center gap-3 shadow-lg">
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentHeroSlide(
                        (prev) => (prev - 1 + homeHeroSlides.length) % homeHeroSlides.length
                      )
                    }
                    aria-label="Previous institution slide"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-emerald-600 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {homeHeroSlides.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setCurrentHeroSlide(idx)}
                        aria-label={`View ${slide.institutionName}`}
                        title={slide.institutionName}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          currentHeroSlide === idx
                            ? 'w-7 bg-emerald-400'
                            : 'w-2 bg-white/40 hover:bg-white/75'
                        }`}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setCurrentHeroSlide((prev) => (prev + 1) % homeHeroSlides.length)
                    }
                    aria-label="Next institution slide"
                    className="w-7 h-7 rounded-full bg-white/10 hover:bg-emerald-600 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          2. GROUP OF INSTITUTIONS (Relaxed Tinted Band + Distinct Colored Cards)
          ========================================================================= */}
      <section
        id="colleges"
        className="!mt-0 w-full bg-[#FBF1EE] border-y border-[#F0DDD7] py-14 sm:py-20 scroll-mt-24 relative z-10 font-urbanist"
        aria-label="Group of Institutions"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <h2 className="font-urbanist text-[1.9rem] sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#12161A] tracking-tight text-center mb-10 sm:mb-12 scroll-reveal">
            Group of Institutions
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* 01. St. Mary’s Institute of Nursing */}
            <Link
              to="/colleges/nursing"
              style={{
                background:
                  'linear-gradient(155deg, #A21B57 0%, #C42B6E 52%, #DF4B8D 100%)'
              }}
              className="scroll-reveal group rounded-3xl p-5 sm:p-6 flex flex-col justify-between text-white shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="w-full aspect-[34/24] rounded-2xl overflow-hidden bg-white/10 shadow-md">
                <img
                  src="/group-nursing-card.jpg"
                  alt="St. Mary's Institute of Nursing clinical team"
                  className="w-full h-full object-cover object-top scale-[1.04] group-hover:scale-[1.09] transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div className="pt-5">
                <h3 className="font-urbanist text-2xl sm:text-[1.6rem] font-extrabold text-white tracking-tight leading-snug">
                  St. Mary’s Institute of Nursing
                </h3>

                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="font-urbanist text-sm sm:text-[15px] text-white/90 leading-snug font-medium">
                    INC-approved clinical simulation suites, maternal-child care, and 1,200+ bed hospital postings.
                  </p>
                  <span className="w-11 h-11 rounded-full bg-white text-[#A21B57] shadow-md flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
                  </span>
                </div>
              </div>
            </Link>

            {/* 02. St. Mary’s Institute of Pharmacy */}
            <Link
              to="/colleges/pharmacy"
              style={{
                background:
                  'linear-gradient(155deg, #064E27 0%, #096834 52%, #0E8042 100%)',
                transitionDelay: '120ms'
              }}
              className="scroll-reveal group rounded-3xl p-5 sm:p-6 flex flex-col justify-between text-white shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="w-full aspect-[34/24] rounded-2xl overflow-hidden bg-white/10 shadow-md">
                <img
                  src="/group-pharmacy-card.jpg"
                  alt="St. Mary's Institute of Pharmacy research laboratory"
                  className="w-full h-full object-cover object-top scale-[1.04] group-hover:scale-[1.09] transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div className="pt-5">
                <h3 className="font-urbanist text-2xl sm:text-[1.6rem] font-extrabold text-white tracking-tight leading-snug">
                  St. Mary’s Institute of Pharmacy
                </h3>

                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="font-urbanist text-sm sm:text-[15px] text-white/90 leading-snug font-medium">
                    PCI-approved Pharm.D &amp; B.Pharm education with pharmacology and drug formulation labs.
                  </p>
                  <span className="w-11 h-11 rounded-full bg-white text-[#064E27] shadow-md flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
                  </span>
                </div>
              </div>
            </Link>

            {/* 03. St. Mary’s Institute of Medical Science */}
            <Link
              to="/colleges/allied-health"
              style={{
                background:
                  'linear-gradient(155deg, #0D2187 0%, #1531B3 52%, #1E3FD9 100%)',
                transitionDelay: '240ms'
              }}
              className="scroll-reveal group rounded-3xl p-5 sm:p-6 flex flex-col justify-between text-white shadow-lg hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300"
            >
              <div className="w-full aspect-[34/24] rounded-2xl overflow-hidden bg-white/10 shadow-md">
                <img
                  src="/group-medical-card.jpg"
                  alt="St. Mary's Institute of Medical Science diagnostics lab"
                  className="w-full h-full object-cover object-center scale-[1.04] group-hover:scale-[1.09] transition-transform duration-500"
                  loading="lazy"
                />
              </div>

              <div className="pt-5">
                <h3 className="font-urbanist text-2xl sm:text-[1.6rem] font-extrabold text-white tracking-tight leading-snug">
                  St. Mary’s Institute of Medical Science
                </h3>

                <div className="mt-3 flex items-end justify-between gap-4">
                  <p className="font-urbanist text-sm sm:text-[15px] text-white/90 leading-snug font-medium">
                    Hands-on training in diagnostic imaging, modular operation theatres, and clinical care.
                  </p>
                  <span className="w-11 h-11 rounded-full bg-white text-[#0D2187] shadow-md flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. FOUNDER & DIRECTORS (Compact Reference-Matched Editorial Cards)
          ========================================================================= */}
      <section
        className="!mt-0 w-full bg-[#F5F7F9] border-b border-[#E2E8F0] py-10 sm:py-12 relative z-10 font-urbanist"
        aria-label="Founder and Directors"
      >
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 scroll-reveal">
          <h2 className="font-urbanist text-[1.9rem] sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#12161A] tracking-tight text-center mb-8 sm:mb-10">
            Founder &amp; Directors
          </h2>

          {/* Compact Chest-Up Portrait Grid */}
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
                className="scroll-reveal group flex flex-col"
                style={{ transitionDelay: `${idx * 120}ms` }}
                aria-label={`${leader.name} - ${leader.role}`}
              >
                {/* Natural Chest-Up Portrait Frame */}
                <figure className="relative w-full aspect-[4/4.4] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-[0_10px_28px_-6px_rgba(15,23,42,0.12)] group-hover:shadow-[0_16px_36px_-6px_rgba(15,23,42,0.18)] transition-all duration-300">
                  <img
                    src={leader.image}
                    alt={`${leader.name} - ${leader.designation} of St. Mary's Medical College`}
                    title={`${leader.name} (${leader.designation})`}
                    className={`w-full h-full object-cover ${portraitPos} transition-transform duration-500 group-hover:scale-[1.03]`}
                    loading="lazy"
                  />
                </figure>

                {/* Clean Editorial Name & Designation Below Frame */}
                <figcaption className="pt-4 px-0.5">
                  <h3 className="font-urbanist text-xl sm:text-2xl font-bold text-[#12161A] tracking-tight leading-snug">
                    {leader.name}
                  </h3>
                  <p className="font-urbanist text-sm sm:text-base font-semibold text-slate-600 mt-0.5">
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
          4. LATEST NEWS UPDATES & UPCOMING EVENTS (Two-Column Slow Scroll Board)
          ========================================================================= */}
      <section
        id="news-notices"
        className="!mt-0 w-full bg-[#EFF6F3] border-b border-[#D8EAE1] py-14 sm:py-16 scroll-mt-24 font-urbanist"
        aria-label="Latest News Updates and Upcoming Events"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <h2 className="font-urbanist text-[1.9rem] sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#12161A] tracking-tight text-center mb-10 sm:mb-12 scroll-reveal">
            News &amp; Notice Board
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Part 1: Latest News Updates */}
            <div className="bg-white rounded-3xl border border-[#DCE8E2] shadow-[0_12px_32px_-8px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-[#0C2D57] text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-emerald-400" />
                  <h3 className="font-urbanist text-xl sm:text-2xl font-bold tracking-tight">
                    Latest News Updates
                  </h3>
                </div>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>

              {latestNewsNotices.length > 0 ? (
                <div className="relative h-[300px] sm:h-[320px] overflow-hidden px-4 sm:px-5">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-white to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent z-10" />

                  <div
                    className="animate-vertical-scroll-slow divide-y divide-slate-100"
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
                          className="w-full text-left py-4 px-2 flex items-center gap-4 hover:bg-[#F5FAF7] rounded-xl transition-colors cursor-pointer group"
                        >
                          <div className="shrink-0 w-14 text-center rounded-xl bg-[#F3F8F5] border border-[#DCE8E2] py-1.5 px-1">
                            <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                              {dateParts.month}
                            </span>
                            <span className="block text-lg font-extrabold text-[#0C2D57] leading-tight">
                              {dateParts.day}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-0.5">
                              <span className="text-sm font-bold text-emerald-700 uppercase tracking-wide">
                                {instMeta.shortLabel}
                              </span>
                              {isUrgent && (
                                <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-rose-600 text-white">
                                  Urgent
                                </span>
                              )}
                            </div>
                            <h4 className="font-urbanist text-base sm:text-lg font-bold text-[#12161A] group-hover:text-[#0C2D57] leading-snug line-clamp-2">
                              {notice.title}
                            </h4>
                          </div>

                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-base text-slate-500 px-6 text-center">
                  No active news updates right now.
                </div>
              )}
            </div>

            {/* Part 2: Upcoming Events */}
            <div className="bg-white rounded-3xl border border-[#DCE8E2] shadow-[0_12px_32px_-8px_rgba(15,23,42,0.08)] overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-emerald-700 text-white flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Calendar className="w-4 h-4 text-emerald-200" />
                  <h3 className="font-urbanist text-xl sm:text-2xl font-bold tracking-tight">
                    Upcoming Events
                  </h3>
                </div>
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              </div>

              {upcomingEventNotices.length > 0 ? (
                <div className="relative h-[300px] sm:h-[320px] overflow-hidden px-4 sm:px-5">
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-white to-transparent z-10" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-white to-transparent z-10" />

                  <div
                    className="animate-vertical-scroll-slow divide-y divide-slate-100"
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
                          className="w-full text-left py-4 px-2 flex items-center gap-4 hover:bg-[#F5FAF7] rounded-xl transition-colors cursor-pointer group"
                        >
                          <div className="shrink-0 w-14 text-center rounded-xl bg-emerald-50 border border-emerald-200/80 py-1.5 px-1">
                            <span className="block text-xs font-bold uppercase tracking-wider text-emerald-700">
                              {dateParts.month}
                            </span>
                            <span className="block text-lg font-extrabold text-emerald-900 leading-tight">
                              {dateParts.day}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <span className="block text-sm font-bold text-slate-600 uppercase tracking-wide mb-0.5">
                              {instMeta.shortLabel}
                            </span>
                            <h4 className="font-urbanist text-base sm:text-lg font-bold text-[#12161A] group-hover:text-emerald-700 leading-snug line-clamp-2">
                              {eventItem.title}
                            </h4>
                          </div>

                          <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 group-hover:translate-x-0.5 transition-all shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-sm text-slate-500 px-6 text-center">
                  No upcoming events scheduled right now.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. CAMPUS INFRASTRUCTURE (4-Card Grid + Side Overlay Arrows)
          ========================================================================= */}
      <section
        id="campus-life"
        className="!mt-0 w-full bg-[#FBF8F1] border-b border-[#EDE4D3] py-14 sm:py-16 scroll-mt-20 font-urbanist"
        aria-label="Campus Infrastructure"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <h2 className="font-urbanist text-[1.9rem] sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#12161A] tracking-tight text-center mb-10 sm:mb-12 scroll-reveal">
            Campus Infrastructure
          </h2>

          {/* Clean 4-Image Grid with Left & Right Overlay Arrows */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setInfraPage((prev) => (prev - 1 + totalInfraPages) % totalInfraPages)
              }
              aria-label="Show previous campus infrastructure photos"
              title="Previous photos"
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:scale-110 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
            </button>

            <button
              type="button"
              onClick={() => setInfraPage((prev) => (prev + 1) % totalInfraPages)}
              aria-label="Show next campus infrastructure photos"
              title="Next photos"
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white border-2 border-white shadow-[0_6px_20px_rgba(0,0,0,0.45)] hover:scale-110 active:scale-95 flex items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </button>

            <div
              key={infraPage}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 animate-fadeIn"
            >
            {visibleInfraItems.map((item, idx) => (
              <button
                key={`${infraPage}-${idx}`}
                type="button"
                onClick={() => setSelectedInfraIndex(infraStartIndex + idx)}
                className="group relative text-left rounded-2xl overflow-hidden border border-[#E6DECE] shadow-sm hover:shadow-lg aspect-[4/3] bg-white cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 group-hover:bg-emerald-600 text-white border border-white/25 backdrop-blur-xs flex items-center justify-center transition-colors">
                  <ZoomIn className="w-3.5 h-3.5" />
                </span>

                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300 block mb-0.5">
                    {item.tag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight font-urbanist">
                    {item.title}
                  </h3>
                </div>
              </button>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5.5 VIDEO TOUR & STUDENT TESTIMONIALS
          ========================================================================= */}
      <section
        id="video-tour"
        className="!mt-0 relative w-full overflow-hidden py-14 sm:py-20 border-b border-slate-800 scroll-mt-20 font-urbanist"
        aria-label="Campus Video Tour and Student Testimonials"
      >
        {/* Atmospheric Full-Bleed Campus Backdrop */}
        <img
          src={campusVideoTour.backgroundImage}
          alt="St. Mary's Campus Aerial & Academic Block"
          className="absolute inset-0 w-full h-full object-cover object-center"
          loading="lazy"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, rgba(12, 16, 24, 0.54) 0%, rgba(16, 20, 30, 0.42) 50%, rgba(12, 16, 24, 0.56) 100%)'
          }}
        />

        <div className="relative z-10 w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Side: Interactive Video Tour Trigger */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center text-center py-2 sm:py-4">
              <button
                type="button"
                onClick={() => setIsVideoModalOpen(true)}
                aria-label="Play campus video tour"
                className="group flex flex-col items-center cursor-pointer focus:outline-none"
              >
                <span className="relative flex items-center justify-center">
                  <span className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/20 animate-ping opacity-35 group-hover:opacity-55" />
                  <span className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white bg-black/35 group-hover:bg-emerald-600 text-white backdrop-blur-xs shadow-[0_12px_35px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    <Play className="w-8 h-8 sm:w-9 sm:h-9 fill-white translate-x-0.5" />
                  </span>
                </span>

                <span className="mt-5 font-urbanist text-2xl sm:text-[1.95rem] font-extrabold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                  Video Tour
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-black/45 border border-white/40 text-white text-sm sm:text-[15px] font-bold backdrop-blur-xs shadow-md group-hover:bg-emerald-600 group-hover:border-emerald-400 transition-colors">
                  Watch Campus Film
                </span>
              </button>
            </div>

            {/* Right Side: Testimonial Showcase */}
            <div className="lg:col-span-7">
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-600/90 text-white text-xs sm:text-sm font-extrabold uppercase tracking-[0.16em] mb-2 shadow-xs">
                  Testimonial
                </span>
                <h2 className="font-urbanist text-2xl sm:text-3xl lg:text-[2.35rem] font-extrabold text-white tracking-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                  What Students Say
                </h2>
              </div>

              <div
                key={activeTestimonial.id}
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.94)' }}
                className="backdrop-blur-md text-[#12161A] rounded-2xl p-6 sm:p-8 shadow-2xl border border-white animate-fadeIn"
              >
                <p className="font-urbanist text-base sm:text-[18px] italic leading-relaxed text-[#1E242B] font-semibold">
                  {activeTestimonial.quote}
                </p>

                <div className="mt-6 pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-full ${activeTestimonial.accentBg} text-white font-urbanist font-extrabold text-base flex items-center justify-center shadow-sm shrink-0 ring-2 ring-white`}
                    >
                      {activeTestimonial.initials}
                    </div>
                    <div>
                      <p className="font-urbanist font-extrabold text-[#12161A] text-[17px] sm:text-xl leading-snug">
                        {activeTestimonial.name}
                      </p>
                      <p className="font-urbanist text-sm sm:text-base text-slate-700 font-medium">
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
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === testimonialIndex
                            ? 'w-7 bg-emerald-600'
                            : 'w-2.5 bg-slate-300 hover:bg-slate-500'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          6. ACCREDITATIONS & STATUTORY APPROVALS (Differentiated Calm Surface)
          ========================================================================= */}
      <section
        id="accreditations"
        className="!mt-0 w-full bg-[#EFF3F8] py-14 sm:py-16 scroll-mt-20 font-urbanist"
        aria-label="Approved and Recognized by Apex Bodies"
      >
        <div className="w-full max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="text-center max-w-2xl mx-auto mb-8 scroll-reveal">
            <h2 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold text-[#12161A] font-urbanist tracking-tight">
              Approved &amp; Recognized by Apex Bodies
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {accreditationsList.map((item, idx) => (
              <div
                key={idx}
                className={`scroll-reveal p-5 rounded-2xl bg-white border border-[#DCE4EE] text-center shadow-xs hover:shadow-md transition-all flex flex-col justify-between items-center group ${
                  idx === accreditationsList.length - 1 ? 'col-span-2 sm:col-span-1' : ''
                }`}
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                {item.logo ? (
                  <div className="w-16 h-16 rounded-full bg-[#F7F9FC] border border-[#DCE4EE] p-1.5 mb-3 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                    <img
                      src={item.logo}
                      alt={`${item.name} Official Logo`}
                      className="w-full h-full object-contain"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <ShieldCheck className="w-8 h-8 text-emerald-600 mb-2" />
                )}
                <div>
                  <p className="font-bold text-[#12161A] text-base sm:text-lg font-urbanist">{item.tag}</p>
                  <p className="text-sm sm:text-[15px] text-slate-600 mt-1 leading-snug font-urbanist">{item.name}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Corner Action Button Above Footer */}
          <div className="mt-10 flex justify-center sm:justify-end">
            <a
              href="#colleges"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0C2D57] hover:bg-emerald-600 text-white font-urbanist font-bold text-base sm:text-[17px] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer w-full sm:w-auto"
            >
              <GraduationCap className="w-5 h-5 text-emerald-300" />
              <span>Explore 3 Colleges</span>
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal for Campus Infrastructure Image + Content */}
      {activeInfraItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedInfraIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeInfraItem.title}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 animate-fadeIn font-urbanist"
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
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-emerald-600 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setSelectedInfraIndex((prev) => (prev + 1) % campusGallery.length)
                }
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-emerald-600 text-white border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold uppercase tracking-wider">
                  {activeInfraItem.tag}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  {selectedInfraIndex + 1} / {campusGallery.length}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[#12161A] font-urbanist">
                {activeInfraItem.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activeInfraItem.description}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* YouTube Campus Video Tour Modal */}
      {isVideoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={() => setIsVideoModalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={campusVideoTour.title}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0D1014] rounded-2xl overflow-hidden shadow-2xl border border-white/15 animate-fadeIn font-urbanist"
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

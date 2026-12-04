import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, GraduationCap, Award, ShieldCheck, CheckCircle2, 
  ArrowRight, Stethoscope, Microscope, Sparkles, ChevronRight,
  Clock, Calendar, Users, FileCheck
} from 'lucide-react';
import { constituentColleges, nursingSkillLabImages } from '../../data/portalData';

export default function NursingAcademics({ onOpenAdmissionModal }) {
  const nursingCollege = constituentColleges.find(c => c.id === 'nursing');
  const [activeCourseTab, setActiveCourseTab] = useState('all');

  const availablePrograms = nursingCollege?.keyPrograms.filter(p => p.status === 'available') || [];
  const upcomingPrograms = nursingCollege?.keyPrograms.filter(p => p.status === 'upcoming') || [];
  const allPrograms = nursingCollege?.keyPrograms || [];

  return (
    <div className="nursing-subpage w-full">
      
      {/* =========================================================================
          1. ACADEMICS HEADER & BREADCRUMB
          ========================================================================= */}
      <section className="relative bg-[#0A203E] text-white py-14 sm:py-20 overflow-hidden border-b border-white/10">
        <div className="bg-dark-grid absolute inset-0 opacity-45 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl pointer-events-none"></div>
        <div className="relative max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          
          <nav className="flex items-center gap-2 text-xs font-semibold text-blue-200 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link to="/colleges/nursing" className="hover:text-white transition-colors">Institute of Nursing</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-white font-bold">Academics</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20 mb-3">
              <BookOpen className="w-3.5 h-3.5 text-blue-200" />
              <span>Curriculum & Degree Pathways</span>
            </span>
            <h1 className="hero-stagger-1 text-3xl sm:text-5xl font-semibold font-serif tracking-[-0.02em] text-white leading-tight">
              Nursing Academics & Degree Programs
            </h1>
            <p className="hero-stagger-2 text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
              Approved by Government of Tamil Nadu (G.O.225), Indian Nursing Council (INC New Delhi), Tamil Nadu Nurses and Midwives Council (TNC Chennai), and Affiliated to The Tamil Nadu Dr. M.G.R. Medical University. Comprehensive clinical theory paired with 1,200+ bed hospital rotations and advanced simulation labs.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. COURSE CATEGORY TABS (CURRENTLY AVAILABLE VS UPCOMING)
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-12">
        
        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-blue-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
              Academic Offerings
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] mt-2">
              Programs of Study
            </h2>
            <p className="text-slate-600 text-sm mt-1">
              Select a category below to explore currently active courses or upcoming degree additions.
            </p>
          </div>

          <div className="inline-flex flex-wrap p-1.5 rounded-2xl bg-white border border-blue-200 shadow-xs self-start sm:self-auto gap-1">
            <button
              onClick={() => setActiveCourseTab('all')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCourseTab === 'all'
                  ? 'bg-[#0C2D57] text-white shadow-md'
                  : 'text-slate-700 hover:text-[#0C2D57] hover:bg-blue-50/70'
              }`}
            >
              All Courses ({allPrograms.length})
            </button>
            <button
              onClick={() => setActiveCourseTab('available')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCourseTab === 'available'
                  ? 'bg-emerald-700 text-white shadow-md'
                  : 'text-emerald-800 hover:bg-emerald-50'
              }`}
            >
              Currently Available ({availablePrograms.length})
            </button>
            <button
              onClick={() => setActiveCourseTab('upcoming')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeCourseTab === 'upcoming'
                  ? 'bg-amber-600 text-white shadow-md'
                  : 'text-amber-800 hover:bg-amber-50'
              }`}
            >
              Upcoming Course ({upcomingPrograms.length})
            </button>
          </div>
        </div>

        {/* Course Cards Display */}
        <div className="space-y-8">
          {/* Status Context Banner */}
          {activeCourseTab === 'all' && (
            <div className="bg-blue-50/80 border border-blue-200 text-[#0C2D57] px-4 py-3 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm font-semibold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span><strong>B.Sc. Nursing</strong> is currently available for 2026-2027 admissions. <strong>M.Sc. Nursing</strong> is planned as an upcoming postgraduate course.</span>
              </div>
            </div>
          )}

          {activeCourseTab === 'available' && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-semibold">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Admissions are currently OPEN for the 2026-2027 Academic Session for <strong>B.Sc. Nursing</strong>.</span>
            </div>
          )}

          {activeCourseTab === 'upcoming' && (
            <div className="bg-amber-50 border border-amber-200 text-amber-900 px-4 py-3 rounded-2xl flex items-center gap-3 text-xs sm:text-sm font-semibold">
              <Calendar className="w-5 h-5 text-amber-600 shrink-0" />
              <span><strong>M.Sc. Nursing</strong> is scheduled to commence in subsequent academic sessions subject to statutory council approvals.</span>
            </div>
          )}

          {/* Grid of Courses */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {(activeCourseTab === 'all' 
              ? allPrograms 
              : activeCourseTab === 'available' 
                ? availablePrograms 
                : upcomingPrograms
            ).map((prog, idx) => {
              const isAvailable = prog.status === 'available';
              return (
                <div 
                  key={idx}
                  className={`animate-fadeIn bg-white rounded-3xl p-8 border-2 ${
                    isAvailable ? 'border-emerald-200/90 shadow-[0_12px_32px_-12px_rgba(5,150,105,0.16)]' : 'border-amber-200/90 shadow-[0_12px_32px_-12px_rgba(217,119,6,0.12)]'
                  } hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        isAvailable 
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' 
                          : 'bg-amber-100 text-amber-900 border border-amber-300'
                      }`}>
                        {isAvailable ? '● Currently Available' : '⏳ Upcoming Course'}
                      </span>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-[#0C2D57] border border-blue-100">
                        {prog.seats}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C]">
                        {prog.name}
                      </h3>
                      <p className="text-xs text-[#0C2D57] font-bold mt-1">
                        Duration: {prog.duration}
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl ${
                      isAvailable ? 'bg-emerald-50/50 border border-emerald-100' : 'bg-amber-50/40 border border-amber-100'
                    } text-xs sm:text-sm text-slate-700 space-y-1`}>
                      <p className="font-bold text-slate-900">
                        {isAvailable ? 'Eligibility Requirement:' : 'Proposed Eligibility:'}
                      </p>
                      <p>{prog.eligibility}</p>
                    </div>

                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-3">
                        {isAvailable ? 'Clinical & Academic Highlights' : 'Curriculum Highlights'}
                      </span>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
                        {prog.highlights.map((h, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <CheckCircle2 className={`w-4 h-4 shrink-0 ${
                              isAvailable ? 'text-emerald-700' : 'text-amber-700'
                            }`} />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                    {isAvailable ? (
                      <>
                        <button
                          onClick={() => onOpenAdmissionModal()}
                          className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-xs uppercase tracking-wider text-center shadow transition-all cursor-pointer"
                        >
                          Apply for B.Sc. Nursing
                        </button>
                        <Link
                          to="/colleges/nursing/admissions"
                          className="w-full sm:w-auto px-6 py-3 rounded-full bg-blue-50 hover:bg-blue-100 text-[#0C2D57] font-bold text-xs text-center border border-blue-200 transition-all"
                        >
                          Admissions Guide
                        </Link>
                      </>
                    ) : (
                      <>
                        <span className="text-xs text-slate-500 font-semibold italic">
                          Inquire for upcoming academic sessions
                        </span>
                        <button
                          onClick={() => onOpenAdmissionModal()}
                          className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-900 hover:bg-black text-white font-bold text-xs transition-all cursor-pointer"
                        >
                          Pre-Register Interest
                        </button>
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </section>

      {/* =========================================================================
          3. SPECIALIZED CLINICAL DEPARTMENTS
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-8">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
            Clinical Divisions
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] mt-2">
            Academic & Clinical Departments
          </h3>
          <p className="text-slate-600 text-sm mt-1">
            Specialized departments led by postgraduate nursing educators and clinical preceptors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {nursingCollege?.departments.map((dept, idx) => (
            <div 
              key={idx}
              style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
              className="scroll-reveal bg-white rounded-3xl p-6 border border-[#DCE4EE] shadow-[0_8px_22px_-12px_rgba(18,22,26,0.08)] hover:shadow-[0_18px_36px_-12px_rgba(12,45,87,0.14)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#0C2D57] flex items-center justify-center font-bold text-sm mb-4">
                0{idx + 1}
              </div>
              <h4 className="text-lg font-bold font-display text-[#12161A] mb-2">
                {dept.name}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {dept.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================================
          4. HANDS-ON INFRASTRUCTURE & SKILL LABS
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-14 sm:py-20">
        <div className="mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
            Hands-On Infrastructure
          </span>
          <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] mt-2">
            Advanced Skill Labs & Training Stations
          </h3>
          <p className="text-slate-600 text-sm mt-1">
            Equipped with wireless physiological patient manikins, trauma bays, and sterile nursing suites.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {nursingSkillLabImages.map((lab, idx) => (
            <div
              key={lab.id || idx}
              style={{ transitionDelay: `${(idx % 3) * 70}ms` }}
              className="reveal-scale bg-white rounded-3xl overflow-hidden border border-[#DCE4EE] shadow-[0_8px_22px_-12px_rgba(18,22,26,0.08)] hover:shadow-[0_20px_40px_-12px_rgba(12,45,87,0.18)] hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="relative h-52 overflow-hidden bg-slate-100">
                <img
                  src={lab.image}
                  alt={lab.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy" decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                    {lab.tag}
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-bold text-sm sm:text-base leading-snug drop-shadow font-display">
                    {lab.title}
                  </h4>
                  <p className="text-xs text-blue-200 line-clamp-1 mt-0.5">
                    {lab.sub}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white flex items-center justify-between text-[11px] font-semibold text-slate-500">
                <span className="flex items-center gap-1.5 text-[#0C2D57]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0C2D57]" />
                  <span>INC Certified Lab Standard</span>
                </span>
                <span className="font-mono text-[10px] bg-blue-50 text-[#0C2D57] px-2 py-0.5 rounded border border-blue-200">
                  Station {lab.id}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

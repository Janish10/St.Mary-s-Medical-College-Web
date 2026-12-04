import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, GraduationCap, ShieldCheck, Award, Users, 
  HeartHandshake, Target, Compass, ChevronRight, User, Stethoscope,
  Building2, BookOpen, CheckCircle2
} from 'lucide-react';
import { nursingFaculty, constituentColleges } from '../../data/portalData';

export default function NursingAbout({ onOpenAdmissionModal }) {
  const nursingCollege = constituentColleges.find(c => c.id === 'nursing');

  return (
    <div className="nursing-subpage w-full">
      {/* =========================================================================
          1. ABOUT PAGE HEADER & BREADCRUMB
          ========================================================================= */}
      <section className="relative bg-[#0A203E] text-white py-14 sm:py-20 overflow-hidden border-b border-white/10">
        <div className="bg-dark-grid absolute inset-0 opacity-45 pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-400/10 blur-3xl pointer-events-none"></div>
        <div className="relative max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold text-blue-200 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link to="/colleges/nursing" className="hover:text-white transition-colors">Institute of Nursing</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-white font-bold">About College</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20 mb-3">
              <Sparkles className="w-3.5 h-3.5 text-blue-200" />
              <span>About St. Mary's Institute of Nursing</span>
            </span>
            <h1 className="hero-stagger-1 text-3xl sm:text-5xl font-semibold font-serif tracking-[-0.02em] text-white leading-tight">
              Nurturing Clinical Precision & Compassionate Care
            </h1>
            <p className="hero-stagger-2 text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
              Established at Chinthamani, Puliangudi - 627855, St. Mary's Institute of Nursing operates under apex statutory approvals to groom globally competitive, ethically upright, and clinically proficient healthcare leaders.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. INSTITUTIONAL VISION, MISSION & PHILOSOPHY
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16 space-y-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0C2D57] text-xs font-bold uppercase tracking-wider mb-2">
            <Target className="w-4 h-4 text-[#0C2D57]" />
            <span>Guiding Principles</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold font-serif text-[#11161C] tracking-[-0.02em]">
            Vision, Mission & Philosophy
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            The guiding cornerstones shaping clinical competence, academic rigour, and leadership at St. Mary's Institute of Nursing.
          </p>
        </div>

        {/* Vision & Mission 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Vision */}
          <div className="scroll-reveal bg-white rounded-2xl p-7 sm:p-8 border border-[#DCE5EB] shadow-[0_10px_28px_-14px_rgba(17,22,28,0.1)] hover:shadow-[0_20px_42px_-12px_rgba(12,45,87,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0C2D57] flex items-center justify-center shadow-xs">
                  <Target className="w-6 h-6" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0C2D57] bg-blue-50 px-3 py-1 rounded-full border border-blue-200/60">
                  Institutional Goal
                </span>
              </div>
              <h3 className="text-2xl font-semibold font-serif text-[#11161C] mb-4">
                Vision
              </h3>
              <p className="text-sm sm:text-base text-slate-500 leading-relaxed text-justify sm:text-left">
                To develop a global leader in quality of Nursing education and practice, promote research activities and turn out intellectually enlightened, morally up right, emotionally balanced and socially committed health care professional.
              </p>
            </div>
            
          </div>

          {/* Mission */}
          <div className="scroll-reveal bg-white rounded-2xl p-7 sm:p-8 border border-[#DCE5EB] shadow-[0_10px_28px_-14px_rgba(17,22,28,0.1)] hover:shadow-[0_20px_42px_-12px_rgba(12,45,87,0.14)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between" style={{ transitionDelay: '100ms' }}>
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0C2D57] flex items-center justify-center shadow-xs">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#0C2D57] bg-blue-50 px-3 py-1 rounded-full border border-blue-200/60">
                  Strategic Mission
                </span>
              </div>
              <h3 className="text-2xl font-semibold font-serif text-[#11161C] mb-4">
                Mission
              </h3>
              <ul className="space-y-3.5 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-[#0C2D57] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span className="leading-relaxed">
                    To provide high-quality education based on holistic, interdisciplinary teaching and globally competitive academic preparation in various health care settings.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-[#0C2D57] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span className="leading-relaxed">
                    To develop nursing leaders in nursing education, practice, administration and research.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-[#0C2D57] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span className="leading-relaxed">
                    To equip the graduate nurses with good knowledge, excellence in skills, and a positive attitude to deliver high quality, evidence- based nursing care.
                  </span>
                </li>
              </ul>
            </div>
            
          </div>

        </div>

        {/* Philosophy (Full Width Comprehensive Card) */}
        <div className="scroll-reveal bg-white rounded-2xl p-7 sm:p-10 border border-[#DCE5EB] shadow-[0_10px_28px_-14px_rgba(17,22,28,0.1)] hover:shadow-[0_20px_42px_-12px_rgba(12,45,87,0.14)] transition-all duration-300">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0C2D57] flex items-center justify-center shadow-xs shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0C2D57] bg-blue-50 px-2.5 py-0.5 rounded-md border border-blue-200/60">
                  Educational Foundation
                </span>
                <h3 className="text-2xl font-semibold font-serif text-[#11161C]">
                  Philosophy
                </h3>
              </div>
            </div>
            <div className="text-xs font-bold text-[#0C2D57] bg-blue-50 px-3 py-1 rounded-full border border-blue-200 self-start sm:self-auto">
              "Love to Serve, Serve to Heal"
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="w-7 h-7 rounded-xl bg-[#0C2D57] text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                  I
                </span>
                <h4 className="font-bold text-[#12161A] text-sm font-display">
                  All-Round Student Development
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  St. Mary’s Institute of Nursing believes in the all round development of the students who will take up leadership at all levels of the health care system.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="w-7 h-7 rounded-xl bg-[#0C2D57] text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                  II
                </span>
                <h4 className="font-bold text-[#12161A] text-sm font-display">
                  Core Clinical Concepts
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Our college Supports the concepts of clinical competence, excellence in education, holistic care, professionalism, evidence-based practice and lifelong learning.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100 flex flex-col justify-between">
              <div className="space-y-2">
                <span className="w-7 h-7 rounded-xl bg-[#0C2D57] text-white font-extrabold text-xs flex items-center justify-center shadow-xs">
                  III
                </span>
                <h4 className="font-bold text-[#12161A] text-sm font-display">
                  Conceptual Faculty Framework
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Our college incorporates the conceptual frame work that was developed by the faculty to provide direction for the selection and organization of learning experiences to achieve program outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* =========================================================================
          3. PRINCIPAL'S DESK SECTION (PHOTO ON TOP - DESCRIPTION UNDERNEATH)
          ========================================================================= */}
      <section id="principal" className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-8">
        <div className="scroll-reveal bg-white rounded-3xl p-6 sm:p-12 border border-[#E4DDD0] shadow-[0_14px_38px_-14px_rgba(18,22,26,0.1)]">
          
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-[#0C2D57] text-xs font-bold uppercase tracking-wider mb-2">
              <GraduationCap className="w-4 h-4 text-[#0C2D57]" />
              <span>Academic Leadership Directorate</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-serif text-[#11161C] tracking-[-0.02em]">
              Principal's Desk
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Guiding academic excellence, clinical precision, and compassionate healthcare leadership.
            </p>
          </div>

          {/* Large Center-Aligned Principal Official Portrait */}
          <div className="flex flex-col items-center">
            
            <div className="relative group">
              <div className="w-64 h-76 sm:w-80 sm:h-96 md:w-96 md:h-[440px] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-slate-50 transition-all duration-300">
                <img
                  src="/principal-nursing.jpg"
                  alt="Dr. Shermila Jones - Principal, St. Mary's Institute of Nursing"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  style={{ imageRendering: '-webkit-optimize-contrast' }}
                />
              </div>

              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0C2D57] text-white font-bold text-xs shadow-lg border border-blue-400/40 whitespace-nowrap">
                <Sparkles className="w-3.5 h-3.5 text-blue-200" />
                <span>Principal's Desk</span>
              </div>
            </div>

            {/* Description & Message Placed Directly UNDER the Photo */}
            <div className="mt-8 max-w-3xl text-center space-y-3">
              <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] tracking-tight">
                Dr. Shermila Jones
              </h3>
              <p className="text-sm sm:text-base font-bold text-[#0C2D57] tracking-wide">
                M.Sc (N)., M.Sc(Psy)., Ph.D(N)., D.Sc.
              </p>
              <p className="text-xs uppercase tracking-widest text-slate-500 font-semibold">
                Principal, St. Mary’s Institute of Nursing
              </p>

              {/* Full Welcome Message */}
              <blockquote className="text-slate-700 text-sm sm:text-base leading-relaxed pt-5 border-t border-slate-200 italic bg-blue-50/50 rounded-2xl p-6 sm:p-8 mt-4 text-justify sm:text-center border border-blue-200/60 shadow-xs">
                "Welcome to St. Mary's Institute of Nursing. Nursing is a noble science that merges academic precision with compassionate human touch. Here, we empower aspiring nurses with cutting-edge high-fidelity simulation labs, guaranteed multi-specialty clinical hospital immersion, and internationally recognized NCLEX/NHS preparation. Our graduates step into the healthcare world not just as nurses, but as confident, compassionate clinical leaders."
              </blockquote>

              {/* Statutory Accreditation & Quality Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#0C2D57] text-xs font-semibold border border-blue-200">
                  <ShieldCheck className="w-4 h-4 text-[#0C2D57]" />
                  <span>Govt. of Tamil Nadu G.O.(Ms) No.225</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#0C2D57] text-xs font-semibold border border-blue-200">
                  <Award className="w-4 h-4 text-[#0C2D57]" />
                  <span>INC New Delhi File: 18-29/16727</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#0C2D57] text-xs font-semibold border border-blue-200">
                  <Building2 className="w-4 h-4 text-[#0C2D57]" />
                  <span>TNC Chennai Ref: 330/PR-NC/24-25</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-blue-50 text-[#0C2D57] text-xs font-semibold border border-blue-200">
                  <GraduationCap className="w-4 h-4 text-[#0C2D57]" />
                  <span>TN Dr. M.G.R. Medical Univ Affln.VI(4)29309/2024</span>
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* =========================================================================
          4. FACULTY ROSTER (14 FACULTY MEMBERS WITH IMAGE PLACEHOLDER FRAMES)
          ========================================================================= */}
      <section id="faculty" className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-14 sm:py-20">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-[#DCE5EB]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
              Teaching Faculty & Clinical Specialists
            </span>
              <h2 className="text-3xl sm:text-4xl font-semibold font-serif text-[#11161C] mt-2">
                Distinguished Nursing Faculty
              </h2>
          </div>

          <div className="text-xs font-bold text-slate-500 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-xs">
            Showing <span className="text-[#0C2D57] font-extrabold">14</span> Appointed Faculty Members
          </div>
        </div>

        {/* 14 Faculty Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {nursingFaculty.map((fac, idx) => (
            <article 
              key={fac.id}
              style={{ transitionDelay: `${(idx % 4) * 60}ms` }}
              className="reveal-scale bg-white rounded-3xl p-5 border border-[#E4DDD0] shadow-[0_6px_20px_-10px_rgba(18,22,26,0.08)] hover:shadow-[0_18px_36px_-12px_rgba(12,45,87,0.16)] hover:border-blue-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Faculty Photo Placeholder Frame (Small & Balanced) */}
                <div className="relative w-28 h-32 sm:w-32 sm:h-36 mx-auto rounded-2xl overflow-hidden mb-4 bg-gradient-to-br from-blue-50/70 via-slate-50 to-blue-100/50 border-2 border-dashed border-blue-200 flex flex-col items-center justify-center text-center group-hover:border-[#0C2D57] group-hover:bg-blue-100/40 transition-all shadow-inner">
                  
                  {/* Avatar Icon */}
                  <div className="w-11 h-11 rounded-full bg-white shadow-xs border border-blue-200 flex items-center justify-center text-[#0C2D57] mb-1 group-hover:scale-110 transition-transform">
                    {idx === 0 ? (
                      <Stethoscope className="w-5 h-5 text-[#0C2D57]" />
                    ) : (
                      <User className="w-5 h-5 text-[#0C2D57]" />
                    )}
                  </div>

                  <span className="text-[10px] font-bold text-[#0C2D57] bg-white/95 px-2.5 py-0.5 rounded-full border border-blue-200 shadow-xs">
                    Photo Frame
                  </span>

                  {/* Corner Index Tag */}
                  <div className="absolute top-2 left-2 w-5 h-5 rounded-full bg-[#0C2D57] text-white text-[9px] font-extrabold flex items-center justify-center shadow-xs">
                    {idx + 1}
                  </div>
                </div>

                {/* Typography & Department */}
                <div className="space-y-1 text-center">
                  <h4 className="text-base font-bold font-display text-[#12161A] group-hover:text-[#0C2D57] transition-colors leading-snug">
                    {fac.name}
                  </h4>
                  
                  <div className="inline-block px-2.5 py-0.5 rounded-md bg-blue-50 text-[#0C2D57] text-[11px] font-bold tracking-tight border border-blue-200/60">
                    {fac.qualification}
                  </div>

                  <div className="pt-2">
                    <p className="text-xs font-extrabold text-[#12161A]">
                      {fac.designation}
                    </p>
                    <p className="text-[11px] text-[#0C2D57] font-semibold leading-tight mt-0.5">
                      {fac.department}
                    </p>
                  </div>
                </div>
              </div>

            </article>
          ))}
        </div>

      </section>

      {/* =========================================================================
          5. ADMISSION CALL TO ACTION
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pb-16">
        <div className="bg-gradient-to-r from-[#0C2D57] via-[#123B70] to-[#0A2344] text-white rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">
              Join Our Healthcare Family
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-display text-white">
              Begin Your Career in Clinical Nursing Today
            </h3>
            <p className="text-sm text-blue-100 max-w-xl">
              Admissions open for Academic Session 2026–27. Scholarships available for meritorious students and first-generation learners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenAdmissionModal()}
              className="px-6 py-3 rounded-full bg-white text-[#0C2D57] hover:bg-blue-50 font-bold text-sm shadow-md transition-all cursor-pointer"
            >
              Apply for Nursing 2026
            </button>
            <Link
              to="/colleges/nursing/contact"
              className="px-6 py-3 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold text-sm border border-white/20 transition-all"
            >
              Contact Admissions Desk
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, CheckCircle2, FileText, Award, Calendar, 
  HelpCircle, ArrowRight, ShieldCheck, Sparkles, ChevronRight, Phone, Mail
} from 'lucide-react';

export default function NursingAdmissions({ onOpenAdmissionModal }) {
  return (
    <div className="nursing-subpage w-full">
      
      {/* =========================================================================
          1. ADMISSIONS HEADER & BREADCRUMB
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
            <span className="text-white font-bold">Admissions</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20 mb-3">
              <GraduationCap className="w-3.5 h-3.5 text-blue-200" />
              <span>Admissions Directorate 2026–27</span>
            </span>
            <h1 className="hero-stagger-1 text-3xl sm:text-5xl font-semibold font-serif tracking-[-0.02em] text-white leading-tight">
              Admissions & Enrollment Portal
            </h1>
            <p className="hero-stagger-2 text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
              Applications are invited for the 4-year B.Sc. Nursing degree program for Academic Session 2026–27. Merit-based counseling seats and management quota admissions are processed transparently under INC & University guidelines.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. ELIGIBILITY & SEAT INTAKE OVERVIEW
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Eligibility Card */}
          <div className="scroll-reveal lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 border border-[#DCE4EE] shadow-[0_12px_32px_-12px_rgba(18,22,26,0.08)] space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
                Admission Guidelines
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] mt-2">
                B.Sc. Nursing Eligibility Criteria
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Prescribed by the Indian Nursing Council (INC) & The Tamil Nadu Dr. M.G.R. Medical University.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                <CheckCircle2 className="w-5 h-5 text-[#0C2D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#12161A]">Qualifying Examination</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Candidates must have passed 10+2 / Higher Secondary Examination conducted by the Tamil Nadu State Board or equivalent board with <b>Physics, Chemistry, Biology (or Botany & Zoology), and English</b>.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                <CheckCircle2 className="w-5 h-5 text-[#0C2D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#12161A]">Minimum Aggregate Marks</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    A minimum of <b>45% aggregate marks</b> in Physics, Chemistry, and Biology combined (40% aggregate marks for SC/ST/OBC candidates).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                <CheckCircle2 className="w-5 h-5 text-[#0C2D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#12161A]">Age Requirement</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    The candidate should have completed <b>17 years of age</b> on or before 31st December of the year of admission.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                <CheckCircle2 className="w-5 h-5 text-[#0C2D57] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-sm text-[#12161A]">Medical Fitness</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                    Candidates must be medically certified fit for clinical hospital patient care duties by a registered medical practitioner.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">
                Sanctioned Intake: <span className="text-[#0C2D57] font-bold">60 Seats</span>
              </span>
              <button
                onClick={() => onOpenAdmissionModal()}
                className="px-6 py-2.5 rounded-full bg-[#0C2D57] text-white font-bold text-xs shadow hover:bg-[#0C2D57] transition-all cursor-pointer"
              >
                Apply Online Now
              </button>
            </div>
          </div>

          {/* Documents Checklist Sidebar */}
          <div className="scroll-reveal lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-[#DCE4EE] shadow-[0_12px_32px_-12px_rgba(18,22,26,0.08)] space-y-5" style={{ transitionDelay: '100ms' }}>
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#0C2D57]" />
              <h3 className="font-bold font-display text-base text-[#12161A]">
                Required Documents
              </h3>
            </div>
            
            <p className="text-xs text-slate-500">
              Original certificates and 3 sets of photocopies needed during physical admission:
            </p>

            <ul className="space-y-2.5 text-xs text-slate-700">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>10th / SSLC Mark Statement</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>12th / Higher Secondary Mark Sheet</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>Transfer Certificate (TC) & Conduct</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>Community Certificate (if applicable)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>Migration Certificate (Non-TN students)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>Eligibility Certificate from Dr. MGR Univ</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>Medical Fitness Certificate</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C2D57]"></span>
                <span>6 Passport Size Recent Photographs</span>
              </li>
            </ul>

            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100 text-xs text-[#0C2D57] space-y-1">
              <span className="font-bold block">Admissions Helpdesk</span>
              <span>Direct: +91 98765 43210</span>
              <span className="block text-[11px] text-[#0C2D57]">Open 9:00 AM – 5:00 PM (Mon–Sat)</span>
            </div>
          </div>

        </div>

      </section>

      {/* =========================================================================
          3. SCHOLARSHIPS & FINANCIAL ASSISTANCE
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pb-16">
        <div className="scroll-reveal bg-white rounded-3xl p-8 border border-[#DCE4EE] shadow-[0_12px_32px_-12px_rgba(18,22,26,0.08)] space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
              Financial Welfare
            </span>
            <h3 className="text-2xl font-semibold font-serif text-[#11161C] mt-2">
              Government Scholarships & Institutional Concessions
            </h3>
            <p className="text-slate-600 text-sm mt-1">
              St. Mary’s Institute of Nursing facilitates all state and central welfare schemes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100">
              <h4 className="font-bold text-sm text-[#12161A] mb-1">First Graduate Concession</h4>
              <p className="text-xs text-slate-600">
                Tuition fee waiver for students who are the first graduates in their family admitted through government single-window counseling.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100">
              <h4 className="font-bold text-sm text-[#12161A] mb-1">SC / ST / SCC Post-Matric</h4>
              <p className="text-xs text-slate-600">
                100% scholarship support under Tamil Nadu Adi Dravidar and Tribal Welfare Department covering tuition and hostel fees.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-blue-50/40 border border-blue-100">
              <h4 className="font-bold text-sm text-[#12161A] mb-1">Merit & Minority Scholarships</h4>
              <p className="text-xs text-slate-600">
                Central Sector Scheme of Scholarships and institutional fee concessions for meritorious candidates with +2 academic distinction.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

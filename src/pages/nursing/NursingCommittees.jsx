import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  ShieldCheck, AlertTriangle, Users, Award, Trophy, 
  Home as HomeIcon, HeartPulse, Sparkles, ChevronRight, Phone, Mail,
  Scale, Flame, CheckCircle2, UserCheck, User, Camera
} from 'lucide-react';
import { nursingCommittees } from '../../data/portalData';

export default function NursingCommittees({ onOpenAdmissionModal }) {
  const [selectedCommittee, setSelectedCommittee] = useState('anti-ragging');

  const filteredCommittees = nursingCommittees.filter(c => c.id === selectedCommittee);

  return (
    <div className="nursing-subpage w-full">
      
      {/* =========================================================================
          1. COMMITTEES HEADER & BREADCRUMB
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
            <span className="text-white font-bold">Committees</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20 mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-200" />
              <span>Campus Governance & Statutory Bodies</span>
            </span>
            <h1 className="hero-stagger-1 text-3xl sm:text-5xl font-semibold font-serif tracking-[-0.02em] text-white leading-tight">
              Statutory & Student Committees
            </h1>
            <p className="hero-stagger-2 text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
              St. Mary's Institute of Nursing fosters a disciplined, safe, inclusive, and nurturing academic ecosystem. Our statutory committees ensure zero tolerance toward ragging, comprehensive student health, residential hostel welfare, and sports excellence.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. STATUTORY ZERO TOLERANCE NOTICE (INC & UGC COMPLIANCE)
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 -mt-6">
        <div className="bg-white rounded-3xl p-6 sm:p-7 border border-rose-200 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-block px-2.5 py-0.5 rounded-md bg-rose-100 text-rose-800 text-[10px] font-bold uppercase tracking-wider mb-1">
                Zero Tolerance Statutory Policy
              </div>
              <h3 className="text-base sm:text-lg font-bold text-[#12161A] font-display">
                100% Ragging-Free Campus Mandate
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5 max-w-2xl">
                Ragging in any form is strictly banned inside the college premises, clinical hospital rotations, and residential hostels as per Supreme Court of India & INC regulations.
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow transition-all"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Anti-Ragging Helpline</span>
            </a>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. COMMITTEE TABS & DETAILED MEMBERSHIP DIRECTORY
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16">
        
        {/* Committee Specific Tabs */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 no-scrollbar mb-8">
          {nursingCommittees.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCommittee(c.id)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCommittee === c.id
                  ? 'bg-[#0C2D57] text-white shadow-md'
                  : 'bg-white text-slate-700 hover:bg-blue-50/70 hover:text-[#0C2D57] border border-slate-200'
              }`}
            >
              {c.title}
            </button>
          ))}
        </div>

        {/* Committees Cards List */}
        <div className="space-y-8 sm:space-y-10">
          {filteredCommittees.map((comm) => (
            <div 
              key={comm.id}
              id={comm.id}
              className="animate-fadeIn bg-white rounded-3xl border border-[#DCE4EE] shadow-[0_12px_32px_-12px_rgba(18,22,26,0.08)] overflow-hidden transition-all duration-300 hover:shadow-md"
            >
              {/* Committee Banner */}
              <div className="p-6 sm:p-8 bg-gradient-to-r from-slate-50 via-white to-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-100 text-[#0C2D57] border border-blue-200">
                      {comm.badge}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">
                      • St. Mary's Institute of Nursing
                    </span>
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C]">
                    {comm.title}
                  </h3>
                  
                  <p className="text-xs sm:text-sm font-semibold text-[#0C2D57] mt-1">
                    {comm.tagline}
                  </p>
                  
                  
                </div>

                <div className="shrink-0 flex md:flex-col items-center md:items-end justify-between gap-2 border-t md:border-t-0 pt-3 md:pt-0 border-slate-100">
                  <span className="px-3 py-1 rounded-xl bg-[#0C2D57] text-white font-extrabold text-xs shadow-xs">
                    {comm.members.length} Appointed Members
                  </span>
                  <span className="text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active Session 2026–27</span>
                  </span>
                </div>
              </div>

              {/* Committee Members Table */}
              <div className="p-4 sm:p-6 lg:p-8">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                        <th className="py-3 px-3 w-10 font-bold">#</th>
                        <th className="py-3 px-3 w-20 sm:w-24 font-bold text-center">Photo</th>
                        <th className="py-3 px-3 font-bold">Member Name</th>
                        <th className="py-3 px-3 font-bold">Designation / Department</th>
                        <th className="py-3 px-3 font-bold">Committee Role</th>
                        <th className="py-3 px-3 font-bold text-right">Student Year</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {comm.members.map((member, mIdx) => {
                        const isDrXavier = member.name.includes('Dr. Xavier');
                        const isPrincipal = member.name.includes('Dr. Sharmila Jones');
                        const photoSrc = isDrXavier 
                          ? '/leadership/director-dr-a-xavier.jpg' 
                          : isPrincipal 
                            ? '/principal-nursing.jpg' 
                            : null;

                        return (
                          <tr 
                            key={mIdx}
                            className="hover:bg-blue-50/40 transition-colors group"
                          >
                            <td className="py-3 px-3 font-bold text-slate-400 group-hover:text-[#0C2D57] align-middle">
                              {String(mIdx + 1).padStart(2, '0')}
                            </td>

                            {/* Passport-Size Photo Frame Column */}
                            <td className="py-2.5 px-3 align-middle text-center">
                              <div className="relative w-11 h-14 sm:w-12 sm:h-16 mx-auto rounded-lg overflow-hidden bg-gradient-to-br from-blue-50/70 via-slate-50 to-blue-100/50 border border-slate-300 shadow-xs group-hover:border-[#0C2D57] transition-all flex flex-col items-center justify-center">
                                {photoSrc ? (
                                  <img 
                                    src={photoSrc} 
                                    alt={`${member.name} passport photograph`}
                                    className="w-full h-full object-cover object-top"
                                    loading="lazy" decoding="async"
                                  />
                                ) : (
                                  <div className="w-full h-full flex flex-col items-center justify-center p-1 bg-slate-50/80">
                                    <div className="w-6 h-6 rounded-full bg-blue-100 text-[#0C2D57] flex items-center justify-center">
                                      <User className="w-3.5 h-3.5" />
                                    </div>
                                    <span className="text-[8px] font-semibold text-slate-400 mt-1 uppercase tracking-tighter scale-90">
                                      Photo
                                    </span>
                                  </div>
                                )}
                              </div>
                            </td>

                            <td className="py-3 px-3 align-middle">
                              <span className="font-bold text-[#12161A] text-xs sm:text-sm group-hover:text-[#0C2D57] block">
                                {member.name}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-slate-600 font-medium align-middle">
                              {member.designation}
                            </td>
                            <td className="py-3 px-3 align-middle">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                                member.role.includes('Chairperson') || member.role.includes('Chief') || member.role.includes('Management')
                                  ? 'bg-[#0C2D57] text-white'
                                  : member.role.includes('Convener') || member.role.includes('Vice Principal') || member.role.includes('Patron')
                                    ? 'bg-blue-100 text-[#0C2D57] border border-blue-200'
                                    : member.role.includes('Faculty') || member.role.includes('Warden') || member.role.includes('Officer')
                                      ? 'bg-slate-100 text-slate-800'
                                      : 'bg-slate-100 text-slate-700'
                              }`}>
                                {member.role}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-right align-middle">
                              {member.year ? (
                                <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold text-[10px] border border-emerald-200">
                                  {member.year}
                                </span>
                              ) : (
                                <span className="text-[11px] text-slate-400 font-medium">
                                  Faculty / Official
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* =========================================================================
          4. STUDENT GRIEVANCE & ADMISSION HOTLINE
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 pb-16">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#0C2D57] flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold font-display text-[#12161A]">
                Have a Campus Query or Suggestion?
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                Students and parents can reach the Principal's Office directly for administrative questions, hostel accommodation, or academic support.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/colleges/nursing/contact"
              className="px-6 py-2.5 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-xs shadow transition-all"
            >
              Contact Principal Desk
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}

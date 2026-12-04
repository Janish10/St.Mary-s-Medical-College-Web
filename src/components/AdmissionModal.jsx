import React, { useState } from 'react';
import { X, CheckCircle2, Phone, Mail, Building2, Send } from 'lucide-react';
import { constituentColleges, institutionInfo } from '../data/portalData';

export default function AdmissionModal({ isOpen, onClose, preselectedCollege = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    college: preselectedCollege || 'nursing',
    program: '',
    message: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const selectedCollegeData = constituentColleges.find(c => c.id === formData.college) || constituentColleges[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E6DECE] my-8 text-[#12161A]">
        
        {/* Header */}
        <div className="bg-[#FAF7EF] p-6 sm:p-8 relative border-b border-[#E6DECE]">
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-500 hover:text-black bg-white hover:bg-slate-100 p-2 rounded-full border border-[#E6DECE] transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold mb-2">
            Academic Session 2026 – 2027
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-[#12161A]">
            Admissions Enquiry
          </h3>
          <p className="text-slate-600 text-xs sm:text-sm mt-1">
            Connect directly with St. Mary's admissions counselors for seat availability and prospectus.
          </p>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold font-display text-[#12161A]">Enquiry Received!</h4>
              <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                Thank you, <strong className="text-[#12161A]">{formData.name}</strong>. Our admissions officer for <strong className="text-emerald-700">{selectedCollegeData.name}</strong> will contact you on <strong>{formData.phone}</strong>.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                <div
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-full font-semibold text-sm shadow-sm cursor-default select-none"
                >
                  WhatsApp Enquiry
                </div>
                <button
                  onClick={handleReset}
                  className="px-6 py-3 border border-[#E6DECE] text-slate-700 hover:bg-slate-50 rounded-full font-semibold text-sm transition-colors"
                >
                  Close Window
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* College Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                  Select College *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {constituentColleges.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, college: col.id })}
                      className={`p-3 rounded-2xl border text-left transition-all ${
                        formData.college === col.id
                          ? 'border-[#12161A] bg-[#FAF7EF] text-[#12161A] font-bold shadow-xs'
                          : 'border-[#E6DECE] hover:border-slate-300 bg-white text-slate-600'
                      }`}
                    >
                      <div className="text-[10px] font-bold uppercase text-emerald-700">{col.code}</div>
                      <div className="text-xs font-semibold truncate leading-tight mt-0.5">{col.shortTitle}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Name & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Samuel George"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6DECE] bg-[#FAF7EF]/50 text-[#12161A] text-sm focus:outline-none focus:ring-2 focus:ring-[#12161A] placeholder-slate-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Mobile Number (WhatsApp) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#E6DECE] bg-[#FAF7EF]/50 text-[#12161A] text-sm focus:outline-none focus:ring-2 focus:ring-[#12161A] placeholder-slate-400"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. samuel@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#E6DECE] bg-[#FAF7EF]/50 text-[#12161A] text-sm focus:outline-none focus:ring-2 focus:ring-[#12161A] placeholder-slate-400"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 px-6 bg-[#12161A] hover:bg-black text-white font-bold rounded-full text-sm shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Admission Enquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

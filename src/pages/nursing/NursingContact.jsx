import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Clock, Send, CheckCircle2, 
  MessageCircle, Building2, ChevronRight, Sparkles, Navigation, ExternalLink 
} from 'lucide-react';
import { institutionInfo } from '../../data/portalData';

export default function NursingContact() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: 'B.Sc. Nursing (4 Years)',
    message: ''
  });

  const sanitizeInput = (str) => {
    return str.replace(/[<>]/g, '').trim();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Anti-spam honeypot check: Bots fill this hidden input
    if (honeypot) {
      console.warn('Bot detected and submission blocked.');
      return;
    }

    // Input sanitization
    const sanitizedName = sanitizeInput(formData.name);
    const sanitizedPhone = sanitizeInput(formData.phone);
    const sanitizedEmail = sanitizeInput(formData.email);
    const sanitizedMessage = sanitizeInput(formData.message);

    if (!sanitizedName || !sanitizedPhone) {
      alert('Please provide valid name and phone number.');
      return;
    }

    setFormData({
      ...formData,
      name: sanitizedName,
      phone: sanitizedPhone,
      email: sanitizedEmail,
      message: sanitizedMessage
    });

    setFormSubmitted(true);
  };

  return (
    <div className="nursing-subpage w-full">
      
      {/* =========================================================================
          1. CONTACT HEADER & BREADCRUMB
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
            <span className="text-white font-bold">Contact</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20 mb-3">
              <Phone className="w-3.5 h-3.5 text-blue-200" />
              <span>Campus Location & Admissions Desk</span>
            </span>
            <h1 className="hero-stagger-1 text-3xl sm:text-5xl font-semibold font-serif tracking-[-0.02em] text-white leading-tight">
              Get in Touch with Institute of Nursing
            </h1>
            <p className="hero-stagger-2 text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
              Our academic counselors and admissions desk are available to guide you with program details, eligibility verification, hostel accommodations, and campus visit bookings.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. CONTACT DETAILS & ENQUIRY FORM GRID
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Information Cards (5 cols) */}
          <div className="scroll-reveal lg:col-span-5 space-y-6">
            
            {/* Campus Address Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE4EE] shadow-[0_8px_24px_-12px_rgba(18,22,26,0.08)] hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0C2D57] flex items-center justify-center shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h4 className="font-bold text-base text-[#12161A] font-display">Campus Location</h4>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                  St. Mary’s Institute of Nursing<br />
                  <span className="text-xs text-slate-500 font-normal">
                    (Run by Thangammal Memorial Social Welfare Trust)<br />
                    (A Unit of St. Mary's College of Medical Sciences)
                  </span>
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  11 Madurai Main Road, Chinthamani, Puliangudi, Kadayanallur Taluk, Tenkasi District – 627855, Tamil Nadu, India.
                </p>

                {/* Small Square Map Frame directly below address */}
                

               
              </div>
            </div>

            {/* Direct Phone & WhatsApp */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE4EE] shadow-[0_8px_24px_-12px_rgba(18,22,26,0.08)] hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0C2D57] flex items-center justify-center shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-base text-[#12161A] font-display">Admissions Hotlines</h4>
                <p className="text-xs sm:text-sm text-slate-700 font-bold">
                  +91 7418734111 / +91 7418774111 
                </p>
                <p className="text-xs text-slate-500">
                  Principal Desk: 04636-233333
                </p>
                <div className="pt-2">
                  <a
                    href="https://wa.me/919876543210?text=Hi%2C%20I%20would%20like%20to%20know%20more%20about%20St.%20Mary%27s%20B.Sc%20Nursing%20admissions."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold hover:bg-emerald-200 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>WhatsApp Admissions Desk</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Email Address */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE4EE] shadow-[0_8px_24px_-12px_rgba(18,22,26,0.08)] hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0C2D57] flex items-center justify-center shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#12161A] font-display">Official Email</h4>
                <p className="text-xs sm:text-sm text-slate-700 font-semibold mt-1">
                  stmarysinstituteofnursing2024@gmail.com 
                </p>
                <p className="text-xs text-slate-500">
                  principal.nursing@stmarys.edu.in
                </p>
              </div>
            </div>

            {/* Office Working Hours */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE4EE] shadow-[0_8px_24px_-12px_rgba(18,22,26,0.08)] hover:shadow-md transition-shadow flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-[#0C2D57] flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#12161A] font-display">Campus Visiting Hours</h4>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Monday – Saturday: 9:00 AM – 5:00 PM<br />
                  Sunday: Closed (Hospital Emergency rotations active 24/7)
                </p>
              </div>
            </div>

          </div>

          {/* Contact Enquiry Form (7 cols) */}
          <div className="scroll-reveal lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-[#DCE4EE] shadow-[0_14px_36px_-14px_rgba(18,22,26,0.1)]" style={{ transitionDelay: '100ms' }}>
            
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0C2D57] bg-blue-100 px-3 py-1 rounded-full">
                Admission Enquiry Desk
              </span>
              <h3 className="text-2xl sm:text-3xl font-semibold font-serif text-[#11161C] mt-2">
                Send Us a Message
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-1">
                Fill out the form below and our nursing admissions officer will contact you within 24 hours.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-emerald-950 font-display">Enquiry Submitted Successfully!</h4>
                <p className="text-xs sm:text-sm text-emerald-800 max-w-md mx-auto">
                  Thank you for your interest in St. Mary’s Institute of Nursing. Our admission counselor will call you shortly on <b>{formData.phone}</b>.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-3 px-5 py-2 rounded-full bg-emerald-700 text-white font-bold text-xs hover:bg-emerald-800 transition-colors"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Anti-spam security honeypot (hidden from humans, traps spambots) */}
                <input
                  type="text"
                  name="institution_verification_hp"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-slate-700 mb-1">
                      Student / Parent Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter full name"
                      id="contact-name" value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-slate-700 mb-1">
                      Mobile Number (WhatsApp) *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      id="contact-phone" value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. name@example.com"
                      id="contact-email" value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-xs sm:text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-course" className="block text-xs font-bold text-slate-700 mb-1">
                      Interested Degree Program
                    </label>
                    <select
                      id="contact-course" value={formData.course}
                      onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-xs sm:text-sm bg-white"
                    >
                      <option value="B.Sc. Nursing (Currently Available)">B.Sc. Nursing (Currently Available)</option>
                      <option value="M.Sc. Nursing (Upcoming Course)">M.Sc. Nursing (Upcoming Course)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-slate-700 mb-1">
                    Your Questions / Message
                  </label>
                  <textarea
                    rows="4"
                    placeholder="Ask about admission fees, hostel facilities, counseling cutoff, or hospital postings..."
                    id="contact-message" value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-xs sm:text-sm"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-sm shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Admission Enquiry</span>
                </button>
              </form>
            )}

          </div>

        </div>

      </section>

    </div>
  );
}

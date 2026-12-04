import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Camera, Calendar, ZoomIn, X, ChevronRight, ChevronLeft, Sparkles, ArrowRight, Tag, Filter
} from 'lucide-react';
import { collegeGalleries } from '../../data/portalData';

export default function NursingGallery() {
  const nursingPhotos = collegeGalleries['nursing'] || [];
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = [
    'All',
    'Campus Infrastructure',
    'Clinical & Labs',
    'Library & Academics',
    'Events & Celebrations'
  ];

  const filteredPhotos = selectedCategory === 'All' 
    ? nursingPhotos 
    : nursingPhotos.filter(p => p.category === selectedCategory);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const handleNextPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === filteredPhotos.length - 1 ? 0 : prev + 1));
    }
  };

  const handlePrevPhoto = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev === 0 ? filteredPhotos.length - 1 : prev - 1));
    }
  };

  return (
    <div className="w-full">
      
      {/* =========================================================================
          1. GALLERY HEADER & BREADCRUMB
          ========================================================================= */}
      <section className="relative bg-gradient-to-r from-[#0C2D57] via-[#123B70] to-[#0A2344] text-white py-14 sm:py-18 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="relative max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          
          <nav className="flex items-center gap-2 text-xs font-semibold text-blue-200 mb-4" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <Link to="/colleges/nursing" className="hover:text-white transition-colors">Institute of Nursing</Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" />
            <span className="text-white font-bold">Gallery</span>
          </nav>

          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-blue-200 text-xs font-bold uppercase tracking-wider border border-white/20 mb-3">
              <Camera className="w-3.5 h-3.5 text-blue-200" />
              <span>Campus Life & Photographic Highlights</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight text-white leading-tight">
              Events & Campus Moments Gallery
            </h1>
            <p className="text-sm sm:text-base text-blue-100/90 mt-3 leading-relaxed">
              Explore authentic glimpses of St. Mary's Institute of Nursing: high-fidelity simulation labs, modular surgical suites, central academic library, digital smart classrooms, and clinical student celebrations.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. GALLERY CATEGORY FILTERS & GRID
          ========================================================================= */}
      <section className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 py-12 sm:py-16">
        
        {/* Interactive Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#0C2D57] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-blue-50/70 hover:text-[#0C2D57] border border-slate-200'
                }`}
              >
                {cat === 'All' 
                  ? `All Photos (${nursingPhotos.length})` 
                  : `${cat} (${nursingPhotos.filter(p => p.category === cat).length})`
                }
              </button>
            ))}
          </div>

          <div className="text-xs font-bold text-slate-500 bg-white px-3.5 py-2 rounded-xl border border-slate-200 shrink-0 self-start md:self-auto">
            Showing <span className="text-[#0C2D57] font-extrabold">{filteredPhotos.length}</span> Photos
          </div>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredPhotos.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xs hover:shadow-xl hover:border-blue-300 transition-all duration-300 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={item.image}
                  alt={item.alt || item.title}
                  title={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-75 group-hover:opacity-95 transition-opacity"></div>
                
                {/* Category Pill Tag */}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md text-white border border-white/20">
                    {item.category}
                  </span>
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/25 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="w-4 h-4" />
                </div>

                {/* Image Overlay Title */}
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  
                </div>
              </div>

              {/* Card Meta & Description */}
              <div className="p-4 bg-white flex-1 flex flex-col justify-between space-y-3">
             

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] font-bold text-[#0C2D57]">
                  <span className="group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                    <span>View full photo</span>
                    <ArrowRight className="w-3 h-3" />
                  </span>
                  
                </div>
              </div>
            </article>
          ))}
        </div>

      </section>

      {/* =========================================================================
          3. INTERACTIVE LIGHTBOX MODAL WITH PREV / NEXT CONTROLS
          ========================================================================= */}
      {activePhoto && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn"
          onClick={() => setLightboxIndex(null)}
        >
          <div 
            className="relative max-w-5xl w-full bg-[#12161A] text-white rounded-3xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg"
              aria-label="Close modal"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Previous Button */}
            <button
              onClick={handlePrevPhoto}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg"
              aria-label="Previous photo"
              title="Previous"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Next Button */}
            <button
              onClick={handleNextPhoto}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/70 hover:bg-black text-white flex items-center justify-center transition-all border border-white/20 cursor-pointer shadow-lg"
              aria-label="Next photo"
              title="Next"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Image Preview Container */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] bg-black/80 flex items-center justify-center overflow-hidden">
              <img
                src={activePhoto.image}
                alt={activePhoto.alt || activePhoto.title}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Caption & Metadata Bar */}
            <div className="p-5 sm:p-6 bg-[#161B22] border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-blue-200 uppercase tracking-wider bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                    {activePhoto.category}
                  </span>
                  <span className="text-xs text-slate-400">
                    Photo {lightboxIndex + 1} of {filteredPhotos.length}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold font-display text-white">
                  {activePhoto.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {activePhoto.description}
                </p>
                {activePhoto.keywords && (
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {activePhoto.keywords.map((kw, kIdx) => (
                      <span key={kIdx} className="text-[9px] font-medium text-slate-400 bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
                        #{kw}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="shrink-0 flex items-center gap-2">
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#0C2D57] text-white border border-white/20">
                  St. Mary’s Institute of Nursing
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

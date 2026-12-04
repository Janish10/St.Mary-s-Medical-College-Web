import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function CollegeIntroduction({ college, onApply }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const slides = college.heroSlides || [{ src: college.heroImage, title: college.name }];
  const active = slideIndex % slides.length;
  return (
    <section id="about" className="institute-introduction">
      <div className="institute-title-block">
        <div className="institute-approval"><span>{college.id === 'nursing' ? 'Govt. of Tamil Nadu Approved • INC New Delhi • TNC Chennai • TN Dr. M.G.R. Univ' : `${college.approval.split('|')[0]} • Est. ${college.establishedYear}`}</span></div>
        <h1>{college.name}</h1>
        <p className="institute-tagline">{college.tagline}</p>
        <p className="institute-description">{college.description}</p>
        <div className="institute-hero-actions">
          <button type="button" onClick={() => onApply(college.id)} className="action-primary">Apply for {college.shortTitle} 2026</button>
          <a href="#academics" className="action-secondary">Explore Programs</a>
        </div>
      </div>
      <figure className="institute-cover">
        {slides.map((slide, index) => <img key={slide.src} src={slide.src} alt={slide.title} className={active === index ? 'is-active' : ''} aria-hidden={active !== index} fetchPriority={index === 0 ? 'high' : 'auto'} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />)}
        {slides.length > 1 && <div className="institute-photo-controls"><button aria-label="Previous Slide" onClick={() => setSlideIndex((active - 1 + slides.length) % slides.length)}><ChevronLeft size={18} /></button><span>{active + 1} / {slides.length}</span><button aria-label="Next Slide" onClick={() => setSlideIndex((active + 1) % slides.length)}><ChevronRight size={18} /></button></div>}
      </figure>
    </section>
  );
}

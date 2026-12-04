import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { INSTITUTION_CONFIG } from '../data/notificationsData';

export default function NoticeStrip({ notices, label, onOpen }) {
  const [index, setIndex] = useState(0);
  if (!notices.length) return null;
  const currentIndex = index % notices.length;
  const notice = notices[currentIndex];
  const institution = INSTITUTION_CONFIG[notice.institution] || INSTITUTION_CONFIG.all;
  return (
    <div className="notice-strip" role="region" aria-label={label}>
      <span className="notice-strip-label">{label}</span>
      <div className="notice-strip-current" aria-live="polite" aria-atomic="true">
        <button key={notice.id} type="button" className="notice-strip-story" onClick={() => onOpen(notice)} title={notice.title}>
          {notice.priority === 'urgent' && <span className="notice-strip-urgent">Urgent</span>}
          <span className="notice-strip-institution">{institution.shortLabel}</span>
          <span className="notice-strip-title">{notice.title}</span>
          <span className="notice-strip-read">Read</span>
        </button>
      </div>
      <div className="notice-strip-controls">
        <button type="button" aria-label="Previous notification" onClick={() => setIndex((currentIndex - 1 + notices.length) % notices.length)}><ChevronLeft size={16} /></button>
        <span aria-label={`Notification ${currentIndex + 1} of ${notices.length}`}>{currentIndex + 1} / {notices.length}</span>
        <button type="button" aria-label="Next notification" onClick={() => setIndex((currentIndex + 1) % notices.length)}><ChevronRight size={16} /></button>
      </div>
    </div>
  );
}

import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X, Calendar, Clock, Building2, Tag, ExternalLink,
  ArrowRight, AlertCircle, Bell, ShieldCheck, CheckCircle2
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import {
  INSTITUTION_CONFIG,
  CATEGORY_BADGE_STYLES,
  formatNotificationDate
} from '../data/notificationsData';

export default function NotificationDetailModal() {
  const { selectedNotification, closeNotificationDetail } = useNotifications();
  const navigate = useNavigate();

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeNotificationDetail();
      }
    };
    if (selectedNotification) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedNotification, closeNotificationDetail]);

  if (!selectedNotification) return null;

  const instInfo = INSTITUTION_CONFIG[selectedNotification.institution] || INSTITUTION_CONFIG.all;
  const categoryBadge =
    CATEGORY_BADGE_STYLES[selectedNotification.category] || CATEGORY_BADGE_STYLES.General;
  const pubDate = formatNotificationDate(selectedNotification.publishDate);
  const expDate = selectedNotification.expiryDate
    ? formatNotificationDate(selectedNotification.expiryDate)
    : null;

  const handleActionClick = () => {
    const url = selectedNotification.readMoreUrl;
    if (!url) return;
    closeNotificationDetail();
    if (url.startsWith('/')) {
      navigate(url);
    } else {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="notification-modal-title"
      onClick={closeNotificationDetail}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E6DECE] my-auto text-[#12161A]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Banner Accent */}
        <div
          className={`px-6 sm:px-8 py-5 flex items-start justify-between gap-4 border-b border-slate-100 ${
            selectedNotification.priority === 'urgent'
              ? 'bg-gradient-to-r from-rose-50 via-white to-white'
              : selectedNotification.priority === 'important'
                ? 'bg-gradient-to-r from-amber-50/70 via-white to-white'
                : 'bg-gradient-to-r from-[#FAF7EF] via-white to-white'
          }`}
        >
          <div className="space-y-2 pr-6">
            {/* Institution & Priority Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${instInfo.badgeClass}`}
              >
                <Building2 className="w-3 h-3" />
                <span>{instInfo.label}</span>
              </span>

              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${categoryBadge}`}>
                {selectedNotification.category}
              </span>

              {selectedNotification.priority === 'urgent' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-rose-600 text-white animate-pulse">
                  <AlertCircle className="w-3 h-3" />
                  <span>Urgent Circular</span>
                </span>
              )}

              {selectedNotification.priority === 'important' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-400 text-slate-950">
                  <Bell className="w-3 h-3" />
                  <span>Important</span>
                </span>
              )}
            </div>

            <h2
              id="notification-modal-title"
              className="text-xl sm:text-2xl font-extrabold font-display text-[#12161A] leading-snug"
            >
              {selectedNotification.title}
            </h2>
          </div>

          <button
            onClick={closeNotificationDetail}
            aria-label="Close Notification Details"
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="px-6 sm:px-8 py-6 max-h-[70vh] overflow-y-auto space-y-5">
          {/* Date & Authority Metadata Bar */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 bg-[#FAF7EF] px-4 py-3 rounded-2xl border border-[#E6DECE]">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                Published: <strong className="text-slate-900">{pubDate.full}</strong>
              </span>
            </div>

            {expDate && (
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                <span>
                  Valid Until: <strong className="text-slate-900">{expDate.full}</strong>
                </span>
              </div>
            )}

            {selectedNotification.authorRole && (
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0C2D57] shrink-0" />
                <span>
                  Issued By: <strong className="text-slate-900">{selectedNotification.authorRole}</strong>
                </span>
              </div>
            )}
          </div>

          {/* Optional Poster / Image Preview */}
          {selectedNotification.posterUrl && (
            <div className="rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-xs">
              <img
                src={selectedNotification.posterUrl}
                alt={`Poster for ${selectedNotification.title}`}
                className="w-full max-h-72 object-cover"
              />
            </div>
          )}

          {/* Full Announcement Description */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>Official Circular Details</span>
            </h4>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {selectedNotification.description}
            </p>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-6 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Verified Institutional Circular • St. Mary’s Portal</span>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              onClick={closeNotificationDetail}
              className="px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs border border-slate-300 transition-colors cursor-pointer"
            >
              Close
            </button>

            {selectedNotification.readMoreUrl && (
              <button
                onClick={handleActionClick}
                className="px-5 py-2 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-xs shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>Open Related Page</span>
                {selectedNotification.readMoreUrl.startsWith('/') ? (
                  <ArrowRight className="w-3.5 h-3.5" />
                ) : (
                  <ExternalLink className="w-3.5 h-3.5" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

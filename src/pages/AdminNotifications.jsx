import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck, Plus, Search, Edit3, Trash2, Eye, EyeOff, LogOut,
  CheckCircle2, AlertCircle, Upload, X,
  Lock, ArrowLeft, RotateCcw, Image as ImageIcon
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import {
  INSTITUTION_CONFIG,
  NOTIFICATION_CATEGORIES,
  CATEGORY_BADGE_STYLES,
  ADMIN_ROLES,
  getEffectiveStatus,
  formatNotificationDate
} from '../data/notificationsData';

const EMPTY_FORM = {
  institution: 'nursing',
  category: 'Admissions',
  title: '',
  description: '',
  publishDate: new Date().toISOString().split('T')[0],
  expiryDate: new Date(Date.now() + 30 * 86400000).toISOString().split('T')[0],
  priority: 'normal',
  status: 'published',
  showInHeaderSlider: true,
  showInNoticeBoard: true,
  posterUrl: '',
  readMoreUrl: '',
  authorRole: ''
};

export default function AdminNotifications() {
  const {
    notifications,
    adminUser,
    loginAdmin,
    logoutAdmin,
    canModifyNotification,
    createNotification,
    updateNotification,
    deleteNotification,
    openNotificationDetail,
    resetNotificationsToDefault
  } = useNotifications();

  // Login Form State
  const [selectedRoleId, setSelectedRoleId] = useState('super-admin');
  const [passcode, setPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [loginError, setLoginError] = useState('');

  // Dashboard Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterInst, setFilterInst] = useState('all');
  const [feedbackBanner, setFeedbackBanner] = useState(null);

  // Create / Edit Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formState, setFormState] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  // Quick helper when switching role in login screen
  const handleRoleSelect = (roleId) => {
    setSelectedRoleId(roleId);
    setPasscode('');
    setShowPasscode(false);
    setLoginError('');
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const res = loginAdmin(selectedRoleId, passcode);
    if (!res.success) {
      setLoginError(res.message);
    } else {
      setLoginError('');
      setPasscode('');
      setShowPasscode(false);
      setFilterInst(res.user.canManageAll ? 'all' : res.user.authorizedInstitution);
    }
  };

  // Show temporary alert banner
  const notifyFeedback = (type, message) => {
    setFeedbackBanner({ type, message });
    setTimeout(() => setFeedbackBanner(null), 4000);
  };

  // Visible notifications filtered by role & search criteria
  const visibleNotifications = useMemo(() => {
    if (!adminUser) return [];
    return notifications.filter((n) => {
      // Institution Admins only manage/see their own institution + campus-wide ('all') read-only
      if (!adminUser.canManageAll) {
        if (n.institution !== adminUser.authorizedInstitution && n.institution !== 'all') {
          return false;
        }
      } else if (filterInst !== 'all' && n.institution !== filterInst) {
        return false;
      }

      const effectiveStatus = getEffectiveStatus(n);
      if (filterStatus !== 'all' && effectiveStatus !== filterStatus) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          n.title.toLowerCase().includes(q) ||
          n.description.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [notifications, adminUser, filterInst, filterStatus, searchQuery]);

  // Dashboard Metrics
  const metrics = useMemo(() => {
    const scoped = adminUser?.canManageAll
      ? notifications
      : notifications.filter((n) => n.institution === adminUser?.authorizedInstitution);

    return {
      total: scoped.length,
      published: scoped.filter((n) => getEffectiveStatus(n) === 'published').length,
      urgent: scoped.filter(
        (n) => getEffectiveStatus(n) === 'published' && n.priority === 'urgent'
      ).length,
      drafts: scoped.filter((n) => getEffectiveStatus(n) === 'draft').length,
      expired: scoped.filter((n) => getEffectiveStatus(n) === 'expired').length
    };
  }, [notifications, adminUser]);

  // Open Modal for New Notification
  const handleOpenCreate = () => {
    setEditingId(null);
    setFormError('');
    setFormState({
      ...EMPTY_FORM,
      institution: adminUser.canManageAll ? 'nursing' : adminUser.authorizedInstitution,
      authorRole: adminUser.roleTitle
    });
    setIsFormOpen(true);
  };

  // Open Modal for Editing Existing Notification
  const handleOpenEdit = (notif) => {
    if (!canModifyNotification(notif.institution)) {
      notifyFeedback('error', 'Access Denied: You can only edit notifications for your assigned institution.');
      return;
    }
    setEditingId(notif.id);
    setFormError('');
    setFormState({
      institution: notif.institution,
      category: notif.category,
      title: notif.title,
      description: notif.description,
      publishDate: notif.publishDate || new Date().toISOString().split('T')[0],
      expiryDate: notif.expiryDate || '',
      priority: notif.priority || 'normal',
      status: notif.status || 'published',
      showInHeaderSlider: Boolean(notif.showInHeaderSlider),
      showInNoticeBoard: Boolean(notif.showInNoticeBoard),
      posterUrl: notif.posterUrl || '',
      readMoreUrl: notif.readMoreUrl || '',
      authorRole: notif.authorRole || adminUser.roleTitle
    });
    setIsFormOpen(true);
  };

  // Handle Poster Image File Upload (client-side validation + Base64 preview)
  const handlePosterFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setFormError('Please upload a valid JPG, PNG, or WEBP poster image.');
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setFormError('Poster image must be under 1.5 MB for fast web performance.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setFormState((prev) => ({ ...prev, posterUrl: reader.result }));
      setFormError('');
    };
    reader.readAsDataURL(file);
  };

  // Save Notification
  const handleSaveForm = (e) => {
    e.preventDefault();
    if (!formState.title.trim() || !formState.description.trim()) {
      setFormError('Notification Title and Description are required.');
      return;
    }

    if (formState.expiryDate && formState.publishDate && formState.expiryDate < formState.publishDate) {
      setFormError('Expiry Date cannot be earlier than the Publication Date.');
      return;
    }

    if (editingId) {
      const res = updateNotification(editingId, formState);
      if (!res.success) {
        setFormError(res.error);
        return;
      }
      notifyFeedback('success', 'Notification updated across Header Slider and Notice Board.');
    } else {
      const res = createNotification(formState);
      if (!res.success) {
        setFormError(res.error);
        return;
      }
      notifyFeedback('success', 'New notification published to Centralized Portal.');
    }
    setIsFormOpen(false);
  };

  const handleDelete = (notif) => {
    if (!canModifyNotification(notif.institution)) {
      notifyFeedback('error', 'Unauthorized: Cannot delete another institution’s notice.');
      return;
    }
    if (window.confirm(`Delete "${notif.title}"? This removes it from both the Header Slider and Notice Board.`)) {
      const res = deleteNotification(notif.id);
      if (res.success) {
        notifyFeedback('success', 'Notification permanently deleted.');
      }
    }
  };

  const handleQuickStatusToggle = (notif) => {
    const nextStatus = notif.status === 'published' ? 'draft' : 'published';
    const res = updateNotification(notif.id, { status: nextStatus });
    if (res.success) {
      notifyFeedback('success', `Notification marked as ${nextStatus.toUpperCase()}.`);
    } else {
      notifyFeedback('error', res.error);
    }
  };

  // =========================================================================
  // LOGIN GATE UI
  // =========================================================================
  if (!adminUser) {
    return (
      <div className="min-h-[82vh] bg-[#F5F8FA] py-12 px-4 sm:px-6 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-white rounded-2xl p-6 sm:p-10 border border-[#DCE5EB] shadow-[0_20px_50px_-16px_rgba(17,22,28,0.16)] space-y-6 animate-modalIn">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#0C2D57] text-white flex items-center justify-center shadow-sm">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-semibold font-serif text-[#11161C]">
                  Centralized Notification Portal
                </h1>
                <p className="text-xs text-slate-500 font-medium">
                  Role-Based Access Control • St. Mary’s Medical College
                </p>
              </div>
            </div>
            <Link
              to="/"
              className="text-xs font-bold text-[#0C2D57] hover:underline flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Site</span>
            </Link>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                1. Select Authorized Institution Admin Desk
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ADMIN_ROLES.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => handleRoleSelect(role.id)}
                    className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                      selectedRoleId === role.id
                        ? 'border-[#0C2D57] bg-blue-50/50 shadow-sm'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-extrabold text-[#12161A]">
                        {role.roleTitle}
                      </span>
                      {role.canManageAll ? (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-[#0C2D57] text-white whitespace-nowrap shrink-0">
                          ALL 3 CAMPUSES
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-slate-100 text-slate-700 whitespace-nowrap shrink-0">
                          {INSTITUTION_CONFIG[role.authorizedInstitution]?.shortLabel} ONLY
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 leading-snug">
                      {role.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-access-passcode"
                className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5"
              >
                2. Access Passcode
              </label>
              <div className="relative">
                <input
                  id="admin-access-passcode"
                  type={showPasscode ? 'text' : 'password'}
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (loginError) setLoginError('');
                  }}
                  autoComplete="off"
                  required
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-sm"
                  placeholder="Enter access passcode manually"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  aria-label={showPasscode ? 'Hide passcode' : 'Show passcode'}
                  title={showPasscode ? 'Hide passcode' : 'Show passcode'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 rounded-lg text-slate-500 hover:text-[#0C2D57] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#0C2D57]/30 transition-colors cursor-pointer"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {loginError && (
                <p className="text-xs text-rose-600 font-bold mt-2 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>{loginError}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Sign In to Notification Manager</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  // =========================================================================
  // AUTHENTICATED ADMIN DASHBOARD
  // =========================================================================
  const authorizedInstLabel = adminUser.canManageAll
    ? 'All Three Constituent Institutions'
    : INSTITUTION_CONFIG[adminUser.authorizedInstitution]?.label;

  return (
    <div className="min-h-screen bg-[#F5F8FA] pb-20">
      {/* Top Admin Header Banner */}
      <section className="relative bg-[#0A203E] text-white py-10 overflow-hidden border-b border-white/10">
        <div className="bg-dark-grid absolute inset-0 opacity-45 pointer-events-none"></div>
        <div className="relative max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{adminUser.roleTitle}</span>
                </span>
                <span className="text-xs text-blue-200 font-medium">
                  • Scope: {authorizedInstLabel}
                </span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-semibold font-serif tracking-[-0.02em]">
                Centralized Notification Management
              </h1>
              <p className="text-xs sm:text-sm text-blue-100/90 max-w-2xl">
                Changes made here automatically synchronize the <strong>Header Notification Slider</strong>,{' '}
                <strong>Main Home Notice Board</strong>, and <strong>Institution Subpages</strong> in real time.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={handleOpenCreate}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Notification</span>
              </button>

              {adminUser.canManageAll && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('Reset all notifications back to default seed notices?')) {
                      resetNotificationsToDefault();
                      notifyFeedback('success', 'Database reset to default verified campus notices.');
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  logoutAdmin();
                  setPasscode('');
                  setShowPasscode(false);
                  setLoginError('');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-bold transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Switch Role / Logout</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl 2xl:max-w-[1600px] mx-auto px-4 sm:px-8 lg:px-12 2xl:px-16 -mt-6 space-y-6">
        {/* Feedback Toast */}
        {feedbackBanner && (
          <div
            className={`px-5 py-3.5 rounded-2xl shadow-lg border flex items-center justify-between text-xs sm:text-sm font-bold animate-fadeIn ${
              feedbackBanner.type === 'error'
                ? 'bg-rose-50 border-rose-300 text-rose-900'
                : 'bg-emerald-50 border-emerald-300 text-emerald-900'
            }`}
          >
            <div className="flex items-center gap-2">
              {feedbackBanner.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              )}
              <span>{feedbackBanner.message}</span>
            </div>
            <button onClick={() => setFeedbackBanner(null)} className="cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Metrics Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Active Published
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold font-display text-emerald-700 mt-1">
              {metrics.published}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Visible on slider & notice board</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Urgent Alerts
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold font-display text-rose-600 mt-1">
              {metrics.urgent}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Highlighted with urgent beacons</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Saved Drafts
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold font-display text-amber-600 mt-1">
              {metrics.drafts}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Hidden from public portal</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Expired / Archived
            </span>
            <div className="text-2xl sm:text-3xl font-extrabold font-display text-slate-600 mt-1">
              {metrics.expired}
            </div>
            <p className="text-[11px] text-slate-500 mt-1">Auto-hidden past expiry date</p>
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-sm space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search circular titles, descriptions, categories..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-xs sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Institution Dropdown (Super Admin Only) */}
              {adminUser.canManageAll && (
                <select
                  value={filterInst}
                  onChange={(e) => setFilterInst(e.target.value)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-[#12161A] bg-white focus:outline-none focus:ring-2 focus:ring-[#0C2D57]"
                >
                  <option value="all">All Institutions</option>
                  <option value="nursing">St. Mary’s Institute of Nursing</option>
                  <option value="pharmacy">St. Mary’s Institute of Pharmacy</option>
                  <option value="medical-sciences">St. Mary’s Institute of Medical Science</option>
                </select>
              )}

              {/* Status Filter Pills */}
              <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl">
                {['all', 'published', 'draft', 'expired'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setFilterStatus(st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all cursor-pointer ${
                      filterStatus === st
                        ? 'bg-[#0C2D57] text-white shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Notifications Management Table */}
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500 uppercase tracking-wider text-[11px]">
                  <th className="py-3 px-3 font-bold">Institution & Category</th>
                  <th className="py-3 px-3 font-bold">Notification Headline</th>
                  <th className="py-3 px-3 font-bold">Visibility</th>
                  <th className="py-3 px-3 font-bold">Schedule</th>
                  <th className="py-3 px-3 font-bold">Status</th>
                  <th className="py-3 px-3 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visibleNotifications.map((notif) => {
                  const instMeta = INSTITUTION_CONFIG[notif.institution] || INSTITUTION_CONFIG.all;
                  const catBadge = CATEGORY_BADGE_STYLES[notif.category] || CATEGORY_BADGE_STYLES.General;
                  const effectiveStatus = getEffectiveStatus(notif);
                  const editable = canModifyNotification(notif.institution);
                  const pub = formatNotificationDate(notif.publishDate);

                  return (
                    <tr key={notif.id} className="hover:bg-slate-50/90 transition-colors">
                      <td className="py-3.5 px-3 align-top space-y-1">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold border ${instMeta.pillClass}`}>
                          {instMeta.shortLabel}
                        </span>
                        <div className="block">
                          <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold ${catBadge}`}>
                            {notif.category}
                          </span>
                        </div>
                      </td>

                      <td className="py-3.5 px-3 align-top max-w-md">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          {notif.priority === 'urgent' && (
                            <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[9px] font-extrabold uppercase">
                              Urgent
                            </span>
                          )}
                          {notif.priority === 'important' && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 text-[9px] font-extrabold uppercase">
                              Important
                            </span>
                          )}
                          {notif.posterUrl && (
                            <span className="text-slate-400" title="Includes Poster Image">
                              <ImageIcon className="w-3.5 h-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="font-bold text-[#12161A] line-clamp-1">{notif.title}</p>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{notif.description}</p>
                      </td>

                      <td className="py-3.5 px-3 align-top text-[11px] space-y-1">
                        <div className={notif.showInHeaderSlider ? 'text-emerald-700 font-bold' : 'text-slate-400'}>
                          {notif.showInHeaderSlider ? '✓ Header Slider' : '× No Slider'}
                        </div>
                        <div className={notif.showInNoticeBoard ? 'text-[#0C2D57] font-bold' : 'text-slate-400'}>
                          {notif.showInNoticeBoard ? '✓ Notice Board' : '× No Board'}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 align-top text-xs text-slate-600 whitespace-nowrap">
                        <div>Pub: <strong>{pub.full}</strong></div>
                        <div className="text-[11px] text-slate-400">
                          Exp: {notif.expiryDate || 'None'}
                        </div>
                      </td>

                      <td className="py-3.5 px-3 align-top">
                        {editable ? (
                          <button
                            type="button"
                            onClick={() => handleQuickStatusToggle(notif)}
                            className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase cursor-pointer transition-all ${
                              effectiveStatus === 'published'
                                ? 'bg-emerald-100 text-emerald-800 border border-emerald-200 hover:bg-emerald-200'
                                : effectiveStatus === 'draft'
                                  ? 'bg-amber-100 text-amber-800 border border-amber-200 hover:bg-amber-200'
                                  : 'bg-slate-200 text-slate-600'
                            }`}
                            title="Click to toggle Published / Draft"
                          >
                            {effectiveStatus}
                          </button>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase bg-slate-100 text-slate-500">
                            {effectiveStatus} (Read-only)
                          </span>
                        )}
                      </td>

                      <td className="py-3.5 px-3 align-top text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openNotificationDetail(notif)}
                            className="p-2 rounded-lg bg-slate-100 hover:bg-blue-100 text-slate-700 hover:text-[#0C2D57] transition-colors cursor-pointer"
                            title="Preview Full Modal"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {editable && (
                            <>
                              <button
                                type="button"
                                onClick={() => handleOpenEdit(notif)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-800 transition-colors cursor-pointer"
                                title="Edit Notification"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDelete(notif)}
                                className="p-2 rounded-lg bg-slate-100 hover:bg-rose-100 text-slate-700 hover:text-rose-700 transition-colors cursor-pointer"
                                title="Delete Notification"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {visibleNotifications.length === 0 && (
              <div className="py-12 text-center text-slate-500 text-sm">
                No notifications matched your filter criteria.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* =========================================================================
          CREATE / EDIT NOTIFICATION MODAL WITH LIVE DUAL PREVIEW
          ========================================================================= */}
      {isFormOpen && (
        <div
          className="fixed inset-0 z-[60] overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-200 my-auto text-[#12161A]">
            <div className="px-6 sm:px-8 py-5 bg-[#0C2D57] text-white flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold font-display">
                  {editingId ? 'Edit Centralized Notification' : 'Publish New Notification'}
                </h2>
                <p className="text-xs text-blue-200 mt-0.5">
                  Synchronizes automatically to Header Slider and Home Notice Board
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveForm} className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto space-y-6">
              {formError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Institution Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Institution *
                  </label>
                  <select
                    value={formState.institution}
                    disabled={!adminUser.canManageAll}
                    onChange={(e) => setFormState({ ...formState, institution: e.target.value })}
                    className={`w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold ${
                      !adminUser.canManageAll ? 'bg-slate-100 text-slate-600 cursor-not-allowed' : 'bg-white'
                    }`}
                  >
                    {adminUser.canManageAll && <option value="all">All Institutions (Campus Wide)</option>}
                    <option value="nursing">St. Mary’s Institute of Nursing</option>
                    <option value="pharmacy">St. Mary’s Institute of Pharmacy</option>
                    <option value="medical-sciences">St. Mary’s Institute of Medical Science</option>
                  </select>
                </div>

                {/* Category Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold bg-white"
                  >
                    {NOTIFICATION_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Priority Selection */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Priority Level *
                  </label>
                  <select
                    value={formState.priority}
                    onChange={(e) => setFormState({ ...formState, priority: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold bg-white"
                  >
                    <option value="normal">Normal</option>
                    <option value="important">Important (Amber Highlight)</option>
                    <option value="urgent">Urgent (Red Pulse Alert)</option>
                  </select>
                </div>
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Notification Headline *
                </label>
                <input
                  type="text"
                  required
                  value={formState.title}
                  onChange={(e) => setFormState({ ...formState, title: e.target.value })}
                  placeholder="e.g. B.Sc. Nursing 2026–27 Admissions Counseling Schedule Announced"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-sm"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Detailed Circular Description *
                </label>
                <textarea
                  rows="4"
                  required
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="Provide complete circular details, eligibility, timings, or instructions..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#0C2D57] text-sm"
                ></textarea>
              </div>

              {/* Dates & Status Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Publication Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formState.publishDate}
                    onChange={(e) => setFormState({ ...formState, publishDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Auto-Expiry Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formState.expiryDate}
                    onChange={(e) => setFormState({ ...formState, expiryDate: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Publication Status
                  </label>
                  <select
                    value={formState.status}
                    onChange={(e) => setFormState({ ...formState, status: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm font-semibold bg-white"
                  >
                    <option value="published">Published (Live)</option>
                    <option value="draft">Draft (Save Privately)</option>
                    <option value="expired">Expired / Archived</option>
                  </select>
                </div>
              </div>

              {/* Optional Read More URL & Poster Upload */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Read More Target URL (Optional)
                  </label>
                  <input
                    type="text"
                    value={formState.readMoreUrl}
                    onChange={(e) => setFormState({ ...formState, readMoreUrl: e.target.value })}
                    placeholder="e.g. /colleges/nursing/admissions or https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs sm:text-sm"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {[
                      { label: 'Nursing Admissions', url: '/colleges/nursing/admissions' },
                      { label: 'Pharmacy', url: '/colleges/pharmacy' },
                      { label: 'Medical Sciences', url: '/colleges/allied-health' }
                    ].map((preset) => (
                      <button
                        key={preset.url}
                        type="button"
                        onClick={() => setFormState({ ...formState, readMoreUrl: preset.url })}
                        className="px-2 py-0.5 rounded bg-slate-100 hover:bg-blue-100 text-[10px] font-semibold text-slate-600 cursor-pointer"
                      >
                        + {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Upload Circular Poster / Flyer (Optional)
                  </label>
                  <div className="flex items-center gap-3">
                    <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700 cursor-pointer transition-colors border border-slate-300">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Upload Image (JPG/PNG)</span>
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        onChange={handlePosterFileChange}
                        className="hidden"
                      />
                    </label>
                    {formState.posterUrl && (
                      <button
                        type="button"
                        onClick={() => setFormState({ ...formState, posterUrl: '' })}
                        className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                      >
                        Remove Poster
                      </button>
                    )}
                  </div>
                  {formState.posterUrl && (
                    <div className="mt-2 w-28 h-16 rounded-lg overflow-hidden border border-slate-200">
                      <img
                        src={formState.posterUrl}
                        alt="Uploaded Poster Preview"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Surface Visibility Toggles */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.showInHeaderSlider}
                    onChange={(e) =>
                      setFormState({ ...formState, showInHeaderSlider: e.target.checked })
                    }
                    className="w-4 h-4 rounded accent-[#0C2D57]"
                  />
                  <span>Display in Header Notification Slider</span>
                </label>

                <label className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.showInNoticeBoard}
                    onChange={(e) =>
                      setFormState({ ...formState, showInNoticeBoard: e.target.checked })
                    }
                    className="w-4 h-4 rounded accent-[#0C2D57]"
                  />
                  <span>Display in Main Home Notice Board</span>
                </label>
              </div>

              {/* Live Dual Preview */}
              <div className="space-y-2 pt-2 border-t border-slate-200">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Live Surface Preview (Synchronized)
                </span>
                <div className="p-3 rounded-xl bg-[#F5F8FA] border border-[#DCE5EB] flex items-center gap-2 text-xs overflow-hidden">
                  <span className="font-bold text-slate-500 shrink-0">Header Slider:</span>
                  {formState.priority === 'urgent' && (
                    <span className="px-1.5 py-0.5 rounded bg-rose-600 text-white text-[9px] font-bold uppercase">
                      Urgent
                    </span>
                  )}
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      (INSTITUTION_CONFIG[formState.institution] || INSTITUTION_CONFIG.all).pillClass
                    }`}
                  >
                    {(INSTITUTION_CONFIG[formState.institution] || INSTITUTION_CONFIG.all).shortLabel}
                  </span>
                  <span className="font-semibold text-[#12161A] truncate">
                    {formState.title || 'Your notification headline appears here...'}
                  </span>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-[#0C2D57] hover:bg-[#071D38] text-white font-bold text-xs shadow-md cursor-pointer"
                >
                  {editingId ? 'Save Changes' : 'Publish Notification'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

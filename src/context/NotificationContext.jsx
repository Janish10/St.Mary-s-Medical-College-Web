import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import {
  initialNotifications,
  FALLBACK_HEADER_ALERTS,
  ADMIN_ROLES,
  getEffectiveStatus,
  sortNotifications
} from '../data/notificationsData';

const STORAGE_KEY = 'stmarys_central_notifications_v1';
const ADMIN_SESSION_KEY = 'stmarys_admin_session_v1';

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  // Single Source of Truth state loaded from localStorage or seeded defaults
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fallback to initialNotifications on parse/storage error
    }
    return initialNotifications;
  });

  // Modal viewer state shared across Header Slider, Notice Board, and College Pages
  const [selectedNotification, setSelectedNotification] = useState(null);

  // Admin Dashboard RBAC session state
  const [adminUser, setAdminUser] = useState(() => {
    try {
      const savedSession = sessionStorage.getItem(ADMIN_SESSION_KEY);
      if (savedSession) {
        return JSON.parse(savedSession);
      }
    } catch {
      // Ignore storage error
    }
    return null;
  });

  // Sync notifications to localStorage on every update
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch {
      // Handle quota errors gracefully (e.g., if user uploads large posters)
    }
  }, [notifications]);

  // Sync across multiple open tabs automatically
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const updated = JSON.parse(e.newValue);
          if (Array.isArray(updated)) {
            setNotifications(updated);
          }
        } catch {
          // Ignore malformed JSON
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Derived active (published & non-expired) notifications sorted by priority + date
  const activeNotifications = useMemo(() => {
    const published = notifications.filter((n) => getEffectiveStatus(n) === 'published');
    return sortNotifications(published);
  }, [notifications]);

  // Surface 1: Header Slider Notifications (auto-falls back if 0 active items)
  const headerSliderNotifications = useMemo(() => {
    const sliderItems = activeNotifications.filter((n) => n.showInHeaderSlider);
    return sliderItems.length > 0 ? sliderItems.slice(0, 8) : FALLBACK_HEADER_ALERTS;
  }, [activeNotifications]);

  // Surface 2: Main Home Page Notice Board Notifications
  const noticeBoardNotifications = useMemo(() => {
    return activeNotifications.filter((n) => n.showInNoticeBoard);
  }, [activeNotifications]);

  // Surface 3: Institution-specific notifications (handles 'allied-health' -> 'medical-sciences' mapping)
  const getCollegeNotifications = (collegeId) => {
    const normalizedId = collegeId === 'allied-health' ? 'medical-sciences' : collegeId;
    return activeNotifications.filter(
      (n) => n.institution === normalizedId || n.institution === 'all'
    );
  };

  // Modal helpers
  const openNotificationDetail = (notification) => {
    setSelectedNotification(notification);
  };

  const closeNotificationDetail = () => {
    setSelectedNotification(null);
  };

  // RBAC Helpers
  const loginAdmin = (roleId, passcode) => {
    const roleObj = ADMIN_ROLES.find((r) => r.id === roleId);
    if (!roleObj) return { success: false, message: 'Invalid administrator role selected.' };
    if (!passcode || roleObj.passcode !== passcode) {
      return { success: false, message: 'Incorrect access passcode for selected institution desk.' };
    }
    const sessionData = {
      id: roleObj.id,
      name: roleObj.name,
      roleTitle: roleObj.roleTitle,
      authorizedInstitution: roleObj.authorizedInstitution,
      canManageAll: roleObj.canManageAll,
      description: roleObj.description,
      loggedInAt: new Date().toISOString()
    };
    setAdminUser(sessionData);
    try {
      sessionStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(sessionData));
    } catch {
      // Ignore storage error
    }
    return { success: true, user: sessionData };
  };

  const logoutAdmin = () => {
    setAdminUser(null);
    try {
      sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
      // Ignore
    }
  };

  // RBAC Permission validator
  const canModifyNotification = (targetInstitution) => {
    if (!adminUser) return false;
    if (adminUser.canManageAll) return true;
    return adminUser.authorizedInstitution === targetInstitution;
  };

  // CRUD Operations enforcing institution-level permissions
  const createNotification = (payload) => {
    const targetInst = adminUser?.canManageAll
      ? payload.institution
      : adminUser?.authorizedInstitution;

    if (!canModifyNotification(targetInst)) {
      return { success: false, error: 'Unauthorized: You cannot post for another institution.' };
    }

    const newItem = {
      ...payload,
      id: `notif-${Date.now()}`,
      institution: targetInst,
      authorRole: payload.authorRole || adminUser?.roleTitle || 'Campus Administration',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setNotifications((prev) => [newItem, ...prev]);
    return { success: true, item: newItem };
  };

  const updateNotification = (id, updates) => {
    const existing = notifications.find((n) => n.id === id);
    if (!existing) return { success: false, error: 'Notification not found.' };

    if (!canModifyNotification(existing.institution)) {
      return {
        success: false,
        error: 'Unauthorized: You can only edit notifications belonging to your institution.'
      };
    }

    const nextInstitution = adminUser?.canManageAll
      ? updates.institution || existing.institution
      : existing.institution;

    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id
          ? {
              ...n,
              ...updates,
              institution: nextInstitution,
              updatedAt: new Date().toISOString()
            }
          : n
      )
    );
    return { success: true };
  };

  const deleteNotification = (id) => {
    const existing = notifications.find((n) => n.id === id);
    if (!existing) return { success: false, error: 'Notification not found.' };

    if (!canModifyNotification(existing.institution)) {
      return {
        success: false,
        error: 'Unauthorized: You can only delete notifications belonging to your institution.'
      };
    }

    setNotifications((prev) => prev.filter((n) => n.id !== id));
    return { success: true };
  };

  const resetNotificationsToDefault = () => {
    if (!adminUser?.canManageAll) {
      return { success: false, error: 'Only Super Admin can reset the campus notification database.' };
    }
    setNotifications(initialNotifications);
    return { success: true };
  };

  const value = {
    notifications,
    activeNotifications,
    headerSliderNotifications,
    noticeBoardNotifications,
    getCollegeNotifications,
    selectedNotification,
    openNotificationDetail,
    closeNotificationDetail,
    adminUser,
    loginAdmin,
    logoutAdmin,
    canModifyNotification,
    createNotification,
    updateNotification,
    deleteNotification,
    resetNotificationsToDefault
  };

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return ctx;
}

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import MotionDesign from './components/MotionDesign';
import DialogAccessibility from './components/DialogAccessibility';
import AdmissionModal from './components/AdmissionModal';
import NotificationDetailModal from './components/NotificationDetailModal';
import { NotificationProvider } from './context/NotificationContext';
import Home from './pages/Home';
const CollegePreview = lazy(() => import('./pages/CollegePreview')); 
const AdminNotifications = lazy(() => import('./pages/AdminNotifications')); 

// Helper component to auto-scroll to top when page changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCollege, setModalCollege] = useState('nursing');

  const handleOpenModal = (collegeId = 'nursing') => {
    setModalCollege(collegeId);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <NotificationProvider>
      <Router>
        <ScrollToTop />
        <MotionDesign />
        <DialogAccessibility />
        <div className="min-h-screen flex flex-col bg-[#F5F8FA] text-[#12161A] antialiased font-sans">
          
          <a className="skip-link" href="#main-content">Skip to content</a>
          {/* Institutional Global Navigation */}
          <Header onOpenAdmissionModal={handleOpenModal} />

          {/* Page Content Body */}
          <main id="main-content" className="site-main flex-1">
            <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    onOpenAdmissionModal={handleOpenModal} 
                    onSelectCollegeForModal={handleOpenModal}
                  />
                } 
              />
              <Route 
                path="/colleges/:id" 
                element={
                  <CollegePreview 
                    onOpenAdmissionModal={handleOpenModal} 
                    onSelectCollegeForModal={handleOpenModal}
                  />
                } 
              />
              <Route 
                path="/colleges/:id/:subpage" 
                element={
                  <CollegePreview 
                    onOpenAdmissionModal={handleOpenModal} 
                    onSelectCollegeForModal={handleOpenModal}
                  />
                } 
              />
              <Route 
                path="/admin/notifications" 
                element={<AdminNotifications />} 
              />
            </Routes>
            </Suspense>
          </main>

          {/* Institutional Global Footer */}
          <Footer onOpenAdmissionModal={handleOpenModal} />

          {/* Interactive Global Admissions Enquiry Modal */}
          <AdmissionModal 
            isOpen={isModalOpen} 
            onClose={handleCloseModal} 
            preselectedCollege={modalCollege}
          />

          {/* Centralized Notification Detail Modal */}
          <NotificationDetailModal />

        </div>
      </Router>
    </NotificationProvider>
  );
}

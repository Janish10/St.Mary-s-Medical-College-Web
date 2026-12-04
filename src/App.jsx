import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import AdmissionModal from './components/AdmissionModal';
import NotificationDetailModal from './components/NotificationDetailModal';
import { NotificationProvider } from './context/NotificationContext';
import Home from './pages/Home';
import CollegePreview from './pages/CollegePreview';
import AdminNotifications from './pages/AdminNotifications';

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
        <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 antialiased font-sans">
          
          {/* Institutional Global Navigation */}
          <Header onOpenAdmissionModal={() => handleOpenModal('nursing')} />

          {/* Page Content Body */}
          <main className="flex-1">
            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    onOpenAdmissionModal={() => handleOpenModal('nursing')} 
                    onSelectCollegeForModal={handleOpenModal}
                  />
                } 
              />
              <Route 
                path="/colleges/:id" 
                element={
                  <CollegePreview 
                    onOpenAdmissionModal={() => handleOpenModal('nursing')} 
                    onSelectCollegeForModal={handleOpenModal}
                  />
                } 
              />
              <Route 
                path="/colleges/:id/:subpage" 
                element={
                  <CollegePreview 
                    onOpenAdmissionModal={() => handleOpenModal('nursing')} 
                    onSelectCollegeForModal={handleOpenModal}
                  />
                } 
              />
              <Route 
                path="/admin/notifications" 
                element={<AdminNotifications />} 
              />
            </Routes>
          </main>

          {/* Institutional Global Footer */}
          <Footer onOpenAdmissionModal={() => handleOpenModal('nursing')} />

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

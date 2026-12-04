import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { constituentColleges } from '../data/portalData';
import { useNotifications } from '../context/NotificationContext';
import NoticeStrip from './NoticeStrip';

const nursingLinks = [ ['Home', ''], ['About', '/about'], ['Academics', '/academics'], ['Admissions', '/admissions'], ['Committees', '/committees'], ['Gallery', '/gallery'], ['Contact', '/contact'] ];
const sectionLinks = [['About', '#about'], ['Academics', '#academics'], ['Departments', '#departments'], ['Infrastructure', '#infrastructure'], ['Gallery', '#gallery'], ['Contact', '#contact']];

export default function Header({ onOpenAdmissionModal }) {
  const { pathname } = useLocation();
  const college = constituentColleges.find((item) => pathname.startsWith(`/colleges/${item.id}`));
  const { headerSliderNotifications, openNotificationDetail } = useNotifications();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switchOpen, setSwitchOpen] = useState(false);
  const switchRef = useRef(null);
  const switchButton = useRef(null);
  const mobileButton = useRef(null);
  const hasNotices = !!college;
  const institutionId = college?.id === 'allied-health' ? 'medical-sciences' : college?.id;
  const notices = college ? headerSliderNotifications.filter((notice) => notice.institution === institutionId || notice.institution === 'all') : headerSliderNotifications;
  const showNotices = hasNotices && notices.length > 0;
  useEffect(() => { setMobileOpen(false); setSwitchOpen(false); }, [pathname]);
  useEffect(() => {
    const outside = (event) => { if (!switchRef.current?.contains(event.target)) setSwitchOpen(false); };
    const escape = (event) => {
      if (event.key !== 'Escape') return;
      if (switchOpen) { setSwitchOpen(false); switchButton.current?.focus(); }
      else if (mobileOpen) { setMobileOpen(false); mobileButton.current?.focus(); }
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [mobileOpen, switchOpen]);
  const closeMenu = () => setMobileOpen(false);
  const navLinks = college?.id === 'nursing' ? nursingLinks.map(([label, suffix]) => (
    <Link key={label} to={`/colleges/nursing${suffix}`} aria-current={pathname === `/colleges/nursing${suffix}` ? 'page' : undefined} onClick={closeMenu}>{label}</Link>
  )) : college ? sectionLinks.map(([label, hash]) => (
    <a key={label} href={hash} onClick={closeMenu}>{label}</a>
  )) : <><Link to="/" aria-current="page" onClick={closeMenu}>Home</Link><a href="#colleges" onClick={closeMenu}>Our Colleges</a><a href="#leadership" onClick={closeMenu}>Leadership</a><a href="#infrastructure" onClick={closeMenu}>Campus</a><a href="#news-notices" onClick={closeMenu}>Announcements</a><a href="#contact" onClick={closeMenu}>Contact</a></>;
  return <>
    <header className="institution-header">
      <div className="institution-nav">
        <Link to="/" className="institution-brand" aria-label="St. Mary’s Medical College home">
          <img src={college?.logo || '/st-marys-logo.jpg'} width="48" height="48" alt={college?.id === 'nursing' ? "St. Mary's Institute of Nursing Official Logo" : "St. Mary's Medical College Official Logo"} />
          <span><strong>St. Mary’s</strong><span>{college ? college.shortTitle : 'Medical College'}</span></span>
        </Link>
        <nav className="institution-links" aria-label="Main navigation">{navLinks}</nav>
        <div className="institution-actions">
          <div className="college-switch" ref={switchRef} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setSwitchOpen(false); }}>
            <button ref={switchButton} type="button" className="college-switch-trigger" aria-expanded={switchOpen} aria-controls="college-switch-panel" onClick={() => setSwitchOpen(!switchOpen)}>Colleges <ChevronDown size={15} /></button>
            {switchOpen && <div id="college-switch-panel" className="college-switch-panel">
              <p>Switch Constituent College</p>
              {constituentColleges.map((item) => <Link key={item.id} to={`/colleges/${item.id}`} aria-current={item.id === college?.id ? 'page' : undefined} onClick={() => setSwitchOpen(false)}><span>{item.name}</span>{item.id === college?.id && <small>Current</small>}</Link>)}
              <Link to="/" onClick={() => setSwitchOpen(false)}>Main Campus</Link>
            </div>}
          </div>
          <button className="action-primary header-apply" type="button" onClick={() => onOpenAdmissionModal(college?.id || 'nursing')}>Apply Now</button>
          <button ref={mobileButton} className="institution-menu-toggle" type="button" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="mobile-navigation">{mobileOpen ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      {showNotices && <NoticeStrip key={college.id} notices={notices} label={`${college.shortTitle} Updates:`} onOpen={openNotificationDetail} />}
      {mobileOpen && <nav id="mobile-navigation" className="institution-mobile-nav" aria-label="Mobile navigation">{navLinks}<div className="mobile-colleges"><p>Switch Constituent College</p>{constituentColleges.map((item) => <Link key={item.id} to={`/colleges/${item.id}`} onClick={closeMenu} aria-current={item.id === college?.id ? 'page' : undefined}>{item.name}</Link>)}</div></nav>}
    </header>
    <div className={`institution-header-spacer ${showNotices ? 'with-notices' : ''}`} aria-hidden="true" />
  </>;
}

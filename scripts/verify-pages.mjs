import assert from 'node:assert/strict';
import { createServer } from 'vite';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom' });
try {
  const { NotificationProvider } = await server.ssrLoadModule('/src/context/NotificationContext.jsx');
  const { default: Header } = await server.ssrLoadModule('/src/components/Header.jsx');
  const { default: Footer } = await server.ssrLoadModule('/src/components/Footer.jsx');
  const { default: Home } = await server.ssrLoadModule('/src/pages/Home.jsx');
  const { default: College } = await server.ssrLoadModule('/src/pages/CollegePreview.jsx');
  const { default: AdmissionModal } = await server.ssrLoadModule('/src/components/AdmissionModal.jsx');
  const { constituentColleges } = await server.ssrLoadModule('/src/data/portalData.js');
  const h = React.createElement;
  const noop = () => {};
  const paths = ['/', '/colleges/nursing', '/colleges/pharmacy', '/colleges/allied-health', ...['about','academics','admissions','committees','gallery','contact'].map((name) => `/colleges/nursing/${name}`)];
  for (const path of paths) {
    const page = h(Routes, null, h(Route, { path: '/', element: h(Home) }), h(Route, { path: '/colleges/:id/:subpage?', element: h(College, { onOpenAdmissionModal: noop, onSelectCollegeForModal: noop }) }));
    const tree = h(MemoryRouter, { initialEntries: [path] }, h(NotificationProvider, null, h(Header, { onOpenAdmissionModal: noop }), page, h(Footer, { onOpenAdmissionModal: noop })));
    const html = renderToString(tree);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${path}: exactly one page heading`);
    assert(html.includes('Main navigation'), `${path}: navigation`);
    assert(html.includes('id="contact"'), `${path}: contact destination`);
    assert(!html.includes("Today&#x27;s Visitors"), `${path}: no fabricated visitor totals`);
    if (/^\/colleges\/[^/]+$/.test(path)) {
      assert(html.includes('program-directory'), `${path}: shared programme cards`);
      assert(html.includes('id="departments"'), `${path}: departments`);
      assert(html.includes('institute-introduction'), `${path}: shared hero`);
    }
    console.log(`PASS ${path}`);
  }
  for (const college of constituentColleges) {
    const html = renderToString(h(AdmissionModal, { isOpen: true, onClose: noop, preselectedCollege: college.id }));
    assert(html.includes('role="dialog"'));
    for (const field of ['name','phone','email']) {
      assert(html.includes(`for="enquiry-${field}"`));
      assert(html.includes(`id="enquiry-${field}"`));
    }
    console.log(`PASS admission form: ${college.id}`);
  }
} finally { await server.close(); }

import React, { useState } from 'react';
import { LawAppProvider, useLawApp } from './context/LawAppContext';
import { Header } from './components/public/Header';
import { Footer } from './components/public/Footer';
import { HomePage } from './components/public/HomePage';
import { OrganizationChartPage } from './components/public/OrganizationChartPage';
import { ArticlesPage } from './components/public/ArticlesPage';
import { ArticleDetailPage } from './components/public/ArticleDetailPage';
import { ContactPage } from './components/public/ContactPage';
import { ServicesPage } from './components/public/ServicesPage';
import { AdminLayout } from './components/admin/AdminLayout';
import { AdminLoginView } from './components/admin/AdminLoginView';

function AppContent() {
  const { viewMode, isAdmin, activeTab, setViewMode, setActiveTab } = useLawApp();
  const [showLoginModal, setShowLoginModal] = useState(false);

  // If in Admin mode
  if (viewMode === 'admin') {
    if (!isAdmin) {
      return <AdminLoginView onClose={() => setViewMode('website')} />;
    }
    return <AdminLayout />;
  }

  // Public Website View
  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f2] text-[#1b1c19] font-hanken selection:bg-[#efbf6a]/30 selection:text-[#0b4f52]">
      {/* Signature Header with Navigation & Admin Trigger */}
      <Header
        onOpenAdminLogin={() => setShowLoginModal(true)}
        onOpenAdmin={() => setShowLoginModal(true)}
        onOpenConsultation={() => {
          setActiveTab('contact');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Main Dynamic View based on activeTab */}
      <main className="flex-grow w-full">
        {activeTab === 'home' && (
          <HomePage
            onOpenConsultation={() => {
              setActiveTab('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        {activeTab === 'services' && (
          <ServicesPage />
        )}
        {activeTab === 'organization-chart' && (
          <OrganizationChartPage />
        )}
        {activeTab === 'articles' && <ArticlesPage />}
        {activeTab === 'article-detail' && (
          <ArticleDetailPage />
        )}
        {activeTab === 'contact' && <ContactPage />}
      </main>

      {/* Signature Sovereign Footer */}
      <Footer onOpenAdminLogin={() => setShowLoginModal(true)} />

      {/* Modal Admin Authentication Portal */}
      {showLoginModal && (
        <AdminLoginView onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <LawAppProvider>
      <AppContent />
    </LawAppProvider>
  );
}

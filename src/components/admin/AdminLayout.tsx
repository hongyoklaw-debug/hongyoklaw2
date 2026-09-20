import React from 'react';
import { useLawApp } from '../../context/LawAppContext';
import { AdminSidebar } from './AdminSidebar';
import { AdminDashboardView } from './AdminDashboardView';
import { AdminArticlesView } from './AdminArticlesView';
import { AdminArticleEditorView } from './AdminArticleEditorView';
import { AdminOrganizationView } from './AdminOrganizationView';
import { AdminInboxView } from './AdminInboxView';
import { AdminMediaView } from './AdminMediaView';

export const AdminLayout: React.FC = () => {
  const { adminTab } = useLawApp();

  return (
    <div className="min-h-screen bg-[#faf8f2] flex flex-col md:flex-row font-hanken">
      {/* Persistent Left Admin Navigation Sidebar */}
      <AdminSidebar />

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto min-h-screen">
        {adminTab === 'dashboard' && <AdminDashboardView />}
        {adminTab === 'articles' && <AdminArticlesView />}
        {adminTab === 'editor' && <AdminArticleEditorView />}
        {adminTab === 'organization' && <AdminOrganizationView />}
        {adminTab === 'media' && <AdminMediaView />}
        {adminTab === 'inbox' && <AdminInboxView />}
      </main>
    </div>
  );
};

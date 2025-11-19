import React, { useState } from 'react';
import { ConversationalInterface } from './components/ConversationalInterface';
import { Dashboard } from './components/Dashboard';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState<'chat' | 'dashboard'>('chat');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-container">
      <Header
        onMenuClick={() => setSidebarOpen(!sidebarOpen)}
        onViewChange={setCurrentView}
        currentView={currentView}
      />

      <div className="app-content">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="main-content">
          {currentView === 'chat' ? (
            <ConversationalInterface />
          ) : (
            <Dashboard />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;

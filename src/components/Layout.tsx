import { useState } from 'react';
import Navbar from './Navbar';

type NavView = 'dashboard' | 'progress' | 'calendar' | 'notes';

interface LayoutProps {
  children: React.ReactNode;
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  selectedTopic: string;
  onTopicSelect: (topic: string) => void;
}

export default function Layout({ children, activeView, onNavigate, selectedTopic, onTopicSelect }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const topics = [
    "Arrays", "Binary Search", "Strings", "Recursion & Backtracking",
    "Linked List", "Stack & Queue", "Binary Trees", "Binary Search Trees",
    "Heaps", "Trie", "Graphs", "Dynamic Programming", "Greedy"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Navbar activeView={activeView} onNavigate={onNavigate} />
      
      <div className="flex">
        {/* Sidebar */}
        <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white/10 backdrop-blur-lg border-r border-white/20 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
          <div className="flex items-center justify-between h-16 px-4 border-b border-white/20">
            <h2 className="text-lg font-bold text-white">Topics</h2>
            <button 
              onClick={() => setSidebarOpen(false)}
              title="Close topics sidebar"
              aria-label="Close topics sidebar"
              className="lg:hidden text-purple-200 hover:text-white"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="overflow-y-auto h-[calc(100vh-4rem)] py-4">
            <nav className="px-2 space-y-1">
              {topics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => {
                    onTopicSelect(topic);
                    setSidebarOpen(false);
                  }}
                  className={selectedTopic === topic
                    ? 'w-full text-left bg-white/10 text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200'
                    : 'w-full text-left text-purple-200 hover:bg-white/10 hover:text-white group flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200'}
                >
                  <span className="truncate">{topic}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Overlay for mobile sidebar */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 z-20 bg-black bg-opacity-50 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Main content */}
        <div className="flex-1 lg:ml-0">
          <div className="sticky top-0 z-10 bg-white/10 backdrop-blur-lg border-b border-white/20 p-4 lg:hidden">
            <button 
              onClick={() => setSidebarOpen(true)}
              title="Open topics sidebar"
              aria-label="Open topics sidebar"
              className="text-purple-200 hover:text-white"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
          
          <main className="p-4 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
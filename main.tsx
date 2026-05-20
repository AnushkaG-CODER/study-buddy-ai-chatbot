/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ChatInterface } from './components/ChatInterface';
import { GraduationCap, Sparkles, BookOpen, Heart, Github } from 'lucide-react';

export default function App() {
  return (
    <div className="flex flex-col h-screen bg-slate-50 font-sans text-slate-900 selection:bg-amber-100 selection:text-amber-900">
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 bg-white border-b border-slate-100 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
            <GraduationCap size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800 leading-none">StudyBuddy AI</h1>
            <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Syllabus & Support Friend</p>
          </div>
        </div>
        
        <nav className="flex items-center space-x-1 sm:space-x-4">
          <div className="hidden md:flex items-center px-3 py-1 bg-amber-50 rounded-full border border-amber-100">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse mr-2"></span>
            <span className="text-[10px] font-bold text-amber-700 uppercase tracking-tighter">Stress Buster Mode Active</span>
          </div>
          <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
            <Heart size={20} />
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden flex flex-col max-w-5xl w-full mx-auto sm:my-4 sm:rounded-3xl sm:border sm:border-slate-200 sm:shadow-2xl sm:shadow-slate-200 bg-white">
        <ChatInterface />
      </main>

      {/* Footer / Status */}
      <footer className="h-12 shrink-0 flex items-center justify-between px-6 text-[11px] text-slate-400 font-medium">
        <div className="flex items-center space-x-1">
          <Sparkles size={12} className="text-amber-500" />
          <span>Available 24/7 for you</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="cursor-help hover:text-slate-600">Privacy Policy</span>
          <span className="cursor-help hover:text-slate-600">Study Tips</span>
        </div>
      </footer>
    </div>
  );
}

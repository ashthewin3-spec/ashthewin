import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ProjectGallery } from './ProjectGallery';
import { CreateProjectModal } from './CreateProjectModal';
import { RedditStoryCreator } from './RedditStoryCreator';
import { StreamClipperCreator } from './StreamClipperCreator';
import { TextStoryCreator } from './TextStoryCreator';
import { Plus, LogOut, Video, FileText, Zap, LayoutDashboard } from 'lucide-react';

type View = 'dashboard' | 'reddit' | 'clipper' | 'text';

export function Dashboard() {
  const [view, setView] = useState<View>('dashboard');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <nav className="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-black text-white">PROJECT TITAN</h1>

              <div className="flex gap-2">
                <button
                  onClick={() => setView('dashboard')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors flex items-center gap-2 ${
                    view === 'dashboard'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </button>
                <button
                  onClick={() => setView('reddit')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors flex items-center gap-2 ${
                    view === 'reddit'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <FileText size={18} />
                  Reddit Stories
                </button>
                <button
                  onClick={() => setView('clipper')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors flex items-center gap-2 ${
                    view === 'clipper'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <Zap size={18} />
                  Auto-Clipper
                </button>
                <button
                  onClick={() => setView('text')}
                  className={`px-4 py-2 rounded-md font-medium transition-colors flex items-center gap-2 ${
                    view === 'text'
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <Video size={18} />
                  Text Stories
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">{user?.email}</span>
              <button
                onClick={signOut}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition-colors flex items-center gap-2"
              >
                <LogOut size={18} />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {view === 'dashboard' && (
          <>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Your Projects</h2>
                <p className="text-gray-400">Manage and monitor your video automation projects</p>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors flex items-center gap-2 shadow-lg"
              >
                <Plus size={20} />
                New Project
              </button>
            </div>
            <ProjectGallery />
          </>
        )}

        {view === 'reddit' && <RedditStoryCreator />}
        {view === 'clipper' && <StreamClipperCreator />}
        {view === 'text' && <TextStoryCreator />}
      </main>

      {showCreateModal && (
        <CreateProjectModal
          onClose={() => setShowCreateModal(false)}
          onSelect={(type) => {
            setShowCreateModal(false);
            if (type === 'reddit_story') setView('reddit');
            else if (type === 'stream_clip') setView('clipper');
            else if (type === 'text_story') setView('text');
          }}
        />
      )}
    </div>
  );
}
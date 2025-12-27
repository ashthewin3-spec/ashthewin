import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { FileText, Wand2, Loader, Settings } from 'lucide-react';

export function RedditStoryCreator() {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    voiceModel: 'adam',
    captionStyle: 'karaoke',
    backgroundType: 'gameplay',
    aiRewrite: true,
  });
  const { user } = useAuth();

  const handleCreate = async () => {
    if (!user || !url || !title) return;

    setLoading(true);
    try {
      const { error } = await supabase.from('projects').insert({
        user_id: user.id,
        title,
        type: 'reddit_story',
        status: 'draft',
        source_url: url,
        config: {
          ...config,
          timestamp: Date.now(),
        },
      });

      if (error) throw error;

      setUrl('');
      setTitle('');
      alert('Project created! It will be processed shortly.');
    } catch (err) {
      alert('Error creating project: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <FileText size={32} />
          Reddit Story Automation
        </h2>
        <p className="text-gray-400">
          Transform Reddit posts into viral short-form videos with AI narration and dynamic captions
        </p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Project Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="My Viral Reddit Story"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Reddit Post URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://reddit.com/r/AmITheAsshole/..."
            />
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Settings size={20} />
            Video Configuration
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Voice Model
              </label>
              <select
                value={config.voiceModel}
                onChange={(e) => setConfig({ ...config, voiceModel: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="adam">Adam (Male, Deep)</option>
                <option value="bella">Bella (Female, Warm)</option>
                <option value="antoni">Antoni (Male, Clear)</option>
                <option value="rachel">Rachel (Female, Calm)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Background Type
              </label>
              <select
                value={config.backgroundType}
                onChange={(e) => setConfig({ ...config, backgroundType: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="gameplay">Gameplay (Minecraft, GTA)</option>
                <option value="satisfying">Satisfying Loops</option>
                <option value="ambient">Ambient Scenes</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Caption Style
              </label>
              <select
                value={config.captionStyle}
                onChange={(e) => setConfig({ ...config, captionStyle: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="karaoke">Karaoke (Word-by-word highlight)</option>
                <option value="sentence">Full Sentence</option>
                <option value="animated">Animated Pop-in</option>
              </select>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.aiRewrite}
                  onChange={(e) => setConfig({ ...config, aiRewrite: e.target.checked })}
                  className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-300">AI Optimization</div>
                  <div className="text-xs text-gray-500">Rewrite for max retention</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-3">How it works</h4>
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex gap-3">
              <span className="text-blue-500 font-bold">1.</span>
              <span>AI extracts and optimizes the story using GPT-4</span>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-500 font-bold">2.</span>
              <span>ElevenLabs generates high-quality voice narration</span>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-500 font-bold">3.</span>
              <span>Whisper creates word-level timestamps for captions</span>
            </div>
            <div className="flex gap-3">
              <span className="text-blue-500 font-bold">4.</span>
              <span>FFmpeg renders split-screen 9:16 video with karaoke text</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={loading || !url || !title}
          className="w-full py-4 px-6 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
        >
          {loading ? (
            <>
              <Loader className="animate-spin" size={24} />
              Creating Project...
            </>
          ) : (
            <>
              <Wand2 size={24} />
              Generate Viral Video
            </>
          )}
        </button>
      </div>
    </div>
  );
}
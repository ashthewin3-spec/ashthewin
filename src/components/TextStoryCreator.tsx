import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Video, Wand2, Loader, Settings, MessageSquare } from 'lucide-react';

export function TextStoryCreator() {
  const [title, setTitle] = useState('');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    storyType: 'drama',
    messageCount: 20,
    typingSpeed: 50,
    phoneStyle: 'iphone',
    includeEmojis: true,
    dramaticPauses: true,
  });
  const { user } = useAuth();

  const handleCreate = async () => {
    if (!user || !prompt || !title) return;

    setLoading(true);
    try {
      const { error } = await supabase.from('projects').insert({
        user_id: user.id,
        title,
        type: 'text_story',
        status: 'draft',
        config: {
          ...config,
          prompt,
          timestamp: Date.now(),
        },
      });

      if (error) throw error;

      setPrompt('');
      setTitle('');
      alert('Project created! Generating dramatic text conversation...');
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
          <Video size={32} />
          Text Story Drama Generator
        </h2>
        <p className="text-gray-400">
          Create cinematic iPhone message conversations with AI-generated dramatic stories
        </p>
      </div>

      <div className="bg-gray-800 border border-gray-700 rounded-lg p-8 space-y-6">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Project Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Shocking Text Conversation"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Story Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={4}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="Example: A girlfriend discovers her boyfriend has been secretly training to become a professional mime artist. The conversation escalates as she confronts him about the silent treatment..."
            />
            <p className="text-xs text-gray-500 mt-2">
              Describe the dramatic situation. AI will generate a compelling 2-person text conversation.
            </p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Settings size={20} />
            Conversation Settings
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Story Type
              </label>
              <select
                value={config.storyType}
                onChange={(e) => setConfig({ ...config, storyType: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="drama">Drama (Relationship conflicts)</option>
                <option value="comedy">Comedy (Absurd situations)</option>
                <option value="horror">Horror (Creepy revelations)</option>
                <option value="mystery">Mystery (Plot twists)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Phone Style
              </label>
              <select
                value={config.phoneStyle}
                onChange={(e) => setConfig({ ...config, phoneStyle: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="iphone">iPhone (Blue/Gray bubbles)</option>
                <option value="android">Android (Material Design)</option>
                <option value="whatsapp">WhatsApp (Green bubbles)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Message Count
              </label>
              <input
                type="number"
                min="10"
                max="50"
                value={config.messageCount}
                onChange={(e) => setConfig({ ...config, messageCount: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Typing Speed (ms per character)
              </label>
              <input
                type="number"
                min="20"
                max="100"
                value={config.typingSpeed}
                onChange={(e) => setConfig({ ...config, typingSpeed: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.includeEmojis}
                  onChange={(e) => setConfig({ ...config, includeEmojis: e.target.checked })}
                  className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-300">Include Emojis</div>
                  <div className="text-xs text-gray-500">Add emotional context</div>
                </div>
              </label>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.dramaticPauses}
                  onChange={(e) => setConfig({ ...config, dramaticPauses: e.target.checked })}
                  className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-300">Dramatic Pauses</div>
                  <div className="text-xs text-gray-500">Add tension with delays</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
            <MessageSquare size={16} />
            How Text Stories Work
          </h4>
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex gap-3">
              <span className="text-cyan-500 font-bold">1.</span>
              <span>AI generates a compelling 2-person dialogue based on your prompt</span>
            </div>
            <div className="flex gap-3">
              <span className="text-cyan-500 font-bold">2.</span>
              <span>Simulated iPhone screen with realistic typing indicators</span>
            </div>
            <div className="flex gap-3">
              <span className="text-cyan-500 font-bold">3.</span>
              <span>Dynamic pacing calculated per message length (50ms per character)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-cyan-500 font-bold">4.</span>
              <span>Rendered as 9:16 video with cinematic tension and timing</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-900/20 border border-blue-700/50 rounded-lg p-4">
          <h5 className="text-sm font-semibold text-blue-300 mb-2">Pro Tips</h5>
          <ul className="text-sm text-blue-200 space-y-1 list-disc list-inside">
            <li>Start with a shocking revelation or conflict</li>
            <li>Build tension gradually with each message</li>
            <li>Include plot twists and unexpected reactions</li>
            <li>End with a cliffhanger or dramatic conclusion</li>
          </ul>
        </div>

        <button
          onClick={handleCreate}
          disabled={loading || !prompt || !title}
          className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
        >
          {loading ? (
            <>
              <Loader className="animate-spin" size={24} />
              Generating Story...
            </>
          ) : (
            <>
              <Wand2 size={24} />
              Create Text Story Video
            </>
          )}
        </button>
      </div>
    </div>
  );
}
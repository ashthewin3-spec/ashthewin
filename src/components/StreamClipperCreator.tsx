import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Zap, Wand2, Loader, Settings, TrendingUp } from 'lucide-react';

export function StreamClipperCreator() {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [config, setConfig] = useState({
    clipDuration: 60,
    hypeThreshold: 'high',
    faceTracking: true,
    smartCrop: true,
    minClips: 5,
    maxClips: 10,
  });
  const { user } = useAuth();

  const handleCreate = async () => {
    if (!user || !url || !title) return;

    setLoading(true);
    try {
      const { error } = await supabase.from('projects').insert({
        user_id: user.id,
        title,
        type: 'stream_clip',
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
      alert('Project created! Analyzing stream for viral moments...');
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
          <Zap size={32} />
          Stream Auto-Clipper
        </h2>
        <p className="text-gray-400">
          AI-powered highlight detection for Twitch/YouTube streams with smart vertical formatting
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
              placeholder="Epic Stream Highlights"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Stream VOD URL
            </label>
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="https://youtube.com/watch?v=... or twitch.tv/videos/..."
            />
          </div>
        </div>

        <div className="border-t border-gray-700 pt-6">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Settings size={20} />
            Detection Configuration
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Clip Duration (seconds)
              </label>
              <input
                type="number"
                min="30"
                max="120"
                value={config.clipDuration}
                onChange={(e) => setConfig({ ...config, clipDuration: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Hype Sensitivity
              </label>
              <select
                value={config.hypeThreshold}
                onChange={(e) => setConfig({ ...config, hypeThreshold: e.target.value })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="low">Low (More clips, lower quality)</option>
                <option value="medium">Medium (Balanced)</option>
                <option value="high">High (Fewer clips, best moments)</option>
                <option value="extreme">Extreme (Only peak hype)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Minimum Clips
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={config.minClips}
                onChange={(e) => setConfig({ ...config, minClips: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Maximum Clips
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={config.maxClips}
                onChange={(e) => setConfig({ ...config, maxClips: parseInt(e.target.value) })}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.faceTracking}
                  onChange={(e) => setConfig({ ...config, faceTracking: e.target.checked })}
                  className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-300">Face Tracking</div>
                  <div className="text-xs text-gray-500">Keep streamer centered</div>
                </div>
              </label>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.smartCrop}
                  onChange={(e) => setConfig({ ...config, smartCrop: e.target.checked })}
                  className="w-5 h-5 rounded bg-gray-700 border-gray-600 text-blue-600 focus:ring-2 focus:ring-blue-500"
                />
                <div>
                  <div className="text-sm font-medium text-gray-300">Smart Crop 9:16</div>
                  <div className="text-xs text-gray-500">Auto vertical format</div>
                </div>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-700 rounded-lg p-6">
          <h4 className="text-sm font-semibold text-gray-300 mb-3 flex items-center gap-2">
            <TrendingUp size={16} />
            Hype Detection Algorithm
          </h4>
          <div className="space-y-2 text-sm text-gray-400">
            <div className="flex gap-3">
              <span className="text-purple-500 font-bold">1.</span>
              <span>Audio analysis detects decibel spikes (screaming, laughing)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-purple-500 font-bold">2.</span>
              <span>OCR scans chat for emote storms (Pog, LUL, W spam)</span>
            </div>
            <div className="flex gap-3">
              <span className="text-purple-500 font-bold">3.</span>
              <span>OpenCV tracks pixel velocity for action sequences</span>
            </div>
            <div className="flex gap-3">
              <span className="text-purple-500 font-bold">4.</span>
              <span>MediaPipe tracks face and crops to perfect 9:16 format</span>
            </div>
          </div>
        </div>

        <button
          onClick={handleCreate}
          disabled={loading || !url || !title}
          className="w-full py-4 px-6 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg"
        >
          {loading ? (
            <>
              <Loader className="animate-spin" size={24} />
              Analyzing Stream...
            </>
          ) : (
            <>
              <Wand2 size={24} />
              Extract Viral Clips
            </>
          )}
        </button>
      </div>
    </div>
  );
}
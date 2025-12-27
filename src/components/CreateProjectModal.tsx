import { FileText, Zap, Video, X } from 'lucide-react';

interface CreateProjectModalProps {
  onClose: () => void;
  onSelect: (type: 'reddit_story' | 'stream_clip' | 'text_story') => void;
}

export function CreateProjectModal({ onClose, onSelect }: CreateProjectModalProps) {
  const projectTypes = [
    {
      type: 'reddit_story' as const,
      icon: FileText,
      title: 'Reddit Story',
      description: 'Transform Reddit posts into viral videos with AI narration',
      color: 'from-orange-500 to-red-500',
    },
    {
      type: 'stream_clip' as const,
      icon: Zap,
      title: 'Stream Auto-Clipper',
      description: 'Extract viral moments from streams using AI detection',
      color: 'from-purple-500 to-pink-500',
    },
    {
      type: 'text_story' as const,
      icon: Video,
      title: 'Text Story Drama',
      description: 'Generate iPhone message conversations with cinematic pacing',
      color: 'from-blue-500 to-cyan-500',
    },
  ];

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl max-w-4xl w-full border border-gray-700">
        <div className="flex justify-between items-center p-6 border-b border-gray-700">
          <h2 className="text-2xl font-bold text-white">Create New Project</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X size={24} className="text-gray-400" />
          </button>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          {projectTypes.map(({ type, icon: Icon, title, description, color }) => (
            <button
              key={type}
              onClick={() => onSelect(type)}
              className="group relative bg-gray-900 hover:bg-gray-700 rounded-lg p-6 transition-all duration-300 border border-gray-700 hover:border-gray-600 hover:shadow-xl"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 rounded-lg transition-opacity`} />

              <div className="relative">
                <div className={`w-16 h-16 bg-gradient-to-br ${color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={32} className="text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
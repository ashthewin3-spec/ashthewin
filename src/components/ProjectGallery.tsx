import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Database } from '../lib/database.types';
import { Clock, CheckCircle, AlertCircle, Loader, ExternalLink } from 'lucide-react';

type Project = Database['public']['Tables']['projects']['Row'];

export function ProjectGallery() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    loadProjects();
  }, [user]);

  const loadProjects = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setProjects(data);
    }
    setLoading(false);
  };

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="text-green-500" size={20} />;
      case 'processing':
        return <Loader className="text-blue-500 animate-spin" size={20} />;
      case 'failed':
        return <AlertCircle className="text-red-500" size={20} />;
      default:
        return <Clock className="text-gray-500" size={20} />;
    }
  };

  const getStatusColor = (status: Project['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500/10 text-green-500 border-green-500/20';
      case 'processing':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'failed':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-gray-500/10 text-gray-500 border-gray-500/20';
    }
  };

  const getTypeLabel = (type: Project['type']) => {
    switch (type) {
      case 'reddit_story':
        return 'Reddit Story';
      case 'stream_clip':
        return 'Stream Clip';
      case 'text_story':
        return 'Text Story';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader className="animate-spin text-blue-500" size={40} />
      </div>
    );
  }

  if (projects.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-gray-500 mb-4">
          <Clock size={64} className="mx-auto mb-4 opacity-50" />
          <h3 className="text-xl font-semibold text-gray-400 mb-2">No projects yet</h3>
          <p className="text-gray-500">Create your first viral video project to get started</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {projects.map((project) => (
        <div
          key={project.id}
          className="bg-gray-800 border border-gray-700 rounded-lg p-6 hover:border-gray-600 transition-all duration-300 hover:shadow-xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-1">{project.title}</h3>
              <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-700 text-gray-300 rounded">
                {getTypeLabel(project.type)}
              </span>
            </div>
            {getStatusIcon(project.status)}
          </div>

          <div className="space-y-3">
            <div className={`px-3 py-2 rounded-md border text-sm font-medium ${getStatusColor(project.status)}`}>
              {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
            </div>

            {project.source_url && (
              <a
                href={project.source_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink size={16} />
                View Source
              </a>
            )}

            {project.output_url && (
              <a
                href={project.output_url}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-2 px-4 bg-blue-600 hover:bg-blue-700 text-white text-center rounded-md transition-colors font-medium"
              >
                View Video
              </a>
            )}

            <div className="text-xs text-gray-500">
              Created {new Date(project.created_at).toLocaleDateString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
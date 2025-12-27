export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string
          user_id: string
          title: string
          type: 'reddit_story' | 'stream_clip' | 'text_story'
          status: 'draft' | 'processing' | 'completed' | 'failed'
          config: Json
          source_url: string | null
          output_url: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          title: string
          type: 'reddit_story' | 'stream_clip' | 'text_story'
          status?: 'draft' | 'processing' | 'completed' | 'failed'
          config?: Json
          source_url?: string | null
          output_url?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          title?: string
          type?: 'reddit_story' | 'stream_clip' | 'text_story'
          status?: 'draft' | 'processing' | 'completed' | 'failed'
          config?: Json
          source_url?: string | null
          output_url?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      templates: {
        Row: {
          id: string
          user_id: string
          name: string
          type: 'background' | 'caption_style' | 'layout'
          config: Json
          is_public: boolean
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: 'background' | 'caption_style' | 'layout'
          config?: Json
          is_public?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          type?: 'background' | 'caption_style' | 'layout'
          config?: Json
          is_public?: boolean
          created_at?: string
        }
      }
      assets: {
        Row: {
          id: string
          user_id: string
          name: string
          type: 'video' | 'audio' | 'image'
          category: 'gameplay' | 'satisfying' | 'ambient' | 'other'
          file_url: string
          duration: number
          metadata: Json
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          type: 'video' | 'audio' | 'image'
          category: 'gameplay' | 'satisfying' | 'ambient' | 'other'
          file_url: string
          duration?: number
          metadata?: Json
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          type?: 'video' | 'audio' | 'image'
          category?: 'gameplay' | 'satisfying' | 'ambient' | 'other'
          file_url?: string
          duration?: number
          metadata?: Json
          created_at?: string
        }
      }
      render_jobs: {
        Row: {
          id: string
          project_id: string
          status: 'queued' | 'rendering' | 'completed' | 'failed'
          progress: number
          error_message: string | null
          render_time: number
          created_at: string
          completed_at: string | null
        }
        Insert: {
          id?: string
          project_id: string
          status?: 'queued' | 'rendering' | 'completed' | 'failed'
          progress?: number
          error_message?: string | null
          render_time?: number
          created_at?: string
          completed_at?: string | null
        }
        Update: {
          id?: string
          project_id?: string
          status?: 'queued' | 'rendering' | 'completed' | 'failed'
          progress?: number
          error_message?: string | null
          render_time?: number
          created_at?: string
          completed_at?: string | null
        }
      }
    }
  }
}
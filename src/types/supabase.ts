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
      resumes: {
        Row: {
          id: string
          user_id: string
          template_id: string | null
          title: string
          summary: string | null
          photo_url: string | null
          color_scheme: Json | null
          is_public: boolean
          share_token: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          template_id?: string | null
          title: string
          summary?: string | null
          photo_url?: string | null
          color_scheme?: Json | null
          is_public?: boolean
          share_token?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          template_id?: string | null
          title?: string
          summary?: string | null
          photo_url?: string | null
          color_scheme?: Json | null
          is_public?: boolean
          share_token?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      level_enum: "beginner" | "intermediate" | "advanced" | "expert"
    }
  }
}
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          nome: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          nome: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          nome?: string;
          created_at?: string;
        };
      };
      quiz_responses: {
        Row: {
          id: string;
          user_id: string;
          respostas: Record<string, string | string[]>;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          respostas: Record<string, string | string[]>;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          respostas?: Record<string, string | string[]>;
          created_at?: string;
        };
      };
      meal_logs: {
        Row: {
          id: string;
          user_id: string;
          tipo: string;
          registrado: boolean;
          data: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tipo: string;
          registrado?: boolean;
          data: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          tipo?: string;
          registrado?: boolean;
          data?: string;
          created_at?: string;
        };
      };
      water_logs: {
        Row: {
          id: string;
          user_id: string;
          copos: number;
          data: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          copos: number;
          data: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          copos?: number;
          data?: string;
          created_at?: string;
        };
      };
    };
  };
};

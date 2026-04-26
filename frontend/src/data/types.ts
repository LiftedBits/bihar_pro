export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      communities: {
        Row: {
          cover_url: string | null
          created_at: string
          culture_id: string | null
          founded_at: string | null
          id: string
          is_public: boolean
          manifesto_md: string | null
          name_en: string
          name_native: string | null
          place_id: string | null
          slug: string
          tagline: string | null
        }
        Insert: {
          cover_url?: string | null
          created_at?: string
          culture_id?: string | null
          founded_at?: string | null
          id?: string
          is_public?: boolean
          manifesto_md?: string | null
          name_en: string
          name_native?: string | null
          place_id?: string | null
          slug: string
          tagline?: string | null
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          culture_id?: string | null
          founded_at?: string | null
          id?: string
          is_public?: boolean
          manifesto_md?: string | null
          name_en?: string
          name_native?: string | null
          place_id?: string | null
          slug?: string
          tagline?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "communities_culture_id_fkey"
            columns: ["culture_id"]
            isOneToOne: false
            referencedRelation: "cultures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "communities_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      community_members: {
        Row: {
          community_id: string
          joined_at: string
          profile_id: string
          role: string
        }
        Insert: {
          community_id: string
          joined_at?: string
          profile_id: string
          role?: string
        }
        Update: {
          community_id?: string
          joined_at?: string
          profile_id?: string
          role?: string
        }
        Relationships: [
          {
            foreignKeyName: "community_members_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "community_members_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      contributions: {
        Row: {
          author_id: string
          created_at: string
          id: string
          kind: string
          payload: Json
          reviewed_at: string | null
          reviewer_id: string | null
          status: string
          target_id: string | null
          target_type: string | null
        }
        Insert: {
          author_id: string
          created_at?: string
          id?: string
          kind: string
          payload: Json
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: string
          target_id?: string | null
          target_type?: string | null
        }
        Update: {
          author_id?: string
          created_at?: string
          id?: string
          kind?: string
          payload?: Json
          reviewed_at?: string | null
          reviewer_id?: string | null
          status?: string
          target_id?: string | null
          target_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "contributions_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contributions_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cultures: {
        Row: {
          body_md: string | null
          category: string
          created_at: string
          hero_url: string | null
          id: string
          name_en: string
          name_native: string | null
          period: string | null
          region: string | null
          slug: string
          tagline: string | null
          theme_color: string | null
          updated_at: string
        }
        Insert: {
          body_md?: string | null
          category: string
          created_at?: string
          hero_url?: string | null
          id?: string
          name_en: string
          name_native?: string | null
          period?: string | null
          region?: string | null
          slug: string
          tagline?: string | null
          theme_color?: string | null
          updated_at?: string
        }
        Update: {
          body_md?: string | null
          category?: string
          created_at?: string
          hero_url?: string | null
          id?: string
          name_en?: string
          name_native?: string | null
          period?: string | null
          region?: string | null
          slug?: string
          tagline?: string | null
          theme_color?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      event_rsvps: {
        Row: {
          created_at: string
          event_id: string
          profile_id: string
          status: string
        }
        Insert: {
          created_at?: string
          event_id: string
          profile_id: string
          status: string
        }
        Update: {
          created_at?: string
          event_id?: string
          profile_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_rsvps_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_rsvps_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          body_md: string | null
          cover_url: string | null
          created_at: string
          ends_at: string | null
          host_community_id: string | null
          id: string
          linked_culture_id: string | null
          name_en: string
          name_native: string | null
          parent_event_id: string | null
          place_id: string | null
          slug: string
          starts_at: string
          what_to_bring: Json | null
        }
        Insert: {
          body_md?: string | null
          cover_url?: string | null
          created_at?: string
          ends_at?: string | null
          host_community_id?: string | null
          id?: string
          linked_culture_id?: string | null
          name_en: string
          name_native?: string | null
          parent_event_id?: string | null
          place_id?: string | null
          slug: string
          starts_at: string
          what_to_bring?: Json | null
        }
        Update: {
          body_md?: string | null
          cover_url?: string | null
          created_at?: string
          ends_at?: string | null
          host_community_id?: string | null
          id?: string
          linked_culture_id?: string | null
          name_en?: string
          name_native?: string | null
          parent_event_id?: string | null
          place_id?: string | null
          slug?: string
          starts_at?: string
          what_to_bring?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "events_host_community_id_fkey"
            columns: ["host_community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_linked_culture_id_fkey"
            columns: ["linked_culture_id"]
            isOneToOne: false
            referencedRelation: "cultures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_parent_event_id_fkey"
            columns: ["parent_event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "events_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      follows: {
        Row: {
          created_at: string
          follower_id: string
          target_id: string
          target_type: string
        }
        Insert: {
          created_at?: string
          follower_id: string
          target_id: string
          target_type: string
        }
        Update: {
          created_at?: string
          follower_id?: string
          target_id?: string
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "follows_follower_id_fkey"
            columns: ["follower_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      journey_stops: {
        Row: {
          body_md: string | null
          journey_id: string
          label_en: string | null
          label_native: string | null
          place_id: string
          position: number
        }
        Insert: {
          body_md?: string | null
          journey_id: string
          label_en?: string | null
          label_native?: string | null
          place_id: string
          position: number
        }
        Update: {
          body_md?: string | null
          journey_id?: string
          label_en?: string | null
          label_native?: string | null
          place_id?: string
          position?: number
        }
        Relationships: [
          {
            foreignKeyName: "journey_stops_journey_id_fkey"
            columns: ["journey_id"]
            isOneToOne: false
            referencedRelation: "journeys"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "journey_stops_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      journeys: {
        Row: {
          created_at: string
          id: string
          slug: string
          summary: string | null
          theme_color: string | null
          title_en: string
          title_native: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          slug: string
          summary?: string | null
          theme_color?: string | null
          title_en: string
          title_native?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          slug?: string
          summary?: string | null
          theme_color?: string | null
          title_en?: string
          title_native?: string | null
        }
        Relationships: []
      }
      places: {
        Row: {
          centroid_lat: number | null
          centroid_lng: number | null
          created_at: string
          geometry: Json | null
          id: string
          importance: number
          kind: string
          name_en: string
          name_native: string | null
          parent_id: string | null
          slug: string
        }
        Insert: {
          centroid_lat?: number | null
          centroid_lng?: number | null
          created_at?: string
          geometry?: Json | null
          id?: string
          importance?: number
          kind: string
          name_en: string
          name_native?: string | null
          parent_id?: string | null
          slug: string
        }
        Update: {
          centroid_lat?: number | null
          centroid_lng?: number | null
          created_at?: string
          geometry?: Json | null
          id?: string
          importance?: number
          kind?: string
          name_en?: string
          name_native?: string | null
          parent_id?: string | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "places_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      posts: {
        Row: {
          attachments: Json
          author_id: string
          body_md: string | null
          community_id: string
          created_at: string
          id: string
          is_pinned: boolean
          type: string
        }
        Insert: {
          attachments?: Json
          author_id: string
          body_md?: string | null
          community_id: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          type: string
        }
        Update: {
          attachments?: Json
          author_id?: string
          body_md?: string | null
          community_id?: string
          created_at?: string
          id?: string
          is_pinned?: boolean
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "posts_author_id_fkey"
            columns: ["author_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "posts_community_id_fkey"
            columns: ["community_id"]
            isOneToOne: false
            referencedRelation: "communities"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_cultures: {
        Row: {
          created_at: string
          culture_id: string
          kind: string
          profile_id: string
        }
        Insert: {
          created_at?: string
          culture_id: string
          kind: string
          profile_id: string
        }
        Update: {
          created_at?: string
          culture_id?: string
          kind?: string
          profile_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_cultures_culture_id_fkey"
            columns: ["culture_id"]
            isOneToOne: false
            referencedRelation: "cultures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profile_cultures_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profile_featured: {
        Row: {
          position: number
          profile_id: string
          target_id: string
          target_type: string
        }
        Insert: {
          position: number
          profile_id: string
          target_id: string
          target_type: string
        }
        Update: {
          position?: number
          profile_id?: string
          target_id?: string
          target_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "profile_featured_profile_id_fkey"
            columns: ["profile_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio_md: string | null
          created_at: string
          current_place_id: string | null
          external_links: Json
          handle: string
          id: string
          languages: Json
          name_en: string
          name_native: string | null
          origin_place_id: string | null
          profile_no: number
          tagline: string | null
          theme_color: string | null
        }
        Insert: {
          avatar_url?: string | null
          bio_md?: string | null
          created_at?: string
          current_place_id?: string | null
          external_links?: Json
          handle: string
          id: string
          languages?: Json
          name_en: string
          name_native?: string | null
          origin_place_id?: string | null
          profile_no?: number
          tagline?: string | null
          theme_color?: string | null
        }
        Update: {
          avatar_url?: string | null
          bio_md?: string | null
          created_at?: string
          current_place_id?: string | null
          external_links?: Json
          handle?: string
          id?: string
          languages?: Json
          name_en?: string
          name_native?: string | null
          origin_place_id?: string | null
          profile_no?: number
          tagline?: string | null
          theme_color?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "profiles_current_place_id_fkey"
            columns: ["current_place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "profiles_origin_place_id_fkey"
            columns: ["origin_place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
      symbols: {
        Row: {
          body_md: string | null
          created_at: string
          culture_id: string | null
          id: string
          importance: number
          name_en: string
          name_native: string | null
          place_id: string
          type: string
        }
        Insert: {
          body_md?: string | null
          created_at?: string
          culture_id?: string | null
          id?: string
          importance?: number
          name_en: string
          name_native?: string | null
          place_id: string
          type: string
        }
        Update: {
          body_md?: string | null
          created_at?: string
          culture_id?: string | null
          id?: string
          importance?: number
          name_en?: string
          name_native?: string | null
          place_id?: string
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "symbols_culture_id_fkey"
            columns: ["culture_id"]
            isOneToOne: false
            referencedRelation: "cultures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "symbols_place_id_fkey"
            columns: ["place_id"]
            isOneToOne: false
            referencedRelation: "places"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      culture_with_relations: { Args: { p_slug: string }; Returns: Json }
      feed_for_user: {
        Args: { p_limit?: number; p_profile_id: string }
        Returns: {
          attachments: Json
          author_handle: string
          author_id: string
          author_name_en: string
          body_md: string
          community_id: string
          community_name_en: string
          community_slug: string
          created_at: string
          is_pinned: boolean
          post_id: string
          type: string
        }[]
      }
      nearby_symbols: {
        Args: { p_lat: number; p_lng: number; p_radius_km?: number }
        Returns: {
          culture_id: string
          distance_km: number
          importance: number
          name_en: string
          name_native: string
          place_id: string
          place_name_en: string
          place_slug: string
          symbol_id: string
          type: string
        }[]
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const


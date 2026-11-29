export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      app_settings: {
        Row: {
          ai_site_inspections_enabled: boolean | null
          alert_rules: Json | null
          auto_classify_whatsapp: boolean | null
          auto_sync_daftra: boolean | null
          currency: string | null
          currency_symbol: string | null
          custom_domain: string | null
          daftra_api_key: string | null
          daftra_subdomain: string | null
          daftra_work_order_url: string | null
          id: string
          language: string | null
          magicplan_api_key: string | null
          magicplan_project_id: string | null
          production_url: string | null
          supabase_anon_key: string | null
          supabase_url: string | null
          theme: string | null
          updated_at: string
          whatsapp_webhook_url: string | null
        }
        Insert: {
          ai_site_inspections_enabled?: boolean | null
          alert_rules?: Json | null
          auto_classify_whatsapp?: boolean | null
          auto_sync_daftra?: boolean | null
          currency?: string | null
          currency_symbol?: string | null
          custom_domain?: string | null
          daftra_api_key?: string | null
          daftra_subdomain?: string | null
          daftra_work_order_url?: string | null
          id?: string
          language?: string | null
          magicplan_api_key?: string | null
          magicplan_project_id?: string | null
          production_url?: string | null
          supabase_anon_key?: string | null
          supabase_url?: string | null
          theme?: string | null
          updated_at?: string
          whatsapp_webhook_url?: string | null
        }
        Update: {
          ai_site_inspections_enabled?: boolean | null
          alert_rules?: Json | null
          auto_classify_whatsapp?: boolean | null
          auto_sync_daftra?: boolean | null
          currency?: string | null
          currency_symbol?: string | null
          custom_domain?: string | null
          daftra_api_key?: string | null
          daftra_subdomain?: string | null
          daftra_work_order_url?: string | null
          id?: string
          language?: string | null
          magicplan_api_key?: string | null
          magicplan_project_id?: string | null
          production_url?: string | null
          supabase_anon_key?: string | null
          supabase_url?: string | null
          theme?: string | null
          updated_at?: string
          whatsapp_webhook_url?: string | null
        }
        Relationships: []
      }
      audit_logs: {
        Row: {
          action: string
          created_at: string
          description: string
          entity_id: string
          entity_type: string
          id: string
          ip_address: string | null
          project_id: string | null
          user_id: string | null
          user_name: string
          user_role: Database["public"]["Enums"]["user_role"]
        }
        Insert: {
          action: string
          created_at?: string
          description: string
          entity_id: string
          entity_type: string
          id?: string
          ip_address?: string | null
          project_id?: string | null
          user_id?: string | null
          user_name: string
          user_role: Database["public"]["Enums"]["user_role"]
        }
        Update: {
          action?: string
          created_at?: string
          description?: string
          entity_id?: string
          entity_type?: string
          id?: string
          ip_address?: string | null
          project_id?: string | null
          user_id?: string | null
          user_name?: string
          user_role?: Database["public"]["Enums"]["user_role"]
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      cost_items: {
        Row: {
          actual_amount: number
          approved_at: string | null
          approved_by: string | null
          category: Database["public"]["Enums"]["cost_category"]
          committed_amount: number
          created_at: string
          created_by: string | null
          date: string
          deftera_invoice_id: string | null
          deftera_synced: boolean | null
          description: string
          id: string
          invoice_number: string | null
          phase_id: string | null
          planned_amount: number
          project_id: string
          status: Database["public"]["Enums"]["cost_status"]
          supplier_id: string | null
          updated_at: string
        }
        Insert: {
          actual_amount?: number
          approved_at?: string | null
          approved_by?: string | null
          category?: Database["public"]["Enums"]["cost_category"]
          committed_amount?: number
          created_at?: string
          created_by?: string | null
          date?: string
          deftera_invoice_id?: string | null
          deftera_synced?: boolean | null
          description: string
          id?: string
          invoice_number?: string | null
          phase_id?: string | null
          planned_amount?: number
          project_id: string
          status?: Database["public"]["Enums"]["cost_status"]
          supplier_id?: string | null
          updated_at?: string
        }
        Update: {
          actual_amount?: number
          approved_at?: string | null
          approved_by?: string | null
          category?: Database["public"]["Enums"]["cost_category"]
          committed_amount?: number
          created_at?: string
          created_by?: string | null
          date?: string
          deftera_invoice_id?: string | null
          deftera_synced?: boolean | null
          description?: string
          id?: string
          invoice_number?: string | null
          phase_id?: string | null
          planned_amount?: number
          project_id?: string
          status?: Database["public"]["Enums"]["cost_status"]
          supplier_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cost_items_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cost_items_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cost_items_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "project_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cost_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cost_items_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      daftra_sync_records: {
        Row: {
          amount: number
          created_at: string
          daftra_invoice_id: string | null
          daftra_transaction_id: string | null
          description: string | null
          direction: Database["public"]["Enums"]["daftra_sync_direction"]
          error_message: string | null
          id: string
          last_sync_attempt: string
          project_id: string
          status: Database["public"]["Enums"]["daftra_sync_status"]
          sync_date: string
        }
        Insert: {
          amount?: number
          created_at?: string
          daftra_invoice_id?: string | null
          daftra_transaction_id?: string | null
          description?: string | null
          direction?: Database["public"]["Enums"]["daftra_sync_direction"]
          error_message?: string | null
          id?: string
          last_sync_attempt?: string
          project_id: string
          status?: Database["public"]["Enums"]["daftra_sync_status"]
          sync_date?: string
        }
        Update: {
          amount?: number
          created_at?: string
          daftra_invoice_id?: string | null
          daftra_transaction_id?: string | null
          description?: string | null
          direction?: Database["public"]["Enums"]["daftra_sync_direction"]
          error_message?: string | null
          id?: string
          last_sync_attempt?: string
          project_id?: string
          status?: Database["public"]["Enums"]["daftra_sync_status"]
          sync_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "daftra_sync_records_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      documents: {
        Row: {
          created_at: string
          description: string | null
          document_type: Database["public"]["Enums"]["document_type"]
          download_count: number
          file_size: number
          file_type: string
          file_url: string
          id: string
          is_public: boolean
          name: string
          notes: string | null
          phase_id: string | null
          project_id: string
          tags: string[] | null
          task_id: string | null
          updated_at: string
          uploaded_by: string | null
          uploaded_by_name: string | null
          version: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          document_type?: Database["public"]["Enums"]["document_type"]
          download_count?: number
          file_size?: number
          file_type: string
          file_url: string
          id?: string
          is_public?: boolean
          name: string
          notes?: string | null
          phase_id?: string | null
          project_id: string
          tags?: string[] | null
          task_id?: string | null
          updated_at?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
          version?: number
        }
        Update: {
          created_at?: string
          description?: string | null
          document_type?: Database["public"]["Enums"]["document_type"]
          download_count?: number
          file_size?: number
          file_type?: string
          file_url?: string
          id?: string
          is_public?: boolean
          name?: string
          notes?: string | null
          phase_id?: string | null
          project_id?: string
          tags?: string[] | null
          task_id?: string | null
          updated_at?: string
          uploaded_by?: string | null
          uploaded_by_name?: string | null
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "documents_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "project_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      magicplan_designs: {
        Row: {
          created_at: string
          design_id: string
          exported_formats: string[] | null
          floors: Json | null
          id: string
          project_id: string
          rooms_count: number | null
          status: string | null
          sync_date: string | null
          thumbnail_url: string | null
          title: string
          total_area_m2: number | null
          updated_at: string
          version: number
          wall_perimeter_m: number | null
        }
        Insert: {
          created_at?: string
          design_id: string
          exported_formats?: string[] | null
          floors?: Json | null
          id?: string
          project_id: string
          rooms_count?: number | null
          status?: string | null
          sync_date?: string | null
          thumbnail_url?: string | null
          title: string
          total_area_m2?: number | null
          updated_at?: string
          version?: number
          wall_perimeter_m?: number | null
        }
        Update: {
          created_at?: string
          design_id?: string
          exported_formats?: string[] | null
          floors?: Json | null
          id?: string
          project_id?: string
          rooms_count?: number | null
          status?: string | null
          sync_date?: string | null
          thumbnail_url?: string | null
          title?: string
          total_area_m2?: number | null
          updated_at?: string
          version?: number
          wall_perimeter_m?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "magicplan_designs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          action_url: string | null
          category: Database["public"]["Enums"]["alert_category"] | null
          created_at: string
          days_remaining: number | null
          id: string
          message: string
          phase_id: string | null
          priority: Database["public"]["Enums"]["alert_priority"]
          project_id: string | null
          read: boolean
          read_at: string | null
          snoozed_until: string | null
          sound_alerted: boolean | null
          target_date: string | null
          task_id: string | null
          title: string
          type: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Insert: {
          action_url?: string | null
          category?: Database["public"]["Enums"]["alert_category"] | null
          created_at?: string
          days_remaining?: number | null
          id?: string
          message: string
          phase_id?: string | null
          priority?: Database["public"]["Enums"]["alert_priority"]
          project_id?: string | null
          read?: boolean
          read_at?: string | null
          snoozed_until?: string | null
          sound_alerted?: boolean | null
          target_date?: string | null
          task_id?: string | null
          title: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id: string
        }
        Update: {
          action_url?: string | null
          category?: Database["public"]["Enums"]["alert_category"] | null
          created_at?: string
          days_remaining?: number | null
          id?: string
          message?: string
          phase_id?: string | null
          priority?: Database["public"]["Enums"]["alert_priority"]
          project_id?: string | null
          read?: boolean
          read_at?: string | null
          snoozed_until?: string | null
          sound_alerted?: boolean | null
          target_date?: string | null
          task_id?: string | null
          title?: string
          type?: Database["public"]["Enums"]["notification_type"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "project_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "tasks"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          amount: number
          cost_id: string | null
          created_at: string
          created_by: string | null
          description: string
          id: string
          invoice_number: string | null
          notes: string | null
          payment_date: string
          payment_method: Database["public"]["Enums"]["payment_method"]
          project_id: string
          received_by: string | null
          recipient_name: string
          reference_number: string | null
          status: Database["public"]["Enums"]["payment_status"]
        }
        Insert: {
          amount: number
          cost_id?: string | null
          created_at?: string
          created_by?: string | null
          description: string
          id?: string
          invoice_number?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: Database["public"]["Enums"]["payment_method"]
          project_id: string
          received_by?: string | null
          recipient_name: string
          reference_number?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Update: {
          amount?: number
          cost_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string
          id?: string
          invoice_number?: string | null
          notes?: string | null
          payment_date?: string
          payment_method?: Database["public"]["Enums"]["payment_method"]
          project_id?: string
          received_by?: string | null
          recipient_name?: string
          reference_number?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
        }
        Relationships: [
          {
            foreignKeyName: "payments_cost_id_fkey"
            columns: ["cost_id"]
            isOneToOne: false
            referencedRelation: "cost_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payments_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar: string | null
          bio: string | null
          company_name: string | null
          created_at: string
          email: string
          id: string
          is_active: boolean
          license_number: string | null
          name: string
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
        }
        Insert: {
          avatar?: string | null
          bio?: string | null
          company_name?: string | null
          created_at?: string
          email: string
          id: string
          is_active?: boolean
          license_number?: string | null
          name: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Update: {
          avatar?: string | null
          bio?: string | null
          company_name?: string | null
          created_at?: string
          email?: string
          id?: string
          is_active?: boolean
          license_number?: string | null
          name?: string
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
        }
        Relationships: []
      }
      project_phases: {
        Row: {
          actual_cost: number
          actual_end_date: string | null
          actual_start_date: string | null
          budget: number
          created_at: string
          deliverables: string[] | null
          description: string | null
          end_date: string
          id: string
          name: string
          name_en: string | null
          notes: string | null
          order_number: number
          progress: number
          project_id: string
          start_date: string
          status: Database["public"]["Enums"]["phase_status"]
          updated_at: string
        }
        Insert: {
          actual_cost?: number
          actual_end_date?: string | null
          actual_start_date?: string | null
          budget?: number
          created_at?: string
          deliverables?: string[] | null
          description?: string | null
          end_date: string
          id?: string
          name: string
          name_en?: string | null
          notes?: string | null
          order_number?: number
          progress?: number
          project_id: string
          start_date: string
          status?: Database["public"]["Enums"]["phase_status"]
          updated_at?: string
        }
        Update: {
          actual_cost?: number
          actual_end_date?: string | null
          actual_start_date?: string | null
          budget?: number
          created_at?: string
          deliverables?: string[] | null
          description?: string | null
          end_date?: string
          id?: string
          name?: string
          name_en?: string | null
          notes?: string | null
          order_number?: number
          progress?: number
          project_id?: string
          start_date?: string
          status?: Database["public"]["Enums"]["phase_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_phases_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      project_team_members: {
        Row: {
          can_approve_costs: boolean
          can_assign_tasks: boolean
          can_edit_project: boolean
          can_manage_budget: boolean
          can_upload_blueprints: boolean
          id: string
          is_active: boolean
          joined_at: string
          project_id: string
          role: Database["public"]["Enums"]["user_role"]
          title: string | null
          user_id: string
        }
        Insert: {
          can_approve_costs?: boolean
          can_assign_tasks?: boolean
          can_edit_project?: boolean
          can_manage_budget?: boolean
          can_upload_blueprints?: boolean
          id?: string
          is_active?: boolean
          joined_at?: string
          project_id: string
          role: Database["public"]["Enums"]["user_role"]
          title?: string | null
          user_id: string
        }
        Update: {
          can_approve_costs?: boolean
          can_assign_tasks?: boolean
          can_edit_project?: boolean
          can_manage_budget?: boolean
          can_upload_blueprints?: boolean
          id?: string
          is_active?: boolean
          joined_at?: string
          project_id?: string
          role?: Database["public"]["Enums"]["user_role"]
          title?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_team_members_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "project_team_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          actual_cost: number
          area_m2: number | null
          assignee_email: string | null
          budget: number
          client_email: string | null
          client_id: string | null
          client_name: string
          client_phone: string | null
          contractor_name: string | null
          cover_image: string | null
          created_at: string
          created_by: string | null
          daftra_work_order_id: string | null
          daftra_work_order_url: string | null
          description: string | null
          end_date: string
          floors_count: number | null
          id: string
          lat: number | null
          lead_architect: string | null
          lng: number | null
          location: string
          magicplan_id: string | null
          magicplan_thumbnail_url: string | null
          name: string
          name_en: string | null
          progress: number
          project_type: Database["public"]["Enums"]["project_type"]
          start_date: string
          status: Database["public"]["Enums"]["project_status"]
          tags: string[] | null
          updated_at: string
        }
        Insert: {
          actual_cost?: number
          area_m2?: number | null
          assignee_email?: string | null
          budget?: number
          client_email?: string | null
          client_id?: string | null
          client_name: string
          client_phone?: string | null
          contractor_name?: string | null
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          daftra_work_order_id?: string | null
          daftra_work_order_url?: string | null
          description?: string | null
          end_date: string
          floors_count?: number | null
          id?: string
          lat?: number | null
          lead_architect?: string | null
          lng?: number | null
          location: string
          magicplan_id?: string | null
          magicplan_thumbnail_url?: string | null
          name: string
          name_en?: string | null
          progress?: number
          project_type?: Database["public"]["Enums"]["project_type"]
          start_date: string
          status?: Database["public"]["Enums"]["project_status"]
          tags?: string[] | null
          updated_at?: string
        }
        Update: {
          actual_cost?: number
          area_m2?: number | null
          assignee_email?: string | null
          budget?: number
          client_email?: string | null
          client_id?: string | null
          client_name?: string
          client_phone?: string | null
          contractor_name?: string | null
          cover_image?: string | null
          created_at?: string
          created_by?: string | null
          daftra_work_order_id?: string | null
          daftra_work_order_url?: string | null
          description?: string | null
          end_date?: string
          floors_count?: number | null
          id?: string
          lat?: number | null
          lead_architect?: string | null
          lng?: number | null
          location?: string
          magicplan_id?: string | null
          magicplan_thumbnail_url?: string | null
          name?: string
          name_en?: string | null
          progress?: number
          project_type?: Database["public"]["Enums"]["project_type"]
          start_date?: string
          status?: Database["public"]["Enums"]["project_status"]
          tags?: string[] | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "projects_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "projects_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      suppliers: {
        Row: {
          active_contracts_count: number | null
          address: string | null
          categories: string[] | null
          contact_person: string | null
          created_at: string
          email: string | null
          id: string
          name: string
          notes: string | null
          phone: string
          rating: number | null
          tax_number: string | null
          total_billed: number | null
          updated_at: string
        }
        Insert: {
          active_contracts_count?: number | null
          address?: string | null
          categories?: string[] | null
          contact_person?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name: string
          notes?: string | null
          phone: string
          rating?: number | null
          tax_number?: string | null
          total_billed?: number | null
          updated_at?: string
        }
        Update: {
          active_contracts_count?: number | null
          address?: string | null
          categories?: string[] | null
          contact_person?: string | null
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          notes?: string | null
          phone?: string
          rating?: number | null
          tax_number?: string | null
          total_billed?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      tasks: {
        Row: {
          actual_hours: number | null
          assigned_to: string | null
          assigned_to_avatar: string | null
          assigned_to_name: string | null
          assigned_to_role: Database["public"]["Enums"]["user_role"] | null
          checklist: Json | null
          completed_at: string | null
          created_at: string
          created_by: string | null
          description: string | null
          due_date: string
          estimated_hours: number | null
          id: string
          phase_id: string | null
          priority: Database["public"]["Enums"]["task_priority"]
          project_id: string
          status: Database["public"]["Enums"]["task_status"]
          tags: string[] | null
          title: string
          updated_at: string
        }
        Insert: {
          actual_hours?: number | null
          assigned_to?: string | null
          assigned_to_avatar?: string | null
          assigned_to_name?: string | null
          assigned_to_role?: Database["public"]["Enums"]["user_role"] | null
          checklist?: Json | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date: string
          estimated_hours?: number | null
          id?: string
          phase_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id: string
          status?: Database["public"]["Enums"]["task_status"]
          tags?: string[] | null
          title: string
          updated_at?: string
        }
        Update: {
          actual_hours?: number | null
          assigned_to?: string | null
          assigned_to_avatar?: string | null
          assigned_to_name?: string | null
          assigned_to_role?: Database["public"]["Enums"]["user_role"] | null
          checklist?: Json | null
          completed_at?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          due_date?: string
          estimated_hours?: number | null
          id?: string
          phase_id?: string | null
          priority?: Database["public"]["Enums"]["task_priority"]
          project_id?: string
          status?: Database["public"]["Enums"]["task_status"]
          tags?: string[] | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tasks_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "project_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_messages: {
        Row: {
          assigned_to: string | null
          assigned_to_phase_id: string | null
          auto_reply_sent: boolean | null
          classified_type: string | null
          created_at: string
          id: string
          media_name: string | null
          media_type: string | null
          media_urls: string[] | null
          message_text: string | null
          message_type: Database["public"]["Enums"]["whatsapp_message_type"]
          notes: string | null
          processed_at: string | null
          project_id: string | null
          received_at: string
          sender_name: string
          sender_phone: string
          status: Database["public"]["Enums"]["whatsapp_processing_status"]
        }
        Insert: {
          assigned_to?: string | null
          assigned_to_phase_id?: string | null
          auto_reply_sent?: boolean | null
          classified_type?: string | null
          created_at?: string
          id?: string
          media_name?: string | null
          media_type?: string | null
          media_urls?: string[] | null
          message_text?: string | null
          message_type?: Database["public"]["Enums"]["whatsapp_message_type"]
          notes?: string | null
          processed_at?: string | null
          project_id?: string | null
          received_at?: string
          sender_name: string
          sender_phone: string
          status?: Database["public"]["Enums"]["whatsapp_processing_status"]
        }
        Update: {
          assigned_to?: string | null
          assigned_to_phase_id?: string | null
          auto_reply_sent?: boolean | null
          classified_type?: string | null
          created_at?: string
          id?: string
          media_name?: string | null
          media_type?: string | null
          media_urls?: string[] | null
          message_text?: string | null
          message_type?: Database["public"]["Enums"]["whatsapp_message_type"]
          notes?: string | null
          processed_at?: string | null
          project_id?: string | null
          received_at?: string
          sender_name?: string
          sender_phone?: string
          status?: Database["public"]["Enums"]["whatsapp_processing_status"]
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_messages_assigned_to_phase_id_fkey"
            columns: ["assigned_to_phase_id"]
            isOneToOne: false
            referencedRelation: "project_phases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "whatsapp_messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      alert_category:
        | "deadline"
        | "phase_update"
        | "task_alert"
        | "budget_alert"
        | "periodic_brief"
        | "system_sync"
        | "whatsapp_media"
      alert_priority: "low" | "normal" | "high" | "critical"
      cost_category:
        | "material"
        | "labor"
        | "equipment"
        | "consulting"
        | "overhead"
        | "contingency"
        | "other"
      cost_status:
        | "planned"
        | "committed"
        | "actual"
        | "paid"
        | "pending"
        | "disputed"
      daftra_sync_direction: "incoming" | "outgoing"
      daftra_sync_status: "pending" | "synced" | "error"
      document_category:
        | "blueprints"
        | "permits"
        | "contracts"
        | "reports"
        | "specifications"
        | "invoices"
        | "3d-models"
        | "photos"
      document_type:
        | "contract"
        | "invoice"
        | "design"
        | "blueprint"
        | "report"
        | "photo"
        | "legal"
        | "permit"
        | "other"
      message_direction: "incoming" | "outgoing"
      notification_priority: "low" | "medium" | "high" | "urgent"
      notification_type:
        | "project"
        | "task"
        | "cost"
        | "payment"
        | "document"
        | "system"
        | "whatsapp"
        | "ai"
        | "deadline"
        | "phase"
        | "periodic"
      payment_method: "bank" | "cash" | "check" | "transfer"
      payment_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
        | "refunded"
      phase_status:
        | "pending"
        | "in-progress"
        | "completed"
        | "on-hold"
        | "delayed"
      project_status: "active" | "on-hold" | "completed" | "archived"
      project_type:
        | "residential"
        | "commercial"
        | "governmental"
        | "industrial"
        | "hospitality"
      task_priority: "low" | "medium" | "high" | "critical"
      task_status: "todo" | "in-progress" | "review" | "done" | "blocked"
      user_role:
        | "owner"
        | "project_manager"
        | "architect"
        | "civil_engineer"
        | "contractor"
        | "consultant"
        | "client"
        | "observer"
      whatsapp_message_type: "text" | "image" | "document" | "audio" | "video"
      whatsapp_processing_status:
        | "received"
        | "processing"
        | "assigned"
        | "done"
        | "error"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      alert_category: [
        "deadline",
        "phase_update",
        "task_alert",
        "budget_alert",
        "periodic_brief",
        "system_sync",
        "whatsapp_media",
      ],
      alert_priority: ["low", "normal", "high", "critical"],
      cost_category: [
        "material",
        "labor",
        "equipment",
        "consulting",
        "overhead",
        "contingency",
        "other",
      ],
      cost_status: [
        "planned",
        "committed",
        "actual",
        "paid",
        "pending",
        "disputed",
      ],
      daftra_sync_direction: ["incoming", "outgoing"],
      daftra_sync_status: ["pending", "synced", "error"],
      document_category: [
        "blueprints",
        "permits",
        "contracts",
        "reports",
        "specifications",
        "invoices",
        "3d-models",
        "photos",
      ],
      document_type: [
        "contract",
        "invoice",
        "design",
        "blueprint",
        "report",
        "photo",
        "legal",
        "permit",
        "other",
      ],
      message_direction: ["incoming", "outgoing"],
      notification_priority: ["low", "medium", "high", "urgent"],
      notification_type: [
        "project",
        "task",
        "cost",
        "payment",
        "document",
        "system",
        "whatsapp",
        "ai",
        "deadline",
        "phase",
        "periodic",
      ],
      payment_method: ["bank", "cash", "check", "transfer"],
      payment_status: [
        "pending",
        "processing",
        "completed",
        "failed",
        "refunded",
      ],
      phase_status: [
        "pending",
        "in-progress",
        "completed",
        "on-hold",
        "delayed",
      ],
      project_status: ["active", "on-hold", "completed", "archived"],
      project_type: [
        "residential",
        "commercial",
        "governmental",
        "industrial",
        "hospitality",
      ],
      task_priority: ["low", "medium", "high", "critical"],
      task_status: ["todo", "in-progress", "review", "done", "blocked"],
      user_role: [
        "owner",
        "project_manager",
        "architect",
        "civil_engineer",
        "contractor",
        "consultant",
        "client",
        "observer",
      ],
      whatsapp_message_type: ["text", "image", "document", "audio", "video"],
      whatsapp_processing_status: [
        "received",
        "processing",
        "assigned",
        "done",
        "error",
      ],
    },
  },
} as const

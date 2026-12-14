export type BatteryScenarioStatus = 'draft' | 'published' | 'deleted';

export interface BatteryScenario {
  id: number;
  scenario_title: string;
  scenario_description: string;
  scenario_status: BatteryScenarioStatus;
  image_url: string;
  video_url: string;
  battery_drain_mah: number;       // Предметное поле 1: расход аккумулятора (мА*ч)
  usage_duration_hours: number;    // Предметное поле 2: время использования (часы)
  likes_count: number;             // Количество лайков пользователей
  is_creator?: boolean;
  is_liked?: boolean;
  created_at?: string;
  formation_date?: string | null;
  created_by_user_id?: number;
}

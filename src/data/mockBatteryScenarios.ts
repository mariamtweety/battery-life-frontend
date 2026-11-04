import { BatteryScenario } from '../types/batteryScenario';

/**
 * Базовый URL хранилища MinIO:
 * В docker-compose порт сервиса MinIO проброшен как "9002:9000".
 * Для публичного доступа к медиафайлам бакета используется эндпоинт http://127.0.0.1:9002/scenarios/
 */
export const MINIO_BASE_URL = 'http://127.0.0.1:9002/scenarios';

/**
 * Сценарии использования устройства с точным смысловым соответствием
 * между названиями, описанием и файлами в MinIO:
 * 1. photography -> Фотосъемка
 * 2. films       -> Просмотр фильмов
 * 3. gaming      -> Игры
 * 4. scrolling   -> Серфинг
 * 5. chatting    -> Мессенджеры и чаты
 * 6. reading     -> Чтение книг
 * 7. default     -> Тестовый сценарий (с пустым URL для демонстрации дефолтных медиа по методичке)
 */
export const mockBatteryScenarios: BatteryScenario[] = [
  {
    id: 1,
    scenario_title: 'Фотосъемка',
    scenario_description: 'Непрерывная съемка фотографий в высоком разрешении с обработкой алгоритмами HDR и работой стабилизатора камеры.',
    scenario_status: 'published',
    image_url: `${MINIO_BASE_URL}/photography.png`,
    video_url: `${MINIO_BASE_URL}/photography.mp4`,
    battery_drain_mah: 1000,
    usage_duration_hours: 5.0,
    likes_count: 0,
    created_at: '2026-10-15T12:00:00Z',
    formation_date: '2026-10-15T12:30:00Z',
    created_by_user_id: 1,
  },
  {
    id: 2,
    scenario_title: 'Просмотр фильмов',
    scenario_description: 'Воспроизведение фильмов и сериалов в Full HD разрешении через Wi-Fi на средней яркости дисплея со стереозвуком.',
    scenario_status: 'published',
    image_url: `${MINIO_BASE_URL}/films.png`,
    video_url: `${MINIO_BASE_URL}/films.mp4`,
    battery_drain_mah: 450,
    usage_duration_hours: 8.0,
    likes_count: 0,
    created_at: '2026-10-16T14:10:00Z',
    formation_date: '2026-10-16T14:45:00Z',
    created_by_user_id: 1,
  },
  {
    id: 3,
    scenario_title: 'Игры',
    scenario_description: 'Запуск ресурсоемких 3D-игр с высокой частотой кадров, повышенной нагрузкой на графический процессор и максимальной яркостью.',
    scenario_status: 'published',
    image_url: `${MINIO_BASE_URL}/gaming.png`,
    video_url: `${MINIO_BASE_URL}/gaming.mp4`,
    battery_drain_mah: 1200,
    usage_duration_hours: 4.0,
    likes_count: 0,
    created_at: '2026-10-17T09:20:00Z',
    formation_date: '2026-10-17T09:50:00Z',
    created_by_user_id: 2,
  },
  {
    id: 4,
    scenario_title: 'Серфинг',
    scenario_description: 'Просмотр веб-страниц, новостных лент и бесконечный скроллинг соцсетей через мобильный интернет LTE или Wi-Fi.',
    scenario_status: 'published',
    image_url: `${MINIO_BASE_URL}/scrolling.png`,
    video_url: `${MINIO_BASE_URL}/scrolling.mp4`,
    battery_drain_mah: 500,
    usage_duration_hours: 12.0,
    likes_count: 0,
    created_at: '2026-10-18T11:00:00Z',
    formation_date: '2026-10-18T11:20:00Z',
    created_by_user_id: 2,
  },
  {
    id: 5,
    scenario_title: 'Общение и чаты',
    scenario_description: 'Активная переписка в мессенджерах Telegram и WhatsApp, голосовые звонки и фоновая синхронизация push-уведомлений.',
    scenario_status: 'published',
    image_url: `${MINIO_BASE_URL}/chatting.png`,
    video_url: `${MINIO_BASE_URL}/chatting.mp4`,
    battery_drain_mah: 1100,
    usage_duration_hours: 4.0,
    likes_count: 0,
    created_at: '2026-10-19T16:00:00Z',
    formation_date: '2026-10-19T16:30:00Z',
    created_by_user_id: 1,
  },
  {
    id: 6,
    scenario_title: 'Чтение книг',
    scenario_description: 'Чтение электронных книг и статей в режиме читалки с минимальной подсветкой экрана и отключенными модулями связи.',
    scenario_status: 'published',
    image_url: `${MINIO_BASE_URL}/reading.png`,
    video_url: `${MINIO_BASE_URL}/reading.mp4`,
    battery_drain_mah: 400,
    usage_duration_hours: 18.0,
    likes_count: 0,
    created_at: '2026-10-20T08:30:00Z',
    formation_date: '2026-10-20T09:00:00Z',
    created_by_user_id: 3,
  },
  {
    id: 7,
    scenario_title: 'Тестовый сценарий',
    scenario_description: 'Сценарий замера с пустыми URL медиафайлов для обязательной демонстрации дефолтных изображений и видео по методичке.',
    scenario_status: 'published',
    image_url: '',
    video_url: '',
    battery_drain_mah: 300,
    usage_duration_hours: 24.0,
    likes_count: 0,
    created_at: '2026-10-21T10:15:00Z',
    formation_date: '2026-10-21T10:45:00Z',
    created_by_user_id: 3,
  },
  {
    id: 8,
    scenario_title: 'Черновой замер аккумулятора',
    scenario_description: 'Черновой сценарий замера для страницы добавления (статус draft).',
    scenario_status: 'draft',
    image_url: `${MINIO_BASE_URL}/draft.png`,
    video_url: `${MINIO_BASE_URL}/draft.mp4`,
    battery_drain_mah: 0,
    usage_duration_hours: 0,
    likes_count: 0,
    created_at: '2026-10-23T15:00:00Z',
    formation_date: null,
    created_by_user_id: 1,
  },
];

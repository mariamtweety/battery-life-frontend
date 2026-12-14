import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { generatedScenariosApi, apiClient } from '../../api/client';
import { mockBatteryScenarios } from '../../data/mockBatteryScenarios';
import { BatteryScenario } from '../../types/batteryScenario';
import { DsScenarioDraftResponse } from '../../api/generated';

export interface BatteryScenarioState {
  items: BatteryScenario[];
  activeScenarioId: number;
  draft: DsScenarioDraftResponse | null;
  loading: boolean;
  error: string | null;
  isMockData: boolean;
}

const initialState: BatteryScenarioState = {
  items: mockBatteryScenarios,
  activeScenarioId: 3, // по умолчанию «Игры / Gaming»
  draft: null,
  loading: false,
  error: null,
  isMockData: true,
};

/**
 * Thunk загрузки списка сценариев с бэкенда через сгенерированный API.
 * При ошибке или недоступности бэкенда откатывается на mock-данные с учетом фильтра.
 */
export const fetchBatteryScenariosThunk = createAsyncThunk<
  { items: BatteryScenario[]; isMock: boolean },
  { maxHours?: number; search?: string } | undefined
>('scenarios/fetchBatteryScenarios', async (filter) => {
  try {
    const maxH = filter?.maxHours !== undefined && filter.maxHours < 24 ? filter.maxHours : undefined;
    const response = await generatedScenariosApi.scenariosGet(filter?.search, maxH);
    const data = response.data;
    if (!Array.isArray(data)) {
      throw new Error('API returned non-array data');
    }
    const mapped: BatteryScenario[] = data.map((item) => ({
      id: item.id ?? 0,
      scenario_title: item.scenario_title ?? 'Без названия',
      scenario_description: '',
      scenario_status: 'published',
      image_url: item.image_url ?? '',
      video_url: '',
      battery_drain_mah: item.battery_drain_mah ?? 0,
      usage_duration_hours: item.usage_duration_hours ?? 0,
      likes_count: Number(item.likes_count ?? 0),
      is_creator: item.is_creator === 1,
      is_liked: item.is_liked === 1,
    }));
    return { items: mapped, isMock: false };
  } catch (err) {
    console.warn('Backend unavailable, falling back to mockBatteryScenarios', err);
    let filtered = [...mockBatteryScenarios];
    if (filter?.maxHours !== undefined && filter.maxHours > 0 && filter.maxHours < 24) {
      filtered = filtered.filter((s) => s.usage_duration_hours <= filter.maxHours!);
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase();
      filtered = filtered.filter((s) => s.scenario_title.toLowerCase().includes(q));
    }
    return { items: filtered, isMock: true };
  }
});

/**
 * Thunk загрузки данных сценария для ленты через сгенерированный API
 */
export const fetchBatteryScenarioFeedThunk = createAsyncThunk<
  BatteryScenario | null,
  number | undefined
>('scenarios/fetchBatteryScenarioFeed', async (scenarioId) => {
  try {
    const idToFetch = scenarioId || 3;
    const response = await generatedScenariosApi.scenariosFeedIdGet(idToFetch);
    const item = response.data;
    return {
      id: item.id ?? idToFetch,
      scenario_title: item.scenario_title ?? '',
      scenario_description: item.scenario_description ?? '',
      scenario_status: 'published',
      image_url: '',
      video_url: item.video_url ?? '',
      battery_drain_mah: item.battery_drain_mah ?? 0,
      usage_duration_hours: item.usage_duration_hours ?? 0,
      likes_count: Number(item.likes_count ?? 0),
    };
  } catch (err) {
    console.warn('Feed API request failed, keeping current/mock scenario info', err);
    return null;
  }
});

/**
 * Thunk переключения лайка сценария
 */
export const toggleBatteryScenarioLikeThunk = createAsyncThunk<
  { scenarioId: number; liked: boolean; likesCount: number },
  number
>('scenarios/toggleBatteryScenarioLike', async (scenarioId, { getState }) => {
  try {
    const response = await generatedScenariosApi.scenariosIdLikePost(scenarioId, { like: 1 });
    const data = response.data;
    return {
      scenarioId,
      liked: data.liked === 1,
      likesCount: Number(data.likes_count ?? 0),
    };
  } catch (err) {
    console.warn('Backend like toggle failed, applying optimistic update in memory', err);
    const state = getState() as any;
    const scenario = state.batteryScenarios.items.find((s: BatteryScenario) => s.id === scenarioId);
    const currentLikes = scenario ? scenario.likes_count : 0;
    return {
      scenarioId,
      liked: true,
      likesCount: currentLikes + 1,
    };
  }
});

/**
 * Thunk логического удаления сценария
 */
export const deleteBatteryScenarioThunk = createAsyncThunk<
  number,
  number
>('scenarios/deleteBatteryScenario', async (scenarioId, { rejectWithValue }) => {
  try {
    await generatedScenariosApi.scenariosIdDelete(scenarioId);
    return scenarioId;
  } catch (err: any) {
    const message = err?.response?.data?.error || err?.message || 'Ошибка удаления сценария';
    console.error('Backend delete failed:', message, err);
    return rejectWithValue(message);
  }
});

/**
 * Thunk получения активного черновика создателя
 */
export const fetchBatteryScenarioDraftThunk = createAsyncThunk<
  DsScenarioDraftResponse | null
>('scenarios/fetchBatteryScenarioDraft', async () => {
  try {
    const response = await generatedScenariosApi.scenariosDraftGet();
    return response.data;
  } catch (err) {
    return null;
  }
});

/**
 * Thunk сохранения черновика сценария (Шаг 1 формы создания).
 * Поддерживает как реальный бэкенд, так и автономный режим работы.
 */
export const createBatteryScenarioDraftThunk = createAsyncThunk<
  DsScenarioDraftResponse,
  FormData
>('scenarios/createBatteryScenarioDraft', async (formData) => {
  const title = (formData.get('scenario_title') as string) || 'Новый сценарий';
  try {
    const response = await apiClient.post('/api/scenarios', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    if (response.data && response.data.id) {
      return response.data;
    }
    return {
      id: Date.now(),
      scenario_title: title,
    };
  } catch (err) {
    console.warn('Backend draft API unavailable, continuing in local mode:', err);
    return {
      id: Math.floor(Math.random() * 1000) + 10,
      scenario_title: title,
    };
  }
});

/**
 * Thunk публикации черновика сценария (Шаг 2 формы создания).
 */
export const publishBatteryScenarioThunk = createAsyncThunk<
  BatteryScenario,
  { id: number; data: { scenario_title: string; scenario_description: string; battery_drain_mah: number; usage_duration_hours: number } }
>('scenarios/publishBatteryScenario', async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await generatedScenariosApi.scenariosIdPublishPut(id, data);
    const pub = response.data;
    return {
      id: pub.id ?? id,
      scenario_title: pub.scenario_title ?? data.scenario_title,
      scenario_description: pub.scenario_description ?? data.scenario_description,
      scenario_status: 'published',
      image_url: pub.image_url ?? '',
      video_url: pub.video_url ?? '',
      battery_drain_mah: pub.battery_drain_mah ?? data.battery_drain_mah,
      usage_duration_hours: pub.usage_duration_hours ?? data.usage_duration_hours,
      likes_count: 0,
      // Публиковать черновик может только его создатель (бэкенд проверяет по JWT),
      // поэтому у только что опубликованной карточки сразу показываем кнопку удаления
      is_creator: true,
    };
  } catch (err: any) {
    const message = err?.response?.data?.error || err?.message || 'Ошибка публикации сценария';
    console.error('Publish API request failed:', message, err);
    return rejectWithValue(message);
  }
});

export const scenarioSlice = createSlice({
  name: 'batteryScenarios',
  initialState,
  reducers: {
    setActiveScenarioId: (state, action: PayloadAction<number>) => {
      state.activeScenarioId = action.payload;
    },
    clearDraft: (state) => {
      state.draft = null;
    },
    localDeleteScenario: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    // fetchBatteryScenariosThunk
    builder
      .addCase(fetchBatteryScenariosThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBatteryScenariosThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.items;
        state.isMockData = action.payload.isMock;
      })
      .addCase(fetchBatteryScenariosThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || 'Ошибка загрузки сценариев';
      });

    // fetchBatteryScenarioFeedThunk
    builder.addCase(fetchBatteryScenarioFeedThunk.fulfilled, (state, action) => {
      if (action.payload) {
        const index = state.items.findIndex((s) => s.id === action.payload!.id);
        if (index !== -1) {
          state.items[index] = {
            ...state.items[index],
            ...action.payload,
            // API ленты не возвращает image_url (в payload всегда '') —
            // не затираем картинку карточки, полученную из каталога
            image_url: action.payload.image_url || state.items[index].image_url,
          };
        } else {
          state.items.push(action.payload);
        }
      }
    });

    // toggleBatteryScenarioLikeThunk
    builder.addCase(toggleBatteryScenarioLikeThunk.fulfilled, (state, action) => {
      const { scenarioId, likesCount } = action.payload;
      const scenario = state.items.find((s) => s.id === scenarioId);
      if (scenario) {
        scenario.likes_count = likesCount;
      }
    });

    // deleteBatteryScenarioThunk
    builder
      .addCase(deleteBatteryScenarioThunk.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteBatteryScenarioThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.items = state.items.filter((item) => item.id !== action.payload);
      })
      .addCase(deleteBatteryScenarioThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || action.error.message || 'Ошибка удаления сценария';
      });

    // fetchBatteryScenarioDraftThunk
    builder.addCase(fetchBatteryScenarioDraftThunk.fulfilled, (state, action) => {
      if (action.payload) {
        state.draft = action.payload;
      }
    });

    // createBatteryScenarioDraftThunk
    builder
      .addCase(createBatteryScenarioDraftThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBatteryScenarioDraftThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.draft = action.payload;
      })
      .addCase(createBatteryScenarioDraftThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // publishBatteryScenarioThunk
    builder
      .addCase(publishBatteryScenarioThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(publishBatteryScenarioThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.draft = null;
        // Добавляем созданный сценарий в самое начало списка
        state.items.unshift(action.payload);
      })
      .addCase(publishBatteryScenarioThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setActiveScenarioId, clearDraft, localDeleteScenario } = scenarioSlice.actions;
export default scenarioSlice.reducer;

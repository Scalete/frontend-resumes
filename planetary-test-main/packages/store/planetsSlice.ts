import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PlanetData } from '../api/types';
import { polarToPercent } from '../api/solarMath';
import {fetchPlanetaryPositions} from '../api/client'

export type LoadingStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

interface PlanetsState {
  items: PlanetData[];
  status: LoadingStatus;
  error: string | null;
  lastUpdated: string | null;
}

const initialState: PlanetsState = {
  items: [],
  status: 'idle',
  error: null,
  lastUpdated: null,
};


export const fetchPlanets = createAsyncThunk<
  PlanetData[],
  string | undefined,
  { rejectValue: string }
>('planets/fetchPlanets', async (endpoint, { rejectWithValue }) => {
  try {
    return await fetchPlanetaryPositions(endpoint);
  } catch (err) {
    return rejectWithValue(
      err instanceof Error ? err.message : 'Не вдалося завантажити дані планет'
    );
  }
});


const planetsSlice = createSlice({
  name: 'planets',
  initialState,
  reducers: {
    updatePlanetAngle(
      state,
      action: PayloadAction<{ id: string; angle: number }>
    ) {
      const planet = state.items.find((p) => p.id === action.payload.id);
      if (!planet) return;

      planet.angle = action.payload.angle;
      const { xPercent, yPercent } = polarToPercent(
        planet.orbitPercent,
        action.payload.angle
      );
      planet.xPercent = xPercent;
      planet.yPercent = yPercent;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlanets.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchPlanets.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchPlanets.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? 'Невідома помилка';
      });
  },
});
export default planetsSlice.reducer;
export const { updatePlanetAngle } = planetsSlice.actions;

import { getPlanetaryPositions } from "../../api/getPlanetaryPositions";
import { initialAngles } from "../../constants/initialAngles";
import { getPlanetAngles } from "../../utils/getPlanetAngles";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { RootState } from "../store";

type PlanetsState = {
  angles: Record<string, number>;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  draggedPlanetId: string | null;
};

const initialState: PlanetsState = {
  angles: initialAngles,
  status: "idle",
  error: null,
  draggedPlanetId: null,
};

type SetPlanetAnglePayload = {
  id: string;
  angle: number;
};

export const fetchPlanetaryPositions = createAsyncThunk<
  Record<string, number>,
  void,
  { state: RootState }
>(
  "planets/fetchPlanetaryPositions",
  async () => {
    const data = await getPlanetaryPositions();

    return getPlanetAngles(data);
  },
  {
    condition: (_, { getState }) => {
      const { status, draggedPlanetId } = getState().planets;

      return status !== "loading" && draggedPlanetId === null;
    },
  },
);

const planetsSlice = createSlice({
  name: "planets",
  initialState,
  reducers: {
    setPlanetAngle: (state, action: PayloadAction<SetPlanetAnglePayload>) => {
      const { id, angle } = action.payload;

      state.angles[id] = angle;
    },
    clearError: (state) => {
      state.error = null;
    },
    setDraggedPlanetId: (state, action: PayloadAction<string | null>) => {
      state.draggedPlanetId = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(fetchPlanetaryPositions.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });

    builder.addCase(fetchPlanetaryPositions.fulfilled, (state, action) => {
      state.angles = action.payload;
      state.status = "succeeded";
      state.error = null;
    });

    builder.addCase(fetchPlanetaryPositions.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message ?? "Unknown error";
    });
  },
});

export const { setPlanetAngle, clearError, setDraggedPlanetId } =
  planetsSlice.actions;

export default planetsSlice.reducer;

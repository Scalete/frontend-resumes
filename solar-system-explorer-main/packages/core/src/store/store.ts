import { configureStore } from "@reduxjs/toolkit";

import planetsReducer from "./slices/planetsSlice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      planets: planetsReducer,
    },
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];

"use client";
import cn from "classnames";

import { RefreshCw } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchPlanetaryPositions } from "@solar-system/core";

export default function RefreshButton() {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.planets.status);
  const isLoading = status === "loading";

  const draggedPlanetId = useAppSelector(
    (state) => state.planets.draggedPlanetId,
  );
  const isDragging = draggedPlanetId !== null;

  return (
    <button
      type="button"
      className="bg-blue-900 w-12 sm:w-32 h-12 shrink-0 rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed enabled:hover:bg-blue-700"
      disabled={isLoading || isDragging}
      aria-label="Refresh planetary positions"
      onClick={() => dispatch(fetchPlanetaryPositions())}
    >
      <RefreshCw
        className={cn("size-5", {
          "animate-spin": isLoading,
        })}
      />
      <span className="hidden sm:inline">Refresh</span>
    </button>
  );
}

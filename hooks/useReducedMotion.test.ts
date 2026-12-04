/**
 * Test: useReducedMotion Hook
 * Critical path: Accessibility compliance (WCAG 2.1)
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { act, renderHook } from "@testing-library/react";
import { useReducedMotion } from "./useReducedMotion";

type MediaQueryListener = (event: MediaQueryListEvent) => void;

describe("useReducedMotion", () => {
  let matchMediaMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    matchMediaMock = vi.fn();
    window.matchMedia = matchMediaMock as unknown as typeof window.matchMedia;
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("returns true when prefers-reduced-motion is set", () => {
    matchMediaMock.mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const { result } = renderHook(() => useReducedMotion());

    expect(result.current).toBe(true);
  });

  it("returns false when prefers-reduced-motion is not set", () => {
    matchMediaMock.mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));

    const { result } = renderHook(() => useReducedMotion());

    expect(result.current).toBe(false);
  });

  it("updates when media query changes", () => {
    let listeners: MediaQueryListener[] = [];

    matchMediaMock.mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: (_event: string, listener: MediaQueryListener) => {
        listeners.push(listener);
      },
      removeEventListener: (_event: string, listener: MediaQueryListener) => {
        listeners = listeners.filter((l) => l !== listener);
      },
    }));

    const { result } = renderHook(() => useReducedMotion());

    expect(result.current).toBe(false);
    expect(listeners.length).toBeGreaterThan(0);

    act(() => {
      listeners.forEach((listener) =>
        listener({ matches: true } as MediaQueryListEvent),
      );
    });

    expect(result.current).toBe(true);
  });

  it("cleans up event listener on unmount", () => {
    const removeEventListenerMock = vi.fn();

    matchMediaMock.mockImplementation((query: string) => ({
      matches: false,
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: removeEventListenerMock,
    }));

    const { unmount } = renderHook(() => useReducedMotion());

    unmount();

    expect(removeEventListenerMock).toHaveBeenCalled();
  });

  it("handles missing matchMedia gracefully", () => {
    Reflect.deleteProperty(window, "matchMedia");

    const { result } = renderHook(() => useReducedMotion());

    expect(result.current).toBe(false);
  });
});

import { act, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { TIMEOUT_MS, usePolling } from "../../src/lib/usePolling.js";

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const hang = (signal) => new Promise((_, reject) => signal.addEventListener("abort", () => reject(new Error("abort"))));

test("gives up on a request that hangs", async () => {
  const { result, unmount } = renderHook(() => usePolling(hang, 60000));
  await act(() => vi.advanceTimersByTimeAsync(TIMEOUT_MS));
  expect(result.current.error).toBe(true);
  unmount();
});

test("marks old data as stale when refreshes hang", async () => {
  let calls = 0;
  const load = (signal) => (calls++ ? hang(signal) : Promise.resolve("online"));
  const { result, unmount } = renderHook(() => usePolling(load, 15000, 60000));
  await act(() => vi.advanceTimersByTimeAsync(30000));
  expect(result.current.stale).toBe(false);
  await act(() => vi.advanceTimersByTimeAsync(60000));
  expect(result.current).toMatchObject({ data: "online", stale: true });
  unmount();
});

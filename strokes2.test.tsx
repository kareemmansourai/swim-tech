import { render, screen } from "@testing-library/react";
import { vi, test, expect } from "vitest";
vi.mock("next/link", () => ({ default: (p: Record<string, unknown>) => <a {...p} /> }));
import StrokeGuide from "./components/StrokeGuide";
import { getStroke, strokes } from "./lib/strokes";

test("butterfly: page exists with video, empty content shows a notice", () => {
  expect(strokes.map((s) => s.slug)).toEqual(["freestyle", "breaststroke", "backstroke", "butterfly"]);
  for (const [slug, file] of [["butterfly", "butterfly.mp4"]]) {
    const s = getStroke(slug)!;
    expect(s.videoUrl.endsWith(`/videos/${file}`)).toBe(true);
    const { container, unmount } = render(<StrokeGuide stroke={s} />);
    expect(container.querySelector("video")!.getAttribute("src")).toBe(s.videoUrl);
    expect(screen.getByText("المحتوى قيد الإعداد")).toBeTruthy();
    expect(screen.queryByText("المراجع")).toBeNull();
    expect(screen.queryAllByRole("tab")).toHaveLength(0);
    unmount();
  }
});

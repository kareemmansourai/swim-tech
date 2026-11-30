import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, test, expect } from "vitest";
vi.mock("next/link", () => ({ default: (p: Record<string, unknown>) => <a {...p} /> }));
import StrokeGuide from "./components/StrokeGuide";
import { getStroke } from "./lib/strokes";

test("backstroke: six tabs with the expected counts", async () => {
  const u = userEvent.setup();
  const s = getStroke("backstroke")!;
  expect(s.sections.map((x) => x.id)).toEqual(["body", "arms", "legs", "mistakes", "drills", "breathing"]);
  const counts = s.sections.map((x) => (x.kind === "mistakes" ? x.mistakes.length : x.points.length));
  expect(counts).toEqual([7, 9, 7, 6, 6, 4]);
  render(<StrokeGuide stroke={s} />);
  expect(screen.getAllByRole("tab")).toHaveLength(6);
  expect(screen.queryByText("المحتوى قيد الإعداد")).toBeNull();
  await u.click(screen.getByRole("tab", { name: /الأخطاء الشائعة/ }));
  expect(screen.getAllByText("التصحيح")).toHaveLength(6);
  await u.click(screen.getByRole("tab", { name: /التنفس/ }));
  expect(screen.getByText("تجنب حبس النفس أثناء الأداء.")).toBeTruthy();
});

test("stroke pages: next and previous buttons move between tabs", async () => {
  const u = userEvent.setup();
  const s = getStroke("backstroke")!;
  const { unmount } = render(<StrokeGuide stroke={s} />);
  const tab = (n: string) => screen.getByRole("tab", { name: new RegExp(n) }).getAttribute("aria-selected");
  expect(screen.getByRole("button", { name: /السابق/ }).className).toContain("invisible");
  await u.click(screen.getByRole("button", { name: /التالي/ }));
  expect(tab("حركة الذراعين")).toBe("true");
  await u.click(screen.getByRole("button", { name: /السابق/ }));
  expect(tab("وضع الجسم")).toBe("true");
  for (let i = 0; i < 5; i++) await u.click(screen.getByRole("button", { name: /التالي/ }));
  expect(tab("التنفس")).toBe("true");
  expect(screen.getByRole("button", { name: /التالي/ }).className).toContain("invisible");
  unmount();
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, test, expect } from "vitest";
vi.mock("next/link", () => ({ default: (p: Record<string, unknown>) => <a {...p} /> }));
import LawsGuide from "./components/LawsGuide";
import { strokeRules, underwaterRows } from "./lib/laws";

test("laws: 6 tabs, strokes, tables and next/prev", async () => {
  const u = userEvent.setup();
  render(<LawsGuide />);
  expect(screen.getAllByRole("tab")).toHaveLength(6);
  expect(strokeRules).toHaveLength(4);
  expect(underwaterRows).toHaveLength(4);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("القواعد القانونية");
  await u.click(screen.getByRole("tab", { name: "قواعد الأساليب" }));
  expect(screen.getByText("Breaststroke")).toBeTruthy();
  await u.click(screen.getByRole("button", { name: /التالي/ }));
  expect(screen.getByText("أهم قواعد البداية")).toBeTruthy();
  await u.click(screen.getByRole("tab", { name: "الدوران" }));
  expect(document.querySelector('table[aria-label="قواعد الدوران"]')!.querySelectorAll("tbody tr")).toHaveLength(4);
  await u.click(screen.getByRole("tab", { name: "تحت الماء" }));
  expect(document.querySelector('table[aria-label="قواعد السباحة تحت الماء"]')!.querySelectorAll("tbody tr")).toHaveLength(4);
  expect(screen.getByRole("button", { name: /التالي/ }).className).toContain("invisible");
  await u.click(screen.getByRole("button", { name: /السابق/ }));
  expect(screen.getByRole("tab", { name: "اللمس والنهاية" }).getAttribute("aria-selected")).toBe("true");
});

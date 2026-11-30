import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { vi, test, expect } from "vitest";
vi.mock("next/link", () => ({ default: (p: Record<string, unknown>) => <a {...p} /> }));
import PhysiologyGuide from "./components/PhysiologyGuide";
import { physiologyTopics } from "./lib/physiology";

test("physiology: 6 steps, cards, tables, callout, next/prev", async () => {
  const u = userEvent.setup();
  render(<PhysiologyGuide />);
  expect(physiologyTopics).toHaveLength(6);
  expect(screen.getAllByRole("tab")).toHaveLength(6);
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("فسيولوجيا السباحة");
  expect(screen.getByRole("heading", { level: 2, name: "أنظمة الطاقة" })).toBeTruthy();
  await u.click(screen.getByRole("button", { name: /التالي/ }));
  expect(screen.getByRole("heading", { level: 2, name: "الهوائية واللاهوائية" })).toBeTruthy();
  expect(screen.getByRole("table")).toBeTruthy();
  await u.click(screen.getByRole("tab", { name: /العلاقة والتطبيق/ }));
  expect(screen.getByText("الخاتمة")).toBeTruthy();
  await u.click(screen.getByRole("button", { name: /التالي/ }));
  expect(screen.getByText("Maglischo (2003), Swimming Fastest.")).toBeTruthy();
  expect(screen.getByRole("button", { name: /التالي/ }).className).toContain("invisible");
});

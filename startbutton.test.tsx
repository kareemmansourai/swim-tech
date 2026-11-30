import { render, screen, act } from "@testing-library/react";
import { vi, test, expect, beforeEach } from "vitest";
vi.mock("next/link", () => ({ default: (p: Record<string, unknown>) => <a {...p} /> }));
vi.mock("@/lib/firebase", () => ({ auth: {}, db: {}, googleProvider: {} }));
let cb: (u: unknown) => void = () => {};
vi.mock("@/lib/auth", () => ({ watchAuth: (f: (u: unknown) => void) => { cb = f; return () => {}; } }));
import StartButton from "./components/StartButton";

beforeEach(() => { cb = () => {}; });

test("start button: hidden while checking and when signed in, shown when signed out", () => {
  render(<StartButton />);
  expect(screen.queryByRole("link", { name: /ابدئي الآن/ })).toBeNull();
  act(() => cb(null));
  expect(screen.getByRole("link", { name: /ابدئي الآن/ }).getAttribute("href")).toBe("/signup");
  act(() => cb({ uid: "u1" }));
  expect(screen.queryByRole("link", { name: /ابدئي الآن/ })).toBeNull();
});

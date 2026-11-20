import { describe, it, expect } from "vitest";
import { detectCrisis } from "./crisis";
describe("detectCrisis", () => {
  it("rileva frasi di autolesionismo", () => { expect(detectCrisis("VOGLIO MORIRE")).toBe(true); expect(detectCrisis("i want to kill myself")).toBe(true); });
  it("non blocca sfoghi normali", () => { expect(detectCrisis("IL MIO CAPO MI FA MORIRE DAL NERVOSO")).toBe(false); });
});

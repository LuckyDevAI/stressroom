import { describe, expect, it } from "vitest";
import { csvCell, toCsv } from "./csv";

describe("csv export", () => {
  it("neutralizes values that a spreadsheet would run as a formula", () => {
    expect(csvCell('=HYPERLINK("http://evil","x")')).toBe(`"'=HYPERLINK(""http://evil"",""x"")"`);
    expect(csvCell("+1")).toBe(`"'+1"`);
    expect(csvCell("@cmd")).toBe(`"'@cmd"`);
    expect(csvCell("-2")).toBe(`"'-2"`);
  });

  it("keeps commas and quotes inside one cell", () => {
    expect(toCsv(["a", "b"], [["Rossi, Mario", 'detto "Max"']])).toBe(`"a","b"\n"Rossi, Mario","detto ""Max"""`);
  });
});

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { TajweedExample } from "@/components/tajweed-example";

afterEach(cleanup);

describe("teacher-reviewed Tajweed examples", () => {
  it("shows plain Arabic and no highlights when reviewed annotations are missing", () => {
    render(<TajweedExample exampleAr="نُوحِيهَا" lang="en" />);

    expect(screen.getByTestId("text-tajweed-example").textContent).toBe("نُوحِيهَا");
    expect(screen.queryByTestId("button-tajweed-highlights")).toBeNull();
    expect(screen.getByTestId("tajweed-example").querySelector("mark")).toBeNull();
    expect(screen.getByTestId("tajweed-example").textContent).toContain("no teacher-approved Tajweed annotations");
  });

  it("shows rule labels, a numbered legend, and a plain-text option only for approved annotations", () => {
    render(
      <TajweedExample
        exampleAr="مِنْ خَوْفٍ"
        lang="en"
        annotation={{
          reviewStatus: "teacher-approved",
          sourceUrl: "https://example.invalid/reviewed-source",
          segments: [
            { text: "مِنْ", ruleKey: "izhar", labelEn: "Clear pronunciation", labelAr: "إظهار" },
            { text: "خَوْفٍ", ruleKey: "izhar", labelEn: "Clear pronunciation", labelAr: "إظهار" },
          ],
        }}
      />,
    );

    fireEvent.click(screen.getByTestId("button-tajweed-highlights"));
    expect(screen.getByTestId("tajweed-legend").textContent).toContain("Clear pronunciation");
    const marked = screen.getByTestId("text-tajweed-example").querySelector("mark");
    expect(marked?.textContent).toContain("1");
    expect(marked?.className).toContain("border-b-2");
    expect(marked?.getAttribute("data-rule-key")).toBe("izhar");

    fireEvent.click(screen.getByTestId("button-tajweed-plain"));
    expect(screen.getByTestId("text-tajweed-example").textContent).toBe("مِنْ خَوْفٍ");
    expect(screen.getByTestId("button-tajweed-plain").getAttribute("aria-pressed")).toBe("true");
  });

  it("does not activate highlights when an approved annotation has no safe reviewed source", () => {
    render(
      <TajweedExample
        exampleAr="نُوحِيهَا"
        lang="en"
        annotation={{
          reviewStatus: "teacher-approved",
          sourceUrl: "javascript:alert(1)",
          segments: [{ text: "نُوحِيهَا", ruleKey: "madd", labelEn: "Lengthening", labelAr: "مدّ" }],
        }}
      />,
    );

    expect(screen.getByTestId("text-tajweed-example").textContent).toBe("نُوحِيهَا");
    expect(screen.queryByTestId("button-tajweed-highlights")).toBeNull();
    expect(screen.getByTestId("tajweed-example").querySelector("mark")).toBeNull();
  });

  it("keeps Arabic interface labels and direction when Arabic is selected", () => {
    render(<TajweedExample exampleAr="نُوحِيهَا" lang="ar" />);
    expect(screen.getByTestId("text-tajweed-example").getAttribute("dir")).toBe("rtl");
    expect(screen.getByTestId("text-tajweed-example").getAttribute("lang")).toBe("ar");
    expect(screen.getByTestId("tajweed-example").textContent).toContain("لا تتوفر علامات تجويد معتمدة");
  });
});

import { cleanup, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import NotFound from "@/pages/not-found";
import { formatLocalizedNumber, LanguageProvider } from "@/lib/i18n";

beforeEach(() => {
  window.localStorage.clear();
  document.documentElement.lang = "en";
  document.documentElement.dir = "ltr";
});

afterEach(() => cleanup());

describe("English and Arabic accessibility foundations", () => {
  it("formats Arabic UI numbers using Arabic-Indic digits", () => {
    expect(formatLocalizedNumber(7, "ar")).toBe("٧");
    expect(formatLocalizedNumber(3, "ar", 2)).toBe("٠٣");
  });

  it("localizes the not-found page and sets document language and direction", async () => {
    window.localStorage.setItem("qul_lang", "ar");
    const { container } = render(
      <LanguageProvider>
        <NotFound />
      </LanguageProvider>,
    );

    expect(screen.getByRole("heading", { name: "الصفحة غير موجودة" })).toBeTruthy();
    expect(container.firstElementChild?.getAttribute("dir")).toBe("rtl");
    expect(container.firstElementChild?.getAttribute("lang")).toBe("ar");
    await waitFor(() => {
      expect(document.documentElement.lang).toBe("ar");
      expect(document.documentElement.dir).toBe("rtl");
    });
  });

  it("keeps English numerals and copy in the English locale", () => {
    expect(formatLocalizedNumber(7, "en")).toBe("7");
    render(
      <LanguageProvider>
        <NotFound />
      </LanguageProvider>,
    );
    expect(screen.getByRole("heading", { name: "Page not found" })).toBeTruthy();
  });
});

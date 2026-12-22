import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { HtmlLang } from "@/components/html-lang";

it("follows the page language, also when it is switched without a reload", () => {
  document.documentElement.lang = "ja";
  const { rerender } = render(<HtmlLang locale="en" />);
  expect(document.documentElement.lang).toBe("en");
  rerender(<HtmlLang locale="ja" />);
  expect(document.documentElement.lang).toBe("ja");
});

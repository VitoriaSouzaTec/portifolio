import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { getPortfolio } from "../src/data/content.js";
import { ui } from "../src/data/interface.js";
import { locales, preferredLocale } from "../src/data/locales.js";
import { pageMetadata } from "../src/data/metadata.js";
import { caseStudies } from "../src/data/studies.js";

test("the chosen language takes precedence over browser preferences", () => {
  assert.equal(preferredLocale("pt-BR", "en-US"), "pt-BR");
  assert.equal(preferredLocale("en-US", "pt-BR"), "en-US");
});

test("browser negotiation respects quality weights and falls back to English", () => {
  assert.equal(preferredLocale(undefined, "en-US;q=0.5, pt-PT;q=0.9"), "pt-BR");
  assert.equal(preferredLocale(undefined, "en;q=0.8, pt-BR;q=0"), "en-US");
  assert.equal(preferredLocale("fr", "fr-CA,fr;q=0.5"), "en-US");
  assert.equal(preferredLocale(undefined, "pt; q=invalid"), "en-US");
});

test("every locale has the same interface keys and preserves project assets", () => {
  const original = getPortfolio("pt-BR");
  for (const locale of locales) {
    const localized = getPortfolio(locale);
    assert.deepEqual(Object.keys(ui[locale]), Object.keys(ui["pt-BR"]));
    assert.ok(existsSync(`public${localized.profile.resumeUrl}`));
    assert.deepEqual(localized.projects.map(({ id }) => id), original.projects.map(({ id }) => id));
    localized.projects.forEach((project, index) => {
      assert.ok(project.title && project.description);
      assert.equal(project.image, original.projects[index].image);
      assert.equal(project.githubUrl, original.projects[index].githubUrl);
      if (project.image) assert.ok(existsSync(`public${project.image}`));
    });
  }
});

test("case studies have bilingual sections and reciprocal language metadata", () => {
  const ids = getPortfolio("pt-BR").projects.map(({ id }) => id);
  for (const [id, translations] of Object.entries(caseStudies)) {
    assert.ok(ids.includes(id));
    for (const locale of locales) {
      assert.ok(translations[locale].length > 1);
      const suffix = `/projetos/${id}`;
      const { alternates } = pageMetadata(locale, { suffix });
      assert.equal(alternates.canonical, `/${locale}${suffix}`);
      assert.equal(alternates.languages["pt-BR"], `/pt-BR${suffix}`);
      assert.equal(alternates.languages["en-US"], `/en-US${suffix}`);
    }
  }
});

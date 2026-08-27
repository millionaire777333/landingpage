import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

test("preserves the StoryKit commercial surface and checkout destinations", async () => {
  const [layout, page, offer, premiumStack] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/OfferFaq.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/PremiumStack.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /StoryKit 14K \| Biblioteca visual para Stories/i);
  assert.match(layout, /NEXT_PUBLIC_SITE_URL/);
  assert.match(layout, /VERCEL_URL/);
  assert.doesNotMatch(layout, /sacrament1102\.chatgpt\.site/i);
  assert.match(page, /<HeaderHero \/>/);
  assert.match(page, /<WorkflowCollections \/>/);
  assert.match(page, /<PackExplorer \/>/);
  assert.match(page, /<PremiumStack \/>/);
  assert.match(page, /<OfferFaq \/>/);
  assert.match(offer, /StoryKit B.sico/);
  assert.match(offer, /StoryKit Premium/);
  assert.match(offer, /R\$<\/small> 14,99/);
  assert.match(offer, /https:\/\/pay\.kiwify\.com\.br\/5C7hbl4/);
  assert.match(offer, /https:\/\/pay\.kiwify\.com\.br\/L0rh1CP/);
  assert.doesNotMatch(offer, /pay\.wiapy\.com|HXJPjBq6_F/);
  assert.match(offer, /offer-card-basic/);
  assert.match(offer, /offer-card-premium/);
  assert.match(offer, /guarantee-section/);
  assert.doesNotMatch(offer, /mensalidade|cobran.a recorrente|assinatura|plano mensal|plano anual/i);
  assert.match(premiumStack, /Biblioteca principal/);
  assert.match(premiumStack, /Templates editáveis/);
  assert.match(premiumStack, /Acesso que acompanha você/);
});

test("keeps the visual system soft, responsive, and independent", async () => {
  const [css, layout, hero, offer, ogStats] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/HeaderHero.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/components/OfferFaq.tsx", import.meta.url), "utf8"),
    stat(new URL("../public/og.png", import.meta.url)),
  ]);

  assert.match(css, /--paper:\s*#fffaf7/i);
  assert.match(css, /--rose:\s*#d92d67/i);
  assert.match(css, /--rose-dark:\s*#b91f51/i);
  assert.match(css, /--lavender:\s*#f3eff8/i);
  assert.match(css, /@media \(max-width:\s*620px\)/);
  assert.match(css, /\.hero h1 \{ font-size:\s*42px; \}/);
  assert.match(css, /\.button \{[\s\S]*?width:\s*100%/);
  assert.match(css, /grid-template-columns:\s*minmax\(0, \.92fr\) minmax\(0, 1\.08fr\)/);
  assert.match(css, /\.offer-card-premium[\s\S]*?box-shadow:/);
  assert.doesNotMatch(css, /#caff4f|--cobalt|--lime/i);

  assert.match(layout, /DM_Sans/);
  assert.match(layout, /Fraunces/);
  assert.match(hero, /src="\/og\.png"/);
  assert.match(offer, /preserveCheckoutParameters/);
  assert.doesNotMatch(offer, /mensalidade|recorrente|assinatura|plano mensal|plano anual/i);
  assert.ok(ogStats.size > 100_000);
  await access(new URL("../public/favicon.svg", import.meta.url));
});

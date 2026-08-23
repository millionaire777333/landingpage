import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the StoryKit sales page and its commercial path", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>StoryKit 14K \| Biblioteca visual para Stories<\/title>/i);
  assert.match(html, /Story bom não precisa/);
  assert.match(html, /mais de 14 mil figurinhas/i);
  assert.match(html, /StoryKit Básico/);
  assert.match(html, /StoryKit Premium/);
  assert.match(html, /R\$<\/small> 14,99/);
  assert.match(html, /href="https:\/\/pay\.kiwify\.com\.br\/5C7hbl4"/);
  assert.match(html, /href="https:\/\/pay\.kiwify\.com\.br\/L0rh1CP"/);
  assert.doesNotMatch(html, /pay\.wiapy\.com|HXJPjBq6_F/);
  assert.match(html, /class="offer-card offer-card-basic"/);
  assert.match(html, /class="offer-card offer-card-premium"/);
  assert.match(html, /class="guarantee-section"/);
  assert.ok(html.indexOf('class="offer-layout"') < html.indexOf('class="guarantee-section"'));
  assert.doesNotMatch(html, /mensalidade|cobrança recorrente|assinatura|plano mensal|plano anual/i);
  assert.match(html, /class="product-showcase"/);
  assert.match(
    html,
    /https:\/\/figurinhas-pro-vendas\.sacrament1102\.chatgpt\.site\/og\.png/,
  );
  assert.doesNotMatch(html, /figurinhasprofissionais\.pages\.dev|figurinhaspro\.online/i);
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

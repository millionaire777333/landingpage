"use client";

import { useState } from "react";

const panels = [
  {
    label: "Biblioteca 14K+",
    title: "Encontre por tema, não por arquivo.",
    text: "A biblioteca principal reúne mais de 14 mil opções em pastas temáticas. Você entra com uma intenção e sai com elementos prontos para o Story.",
    bullets: ["categorias para negócio e rotina", "acesso pelo Google Drive", "uso direto no Instagram"],
    visual: "library",
  },
  {
    label: "Sombras 200+",
    title: "Profundidade em um toque.",
    text: "Mais de 200 sombras ajudam a destacar fotos, produtos, textos e recortes sem precisar ajustar efeitos em outro aplicativo.",
    bullets: ["variações leves e marcadas", "acabamento mais limpo", "combina com diferentes fundos"],
    visual: "shadows",
  },
  {
    label: "Templates Canva",
    title: "Uma tela pronta para destravar a próxima.",
    text: "Modelos editáveis no Canva aceleram os dias em que você quer publicar uma sequência completa, não apenas um elemento isolado.",
    bullets: ["estrutura já montada", "cores e textos editáveis", "ideal para campanhas e rotina"],
    visual: "templates",
  },
  {
    label: "Acompanhamento",
    title: "Ajuda quando surgir uma dúvida.",
    text: "No acesso completo, o suporte pelo WhatsApp orienta você nos primeiros usos e resolve dúvidas sobre o material.",
    bullets: ["tutorial incluído", "orientação para Android e iPhone", "contato prioritário no plano completo"],
    visual: "support",
  },
];

function PanelVisual({ type }: { type: string }) {
  return (
    <div className={`panel-visual panel-${type}`} aria-hidden="true">
      {type === "library" && <><span>Vendas</span><span>Rotina</span><span>Profissões</span><span>Datas</span><strong>14K+</strong></>}
      {type === "shadows" && <><i /><i /><i /><i /><b>200+</b></>}
      {type === "templates" && <><div className="template-sheet"><span>story / 01</span><strong>uma pausa<br />também comunica.</strong></div><div className="template-sheet back"><span>story / 02</span></div></>}
      {type === "support" && <><div className="chat-bubble">Oi! Já encontrei a pasta certa ✦</div><div className="chat-bubble reply">Perfeito. Agora é só copiar e colar.</div><b>online</b></>}
    </div>
  );
}

export default function PackExplorer() {
  const [active, setActive] = useState(0);
  const current = panels[active];

  return (
    <section id="inside" className="pack-explorer">
      <div className="section-head section-head-left">
        <p className="eyebrow">Por dentro do StoryKit</p>
        <h2>Pronto para usar de verdade.</h2>
        <p>A biblioteca é o centro da oferta. Os complementos existem para você encontrar mais rápido, finalizar melhor e não ficar travada no processo.</p>
      </div>

      <div className="explorer-shell">
        <div className="explorer-tabs" role="tablist" aria-label="Conteúdo do StoryKit">
          {panels.map((panel, index) => (
            <button
              key={panel.label}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls="pack-panel"
              onClick={() => setActive(index)}
            >
              <span>0{index + 1}</span>{panel.label}
            </button>
          ))}
        </div>

        <div id="pack-panel" className="explorer-panel" role="tabpanel">
          <div className="panel-copy">
            <p className="panel-label">{current.label}</p>
            <h3>{current.title}</h3>
            <p>{current.text}</p>
            <ul>{current.bullets.map((bullet) => <li key={bullet}>✓ {bullet}</li>)}</ul>
          </div>
          <PanelVisual type={current.visual} />
        </div>
      </div>
    </section>
  );
}

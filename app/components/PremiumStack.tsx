const premiumResources = [
  {
    number: "14K+",
    title: "Biblioteca principal",
    text: "Figurinhas organizadas para encontrar o ponto de partida certo em poucos minutos.",
    tone: "rose",
  },
  {
    number: "+3K",
    title: "Coleção complementar",
    text: "Mais elementos para alternar estilos e manter suas ideias sempre com opções novas.",
    tone: "peach",
  },
  {
    number: "200+",
    title: "Sombras prontas",
    text: "Acabamentos para destacar fotos, produtos e textos com mais profundidade no Story.",
    tone: "lilac",
  },
  {
    number: "CANVA",
    title: "Templates editáveis",
    text: "Estruturas que aceleram campanhas, avisos e sequências quando você quer ir além de uma figurinha.",
    tone: "sand",
  },
  {
    number: "∞",
    title: "Acesso que acompanha você",
    text: "Uso vitalício, atualizações da coleção e suporte prioritário pelo WhatsApp.",
    tone: "white",
  },
];

export default function PremiumStack() {
  return (
    <section className="premium-stack" aria-labelledby="premium-stack-title">
      <div className="section-head premium-stack-head">
        <p className="eyebrow">No Premium, a biblioteca vira um kit de criação</p>
        <h2 id="premium-stack-title">Tudo para sair da ideia e chegar a um Story mais completo.</h2>
        <p>É um conjunto de recursos que se complementam: você encontra, compõe, finaliza e volta quando quiser criar de novo.</p>
      </div>

      <div className="premium-resource-grid">
        {premiumResources.map((resource) => (
          <article className={`premium-resource premium-resource-${resource.tone}`} key={resource.title}>
            <span className="premium-resource-number">{resource.number}</span>
            <div>
              <h3>{resource.title}</h3>
              <p>{resource.text}</p>
            </div>
          </article>
        ))}
      </div>

      <p className="premium-stack-note"><span>✦</span> O acesso completo reúne a biblioteca, os complementos e a ajuda para usar cada parte com leveza.</p>
    </section>
  );
}

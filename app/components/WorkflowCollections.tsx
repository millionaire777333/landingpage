const steps = [
  {
    number: "01",
    title: "Ache pela intenção",
    text: "Em vez de procurar arquivo por arquivo, vá direto ao tema: venda, rotina, conversa, data ou profissão.",
  },
  {
    number: "02",
    title: "Leve para o Story",
    text: "Copie a figurinha escolhida e cole no Instagram. O processo é direto no Android e no iPhone.",
  },
  {
    number: "03",
    title: "Adapte à sua voz",
    text: "Combine com foto, vídeo, enquete ou texto e transforme o elemento em parte da sua comunicação.",
  },
];

export default function WorkflowCollections() {
  return (
    <>
      <section id="workflow" className="workflow section-dark">
        <div className="section-head section-head-light">
          <p className="eyebrow">Menos ferramenta. Mais publicação.</p>
          <h2>Da ideia ao post sem abrir um editor.</h2>
          <p>O StoryKit entra exatamente entre “preciso postar” e “já está no ar”.</p>
        </div>
        <div className="step-grid">
          {steps.map((step) => (
            <article className="step-card" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="collections" className="collections">
        <div className="section-head section-head-left">
          <p className="eyebrow">Um acervo que acompanha sua rotina</p>
          <h2>Conteúdo para o calendário — e para o negócio.</h2>
          <p>As coleções percorrem venda, relacionamento, bastidor e presença pessoal para você não depender do mesmo tipo de Story todos os dias.</p>
        </div>

        <div className="bento-grid">
          <article className="bento bento-sales">
            <span className="bento-index">01 / CONVERSÃO</span>
            <h3>Venda sem transformar o Story em panfleto.</h3>
            <p>Selos, chamadas e lembretes que ajudam a conduzir a atenção para sua oferta.</p>
            <div className="mini-stickers"><b>agenda aberta</b><b>tem novidade</b><b>chama no direct</b></div>
          </article>

          <article className="bento bento-talk">
            <span className="bento-index">02 / CONVERSA</span>
            <h3>Abra espaço para resposta.</h3>
            <p>Elementos pensados para enquetes, caixas e interação.</p>
            <div className="speech-orbit" aria-hidden="true"><i>?</i><i>♥</i><i>↗</i></div>
          </article>

          <article className="bento bento-routine">
            <span className="bento-index">03 / ROTINA</span>
            <h3>Dê ritmo aos bastidores.</h3>
            <p>Academia, café, produção, estudos, autocuidado e muito mais.</p>
            <div className="routine-line"><span>08:00</span><b>começando o dia</b></div>
            <div className="routine-line"><span>14:30</span><b>por trás das câmeras</b></div>
          </article>

          <article className="bento bento-calendar">
            <span className="bento-index">04 / MOMENTOS</span>
            <h3>Marque datas sem improviso.</h3>
            <p>Frases e composições para celebrações, semanas temáticas e ocasiões especiais.</p>
            <div className="date-card"><strong>29</strong><span>um dia para lembrar</span></div>
          </article>

          <article className="bento bento-identity">
            <span className="bento-index">05 / IDENTIDADE</span>
            <h3>Escolha o tom que combina com o seu perfil.</h3>
            <div className="tone-row"><span>delicado</span><span>direto</span><span>divertido</span><span>profissional</span></div>
          </article>
        </div>

        <div className="category-cloud" aria-label="Mais contextos disponíveis na biblioteca">
          <span>beleza e autocuidado</span>
          <span>café e alimentação</span>
          <span>treino e bem-estar</span>
          <span>viagens</span>
          <span>profissões</span>
          <span>pequenos negócios</span>
          <span>datas especiais</span>
          <span>frases e reações</span>
          <span>chamadas para ação</span>
          <span>lifestyle</span>
        </div>
        <p className="collections-note">Do aviso rápido à sequência planejada: o acervo foi feito para você sempre ter onde procurar antes de criar do zero.</p>
      </section>
    </>
  );
}

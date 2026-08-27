import Image from "next/image";

const metrics = [
  ["14 MIL+", "elementos visuais"],
  ["1 ACERVO", "organizado por temas"],
  ["2 SISTEMAS", "Android e iPhone"],
  ["3 PASSOS", "buscar, copiar, publicar"],
];

export default function HeaderHero() {
  return (
    <>
      <div className="announcement">
        <span>Biblioteca digital para Stories</span>
        <span aria-hidden="true">✦</span>
        <span>Acesso liberado por email</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="StoryKit — início">
          <span className="brand-mark">SK</span>
          <span>STORYKIT</span>
        </a>
        <nav className="header-nav" aria-label="Navegação principal">
          <a href="#workflow">Como funciona</a>
          <a href="#collections">Coleções</a>
          <a href="#offer">Acesso</a>
        </nav>
        <a className="header-cta" href="#offer">Abrir o pack</a>
      </header>

      <section id="top" className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">Seu atalho criativo para publicar mais</p>
          <h1 id="hero-title">
            Story bom não precisa <span>começar do zero.</span>
          </h1>
          <p className="hero-lead">
            Tenha uma biblioteca com mais de 14 mil figurinhas prontas para dar contexto, ritmo e personalidade ao que você publica no Instagram.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#offer">Quero acessar a biblioteca <span>→</span></a>
            <a className="text-link" href="#inside">Explorar o que vem no pack <span>↓</span></a>
          </div>
          <p className="hero-note"><span>●</span> Compra digital · entrega após a confirmação</p>
        </div>

        <div className="creative-board" aria-label="Demonstração conceitual da biblioteca StoryKit">
          <div className="board-topbar">
            <div className="board-dots"><i /><i /><i /></div>
            <span>painel criativo / storykit</span>
            <strong>14K+</strong>
          </div>
          <div className="board-body">
            <aside className="board-sidebar">
              <span className="active">Vendas</span>
              <span>Rotina</span>
              <span>Datas</span>
              <span>Profissões</span>
            </aside>
            <div className="story-canvas">
              <span className="canvas-kicker">HOJE NO PERFIL</span>
              <strong>Uma ideia simples.<br />Um Story com presença.</strong>
              <small>toque para responder →</small>
            </div>
            <div className="sticker-stack" aria-hidden="true">
              <b className="sticker sticker-lime">últimas vagas</b>
              <b className="sticker sticker-coral">feito com carinho</b>
              <b className="sticker sticker-lilac">novo por aqui</b>
              <b className="sticker sticker-white">responda aqui →</b>
            </div>
          </div>
          <span className="board-label">ENCONTRE · COPIE · COLE</span>
        </div>
      </section>

      <div className="metric-rail" aria-label="Resumo do produto">
        {metrics.map(([value, label]) => (
          <div key={value}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>

      <figure className="product-showcase">
        <Image
          src="/og.png"
          alt="Composição original StoryKit com três exemplos de Stories em tons rosé, creme e lavanda"
          width={1672}
          height={941}
          sizes="(max-width: 900px) calc(100vw - 32px), 1120px"
        />
        <figcaption>Uma biblioteca visual pensada para rotina, negócio e conversa.</figcaption>
      </figure>

      <section className="story-uses" aria-labelledby="story-uses-title">
        <div className="story-uses-intro">
          <p className="eyebrow">Veja a biblioteca em ação</p>
          <h2 id="story-uses-title">A mesma ideia ganha outro ritmo quando encontra o elemento certo.</h2>
        </div>
        <div className="story-use-grid">
          <article className="story-use-card story-use-sales">
            <span className="story-use-label">OFERTA</span>
            <p>Uma foto de produto</p>
            <strong>+ contexto<br />+ direção</strong>
            <b>agenda aberta</b>
            <i>chama no direct →</i>
          </article>
          <article className="story-use-card story-use-routine">
            <span className="story-use-label">BASTIDOR</span>
            <p>Uma cena comum</p>
            <strong>+ presença<br />+ personalidade</strong>
            <b>por aqui hoje</b>
            <i>feito com carinho</i>
          </article>
          <article className="story-use-card story-use-talk">
            <span className="story-use-label">CONVERSA</span>
            <p>Uma pergunta simples</p>
            <strong>+ convite<br />+ interação</strong>
            <b>me conta?</b>
            <i>responde aqui ↓</i>
          </article>
        </div>
        <p className="story-uses-note">Escolha um contexto, combine com seu conteúdo e deixe o visual trabalhar junto com a sua mensagem.</p>
      </section>
    </>
  );
}

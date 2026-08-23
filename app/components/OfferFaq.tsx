"use client";

import { useState, type MouseEvent } from "react";

const BASIC_CHECKOUT = "https://pay.kiwify.com.br/5C7hbl4";
const PREMIUM_CHECKOUT = "https://pay.kiwify.com.br/L0rh1CP";

const basicItems = [
  "biblioteca principal com mais de 14 mil figurinhas",
  "acesso ao material por 6 meses",
  "tutorial para Android e iPhone",
  "suporte por email",
];

const premiumItems = [
  "biblioteca com mais de 14 mil figurinhas",
  "coleção adicional com mais de 3 mil elementos",
  "mais de 200 sombras para composição",
  "templates editáveis no Canva",
  "acesso vitalício e atualizações",
  "suporte prioritário pelo WhatsApp",
];

const faqs = [
  {
    question: "O que acontece quando o pagamento é aprovado?",
    answer: "O link de acesso chega no seu email após a confirmação. Nele você encontra a biblioteca, o tutorial e os complementos incluídos no acesso escolhido.",
  },
  {
    question: "Vou conseguir usar se meu celular não for iPhone?",
    answer: "Sim. O material pode ser usado em Android e iPhone. O tutorial mostra o caminho em cada sistema para levar os elementos até o Instagram.",
  },
  {
    question: "A biblioteca vai ocupar a memória do meu aparelho?",
    answer: "Os arquivos ficam organizados no Google Drive. Você acessa o que precisa e não precisa manter todo o acervo salvo no celular.",
  },
  {
    question: "Preciso dominar Canva ou design?",
    answer: "Não. A parte principal do StoryKit foi pensada para copiar e colar. O Canva entra apenas nos templates editáveis e o tutorial acompanha o material.",
  },
  {
    question: "O acesso continua disponível depois de alguns meses?",
    answer: "No StoryKit Básico, a biblioteca fica disponível por 6 meses. No StoryKit Premium, o acesso é vitalício e inclui futuras atualizações da coleção.",
  },
];

function preserveCheckoutParameters(
  event: MouseEvent<HTMLAnchorElement>,
  checkoutUrl: string,
) {
  if (window.location.search) {
    event.currentTarget.href = `${checkoutUrl}${window.location.search}`;
  }
}

export default function OfferFaq() {
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);

  const toggleFaq = (index: number) => {
    setOpenFaqs((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };

  return (
    <>
      <section id="offer" className="offer-section">
        <div className="offer-intro">
          <p className="eyebrow">Produto digital · pagamento único</p>
          <h2>Escolha o pack que faz sentido para sua rotina.</h2>
          <p>Os dois acessos são compras únicas. Após a confirmação, você recebe por email o link para acessar o material escolhido.</p>
        </div>

        <div className="offer-layout">
          <article className="offer-card offer-card-basic">
            <div className="offer-heading">
              <span className="offer-badge offer-badge-basic">BÁSICO</span>
              <h3>StoryKit Básico</h3>
              <p>O acervo principal para começar.</p>
            </div>
            <div className="price-block">
              <span>pagamento único de</span>
              <strong><small>R$</small> 5,99</strong>
              <b>uma única cobrança</b>
            </div>
            <ul className="offer-list">
              {basicItems.map((item) => <li key={item}><span>✓</span>{item}</li>)}
            </ul>
            <a
              className="button button-secondary"
              href={BASIC_CHECKOUT}
              onClick={(event) =>
                preserveCheckoutParameters(event, BASIC_CHECKOUT)
              }
            >
              Acesso Básico em breve
            </a>
            <p className="checkout-note">Produto digital · acesso por 6 meses após a compra</p>
          </article>

          <article className="offer-card offer-card-premium">
            <div className="offer-heading">
              <span className="offer-badge">ACESSO RECOMENDADO</span>
              <h3>StoryKit Premium</h3>
              <p>O pack completo, com extras e acesso vitalício.</p>
            </div>
            <div className="price-block">
              <span>pagamento único de</span>
              <strong><small>R$</small> 14,99</strong>
              <b>uma única cobrança</b>
            </div>
            <ul className="offer-list">
              {premiumItems.map((item) => <li key={item}><span>✓</span>{item}</li>)}
            </ul>
            <a
              className="button button-dark"
              href={PREMIUM_CHECKOUT}
              onClick={(event) =>
                preserveCheckoutParameters(event, PREMIUM_CHECKOUT)
              }
            >
              Comprar o StoryKit Premium <span>→</span>
            </a>
            <p className="checkout-note">Pagamento protegido · acesso liberado após a confirmação</p>
          </article>
        </div>
      </section>

      <section className="guarantee-section" aria-labelledby="guarantee-title">
        <div className="guarantee-content">
          <span className="guarantee-seal">7 DIAS</span>
          <div>
            <p className="eyebrow">Sua compra protegida</p>
            <h2 id="guarantee-title">Explore o material com calma.</h2>
            <p>Depois da compra, você tem 7 dias para conhecer o pack. Se ele não fizer sentido para sua rotina, solicite o reembolso dentro desse período.</p>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="faq-title">
          <p className="eyebrow">Antes de colocar o StoryKit na rotina</p>
          <h2>Respostas sem letra miúda.</h2>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => {
            const open = openFaqs.includes(index);
            return (
              <article className={open ? "faq-item open" : "faq-item"} key={faq.question}>
                <button type="button" aria-expanded={open} aria-controls={`faq-${index}`} onClick={() => toggleFaq(index)}>
                  <span>0{index + 1}</span><strong>{faq.question}</strong><i>{open ? "−" : "+"}</i>
                </button>
                <div id={`faq-${index}`} className="faq-answer"><p>{faq.answer}</p></div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="final-cta">
        <span className="final-kicker">PRÓXIMO STORY: RESOLVIDO</span>
        <h2>Sua próxima sequência já pode começar pronta.</h2>
        <p>Abra o acervo, escolha o tom e publique com mais consistência — sem transformar cada Story em um projeto.</p>
        <a className="button button-primary" href="#offer">Quero meu acesso ao StoryKit <span>↑</span></a>
      </section>

      <footer className="site-footer">
        <div><span className="brand-mark">SK</span><strong>STORYKIT</strong></div>
        <p>© 2026 StoryKit. Produto digital para criação de Stories.</p>
        <nav aria-label="Links legais"><button type="button">Termos</button><button type="button">Privacidade</button></nav>
        <small>Este produto não possui vínculo, patrocínio ou endosso do Instagram ou da Meta.</small>
      </footer>
    </>
  );
}

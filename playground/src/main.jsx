import { createRoot } from "react-dom/client";
import "../../tokens/tokens.css";
// Troque o tema para ver outro cliente: comente/descomente a linha abaixo.
import "../../themes/exemplo-cliente.css";
import { Header, Hero, Section, Grid, Card, Split, Testimonial, ContactForm, CTA, Footer } from "../../components/index.jsx";

const img = (seed, w = 800, h = 600) => ({ src: `https://picsum.photos/seed/${seed}/${w}/${h}`, alt: "TODO: descrever a imagem" });

function App() {
  return (
    <>
      <Header logo="Clínica Raiz" links={[{ href: "#servicos", label: "Serviços" }, { href: "#sobre", label: "Sobre" }, { href: "#contato", label: "Contato" }]} cta={{ href: "#contato", label: "Agendar" }} />
      <main>
        <Hero eyebrow="Saúde integrativa" title="Cuidado que começa pela escuta" text="Consultas sem pressa, com equipe que acompanha você do primeiro atendimento ao retorno." primary={{ href: "#contato", label: "Agendar consulta" }} secondary={{ href: "#servicos", label: "Ver serviços" }} image={img("clinica")} />
        <Section id="servicos" subtle>
          <p className="eyebrow">Serviços</p>
          <h2>O que fazemos</h2>
          <Grid>
            <Card elevated title="Clínica geral" text="Avaliação completa e plano de cuidado individual." />
            <Card elevated title="Nutrição" text="Alimentação possível para a sua rotina, sem dieta da moda." />
            <Card elevated title="Fisioterapia" text="Reabilitação e prevenção com acompanhamento semanal." />
          </Grid>
        </Section>
        <Section id="sobre">
          <Split eyebrow="Sobre" title="Uma equipe, um prontuário" text="Todos os profissionais veem o mesmo histórico, então você não precisa repetir sua história a cada consulta." image={img("equipe")} />
        </Section>
        <Section subtle>
          <Grid>
            <Testimonial quote="Primeira vez que saí de uma consulta entendendo o que tenho." author="Marina S." role="paciente" />
            <Testimonial quote="O retorno foi marcado na hora e me ligaram para lembrar." author="Paulo R." role="paciente" />
          </Grid>
        </Section>
        <Section id="contato">
          <Split title="Agende sua consulta" text="Respondemos em até um dia útil." image={img("contato")} reverse>
            <ContactForm fields={[{ name: "nome", label: "Nome", required: true }, { name: "email", label: "E-mail", type: "email", required: true, error: "Informe um e-mail válido." }, { name: "msg", label: "Mensagem", type: "textarea" }]} onSubmit={(e) => e.preventDefault()} />
          </Split>
        </Section>
        <Section>
          <CTA title="Pronto para começar?" text="A primeira conversa é sem compromisso." action={{ href: "#contato", label: "Falar com a clínica" }} />
        </Section>
      </main>
      <Footer brand="Clínica Raiz" links={[{ href: "#", label: "Privacidade" }, { href: "#", label: "Instagram" }]} />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);

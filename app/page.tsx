const styles = {
  page: {
    minHeight: "100vh",
    background: "#07111f",
    color: "#f4f8ff",
    fontFamily: "Arial, sans-serif",
  },
  nav: {
    maxWidth: "1120px",
    margin: "auto",
    padding: "28px 24px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap" as const,
    gap: "18px",
  },
  logo: {
    fontSize: "25px",
    fontWeight: 800,
    letterSpacing: "2px",
    color: "#ffffff",
  },
  links: {
    display: "flex",
    gap: "24px",
    flexWrap: "wrap" as const,
    fontSize: "14px",
  },
  hero: {
    maxWidth: "1120px",
    margin: "auto",
    padding: "105px 24px 90px",
    textAlign: "center" as const,
  },
  tag: {
    color: "#42d9ff",
    letterSpacing: "3px",
    fontSize: "12px",
    fontWeight: 700,
  },
  heading: {
    fontSize: "clamp(42px, 7vw, 76px)",
    lineHeight: 1.08,
    margin: "25px 0",
    fontWeight: 800,
  },
  highlight: {
    color: "#42cfff",
  },
  description: {
    maxWidth: "700px",
    margin: "auto",
    color: "#aabbd0",
    fontSize: "18px",
    lineHeight: 1.8,
  },
  button: {
    display: "inline-block",
    marginTop: "35px",
    padding: "16px 30px",
    borderRadius: "8px",
    background: "#168bd4",
    color: "#ffffff",
    textDecoration: "none",
    fontWeight: 700,
  },
  section: {
    maxWidth: "1120px",
    margin: "auto",
    padding: "45px 24px 100px",
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
    gap: "22px",
    marginTop: "35px",
  },
  card: {
    padding: "30px",
    border: "1px solid #20364d",
    borderRadius: "14px",
    background: "#0c1b2d",
  },
  cardTitle: {
    color: "#42cfff",
    fontSize: "23px",
    marginBottom: "12px",
  },
  cardText: {
    color: "#aabbd0",
    lineHeight: 1.7,
    fontSize: "15px",
  },
};

export default function Home() {
  return (
    <main style={styles.page}>
      <nav style={styles.nav}>
        <div style={styles.logo}>NEXT2U_ia<span style={{ color: "#42cfff" }}>.</span></div>
        <div style={styles.links}>
          <a href="#inicio" style={{ color: "#ffffff", textDecoration: "none" }}>Início</a>
          <a href="#nexus" style={{ color: "#ffffff", textDecoration: "none" }}>NEXUS</a>
          <a href="#atlas" style={{ color: "#ffffff", textDecoration: "none" }}>ATLAS</a>
          <a href="#sobre" style={{ color: "#ffffff", textDecoration: "none" }}>Sobre</a>
        </div>
      </nav>

      <section id="inicio" style={styles.hero}>
        <div style={styles.tag}>INTELIGÊNCIA ARTIFICIAL • AUTOMAÇÃO • INOVAÇÃO</div>
        <h1 style={styles.heading}>
          O futuro da inteligência começa <span style={styles.highlight}>aqui.</span>
        </h1>
        <p style={styles.description}>
          Conectamos inteligência artificial, agentes especializados e
          automação para transformar ideias em soluções, projetos e resultados.
        </p>
        <a href="#nexus" style={styles.button}>Conheça nossa plataforma</a>
      </section>

      <section id="nexus" style={styles.section}>
        <div style={styles.tag}>NOSSA TECNOLOGIA</div>
        <h2 style={{ fontSize: "36px", marginTop: "14px" }}>
          Inteligência trabalhando em conjunto.
        </h2>

        <div style={styles.cards}>
          <article style={styles.card}>
            <h3 style={styles.cardTitle}>NEXUS</h3>
            <p style={styles.cardText}>
              Uma plataforma multiagente que conecta diferentes inteligências
              artificiais para analisar desafios, executar tarefas e desenvolver
              soluções integradas.
            </p>
          </article>

          <article id="atlas" style={styles.card}>
            <h3 style={styles.cardTitle}>ATLAS</h3>
            <p style={styles.cardText}>
              O agente central de coordenação do ecossistema. Sua proposta é
              organizar tarefas, selecionar agentes especializados e consolidar
              resultados.
            </p>
          </article>

          <article style={styles.card}>
            <h3 style={styles.cardTitle}>ECOSSISTEMA</h3>
            <p style={styles.cardText}>
              Um ambiente preparado para conectar agentes, ferramentas,
              automações e projetos em uma arquitetura expansível.
            </p>
          </article>
        </div>
      </section>

      <section id="sobre" style={{ ...styles.section, textAlign: "center" }}>
        <div style={styles.tag}>NEXT2U_ia</div>
        <h2 style={{ fontSize: "32px", marginTop: "16px" }}>
          Tecnologia para ampliar possibilidades.
        </h2>
        <p style={{ ...styles.description, fontSize: "16px" }}>
          Estamos construindo uma nova forma de trabalhar com inteligência
          artificial: conectada, colaborativa e orientada a resultados.
        </p>
      </section>

      <footer style={{
        borderTop: "1px solid #20364d",
        padding: "28px 24px",
        textAlign: "center",
        color: "#8195ad",
        fontSize: "13px"
      }}>
        © {new Date().getFullYear()} NEXT2U_ia. Todos os direitos reservados.
      </footer>
    </main>
  );
}

import styles from "./style.module.css";
export default function index() {
  return (
    <div className={styles.container}>
      <div className={styles.resumo}>
        <h1>Resumo</h1>
        <div className={styles.text}>
          <p>Olá! Meu nome é Arllesson, sou estudante de  <span className={styles.highlight}>Análise e Desenvolvimento de Sistemas</span>, apaixonado por tecnologia, inovação e soluções que realmente fazem a diferença no dia a dia das pessoas.</p>

          <p>Desde que comecei na área, venho me dedicando a aprender e aplicar conhecimentos em  <span className={styles.highlight}>desenvolvimento web e backend</span>. Já trabalhei em projetos próprios como o Saldinho, um sistema de controle financeiro pessoal feito em Java, com funcionalidades como metas, receitas e despesas, além da integração com banco de dados usando JDBC e <span className={styles.highlight}>PostgreSQL.</span></p>

          <p>Atualmente, estou me aprofundando em tecnologias modernas como <span className={styles.highlight}>React, NestJS, Sequelize e TypeScript</span>. Também tenho interesse em dados e inteligência artificial, áreas que pretendo explorar com mais profundidade nos próximos meses. Acredito que a combinação entre software bem construído e análise inteligente de dados pode transformar realidades.</p>

          <p>Sou movido pela curiosidade e pela vontade de evoluir constantemente. Gosto de aprender fazendo, por isso estou sempre desenvolvendo projetos, estudando novas stacks, resolvendo bugs e buscando melhorar cada linha de código.</p>
          <p>Estou aberto a novas oportunidades e desafios que me permitam crescer profissionalmente e contribuir com soluções inovadoras. Vamos juntos transformar ideias em realidade!</p>      
        </div>
      </div>
      <div className={styles.hardskills}>
        <h1>Hard Skills</h1>
        <div className={styles.icons}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sequelize/sequelize-original.svg" />
        </div>
        <h1>Ambientes e Ferramentas</h1>
        <div className={styles.icons}>
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postman/postman-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" />
          <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/intellij/intellij-original.svg" />
        </div>
      </div>
    </div>
  )
}
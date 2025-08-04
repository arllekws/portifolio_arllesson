// import Slider from "react-slick";
import styles from "./style.module.css";

// const projetos = [
//   {
//     nome: "Saldinho",
//     descricao: "Sistema de controle financeiro pessoal feito em Java com JDBC e PostgreSQL.",
//     tecnologias: ["Java", "JDBC", "PostgreSQL"],
//     imagem: "/images/saldinho.png",
//     link: "https://github.com/seu-usuario/saldinho"
//   },
//   {
//     nome: "Portfólio",
//     descricao: "Meu site pessoal feito com React e animações com Framer Motion.",
//     tecnologias: ["React", "CSS", "Framer Motion"],
//     imagem: "/images/portfolio.png",
//     link: "https://arllesson.dev"
//   },
//   // Adicione mais projetos aqui
// ];

export default function ProjectsCarousel() {
  // const settings = {
  //   dots: true,
  //   infinite: true,
  //   speed: 500,
  //   slidesToShow: 1,
  //   slidesToScroll: 1
  // };

  return (
    <div className={styles.carouselContainer}>
      <h1 className={styles.title}>Projetos</h1>
      {/* <Slider {...settings}>
        {projetos.map((proj, index) => (
          <div key={index} className={styles.card}>
            <img src={proj.imagem} alt={proj.nome} />
            <h2>{proj.nome}</h2>
            <p>{proj.descricao}</p>
            <span>{proj.tecnologias.join(" • ")}</span>
            <br />
            <a href={proj.link} target="_blank" rel="noopener noreferrer">Ver no GitHub</a>
          </div>
        ))}
      </Slider> */}
    </div>
  );
}
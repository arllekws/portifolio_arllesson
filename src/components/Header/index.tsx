import { PiStarFourFill } from "react-icons/pi";
import styles from "./style.module.css";

export default function Header() {
  return (
    <div className={styles.container}>
        <div className={styles.content}>
            <PiStarFourFill />
            <h1>Arllesson Gomes</h1>
        </div>

        <div className={styles.links}>
           <nav>
            <a href="#inicio">Início</a>
            <a href="#sobre">Sobre</a>
            <a href="#projetos">Projetos</a>
            <a href="#skills">Habilidades</a>
            <a href="#contato">Contato</a>
           </nav>

        </div>
    </div>
  )
}
            

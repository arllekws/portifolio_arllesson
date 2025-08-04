import styles from "./style.module.css";
import { motion } from 'framer-motion';
import { FaChevronDown } from "react-icons/fa";
import { Typewriter } from 'react-simple-typewriter';

export default function Home() {
  return (
    <div className={styles.container}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.0 }}
      >
        <p className={styles.title}>Olá!</p>
        <p className={styles.description}>
          <Typewriter
            words={['Me chamo Arllesson e este é o meu portfólio!']}
            loop={false}
            cursor
            cursorStyle="|"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={10000}
          />
        </p>
      </motion.div>
      <div className={styles.scrollDown}>
        <FaChevronDown />
      </div>
    </div>
  );
}

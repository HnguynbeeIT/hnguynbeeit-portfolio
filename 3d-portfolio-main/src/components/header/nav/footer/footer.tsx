import styles from "./style.module.scss";
import { translate } from "../../anim";
import { motion } from "framer-motion";
import { config } from "@/data/config";

export default function Footer() {
  return (
    <div className={styles.footer}>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span>Ecosystem:</span> Hyper Next Generation (HNG)
        </motion.li>
      </ul>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span>Tech Division:</span> HNT — HnBee Technologies
        </motion.li>
      </ul>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <span>Media:</span> HNM (HnBeeStudio &amp; HnBeeRecordings)
        </motion.li>
      </ul>
      <ul>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <a
            href={config.social.hngPortal}
            target="_blank"
            rel="noopener noreferrer"
          >
            HNG Portal
          </a>
        </motion.li>
        <motion.li
          custom={[0.3, 0]}
          variants={translate}
          initial="initial"
          animate="enter"
          exit="exit"
        >
          <a
            href={config.social.hntHub}
            target="_blank"
            rel="noopener noreferrer"
          >
            HNT Hub
          </a>
        </motion.li>
      </ul>
    </div>
  );
}

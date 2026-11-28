import React from "react";
import styles from "./Home.module.scss";
import avatar from "./../../assets/images/avatar.webp";
import { ReactComponent as BackgroundSvg } from "./../../assets/images/hero-devices.svg";
import MainButton from "./../mainButton/MainButton";
import buttonStyles from "./../mainButton/MainButton.module.scss";
import Container from "../container/Container";
import { FaFileDownload } from "react-icons/fa";

export default function Home({ onContactClick }) {
  return (
    <section className={styles.main}>
      <Container className={styles.container}>
        <section className={styles.contentDiv}>
          <h1 className={styles.homeHeader}>
            HEY, I'M <br className={styles.headerBreak} />
            <span className={styles.name}>GOR HOVEYAN</span>
          </h1>
          <p className={styles.content}>
            A Front-End focused software engineer specializing in building{" "}
            Websites and Web Applications that leads to success of overall
            product.
          </p>
        </section>
        <div className={styles.avatarContainer} draggable={false}>
          <img
            className={styles.avatar}
            alt="avatar"
            src={avatar}
            draggable={false}
          />
        </div>
        <div className={styles.actions}>
          <MainButton onContactClick={onContactClick} />
          <div className={buttonStyles.main}>
            <a
              className={buttonStyles.btn}
              href={`${process.env.PUBLIC_URL}/CV_Gor_Hoveyan.pdf`}
              download="CV_Gor_Hoveyan.pdf"
            >
              <div>
                <FaFileDownload />
                Download CV
              </div>
            </a>
          </div>
        </div>
        <BackgroundSvg
          className={styles.background}
          alt="bg"
          src="https://mattfarley.ca/img/hero-devices.svg"
        />
      </Container>
    </section>
  );
}

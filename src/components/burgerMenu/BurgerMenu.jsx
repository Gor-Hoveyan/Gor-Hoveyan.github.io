import React, { useEffect, useState } from "react";
import styles from "./BurgerMenu.module.scss";
import { FaGithub, FaTelegramPlane, FaFileDownload } from "react-icons/fa";
import { ImLinkedin2 } from "react-icons/im";
import { IoClose } from "react-icons/io5";

const socials = [
  { href: "https://www.linkedin.com/in/gorhoveyan/", label: "LinkedIn", Icon: ImLinkedin2 },
  { href: "https://t.me/gorhoveyan", label: "Telegram", Icon: FaTelegramPlane },
  { href: "https://github.com/Gor-Hoveyan", label: "GitHub", Icon: FaGithub },
];

export default function BurgerMenu({
  onSkillsClick,
  onContactClick,
  onAboutClick,
  onWorksClick,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const links = [
    { label: "Home", onClick: scrollToTop },
    { label: "About", onClick: onAboutClick },
    { label: "Skills", onClick: onSkillsClick },
    { label: "My Works", onClick: onWorksClick },
    { label: "Contact Me", onClick: onContactClick },
  ];

  useEffect(() => {
    document.body.style.overflowY = isOpen ? "hidden" : "";
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const go = (onClick) => {
    setIsOpen(false);
    onClick();
  };

  return (
    <div className={`${styles.main} ${isOpen ? styles.isOpen : ""}`}>
      <header className={styles.bar}>
        <button
          className={styles.toggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <button className={styles.name} onClick={() => go(scrollToTop)}>
          Gor Hoveyan
        </button>
      </header>

      <div className={styles.backdrop} onClick={() => setIsOpen(false)} />

      <nav id="mobile-menu" className={styles.panel} aria-hidden={!isOpen}>
        <div className={styles.panelHeader}>
          <button
            className={styles.close}
            aria-label="Close menu"
            tabIndex={isOpen ? 0 : -1}
            onClick={() => setIsOpen(false)}
          >
            <IoClose />
          </button>
          <button
            className={styles.name}
            tabIndex={isOpen ? 0 : -1}
            onClick={() => go(scrollToTop)}
          >
            Gor Hoveyan
          </button>
        </div>
        <ul className={styles.list}>
          {links.map(({ label, onClick }, i) => (
            <li key={label} style={{ "--i": i }}>
              <button
                className={styles.link}
                tabIndex={isOpen ? 0 : -1}
                onClick={() => go(onClick)}
              >
                <span className={styles.index}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.footer} style={{ "--i": links.length }}>
          <a
            className={styles.cv}
            href={`${process.env.PUBLIC_URL}/CV_Gor_Hoveyan.pdf`}
            download="CV_Gor_Hoveyan.pdf"
            tabIndex={isOpen ? 0 : -1}
          >
            <FaFileDownload />
            Download CV
          </a>
          <div className={styles.socials}>
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                tabIndex={isOpen ? 0 : -1}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
}

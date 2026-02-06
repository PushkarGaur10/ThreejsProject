"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "../../styles/navbar.module.css";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { IoLocationSharp } from "react-icons/io5";
import Link from "next/link";
import gsap from "gsap";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navRef = useRef(null);
  const leftRef = useRef(null);
  const linkRefs = useRef([]);
  const textRefs = useRef([]);
  const rightRef = useRef(null);

  const tl = useRef(null);

  useEffect(() => {
    if (tl.current) return;

    tl.current = gsap.timeline({
      paused: true,
      defaults: { ease: "power3.out" },
    });

    tl.current.fromTo(
      navRef.current,
      { opacity: 0, y: "-100%" },
      { opacity: 1, y: 0, duration: 0.5 }
    );

    tl.current.fromTo(
      leftRef.current,
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 0.6 },
      "-=0.2"
    );

    tl.current.fromTo(
      linkRefs.current,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.3,
        stagger: 0.1,
        transformOrigin: "left",
      },
      "-=0.2"
    );

    tl.current.fromTo(
      textRefs.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
      },
      "-=0.25"
    );

    tl.current.fromTo(
      rightRef.current,
      { opacity: 0, y: 100 },
      { opacity: 1, y: 0, duration: 0.6 },
      "+=0.2"
    );
  }, []);

  useEffect(() => {
    if (!tl.current) return;
    menuOpen ? tl.current.play() : tl.current.reverse();
  }, [menuOpen]);

  return (
    <div className={styles.navbar}>
      <div className={styles.navbarleft}>Pushkar.dev</div>

      <div
        className={styles.navbarright}
        onClick={() => setMenuOpen((p) => !p)}
      >
        {menuOpen ? "Close" : "Menu"}
      </div>

      <div
        ref={navRef}
        className={styles.navcont}
        style={{ pointerEvents: menuOpen ? "auto" : "none" }}
      >
        <div ref={leftRef} className={styles.left}>
          {[
            "Top Section",
            "Projects",
            "Technical Skills",
            "Experience",
            "Contact",
          ].map((item, i) => (
            <div
              key={item}
              className={i === 4 ? styles.link1 : styles.link}
              ref={(el) => (linkRefs.current[i] = el)}
            >
              <div
                className={styles.right}
                ref={(el) => (textRefs.current[i] = el)}
              >
                {item}
              </div>
            </div>
          ))}
        </div>

        <div ref={rightRef} className={styles.right}>
          <div>
            <div className={styles.topic}>Mail:</div>
            <div className={styles.text}>
              pushkarsharma2699@gmail.com
            </div>
          </div>

          <div>
            <div className={styles.topic}>Links:</div>
            <div className={styles.icons}>
              <Link href="https://www.instagram.com/pushkar_2601">
                <FaInstagram className={styles.icon} />
              </Link>
              <Link href="https://www.linkedin.com/in/pushkargaur10/">
                <FaLinkedin className={styles.icon} />
              </Link>
              <Link href="https://github.com/PushkarGaur10">
                <FaGithub className={styles.icon} />
              </Link>
            </div>
          </div>

          <div className={styles.text1}>
            <IoLocationSharp className={styles.icon} /> Delhi, India
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;

"use client";

import React, { useLayoutEffect, useRef } from "react";
import styles from "../../styles/TextShredding.module.css";
import gsap from "gsap";

const TextShredding = ({ loading }) => {
  const headingRef = useRef(null);
  const textRef = useRef(null);
  const tl = useRef(null);

  useLayoutEffect(() => {
    gsap.set([headingRef.current, textRef.current], {
      opacity: 0,
      y: 50,
    });

    tl.current = gsap.timeline({
      paused: true,
      defaults: { ease: "power3.out" },
    });

    tl.current
      .to(headingRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
      }, 3)
      .to(
        textRef.current,
        {
          opacity: 1,
          y: 0,
          duration: 1,
        },
        3.15
      );

    return () => {
      tl.current?.kill();
    };
  }, []);

  useLayoutEffect(() => {
    if (!tl.current) return;

    loading ? tl.current.play() : tl.current.reverse();
  }, [loading]);

  return (
    <div className={styles.shreddingContainer}>
      <h1 className={styles.shreddingText}>
        <div className={styles.overflow}>
          <div ref={headingRef} className={styles.heading}>
            Transform ideas into interactive designs
          </div>
        </div>

        <div className={styles.overflow1}>
          <div ref={textRef} className={styles.text}>
            Blending code with creativity to build seamless user experiences
          </div>
        </div>
      </h1>
    </div>
  );
};

export default TextShredding;

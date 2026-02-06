"use client";

import React, { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { BsInfoCircle } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import Image from "next/image";
import gsap from "gsap";
import styles from "../../styles/Three/slider.module.css";

const SliderContent = (props) => {
  const cardRef = useRef(null);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    gsap.to(cardRef.current, {
      rotateY: flipped ? 180 : 0,
      duration: 0.6,
      ease: "none",
    });
  }, [flipped]);

  return (
    <div className={styles.sliderContent} style={{ perspective: 1000 }}>
      <div
        ref={cardRef}
        className={styles.card}
        style={{
          transformStyle: "preserve-3d",
          position: "relative",
          width: "100%",
          height: "100%",
        }}
      >
        <div
          className={styles.cardFace}
          style={{ backfaceVisibility: "hidden" }}
        >
          <Image
            className={styles.images}
            src={props.img}
            width={400}
            height={500}
            alt=""
          />
          <div className={styles.icons}>
            <BsInfoCircle onClick={() => setFlipped(true)} />
          </div>
        </div>

<div
  className={styles.cardFace}
  style={{
    transform: "rotateY(180deg)",
    backfaceVisibility: "hidden",
    position: "absolute",
    inset: 0,
  }}
>
  <div className={styles.infoContent}>
    <h2 className={styles.projectTitle}>{props.title}</h2>

    <div className={styles.techGrid}>
      {props.technologies?.map((tech, i) => (
        <span key={i} className={styles.techItem}>
          {tech}
        </span>
      ))}
    </div>

    {props.link && (
      <a
        href={props.link}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.projectLink}
      >
        Visit Project →
      </a>
    )}
  </div>

  <div className={styles.icons}>
    <RxCross2 onClick={() => setFlipped(false)} />
  </div>
</div>

      </div>
    </div>
  );
};

export default function Carousel({ data, activeSlide: initial = 0 }) {
  const [activeSlide, setActiveSlide] = useState(initial);
  const slideRefs = useRef([]);
  const reflectionRefs = useRef([]);

  const total = data.length;

  const next = () => {
    setActiveSlide((p) => Math.min(p + 1, total - 1));
  };

  const prev = () => {
    setActiveSlide((p) => Math.max(p - 1, 0));
  };

  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      const offset = i - activeSlide;

      let config = {
        opacity: 0,
        x: offset < 0 ? -480 : 480,
        z: -600,
        rotateY: offset < 0 ? 35 : -35,
        zIndex: 7,
      };

      if (offset === 0) {
        config = { opacity: 1, x: 0, z: 0, rotateY: 0, zIndex: 10 };
      } else if (offset === -1) {
        config = { opacity: 1, x: -240, z: -400, rotateY: 35, zIndex: 9 };
      } else if (offset === 1) {
        config = { opacity: 1, x: 240, z: -400, rotateY: -35, zIndex: 9 };
      } else if (offset === -2) {
        config = { opacity: 1, x: -480, z: -500, rotateY: 35, zIndex: 8 };
      } else if (offset === 2) {
        config = { opacity: 1, x: 480, z: -500, rotateY: -35, zIndex: 8 };
      }

      gsap.to(el, {
        ...config,
        duration: 0.6,
        ease: "none",
      });

      if (reflectionRefs.current[i]) {
        gsap.to(reflectionRefs.current[i], {
          ...config,
          opacity: config.opacity * 0.5,
          duration: 0.6,
          ease: "none",
        });
      }
    });
  }, [activeSlide, data.length]);

  return (
    <div className={styles.bigC}>
      <video className={styles.backgroundVideo} autoPlay loop muted playsInline>
        <source src="/Projects/vid1.mp4" type="video/mp4" />
      </video>

      <div className={styles.topic}>Projects</div>
      <div className={styles.topicReflection}>Projects</div>

      <div className={styles.slideC}>
        {data.map((item, i) => (
          <React.Fragment key={item.id}>
            <div
              className={styles.slide}
              ref={(el) => (slideRefs.current[i] = el)}
              style={{ boxShadow: `0 5px 20px ${item.bgColor}30` }}
            >
              <SliderContent {...item} />
            </div>

            <div
              className={styles.reflection}
              ref={(el) => (reflectionRefs.current[i] = el)}
              style={{
                background: `linear-gradient(to bottom, ${item.bgColor}40, transparent)`,
              }}
            />
          </React.Fragment>
        ))}
      </div>

      <div className={styles.btns}>
        <FaChevronLeft className={styles.btn1} onClick={prev} />
        <FaChevronRight className={styles.btn2} onClick={next} />
      </div>
    </div>
  );
}

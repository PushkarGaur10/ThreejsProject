"use client";

import React, { useLayoutEffect, useRef } from "react";
import styles from "@/styles/StickySlider.module.css";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  { id: 1, content: "HTML", url: "/skills/html1.png" },
  { id: 2, content: "CSS", url: "/skills/css.png" },
  { id: 3, content: "Javascript", url: "/skills/javascript.png" },
  { id: 4, content: "React Js", url: "/skills/reactjs.png" },
  { id: 5, content: "Next Js", url: "/skills/3.jpg" },
  { id: 6, content: "Node Js", url: "/skills/nodejs.png" },
  { id: 7, content: "Express Js", url: "/skills/4.jpg" },
  { id: 8, content: "MongoDB", url: "/skills/mongodb.png" },
  { id: 9, content: "Tailwind CSS", url: "/skills/tailwind.png" },
  { id: 10, content: "TypeScript", url: "/skills/typescript.png" },
  { id: 11, content: "Redux", url: "/skills/redux.png" },
  { id: 12, content: "Git", url: "/skills/git.png" },
  { id: 13, content: "Docker", url: "/skills/docker.png" },
  { id: 14, content: "Figma", url: "/skills/figma.png" },
  { id: 15, content: "Three Js", url: "/skills/threejs.svg" },
];

const slideWidth = 300;
const gap = 20;
const totalTranslate = (slides.length - 1) * (slideWidth + gap);

const StickySlider = () => {
  const wrapperRef = useRef(null);
  const sliderRef = useRef(null);
  const topicRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(sliderRef.current, {
        x: -totalTranslate,
        ease: "none",
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      gsap.fromTo(
        topicRef.current,
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: wrapperRef.current,
            start: "top 70%",
            end: "bottom 30%",
            scrub: true,
          },
        }
      );
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className={styles.wrapper} ref={wrapperRef}>
      <div ref={topicRef} className={styles.topic}>
        Technical Skills
      </div>

      <div className={styles.sticky}>
        <div ref={sliderRef} className={styles.slider}>
          {slides.map((slide) => (
            <div key={slide.id} className={styles.slide}>
              <div className={styles.flexhead}>
                <Image
                  src={slide.url}
                  className={styles.img}
                  height={100}
                  width={100}
                  alt="img"
                />
                <div>{slide.content}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StickySlider;

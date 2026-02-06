"use client";

import React, { useLayoutEffect, useRef } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";
import Image from "next/image";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import styles from "@/styles/Experience.module.css";

gsap.registerPlugin(ScrollTrigger);

export const experiences = [
  {
    id: 1,
    title: "Full Stack Developer",
    company_name: "Upskilledu Solutions",
    icon: "/Projects/U.png",
    iconBg: "#131313",
    date: "Mar 2024 - present",
    points: [
      "Worked with ReactJs, NextJs, NodeJs, MongoDB, TailwindCSS, JWT, Redux Toolkit, BCrypt, ExpressJS.",
      "Led a team of developers in redesign projects improving UX.",
      "Improved application responsiveness by 50% via refactoring.",
    ],
  },
  {
    id: 2,
    title: "Front End Developer",
    company_name: "Hyperglot Review",
    icon: "/Projects/H.jpg",
    iconBg: "#131313",
    date: "Mar 2023 - Mar 2024",
    points: [
      "Worked with React, NextJs, Redux, Strapi, PostgreSQL, Framer Motion.",
      "Improved development efficiency by 200% via Next.js adoption.",
    ],
  },
  {
    id: 3,
    title: "Web Developer",
    company_name: "Hyperglot Review",
    icon: "/Projects/H.jpg",
    iconBg: "#131313",
    date: "Dec 2022 - Mar 2023",
    points: [
      "Worked with HTML, CSS, Bootstrap, JavaScript, jQuery, APIs.",
      "Reduced page load time by 30% using optimization techniques.",
    ],
  },
];

const ExperienceCard = ({ experience }) => {
  const cardRef = useRef(null);

  useLayoutEffect(() => {
    const el = cardRef.current;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => ScrollTrigger.getAll().forEach(t => t.kill());
  }, []);

  return (
    <VerticalTimelineElement
      ref={cardRef}
      contentStyle={{ background: "#131313", color: "#fff" }}
      contentArrowStyle={{ borderRightColor: "#e0e0e0" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className={styles.imgcont}>
          <Image
            src={experience.icon}
            alt={experience.company_name}
            width={60}
            height={60}
            className={styles.img}
          />
        </div>
      }
    >
      <h3 className={styles.title}>{experience.title}</h3>
      <p className={styles.company}>{experience.company_name}</p>

      <ul className={styles.pointsList}>
        {experience.points.map((point, i) => (
          <li key={i} className={styles.point}>
            {point}
          </li>
        ))}
      </ul>
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  const headingRef = useRef(null);

useLayoutEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      headingRef.current.querySelectorAll("p, h2"),
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
        },
      }
    );
  });

  return () => ctx.revert();
}, []);


  return (
    <>
      <div ref={headingRef} className={styles.textContainer}>
        <p className={styles.sectionSubText}>What I have done so far</p>
        <h2 className={styles.sectionHeadText}>Work Experience.</h2>
      </div>

      <div className={styles.container}>
        <VerticalTimeline>
          {experiences.map((exp) => (
            <ExperienceCard key={exp.id} experience={exp} />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default Experience;

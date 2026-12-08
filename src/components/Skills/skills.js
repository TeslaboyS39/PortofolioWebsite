import React from "react";
import "./skills.css";
// TODO: draft kategori skill — belum dikonfirmasi user.
import Reveal from "../Reveal/Reveal";

// Line icons drawn inline so they inherit the accent color and stay crisp at any size.
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const FullStackIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 8h18" />
    <path d="M10 12l-2 2 2 2M14 12l2 2-2 2" />
  </svg>
);

const SystemsIcon = () => (
  <svg {...iconProps}>
    <rect x="9" y="3" width="6" height="4" rx="1" />
    <rect x="3" y="17" width="6" height="4" rx="1" />
    <rect x="15" y="17" width="6" height="4" rx="1" />
    <path d="M12 7v5M6 17v-3h12v3" />
  </svg>
);

const HardwareIcon = () => (
  <svg {...iconProps}>
    <rect x="7" y="7" width="10" height="10" rx="1.5" />
    <rect x="10" y="10" width="4" height="4" />
    <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />
  </svg>
);

const skillBars = [
  {
    Icon: FullStackIcon,
    alt: "Full-Stack Development",
    title: "Full-Stack Development",
    text: "Building end-to-end web applications across front-end and back-end technologies.",
  },
  {
    Icon: SystemsIcon,
    alt: "Systems Analysis & Design",
    title: "Systems Analysis & Design",
    text: "Gathering requirements and designing system architecture that spans both hardware and software.",
  },
  {
    Icon: HardwareIcon,
    alt: "Hardware-Software Integration",
    title: "Hardware-Software Integration",
    text: "Coordinating integration between hardware infrastructure and software systems, such as warehouse and fleet management systems.",
  },
];

const Skills = () => {
  return (
    <div>
      <section id="skills">
        <Reveal as="span" className="skillTitle">
          What I do
        </Reveal>
        <Reveal as="span" className="skillDesc" delay={0.1}>
          I'm a full-stack developer turned systems analyst, passionate about
          technology across software, systems design, and hardware-integrated
          solutions.
        </Reveal>
        <div className="skillBars">
          {skillBars.map((skill, i) => (
            <Reveal
              key={skill.title}
              className="skillBar"
              delay={0.15 + i * 0.12}
            >
              <span className="skillBarImg">
                <skill.Icon />
              </span>
              <div className="skillBarText">
                <h2>{skill.title}</h2>
                <p>{skill.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skills;

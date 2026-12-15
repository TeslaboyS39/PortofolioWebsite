import React, { useEffect, useRef, useState } from "react";
import "./contact.css";
import LinkedinIcon from "../../assets/linkedinIcon.png";
import GithubIcon from "../../assets/githubIcon.png";
import emailjs from "@emailjs/browser";
import Swal from "sweetalert";
import Reveal from "../Reveal/Reveal";
import skillsData from "../../data/skills.json";

// Resolves an icon filename (as stored in src/data/skills.json) to its
// webpack-processed URL. Picks up any file present in src/assets/skills at
// build time, including ones added later by the CMS tool (see /cms/index.html).
const skillAssetImages = require.context("../../assets/skills", false, /\.(webp|png|jpe?g)$/);
const resolveSkillImage = (filename) => skillAssetImages(`./${filename}`);

const skillIcons = skillsData.map((item) => ({
  ...item,
  img: resolveSkillImage(item.img),
}));

const CONTACT_EMAIL = "fatahillah.2239@gmail.com";

const Contact = () => {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    emailjs
      .sendForm(
        process.env.REACT_APP_EMAILJS_SERVICE_ID,
        process.env.REACT_APP_EMAILJS_TEMPLATE_ID,
        form.current,
        process.env.REACT_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        (result) => {
          console.log(result.text);
          e.target.reset();
          Swal({
            title: "Success!",
            text: "Email sent!",
            icon: "success",
            button: "OK",
          });
        },
        (error) => {
          console.log(error.text);
          Swal({
            title: "Message not sent",
            text: `Something went wrong. Please email me directly at ${CONTACT_EMAIL}.`,
            icon: "error",
            button: "OK",
          });
        }
      )
      .finally(() => setSending(false));
  };

  const marqueeIcons = reducedMotion ? skillIcons : [...skillIcons, ...skillIcons];

  return (
    <section id="contactPage">
      <div id="mySkills">
        <Reveal as="h1" className="contactPageTitle">
          My Skills
        </Reveal>
        <Reveal as="p" className="clientsDesc" delay={0.1}>
          The languages, frameworks, and tools I've worked with across web,
          mobile, data, and hardware projects.
        </Reveal>
        <Reveal className="marqueeViewport" delay={0.2}>
          <div className={`marqueeTrack ${reducedMotion ? "marqueeStatic" : ""}`}>
            {marqueeIcons.map((skill, i) => (
              <div className="clientImgContainer" key={`${skill.alt}-${i}`}>
                <img src={skill.img} alt={skill.alt} className="clientImg" />
                <div className="overlay">{skill.alt}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
      <div id="contact">
        <Reveal as="h1" className="contactPageTitle">
          Contact Me
        </Reveal>
        <Reveal as="span" className="contactDesc" delay={0.1}>
          Have a project or role in mind? Send a message below, or email me
          directly at{" "}
          <a className="contactEmail" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </Reveal>
        <Reveal delay={0.2}>
        <form className="contactForm" ref={form} onSubmit={sendEmail}>
          <label className="formField">
            <span className="formLabel">Name or company</span>
            <input
              type="text"
              className="formInput"
              placeholder="Jane Doe / Acme Corp"
              name="from_name"
              autoComplete="name"
              required
            />
          </label>
          <label className="formField">
            <span className="formLabel">Email</span>
            <input
              type="email"
              className="formInput"
              placeholder="you@example.com"
              name="from_email"
              autoComplete="email"
              required
            />
          </label>
          <label className="formField">
            <span className="formLabel">Message</span>
            <textarea
              className="formInput"
              name="message"
              rows="5"
              placeholder="Tell me a bit about your project or role"
              required
            />
          </label>
          <button type="submit" className="submitBtn" disabled={sending}>
            {sending ? "Sending..." : "Send Message"}
          </button>
          <div className="links">
            <a href="https://www.linkedin.com/in/fatahillah-8a8664170/?originalSubdomain=id" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <img src={LinkedinIcon} alt="Linkedin" className="link" />
            </a>
            <a href="https://github.com/TeslaboyS39" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <img src={GithubIcon} alt="Github" className="link" />
            </a>
          </div>
        </form>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;

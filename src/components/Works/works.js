import React, { useRef, useState } from "react";
import "./works.css";
import Reveal from "../Reveal/Reveal";
import ProjectModal from "./ProjectModal";
import portfolioData from "../../data/portfolio.json";

// Resolves an image filename (as stored in src/data/portfolio.json) to its
// webpack-processed URL. Picks up any file present in src/assets at build
// time, including ones added later by the CMS tool (see /cms/index.html).
const assetImages = require.context("../../assets/portfolio", false, /\.(webp|png|jpe?g)$/);
const resolveImage = (filename) => assetImages(`./${filename}`);

const portfolioItems = portfolioData.map((item) => ({
  ...item,
  img: resolveImage(item.img),
}));

const Works = () => {
  const scrollerRef = useRef(null);
  const [selectedItem, setSelectedItem] = useState(null);

  const scrollByPage = (direction) => {
    const node = scrollerRef.current;
    if (!node) return;

    if (direction > 0) {
      const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 1;
      if (atEnd) {
        node.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }
    }

    if (direction < 0) {
      const atStart = node.scrollLeft <= 1;
      if (atStart) {
        node.scrollTo({ left: node.scrollWidth, behavior: "smooth" });
        return;
      }
    }

    node.scrollBy({ left: direction * node.clientWidth, behavior: "smooth" });
  };

  return (
    <section id="works">
      <Reveal as="h2" className="worksTitle">
        My Portfolio
      </Reveal>
      <Reveal as="span" className="worksDesc" delay={0.1}>
        From my early web apps to data tools for mining, fleet, and warehouse
        operations, plus a bit of hardware along the way. Each one taught me
        something new. Pick a card to see what it does and how it's built.
      </Reveal>
      <div className="worksCarousel">
        <button
          type="button"
          className="carouselArrow carouselArrowLeft"
          onClick={() => scrollByPage(-1)}
          aria-label="Scroll portfolio left"
        >
          &#8249;
        </button>
        <div className="worksImgs" ref={scrollerRef}>
          {portfolioItems.map((item, i) => (
            <Reveal
              key={item.name}
              as="button"
              type="button"
              className="worksCard"
              delay={0.15 + i * 0.08}
              onClick={() => setSelectedItem(item)}
              aria-label={`View details for ${item.name}`}
            >
              <img
                src={item.img}
                alt={`Screenshot of the ${item.name} project`}
                className="worksImg"
                loading="lazy"
              />
              <span className="worksCardLabel" aria-hidden="true">
                <span className="worksCardName">{item.name}</span>
                {item.tags?.length > 0 && (
                  <span className="worksCardTags">{item.tags.join(" · ")}</span>
                )}
                <span className="worksCardHint">View details &rarr;</span>
              </span>
            </Reveal>
          ))}
        </div>
        <button
          type="button"
          className="carouselArrow carouselArrowRight"
          onClick={() => scrollByPage(1)}
          aria-label="Scroll portfolio right"
        >
          &#8250;
        </button>
      </div>
      <Reveal
        as="a"
        className="workBtn"
        href="https://github.com/TeslaboyS39?tab=repositories"
        target="_blank"
        rel="noopener noreferrer"
      >
        See More
      </Reveal>

      {selectedItem && (
        <ProjectModal item={selectedItem} onClose={() => setSelectedItem(null)} />
      )}
    </section>
  );
};

export default Works;

import { useEffect } from "react";
import "./projectModal.css";

const ProjectModal = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modalOverlay" onClick={onClose}>
      <div
        className="modalContent"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modalHeader">
          <h3 className="modalTitle" id="modalTitle">{item.name}</h3>
          <button className="modalClose" onClick={onClose} aria-label="Close">
            &times;
          </button>
        </div>
        <div className="modalBody">
          <img
            src={item.img}
            alt={`Screenshot of the ${item.name} project`}
            className="modalImg"
          />
          {item.tags?.length > 0 && (
            <ul className="modalTags" aria-label="Tech stack">
              {item.tags.map((tag) => (
                <li key={tag} className="modalTag">
                  {tag}
                </li>
              ))}
            </ul>
          )}
          <p className="modalDesc">{item.description}</p>
          <div className="modalLinks">
            {item.demo && (
              <a
                className="modalLink"
                href={item.demo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo ↗
              </a>
            )}
            {item.url ? (
              <a
                className={item.demo ? "modalLink modalLinkSecondary" : "modalLink"}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                View on GitHub ↗
              </a>
            ) : (
              <span className="modalPrivate">Private repository</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectModal;

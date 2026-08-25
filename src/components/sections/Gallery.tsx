import { useState } from "react";

const galleryItems = [
  {
    number: "01",
    title: "THE MOUNTAINS",
    Category: "PERSONAL",
    image: `${import.meta.env.BASE_URL}images/gallery/gallery-01.jpg`,
  },
  {
    number: "02",
    title: "WORKING TOGETHER",
    category: "PROFESSIONAL",
    image: `${import.meta.env.BASE_URL}images/gallery/gallery-02.jpg`,
  },
  {
    number: "03",
    title: "PEOPLE AROUND ME",
    category: "LIFE",
    image: `${import.meta.env.BASE_URL}images/gallery/gallery-03.jpg`
  },
  {
    number: "04",
    title: "PLACES THAT STAYS",
    category: "JOURNEY",
    image: `${import.meta.env.BASE_URL}images/gallery/gallery-04.jpg`,
  },
];

export default function Gallery() {
  const [active, setActive] = useState(0);

  const item = galleryItems[active];

  return (
    <section
      id="gallery"
      className="gallery-section"
      aria-labelledby="gallery-title"
    >
      <div className="gallery-inner">
        <div className="section-kicker">
          <span>07</span>
          <span>GALLERY</span>
        </div>

        <div className="gallery-heading">
          <div>
            <p className="gallery-eyebrow">
              VISUAL JOURNAL
            </p>

            <h2 id="gallery-title">
              A little
              <br />
              <em>outside the résumé.</em>
            </h2>
          </div>

          <p>
            A collection of moments that add another
            dimension to the person behind the work.
          </p>
        </div>

        <div className="gallery-stage">
          <div className="gallery-image-wrap">
            <img
              src={item.image}
              alt={item.title}
              className="gallery-image"
            />

            <div className="gallery-image-overlay" />

            <div className="gallery-image-label">
              {item.number}
            </div>
          </div>

          <div className="gallery-info">
            <span>{item.category}</span>

            <h3>{item.title}</h3>

            <p>
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(galleryItems.length).padStart(
                2,
                "0",
              )}
            </p>
          </div>
        </div>

        <div
          className="gallery-controls"
          aria-label="Gallery navigation"
        >
          {galleryItems.map((galleryItem, index) => (
            <button
              key={galleryItem.number}
              type="button"
              className={
                active === index
                  ? "gallery-control active"
                  : "gallery-control"
              }
              onClick={() => setActive(index)}
            >
              <span>{galleryItem.number}</span>

              <strong>{galleryItem.title}</strong>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
import React from "react";

const videoItems = [
  {
    title: "Peacock Salon",
    thumbnail: "/thumbnails/thumb1.jpg",
  },
  {
    title: "Pest Control",
    thumbnail: "/thumbnails/thumb2.jpg",
  },
  {
    title: "ISC",
    thumbnail: "/thumbnails/thumb3.jpg",
  },
  {
    title: "Dr Thakur Pediatric",
    thumbnail: "/thumbnails/thumk4.jpg",
  },
  {
    title: "Dr Pediatric",
    thumbnail: "/thumbnails/thumb5.jpg",
  },
];

const logos = [
  "/logos/logo1.png",
  "/logos/logo2.png",
  "/logos/logo3.png",
  "/logos/logo4.png",
  "/logos/logo5.png",
  "/logos/logo6.png",
];

export default function InfiniteScroller() {
  const duplicatedVideos = [...videoItems, ...videoItems];
  const duplicatedLogos = [...logos, ...logos];

  return (
    <section>

      {/* ================= VIDEO SCROLLER ================= */}
      <div className="video-section">
        <h2 className="section-title">
          Voices of Real Business Owners
        </h2>

        <div className="scroller">
          <div className="scroller-track slow">
            {duplicatedVideos.map((item, index) => (
              <div className="video-card" key={index}>
                <img src={item.thumbnail} alt={item.title} />
                <div className="overlay">
                  <h4>{item.title}</h4>
                  <div className="play-button">▶</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= LOGO SCROLLER ================= */}
      <div className="logo-section">
        <h3 className="logo-title">
          Trusted by Business Owners from Various Industries
        </h3>

        <div className="logo-scroller">
          <div className="logo-track fast">
            {duplicatedLogos.map((logo, index) => (
              <div className="logo-card" key={index}>
                <img src={logo} alt="brand logo" />
              </div>
            ))}
          </div>
        </div>
      </div>

    </section>
  );
}
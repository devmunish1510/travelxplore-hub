import "./about.css";

const KEY_PLAYERS = [
  {
    title: "Travelers",
    description:
      "Explorers seeking authentic destinations, real experiences, and reliable travel information.",
  },
  {
    title: "Content Creators",
    description:
      "Travel bloggers and video creators who share firsthand stories, guides, and insights.",
  },
  {
    title: "Destination Partners",
    description:
      "Verified travel operators and destination providers offering curated packages and services.",
  },
  {
    title: "Technology Platform",
    description:
      "A scalable, secure platform designed to deliver fast, reliable, and personalized experiences.",
  },
  {
    title: "Community & Trust",
    description:
      "A growing ecosystem built on transparency, reviews, and genuine traveler feedback.",
  },
];

export default function AboutPage() {
  return (
    <section className="about-page">
      {/* WHO WE ARE */}
      <div className="about-section">
        <h1>Who We Are</h1>
        <p>
          Travel Explorer Hub is a destination-focused travel platform designed
          to bring travelers, creators, and travel partners together in one
          unified experience.
        </p>
      </div>

      {/* MISSION */}
      <div className="about-section">
        <h2>Our Mission</h2>
        <p>
          To simplify travel discovery by combining curated destinations,
          authentic content, and trusted partnerships into a single platform.
        </p>
      </div>

      {/* KEY PLAYERS */}
      <div className="about-section">
        <h2>The Key Players</h2>

        <div className="key-players-grid">
          {KEY_PLAYERS.map((item) => (
            <div key={item.title} className="key-player-card">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

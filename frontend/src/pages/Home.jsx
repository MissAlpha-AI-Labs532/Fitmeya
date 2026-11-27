import { Link } from "react-router-dom";

const features = [
  {
    number: "01",
    title: "Find your rhythm",
    description:
      "A little movement can make a meaningful difference. Begin with a pace that feels right for you.",
  },
  {
    number: "02",
    title: "Make it your own",
    description:
      "Wellbeing is personal. Fitmeya is being shaped around flexible, approachable ways to feel good.",
  },
  {
    number: "03",
    title: "Celebrate the small wins",
    description:
      "Every step counts. Focus on the habits and moments that help you keep showing up.",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              A fresh take on feeling good
            </span>
            <h1>
              Your kind of
              <br />
              <span>strong.</span> Your kind
              <br />
              of fit.
            </h1>
            <p className="hero-description">
              Fitness should fit into your life, not the other way around.
              Discover a more thoughtful way to move, grow, and feel like you.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/about">
                Get to know us <span aria-hidden="true">&rarr;</span>
              </Link>
              <Link className="text-link" to="/contact">
                Say hello
              </Link>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon" aria-hidden="true">
                +
              </span>
              <span>Small steps. Your own pace. A little more you.</span>
            </div>
          </div>

          <div
            className="hero-art"
            role="img"
            aria-label="An abstract illustration of movement"
          >
            <div className="art-sun" />
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="art-figure">
              <span className="figure-head" />
              <span className="figure-body" />
              <span className="figure-arm figure-arm-left" />
              <span className="figure-arm figure-arm-right" />
              <span className="figure-leg figure-leg-left" />
              <span className="figure-leg figure-leg-right" />
            </div>
            <div className="art-caption">
              <span className="caption-dot" />
              <span>
                <strong>Move with intention</strong>
                <small>Make space for you</small>
              </span>
            </div>
            <span className="art-spark art-spark-one" aria-hidden="true">
              +
            </span>
            <span className="art-spark art-spark-two" aria-hidden="true">
              +
            </span>
          </div>
        </div>
        <div className="hero-bottom-line" />
      </section>

      <section className="intro-section section-space">
        <div className="container intro-layout">
          <p className="eyebrow section-eyebrow">A little about Fitmeya</p>
          <div className="intro-copy">
            <h2>
              Wellness isn&apos;t one-size-fits-all.
              <span> Your journey shouldn&apos;t be either.</span>
            </h2>
            <p>
              Fitmeya is being built around a simple idea: feeling better starts
              with finding what works for you. We&apos;re creating a welcoming
              space for movement, healthier habits, and progress on your terms.
            </p>
            <Link className="text-link text-link-dark" to="/about">
              More about Fitmeya <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="features-section section-space">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow section-eyebrow">The Fitmeya feeling</p>
              <h2>A healthier rhythm, made personal.</h2>
            </div>
            <p>
              No pressure to be perfect. Just thoughtful ways to make wellbeing
              part of your everyday.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <span className="feature-icon" aria-hidden="true">
                  {feature.number === "01" ? ">" : feature.number === "02" ? "*" : "o"}
                </span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta-section">
        <div className="container home-cta">
          <div>
            <p className="eyebrow">Your next chapter can start small</p>
            <h2>Let&apos;s make feeling good feel good.</h2>
          </div>
          <Link className="button button-light" to="/contact">
            Get in touch <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}

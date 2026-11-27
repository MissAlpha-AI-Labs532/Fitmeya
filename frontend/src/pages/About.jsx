import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <section className="page-hero about-hero">
        <div className="container page-hero-content">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            A little more about us
          </p>
          <h1>
            Good health looks
            <br />
            <span>different on everyone.</span>
          </h1>
          <p className="page-hero-description">
            Fitmeya is a fitness and wellbeing platform in the making, built
            around a more human idea of progress: your goals, your pace, your
            version of feeling good.
          </p>
        </div>
        <div className="about-hero-mark" aria-hidden="true">
          <span>f</span>
        </div>
      </section>

      <section className="about-story section-space">
        <div className="container story-layout">
          <div className="story-aside">
            <span className="story-index">01 / OUR APPROACH</span>
            <span className="story-vertical-line" />
            <span className="story-aside-note">Made for real life</span>
          </div>
          <div className="story-content">
            <h2>
              Less pressure.
              <br />
              <span>More possibility.</span>
            </h2>
            <p>
              We believe movement can be joyful, healthy habits can be
              sustainable, and there is no single right way to make progress.
              Fitmeya is being created to make fitness feel more welcoming and
              easier to make your own.
            </p>
            <p>
              We&apos;re at the beginning of the journey. Our platform will
              continue to take shape around useful guidance, thoughtful design,
              and the needs of the people it serves.
            </p>
          </div>
        </div>
      </section>

      <section className="mission-section section-space">
        <div className="container mission-grid">
          <article className="mission-card mission-card-dark">
            <span className="mission-label">Our mission</span>
            <span className="mission-symbol" aria-hidden="true">
              +
            </span>
            <h2>
              Make wellbeing
              <br />
              feel within reach.
            </h2>
            <p>
              To create an approachable space that helps people find more
              movement, confidence, and balance in everyday life.
            </p>
          </article>
          <article className="mission-card mission-card-accent">
            <span className="mission-label">Our vision</span>
            <span className="mission-symbol" aria-hidden="true">
              <span />
            </span>
            <h2>
              A healthier world,
              <br />
              one personal path at a time.
            </h2>
            <p>
              A future where fitness is welcoming, flexible, and shaped around
              the person - not a one-size-fits-all ideal.
            </p>
          </article>
        </div>
      </section>

      <section className="about-cta section-space">
        <div className="container about-cta-content">
          <p className="eyebrow section-eyebrow">We&apos;re just getting started</p>
          <h2>Have a thought, a question, or a hello?</h2>
          <Link className="text-link text-link-dark" to="/contact">
            We&apos;d love to hear from you <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </section>
    </>
  );
}

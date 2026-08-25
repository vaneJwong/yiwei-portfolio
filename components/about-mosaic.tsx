"use client";

type PhotoMoment = {
  title: string;
  note: string;
  size: string;
  src?: string;
  textOnly?: boolean;
};

const moments: PhotoMoment[] = [
  {
    title: "Sunlight and Color",
    note: "A brighter, polished side of me outside the analytics world.",
    src: "/about/tropical-portrait.jpg",
    size: "about-card-tall",
  },
  {
    title: "Playfulness",
    note: "I like keeping things light, curious, and a little unexpected.",
    src: "/about/dinosaur-mirror.jpg",
    size: "about-card-medium",
  },
  {
    title: "Ocean Days",
    note: "Travel, small rituals, and moments that feel calm and alive.",
    src: "/about/dog-beach.jpg",
    size: "about-card-medium",
  },
  {
    title: "Perspective",
    note: "The same reason I like wide landscapes is why I like analytics: patterns look different when you step back.",
    src: "/about/volcano-sunrise.jpg",
    size: "about-card-wide",
  },
  {
    title: "About Yiwei",
    note: "I am building a portfolio that combines analytical thinking with personality, curiosity, and a strong visual sense.",
    size: "about-card-medium",
    textOnly: true,
  },
];

export function AboutMosaic() {
  return (
    <section className="mx-auto mt-24 max-w-6xl space-y-8 pb-16">
      <div className="about-header">
        <div>
          <p className="section-kicker">About Me</p>
          <h2 className="section-title">Beyond the spreadsheets and dashboards.</h2>
        </div>
        <p className="about-copy">
          I am Yiwei Bao, a data storyteller who likes turning open-ended
          questions into structured analysis. Outside of analytics, I enjoy
          hiking, training, and documenting places that make me slow down and
          look more carefully. This section adds a more personal layer to the
          portfolio so the site feels like a person, not just a project list.
        </p>
      </div>

      <div className="about-gallery-shell">
        <div className="about-gallery-title-row">
          <p className="about-gallery-title">Not Just Research</p>
          <p className="about-gallery-link">About Yiwei</p>
        </div>

        <div className="about-gallery-grid">
          {moments.map((moment) => (
            <article
              key={moment.title}
              className={`about-card ${moment.size} ${moment.textOnly ? "about-card-text" : ""}`}
              style={
                moment.textOnly
                  ? undefined
                  : {
                      backgroundImage: `linear-gradient(180deg, rgba(0, 0, 0, 0.04), rgba(0, 0, 0, 0.18)), url(${moment.src})`,
                    }
              }
            >
              <div className="about-card-overlay">
                <p className="about-card-kicker">
                  {moment.textOnly ? "Personal Note" : "Life Outside Work"}
                </p>
                <h3>{moment.title}</h3>
                <p>{moment.note}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import "./styles/WhatIDo.css";

const disciplines = [
  {
    number: "01",
    title: "WEB DEVELOPMENT",
    eyebrow: "What I build",
    description:
      "Full-stack products, polished interfaces and real-time experiences. From React frontends and Node.js APIs to collaborative apps powered by live events and peer-to-peer communication.",
    groups: [
      { label: "Frontend", skills: ["JavaScript", "TypeScript", "React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
      { label: "Backend", skills: ["Node.js", "Express", "REST APIs", "Socket.IO", "WebRTC"] },
      { label: "Data & tools", skills: ["MongoDB", "MySQL", "Firebase", "Git", "GitHub"] },
    ],
  },
  {
    number: "02",
    title: "AI / MACHINE LEARNING",
    eyebrow: "What I'm exploring",
    description:
      "Building practical AI features and learning the foundations behind intelligent systems — from data preparation and classical machine learning to LLM-powered product experiences.",
    groups: [
      { label: "Core", skills: ["Python", "NumPy", "Pandas", "Matplotlib"] },
      { label: "Machine learning", skills: ["Scikit-learn", "Linear Regression", "Logistic Regression", "Gradient Descent"] },
      { label: "Applied AI", skills: ["Gemini API", "Prompt Engineering", "OpenCV", "TensorFlow / Keras"] },
    ],
  },
  {
    number: "03",
    title: "PROBLEM SOLVING",
    eyebrow: "How I think",
    description:
      "Strengthening the fundamentals behind good software: breaking down problems, choosing the right data structures and writing clear, efficient C++ solutions.",
    groups: [
      { label: "Language", skills: ["C++", "Python", "JavaScript"] },
      { label: "Foundations", skills: ["Data Structures", "Algorithms", "OOP", "Git"] },
    ],
  },
];

const WhatIDo = () => {
  return (
    <section className="whatIDO" aria-label="What I do">
      <div className="what-heading">
        <p className="what-kicker">A LITTLE ABOUT MY TOOLKIT</p>
        <h2 className="title">
          WHAT
          <br />
          I <span>DO.</span>
        </h2>
        <p className="what-heading-note">
          I like turning interesting problems into useful things.
        </p>
      </div>

      <div className="what-panel">
        <div className="what-panel-topline">
          <span>CAPABILITIES & TOOLKIT</span>
          <span>01 — 03</span>
        </div>
        <div className="what-box-in">
          {disciplines.map((discipline, index) => (
            <article
              className={`what-content what-noTouch ${index === 0 ? "what-content-active" : ""}`}
              key={discipline.number}
              role="button"
              tabIndex={0}
              aria-label={`${discipline.title} details`}
              aria-expanded={index === 0 ? undefined : undefined}
              onClick={(event) => handleClick(event.currentTarget)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  handleClick(event.currentTarget);
                }
              }}
            >
              <div className="what-card-head">
                <span className="what-number">{discipline.number}</span>
                <div className="what-title-wrap">
                  <h3>{discipline.title}</h3>
                  <h4>{discipline.eyebrow}</h4>
                </div>
                <span className="what-arrow" aria-hidden="true"></span>
              </div>

              <div className="what-content-in">
                <p className="what-description">{discipline.description}</p>
                <div className="what-skill-groups">
                  {discipline.groups.map((group) => (
                    <div className="what-skill-group" key={group.label}>
                      <h5>{group.label}</h5>
                      <div className="what-content-flex">
                        {group.skills.map((skill) => (
                          <span className="what-tags" key={skill}>{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="what-panel-foot">SELECT A DISCIPLINE TO EXPLORE</p>
      </div>
    </section>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  const wasActive = container.classList.contains("what-content-active");
  const parent = container.parentElement;
  if (!parent) return;

  Array.from(parent.children).forEach((sibling) => {
    sibling.classList.remove("what-content-active", "what-sibling");
  });
  if (!wasActive) {
    container.classList.add("what-content-active");
    Array.from(parent.children).forEach((sibling) => {
      if (sibling !== container) sibling.classList.add("what-sibling");
    });
  }
}

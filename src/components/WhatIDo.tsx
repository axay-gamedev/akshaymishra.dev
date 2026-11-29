import BranchedMenu, { type BranchedMenuItem } from "./BranchedMenu";
import "./styles/WhatIDo.css";

const disciplines: BranchedMenuItem[] = [
  {
    label: "WEB DEVELOPMENT",
    children: [
      { value: "JavaScript", label: "JavaScript" },
      { value: "TypeScript", label: "TypeScript" },
      { value: "React", label: "React" },
      { value: "Next.js", label: "Next.js" },
      { value: "Node.js", label: "Node.js" },
      { value: "Express", label: "Express" },
      { value: "Socket.IO", label: "Socket.IO" },
      { value: "WebRTC", label: "WebRTC" },
      { value: "MongoDB", label: "MongoDB" },
      { value: "Tailwind CSS", label: "Tailwind CSS" },
      { value: "Git & GitHub", label: "Git & GitHub" },
    ],
  },
  {
    label: "AI / MACHINE LEARNING",
    children: [
      { value: "Python", label: "Python" },
      { value: "NumPy", label: "NumPy" },
      { value: "Pandas", label: "Pandas" },
      { value: "Matplotlib", label: "Matplotlib" },
      { value: "Scikit-learn", label: "Scikit-learn" },
      { value: "Linear & Logistic Regression", label: "Linear & Logistic Regression" },
      { value: "Gradient Descent", label: "Gradient Descent" },
      { value: "Gemini API", label: "Gemini API" },
      { value: "OpenCV", label: "OpenCV" },
      { value: "TensorFlow / Keras", label: "TensorFlow / Keras" },
    ],
  },
  {
    label: "PROBLEM SOLVING",
    children: [
      { value: "C++", label: "C++" },
      { value: "Data Structures", label: "Data Structures" },
      { value: "Algorithms", label: "Algorithms" },
      { value: "Object-Oriented Programming", label: "Object-Oriented Programming" },
      { value: "LeetCode", label: "LeetCode" },
    ],
  },
];

const WhatIDo = () => (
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
      <BranchedMenu
        items={disciplines}
        defaultOpen={[0]}
        defaultActive="React"
        width={620}
        rowHeight={29}
        indent={190}
        trunk={14}
        radius={9}
        lineWidth={1.5}
      />
    </div>
  </section>
);

export default WhatIDo;

// Content for the /sargodha page. Shared by the React page and the build-time
// static HTML (scripts/postbuild.ts) so crawlers and users see the same text.
export const SARGODHA_PATH = "/sargodha";

export const SARGODHA = {
  title: "Software Developer & CS Student in Sargodha | Ahmad Ibrahim",
  description:
    "Ahmad Ibrahim: software developer and BS Computer Science student at the University of Sargodha, Pakistan. React, Node.js, Laravel and AI/ML projects.",
  heading: "Software developer & Computer Science student in Sargodha",
  intro:
    "I'm Ahmad Ibrahim, a software developer from Pakistan studying BS Computer Science (2024–2028) at the University of Sargodha in Sargodha, Punjab. I build full-stack web applications with React, Next.js, Node.js and PHP/Laravel, and I'm an aspiring AI/ML engineer exploring machine learning and LLM fine-tuning.",
  sections: [
    {
      id: "university-of-sargodha",
      title: "Computer Science at the University of Sargodha",
      body: "I'm a student of the University of Sargodha, where I'm pursuing a Bachelor's in Computer Science from 2024 to 2028. I try to connect what I learn in class with real, working software, so my coursework and my portfolio projects feed into each other.",
    },
    {
      id: "software-development",
      title: "Software development",
      body: "My main focus is web development: React and Next.js on the frontend, Node.js, Express and MongoDB on the backend, with clean, maintainable code and scalable architecture. My featured project is a multi-tenant team workspace and payroll SaaS with role-based access, time tracking and automated payroll calculations.",
    },
    {
      id: "ai-machine-learning",
      title: "AI and machine learning",
      body: "As an aspiring AI/ML engineer I work with Python, Scikit-learn and Hugging Face on supervised learning and feature engineering, unsupervised clustering, stock-market prediction from news and OHLCV data, and Transformer and LLM fine-tuning in Google Colab.",
    },
    {
      id: "php-laravel",
      title: "PHP and Laravel training",
      body: "Through PNY Training under the NAVTEC program I completed PHP and Laravel projects covering MySQL, CRUD operations, routing, MVC architecture and authentication.",
    },
  ],
  facts: [
    ["Name", "Ahmad Ibrahim"],
    ["Also written as", "Ahmed Ibrahim (alternate spelling of the same name)"],
    ["Role", "Software developer · AI/ML enthusiast"],
    ["Education", "BS Computer Science, University of Sargodha (2024–2028)"],
    ["Studies in", "Sargodha, Punjab, Pakistan"],
    ["Core skills", "React, Next.js, Node.js, PHP/Laravel, Python, machine learning"],
  ] as [string, string][],
};

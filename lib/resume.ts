/* =========================================================
   RESUME — the one-page CV shown at /resume and exported to
   /public/resume.pdf. Facts come from the projects' READMEs,
   the live apps and Coursera; keep them in sync with constants.ts.
   ========================================================= */
import { CERTIFICATES, EDUCATION, SITE_CONFIG, SOCIAL_LINKS } from "@/lib/constants";

const verify = (id: string) => CERTIFICATES.find((c) => c.id === id)?.verifyUrl ?? "";

const strip = (url: string) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");

export const RESUME = {
  name: SITE_CONFIG.fullName,
  role: "AI/ML Engineer · Python Developer",
  contacts: [
    { kind: "email", label: SITE_CONFIG.email, href: `mailto:${SITE_CONFIG.email}` },
    { kind: "phone", label: SITE_CONFIG.phoneDisplay, href: SOCIAL_LINKS.whatsapp },
    { kind: "location", label: SITE_CONFIG.location },
    { kind: "web", label: strip(SITE_CONFIG.url), href: SITE_CONFIG.url },
    { kind: "github", label: strip(SOCIAL_LINKS.github), href: SOCIAL_LINKS.github },
    { kind: "linkedin", label: strip(SOCIAL_LINKS.linkedin), href: SOCIAL_LINKS.linkedin },
  ],

  // Mirrors the resume PDF in /public/resume.pdf (Qamar's own resume)
  summary: "",

  skills: [
    { label: "Programming", value: "Python, Java, C++, SQL, HTML/CSS" },
    { label: "ML & Data", value: "Scikit-learn, Keras, Pandas, NumPy, Matplotlib, data preprocessing, ML pipelines" },
    { label: "Web & Databases", value: "Flask, Netlify, MySQL, SQLite" },
    { label: "AI", value: "Prompt engineering, AI chatbots, agentic AI fundamentals, Sentinel-2 satellite imagery" },
    { label: "Tools", value: "GitHub, VS Code, PyCharm, NetBeans" },
  ],

  projects: [
    {
      title: "Glacier Lake Watch",
      subtitle: "Final Year Project",
      stack: "Python, Sentinel-2 satellite imagery",
      period: "Oct 2026 – Present",
      links: [] as { label: string; href: string }[],
      bullets: [
        "Tracks glacial lake growth in Gilgit-Baltistan and flags Glacial Lake Outburst Flood (GLOF) risk.",
        "Starting with Shishper Lake (Hunza), with the goal of a real-world early-warning tool for local communities.",
      ],
    },
    {
      title: "AI Travel Agent – Northern Pakistan",
      subtitle: "",
      stack: "Python, JavaScript, AI chat",
      period: "Oct 2026",
      links: [
        { label: "north-kappa-ivory.vercel.app", href: "https://north-kappa-ivory.vercel.app/" },
        { label: "Code", href: "https://github.com/Qamar7071/Agent" },
      ],
      bullets: [
        "Built an AI trip planner for 8 Gilgit-Baltistan destinations that creates day-by-day itineraries in chat.",
        "Integrated drive times, lodging with PKR price ranges, live weather and Google Maps directions.",
      ],
    },
    {
      title: "KKH Road Risk System",
      subtitle: "",
      stack: "Python, machine learning",
      period: "Oct 2026",
      links: [
        { label: "kkh-road-status.vercel.app", href: "https://kkh-road-status.vercel.app/" },
        { label: "Code", href: "https://github.com/Qamar7071/KKH-Road-Status" },
      ],
      bullets: [
        "Split the Karakoram Highway into independent segments, pairing each segment's reported status with a predicted landslide/closure risk tier (Low / Medium / High).",
        "Designed for traveler safety: every report carries a source and timestamp, stale data reverts to \"Unknown,\" and the model never labels a road \"safe\" without evidence.",
      ],
    },
    {
      title: "Pakistani University Admission Predictor",
      subtitle: "",
      stack: "Python, Flask, Scikit-learn",
      period: "Jul 2026",
      links: [{ label: "Code", href: "https://github.com/Qamar7071/unipredict-pakistan" }],
      bullets: [
        "Built a full-stack ML web app predicting admission chances with official aggregate formulas for 20+ universities.",
        "Added student authentication and auto-retraining that fixed model breakage across Scikit-learn versions.",
      ],
    },
    {
      title: "Clinical Risk Screening App",
      subtitle: "",
      stack: "Python, Flask, Scikit-learn",
      period: "Jul 2026",
      links: [
        { label: "diabetes-prediction-app-rho.vercel.app", href: "https://diabetes-prediction-app-rho.vercel.app/" },
        { label: "Code", href: "https://github.com/Qamar7071/diabetes-prediction-app" },
      ],
      bullets: [
        "Compared Logistic Regression, Random Forest and Gradient Boosting for diabetes risk; best model ~78% accuracy.",
      ],
    },
  ],

  experience: [
    {
      role: "Freelance AI Developer",
      org: "USWA Education System (client project)",
      where: "Gilgit-Baltistan, Pakistan",
      period: "May 2026",
      bullets: [
        "Built and deployed a bilingual (Roman Urdu/English) AI chatbot on Netlify that answers parent and student questions on admissions, fees, school timings and contact details.",
        "Designed a hybrid FAQ + AI response flow so common questions receive consistent, pre-approved answers.",
      ],
    },
    {
      role: "Freelance Python & Machine Learning Developer",
      org: "Fiverr",
      where: "Remote",
      period: "May 2026 – Present",
      bullets: [
        "Offer Python data analysis, machine learning model building and prompt engineering services.",
        "Created a package of 50 custom ChatGPT prompts for real estate agents covering property listings, client emails and social media content; promoted it across LinkedIn, Facebook and WhatsApp.",
      ],
    },
  ],

  education: {
    degree: "Bachelor of Science in Artificial Intelligence",
    school: EDUCATION.school,
    where: "Islamabad, Pakistan",
    period: EDUCATION.period.replace("—", "–"),
    details: "CGPA: 3.5/4.0. Relevant coursework: Data Structures & Algorithms, Object-Oriented Programming, Linear Algebra, AI.",
  },

  certifications: [
    {
      title: "Supervised Machine Learning: Regression and Classification",
      issuer: "DeepLearning.AI & Stanford Online, Coursera",
      date: "Oct 2026",
      href: verify("supervised-machine-learning"),
    },
    {
      title: "Introduction to Deep Learning & Neural Networks with Keras",
      issuer: "IBM, Coursera",
      date: "Jul 2026",
      href: verify("ibm-deep-learning-keras"),
    },
    {
      title: "Agentic AI and AI Agents: A Primer for Leaders",
      issuer: "Vanderbilt University, Coursera",
      date: "Oct 2026",
      href: verify("agentic-ai-agents"),
    },
    {
      title: "Effective Problem-Solving and Decision-Making",
      issuer: "University of California, Irvine, Coursera",
      date: "Oct 2026",
      href: verify("uci-problem-solving-decision-making"),
    },
    { title: "Machine Learning", issuer: "Corvit Academy (government-sponsored program)", date: "", href: "" },
  ],

  languages: "English (Fluent), Urdu (Native)",
} as const;

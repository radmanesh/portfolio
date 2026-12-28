import {
  Bot,
  Brain,
  CalendarSync,
  Droplets,
  GraduationCap,
  Layout,
  Mail,
  ScanFace,
  SpellCheck,
  Watch,
} from "lucide-react";
import { Project, ProjectGroup } from "portfolioManager";

// Order of the groups on /projects.
export const PROJECT_GROUPS: ProjectGroup[] = ["Research", "Tools", "Platforms"];

// Projects appear in this order, on the home page and within each group.
const PROJECTS: Project[] = [
  {
    id: "responsive-bench",
    group: "Research",
    featured: true,
    title: "ResponsiveBench",
    period: "Jun 2025 to Oct 2026",
    logo: <Layout className="project-logo" />,
    question:
      "Can multimodal models turn two hand-drawn sketches into one page that works on every screen?",
    description:
      "Each model gets a desktop sketch and a mobile sketch and must write a single web page. The page is rendered at 375, 768 and 1280 px and scored separately on layout, responsive behavior and accessibility. No model leads on all three.",
    metrics: [
      { value: "200", label: "web pages" },
      { value: "6", label: "models on the leaderboard" },
      { value: "56", label: "pages checking the LLM judge against 3 annotators" },
    ],
    links: [
      { label: "Leaderboard", href: "https://responsive-bench.vercel.app" },
      { label: "Code", href: "https://github.com/ounlp/Responsive-Bench" },
    ],
    tags: ["Benchmark", "Vision-language models", "LLM as a judge", "Accessibility"],
  },
  {
    id: "agentbeats-design2code",
    group: "Research",
    featured: true,
    title: "AgentBeats Design2Code",
    period: "Sep 2025 to May 2026",
    logo: <Bot className="project-logo" />,
    question: "Can one agent fairly grade the web pages another agent writes?",
    description:
      "An evaluator agent sends webpage screenshots to a participant agent, which writes the HTML and CSS. The evaluator renders the result in a headless browser and scores it on CLIP similarity, block matching, text and color. Developers can fork the participant template and submit their own agent.",
    links: [
      {
        label: "Leaderboard",
        href: "https://agentbeats.dev/radmanesh/design2code",
      },
      {
        label: "Code",
        href: "https://github.com/radmanesh/agentbeats-design2code",
      },
    ],
    tags: ["Agent evaluation", "A2A protocol", "Code generation", "CLIP"],
  },
  {
    id: "faculty-matching",
    group: "Platforms",
    featured: true,
    title: "Faculty and Student Matching",
    period: "Oct 2025 to Present",
    logo: <GraduationCap className="project-logo" />,
    question: "Which faculty member should advise which student, and why?",
    description:
      "Built for a program at the University of Oklahoma. Two Qualtrics surveys become versioned profiles, a rule-based filter removes ineligible pairs, and a locally hosted Qwen model scores the rest on research, skills, requirements and availability. An administrator can approve, reject or override every match.",
    metrics: [{ value: "230+", label: "automated tests" }],
    status: "Internal system, no public demo",
    tags: ["Python", "FastAPI", "React", "Qwen", "vLLM"],
  },
  {
    id: "jamasp",
    group: "Platforms",
    featured: true,
    title: "Jamasp",
    period: "Dec 2023 to Feb 2025",
    logo: <Watch className="project-logo" />,
    question: "How can a small lab run a study with wearable devices?",
    description:
      "Jamasp manages participants, connects to their Fitbit accounts, collects sensor data on a schedule and shows it in dashboards. Built as a volunteer with The New School.",
    metrics: [{ value: "41", label: "participants in the feasibility study" }],
    status: "Preprint, under review",
    links: [{ label: "Website", href: "https://jamasp.app/" }],
    tags: ["React", "Firebase", "BigQuery", "Fitbit Web API"],
  },
  {
    id: "water-use",
    group: "Research",
    featured: false,
    title: "Corporate Water Use",
    period: "Nov to Dec 2026",
    logo: <Droplets className="project-logo" />,
    question: "How much water do technology and oil and gas companies say they use?",
    description:
      "A no-code KNIME workflow that retrieves corporate sustainability reports, uses an LLM to extract the water consumption figures, and compares them by company and industry.",
    metrics: [{ value: "20", label: "companies" }],
    status: "Not published",
    tags: ["KNIME", "Information extraction", "LLM"],
  },
  {
    id: "autism-transfer-learning",
    group: "Research",
    featured: false,
    title: "Transfer Learning on Autism Face Images",
    period: "Updated Dec 2026",
    logo: <ScanFace className="project-logo" />,
    question:
      "When data is scarce, is it better to fine-tune a vision model or freeze it?",
    description:
      "Compares four pretrained backbones on a small public image dataset. A linear probe on frozen features beat full fine-tuning for the vision transformers. The best overall result was a fine-tuned VGGFace2 model.",
    metrics: [
      { value: "91.0%", label: "best accuracy on 300 held-out images" },
      { value: "+14 points", label: "for DINOv2 when frozen instead of fine-tuned" },
    ],
    status:
      "A methods comparison, not a diagnostic tool. The dataset's author later withdrew it because they lacked permission to use the children's pictures.",
    links: [
      {
        label: "Code",
        href: "https://github.com/radmanesh/Autism-Spectrum-Disorder-Prediction",
      },
    ],
    tags: ["Transfer learning", "Vision transformers", "PyTorch"],
  },
  {
    id: "canvas-course-skills",
    group: "Tools",
    featured: false,
    title: "Canvas Course Skills",
    period: "Dec 2026",
    logo: <CalendarSync className="project-logo" />,
    question: "Can AI move a course to a new semester without taking over?",
    description:
      "Two open-source skills, each with a Claude and a ChatGPT version. One updates the PDFs on a course's Home page. The other moves every date in the course. The AI suggests each change and the instructor approves it.",
    links: [
      { label: "Post", href: "/blog/canvas-course-skills" },
      {
        label: "Code",
        href: "https://github.com/radmanesh/canvas-update-course-skills",
      },
    ],
    tags: ["Agent skills", "Education", "GPL v3"],
  },
  {
    id: "email-draft-agent",
    group: "Tools",
    featured: false,
    title: "Student Email Draft Agent",
    period: "Oct 2026",
    logo: <Mail className="project-logo" />,
    question: "Can an agent save an instructor time without ever sending an email?",
    description:
      "Reads a student's email, answers from the course's syllabus, schedule and policies, and saves a draft. If the answer is not in those documents, the draft says so. The instructor decides what to send.",
    links: [{ label: "Post", href: "/blog/email-draft-agent" }],
    tags: ["Copilot Studio", "Power Automate", "Human in the loop"],
  },
  {
    id: "wwf-solver",
    group: "Tools",
    featured: false,
    title: "WWF Solver",
    period: "Dec 2026",
    logo: <SpellCheck className="project-logo" />,
    question: "Can a program read a Words With Friends board from one picture?",
    description:
      "Finds the board, reads the tiles without a neural network, and lists the highest-scoring moves. Squares it is unsure about are marked for you to check.",
    metrics: [
      { value: "99.4%", label: "of squares read correctly on 34 held-out pictures" },
    ],
    status: "Beta",
    links: [
      { label: "Try it", href: "https://scrabble.armanradmanesh.com" },
      { label: "Post", href: "/blog/wwf-solver" },
      { label: "Code", href: "https://github.com/radmanesh/scrabble-bot" },
    ],
    tags: ["Python", "OpenCV", "FastAPI", "HTMX"],
  },
  {
    id: "lens",
    group: "Platforms",
    featured: false,
    title: "Lens (formerly Cut)",
    period: "Aug 2022 to Feb 2025",
    logo: <Brain className="project-logo" />,
    question: "How do you run surveys, cognitive tasks and economic games in one online study?",
    description:
      "A browser-based platform for multilingual studies. It combines surveys with cognitive tasks and economic games, such as Stroop, N-back, BART and the Ultimatum Game. I contributed as a volunteer with The New School.",
    status:
      "Used in research published in Personality and Social Psychology Bulletin",
    links: [{ label: "Website", href: "https://www.cut.social" }],
    tags: ["React", "Behavioral experiments", "Multilingual"],
  },
];

export default PROJECTS;

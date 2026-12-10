import {
  Brain,
  Watch,
  Bot,
  Layout,
  GraduationCap,
} from "lucide-react";
import { Project } from "portfolioManager";

const PROJECTS = [
  {
    id: "1",
    featured: true,
    title: "AgentifyDesign2Code",
    url: "https://github.com/radmanesh/agentify-design2code",
    githubUrl: "https://github.com/radmanesh/agentify-design2code",
    logo: <Bot className="project-logo" />,
    description: "A fully agentified extension of the Design2Code workflow with multi-agent LLM orchestration. Coordinates White and Green agents for HTML/CSS generation and evaluation using Playwright-based rendering, IoU geometric similarity, and multi-device screenshot comparison.",
    tags: ["Multi-agent LLM", "Code generation", "Evaluation systems", "A2A protocol"],
  },
  {
    id: "2",
    featured: true,
    title: "ResponsiveBench",
    url: "https://github.com/ounlp/ResponsiveBench",
    githubUrl: "https://github.com/ounlp/ResponsiveBench",
    logo: <Layout className="project-logo" />,
    description: "A benchmark for evaluating LLM-generated responsive web pages. Provides a 200-sample dataset of desktop and mobile wireframe sketches paired with reference HTML, a generation pipeline for GPT, Claude, Gemini, and Qwen models, and a multi-dimensional evaluation suite covering automated responsiveness checks across mobile, tablet, and desktop viewports, layout similarity, LLM-as-a-Judge scoring, and accessibility, plus a leaderboard and human annotation pipeline.",
    tags: ["Benchmark", "Vision-LLM", "Responsive layout", "Accessibility"],
  },
  {
    id: "3",
    featured: false,
    title: "Intelligent Faculty Recommendation Engine",
    url: "#",
    logo: <GraduationCap className="project-logo" />,
    description: "A domain-specific recommendation engine that matches PhD proposals to the most relevant faculty advisors. Built with LlamaIndex, LangChain, LangGraph, Qwen models, and ChromaDB for expertise extraction and relevance scoring.",
    tags: ["Semantic search", "RAG", "Document intelligence"],
  },
  {
    id: "4",
    featured: true,
    title: "Jamasp",
    url: "https://jamasp.app/",
    logo: <Watch className="project-logo" />,
    description: "A scalable platform for wearable-device research, providing participant management, real-time data ingestion, interactive dashboards, and AI-ready time-series pipelines. Used in behavioral science and health research.",
    tags: ["Wearable analytics", "Time-series data", "Cloud platform"],
  },
  {
    id: "5",
    featured: true,
    title: "Lens (formerly Cut)",
    url: "https://cut.social/",
    logo: <Brain className="project-logo" />,
    description: "A robust, researcher-friendly platform for behavioral studies. Supports a large library of experiments including Ultimatum Game, Dictator Game, Memory tests, Task Switching, Go/NoGo, N-Back, BART, Stroop, and many others. Used in peer-reviewed psychology research.",
    tags: ["Behavioral experiments", "Cognitive tasks", "Full-stack development"],
  },
] satisfies Project[];

export default PROJECTS;

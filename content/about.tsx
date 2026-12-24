import { Certification, Education, Experience } from "portfolioManager";

const ABOUT = {
  education: [
    {
      id: "1",
      institute: "University of Oklahoma, Gallogly College of Engineering",
      period: { from: "Dec 2024", to: "May 2027 (expected)" },
      degree: "Master of Science in Data Science and Analytics",
    },
    {
      id: "2",
      institute: "Amirkabir University of Technology (Tehran Polytechnic)",
      period: { from: "Sep 2004", to: "Jan 2012" },
      degree: "Bachelor's in Information Technology Engineering",
    },
  ],
  experience: [
    {
      id: "1",
      period: { from: "Sep 2026", to: "Present" },
      company: {
        name: "University of Oklahoma, Price College of Business",
        url: "https://www.ou.edu/price",
      },
      role: {
        title: "Graduate Assistant",
        description:
          "Built a Copilot Studio agent that drafts replies to student emails from the course's own documents and leaves sending to the instructor. Built a KNIME workflow that uses an LLM to extract water use from the sustainability reports of 20 companies.",
      },
    },
    {
      id: "2",
      period: { from: "Dec 2025", to: "May 2026" },
      company: {
        name: "University of Oklahoma, Gallogly College of Engineering",
        url: "https://www.ou.edu/coe",
      },
      role: {
        title: "Graduate Teaching Assistant, Algorithm Analysis",
        description:
          "Graded proofs, complexity analyses and algorithm design exercises, with feedback on correctness and rigor.",
      },
    },
    {
      id: "3",
      period: { from: "Sep 2025", to: "Sep 2026" },
      company: {
        name: "University of Oklahoma, School of Computer Science",
        url: "https://www.ou.edu/coe/cs",
      },
      role: {
        title: "Graduate Research Assistant",
        description:
          "Led research on ResponsiveBench, which tests whether multimodal models can turn hand-drawn sketches into responsive, accessible web pages. Designed the evaluation pipeline, checked its LLM judge against human annotators, and ran SFT and GRPO experiments on an 8B Qwen vision-language model with layout similarity as the reward.",
      },
    },
    {
      id: "4",
      period: { from: "Dec 2024", to: "Dec 2025" },
      company: {
        name: "University of Oklahoma, Gallogly College of Engineering",
        url: "https://www.ou.edu/coe",
      },
      role: {
        title: "Graduate Research Assistant",
        description:
          "Built a faculty and student matching system that imports survey responses, keeps versioned profiles, and explains each recommendation. Administrators review every match.",
      },
    },
    {
      id: "5",
      period: { from: "Aug 2022", to: "Feb 2025" },
      company: { name: "The New School", url: "https://www.cut.social" },
      role: {
        title: "Volunteer Developer and Researcher",
        description:
          "Worked on two research platforms: Lens (formerly Cut), for behavioral studies, and Jamasp, for studies that use wearable devices.",
      },
    },
    {
      id: "6",
      period: { from: "Jan 2018", to: "Jan 2024" },
      company: { name: "Freelance" },
      role: {
        title: "Web Developer",
        description:
          "Built web applications for clients, including a private social gaming app on a cloud platform with Scala and Play Framework.",
      },
    },
    {
      id: "7",
      period: { from: "Jan 2016", to: "Jan 2018" },
      company: { name: "BongaMonga", url: "https://bongamonga.ir" },
      role: {
        title: "Senior Software Engineer",
        description:
          "Designed and built a real estate web application that connects buyers and renters directly with owners.",
      },
    },
    {
      id: "8",
      period: { from: "2015", to: "2016" },
      company: { name: "WhiteOx" },
      role: {
        title: "Software Engineer",
        description: "Worked on a platform for online multiplayer card games.",
      },
    },
    {
      id: "9",
      period: { from: "Oct 2014", to: "Dec 2015" },
      company: { name: "Ratnic", url: "https://ratnic.se/" },
      role: {
        title: "Co-Founder",
        description:
          "Co-founded a startup of three engineers and built its web quiz platform with Play Framework.",
      },
    },
    {
      id: "10",
      period: { from: "Aug 2013", to: "Oct 2014" },
      company: { name: "TelecomAVA Group (TAG)" },
      role: {
        title: "Software Engineer",
        description:
          "Built the web interface for Clonet, a firewall appliance running on FreeBSD, for viewing and editing its status and configuration.",
      },
    },
    {
      id: "11",
      period: { from: "Jan 2012", to: "Feb 2013" },
      company: { name: "ICT Research Institute", url: "https://en.itrc.ac.ir/" },
      role: {
        title: "Research and Development Engineer",
        description:
          "Developed an OWL ontology of network attacks and an automated reporting system driven by it.",
      },
    },
  ],
  certifications: [
    {
      id: "3",
      title: "AI Fluency: Framework and Foundations",
      issuer: "Anthropic, Claude Academy",
      issued: "Dec 2026",
    },
    {
      id: "1",
      title: "Agentic AI MOOC, Fall 2025 (Mastery Tier)",
      issuer: "UC Berkeley Center for Responsible, Decentralized Intelligence",
      issued: "Feb 2026",
    },
    {
      id: "2",
      title: "Computational Neuroscience",
      issuer: "University of Washington",
      issued: "Feb 2026",
    },
  ],
} satisfies {
  education: Education[];
  experience: Experience[];
  certifications: Certification[];
};

export default ABOUT;

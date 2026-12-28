import { Grid3X3, Smile, Grid2X2, SpellCheck, WholeWord } from "lucide-react";
import type { Experiment } from "portfolioManager";

const LABS = [
  {
    id: "1",
    slug: "wwf-solver",
    title: "WWF Solver",
    logo: <SpellCheck className="project-logo" />,
    url: "https://scrabble.armanradmanesh.com",
    githubUrl: "https://github.com/radmanesh/scrabble-bot",
    description:
      "Reads a Words With Friends screenshot, rebuilds the board and rack, and finds the highest-scoring legal moves.",
  },
  {
    id: "2",
    slug: "prime-patterns",
    title: "Prime Patterns Explorer",
    logo: <Grid3X3 className="project-logo" />,
    mode: "page",
    description:
      "Interactive Ulam spiral visualization with zoom, pan, and prime pattern coloring modes.",
  },
  {
    id: "3",
    slug: "emotion-avatar",
    title: "Emotion-Reactive Avatar",
    logo: <Smile className="project-logo" />,
    mode: "page",
    description:
      "AI-powered emotional avatar that reacts to your messages with facial expressions and speech.",
  },
  {
    id: "4",
    slug: "wordle-helper",
    title: "Wordle Helper",
    logo: <WholeWord className="project-logo" />,
    url: "https://wordle.armanradmanesh.com",
    githubUrl: "https://github.com/radmanesh/WordHelper",
    description:
      "Narrows down Wordle answers from your green, yellow, and gray letters, or finds words from any letters with wildcards and regex.",
  },
  {
    id: "5",
    slug: "conways-game-of-life",
    title: "Conway's Game of Life",
    logo: <Grid2X2 className="project-logo" />,
    mode: "page",
    description:
      "Interactive cellular automaton with design and simulation modes. Create patterns and watch them evolve.",
  },
] satisfies Experiment[];

export default LABS;

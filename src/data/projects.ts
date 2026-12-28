export type Project = {
  title: string;
  description: string;
  techStack: string[];
  github?: string;
  live?: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "NavTailor",
    description:
      "Built an AI resume tailoring platform that fits one master profile to any job description, with guardrails that check every LLM rewrite so no metric, tool or experience is made up.",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Gemini API"],
    github: "https://github.com/ekansh-exe/NavTailor",
    live: "https://navtailor.onrender.com/",
    image: "/projects/navtailor.png",
  },
  {
    title: "NavRadar",
    description:
      "A read-only terminal dashboard that shows which local Git repositories have uncommitted changes, take up the most disk space, or lack a README, license or .gitignore.",
    techStack: ["Python", "Textual", "Typer", "CLI"],
    github: "https://github.com/ekansh-exe/NavRadar",
    image: "/projects/navradar.png",
  },
  {
    title: "Navjaap",
    description:
      "Built a simple and meaningful web app for my family to read daily mantras and keep track of their count in one place, with a clean interface focused on ease of use across all ages.",
    techStack: ["HTML", "CSS", "Vanilla JavaScript"],
    github: "https://github.com/ekansh-exe/Navjaap",
    live: "https://navjaap.vercel.app/",
    image: "/projects/navjaap.png",
  },
  {
    title: "Navnote",
    description:
      "My first Go project: a terminal-based note-taking app built with Bubble Tea, designed for quick capture and clean keyboard-driven workflows directly from the CLI.",
    techStack: ["Go", "Bubble Tea", "CLI"],
    github: "https://github.com/ekansh-exe/navnote",
    image: "/projects/navnote.png",
  },
  {
    title: "BetrayalNet",
    description:
      "Built a neural framework to detect deception in strategic multi-agent dialogue within Diplomacy using frozen BERT embeddings and psycholinguistic markers.",
    techStack: ["Python", "BERT", "TensorFlow", "NLP"],
    github: "https://github.com/aayush010904/BetrayalNet",
    image: "/projects/betrayal.png",
  },
  {
    title: "SAM",
    description:
      "Developed a multimodal retail assistant for Walmart Sparkathon by building custom instruction datasets, designing React UI, and optimizing interaction workflows.",
    techStack: ["React", "Python", "LLMs", "Multimodal AI"],
    github: "https://github.com/codeitnav/Optium",
    image: "/projects/sam.png",
  },
  {
    title: "HaritaX",
    description:
      "Designed a hybrid CNN-Transformer ensemble combining VGG16, ResNet50, ViT, and Swin features via a compact MLP classifier achieving 99.76% accuracy.",
    techStack: ["TensorFlow", "CNN", "ViT", "Swin"],
    github: "https://github.com/aayush010904/HaritaX",
    image: "/projects/haritax.png",
  },
  {
    title: "SafeRoadAI",
    description:
      "Built a real-time road accident detection and alert system using YOLOv8 and OpenCV for automated incident recognition and notification.",
    techStack: ["YOLOv8", "OpenCV", "Python", "Computer Vision"],
    github: "https://github.com/aayush010904/SaferoadAI",
    image: "/projects/saferoad.png",
  },
  {
    title: "Spotify Hit Predictor",
    description:
      "Implemented a full ML pipeline for predicting song popularity using 40k+ tracks with feature engineering and tuned Random Forest achieving 74.22% accuracy.",
    techStack: ["Python", "Pandas", "Random Forest"],
    github: "https://github.com/ekansh-exe/spotify-hits-predictor",
    image: "/projects/spotify.png",
  },
];
import landing from "../assets/projects/iv-doc/landing.png";
import auth from "../assets/projects/iv-doc/auth.png";
import workspace from "../assets/projects/iv-doc/workspace.png";
import results from "../assets/projects/iv-doc/results.png";

import {
  FaReact,
  FaPython,
  FaNodeJs,
  FaDatabase,
} from "react-icons/fa";

import {
  SiFastapi,
  SiOpencv,
  SiSupabase,
  SiPostgresql,
} from "react-icons/si";

const ivDocProject = {
  title: "IV Doc",

  subtitle: "AI-Powered Intelligent Document Processing Platform",

  description:
    "IV Doc is an enterprise-grade OCR platform that automates document understanding using AI. It extracts structured information from scanned PDFs and images, validates results, and exports them into JSON for downstream enterprise systems.",

  problemTitle: "What IV Doc Solves",

  problemDescription:
    "Organizations spend countless hours manually extracting data from invoices, forms, KYC documents, bank statements, and PDFs. IV Doc automates OCR, validation, document classification, and structured data extraction, significantly reducing manual effort while improving accuracy.",

  badges: [
    {
      text: "OCR Powered",
      emoji: "📄",
      color: "from-cyan-500 to-blue-500",
    },
    {
      text: "AI Extraction",
      emoji: "🤖",
      color: "from-violet-500 to-indigo-500",
    },
    {
      text: "Automation",
      emoji: "⚡",
      color: "from-emerald-500 to-teal-500",
    },
    {
      text: "Enterprise",
      emoji: "🏢",
      color: "from-orange-500 to-red-500",
    },
  ],

  technologies: [
    {
      name: "React",
      icon: <FaReact />,
    },
    {
      name: "Python",
      icon: <FaPython />,
    },
    {
      name: "FastAPI",
      icon: <SiFastapi />,
    },
    {
      name: "OpenCV",
      icon: <SiOpencv />,
    },
    {
      name: "Supabase",
      icon: <SiSupabase />,
    },
    {
      name: "PostgreSQL",
      icon: <SiPostgresql />,
    },
    {
      name: "Node.js",
      icon: <FaNodeJs />,
    },
    {
      name: "OCR",
      icon: <FaDatabase />,
    },
  ],

  screenshots: [
    {
      image: landing,
      title: "Landing Page",
      description:
        "Modern enterprise landing page for intelligent document processing.",
    },
    {
      image: auth,
      title: "Authentication",
      description:
        "Secure login and authentication powered by Supabase.",
    },
    {
      image: workspace,
      title: "Processing Workspace",
      description:
        "Upload PDFs and images, run OCR, validation, and extraction.",
    },
    {
      image: results,
      title: "Extraction Results",
      description:
        "View extracted fields, confidence scores, validation, and JSON export.",
    },
  ],

  features: [
    "AI OCR Extraction",
    "Document Classification",
    "PDF & Image Processing",
    "Automatic Field Detection",
    "Confidence Scoring",
    "JSON Export",
    "Validation Pipeline",
    "Enterprise Workflow",
  ],

  github: "https://github.com/yourusername/iv-doc",
};

export default ivDocProject;
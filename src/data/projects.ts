export const projects = [
  {
    id: "live-quant-trading",
    category: "Internship (Herb Magic)",
    title: "Live Quant Trading Platform",
    image: "/images/quant2.png", 
    logo: "/images/herbmagic.png",
    description: "A comprehensive real-time quantitative trading platform featuring live market data visualization, an interactive trading dashboard, and strategy backtesting. It incorporates AI/ML-based trading strategies for optimized performance analytics and includes modern charting capabilities for statistical analysis.",
    techStack: ["React", "Python", "WebSockets", "Pandas", "Scikit-learn", "TradingView"],
    gitHubLink: "https://github.com/Sailnagale",
    liveLink: "",
    features: [
      "Real-time market data visualization",
      "Live trading dashboard with modern charts",
      "AI/ML strategy backtesting",
      "Performance analytics and statistics"
    ]
  },
  {
    id: "soyabean-seed-damage-detection",
    category: "Internship (Agharkar Research Institute)",
    title: "Soyabean Seed Damage Detection",
    image: "/images/soyabean.jpg",
    logo: "/images/ARI.png",
    description:
      "During my internship at Agharkar Research Institute, I engineered an advanced computer vision solution to automatically identify and quantify damage in soybean seeds. Leveraging deep learning (YOLOv8) and PyTorch, this system significantly improves efficiency and accuracy in agricultural quality control processes. It detects microscopic defects like purple blotch and mechanical cracks with high precision.",
    techStack: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Flask"],
    gitHubLink: "https://github.com/Sailnagale/Agharkar-Projects.git",
    liveLink: "https://agharkar-projects.vercel.app/",
    features: [
      "Automated counting of defective seeds",
      "Classification of 3 different damage types",
      "97% Accuracy on test dataset",
      "Real-time processing via Webcam feed",
    ],
  },
  {
    id: "leaf-miner-damage-detection",
    category: "Internship (Agharkar Research Institute)",
    title: "Leaf Miner Damage Detection",
    image: "/images/leaf.png",
    logo: "/images/agharkar-logo.png",
    description:
      "Developed a diagnostic tool for early detection of leaf miner infestation at Agharkar Research Institute. The model analyzes leaf images to spot patterns of damage, calculating the total percentage of affected area to grade severity. This facilitates timely intervention and targeted crop protection strategies.",
    techStack: ["Python", "OpenCV", "Scikit-image", "Pandas"],
    gitHubLink: "https://github.com/yourusername/leaf-miner",
    liveLink: "https://agharkar-projects.vercel.app/",
    features: [
      "Percentage damage calculation",
      "Severity grading (Low, Medium, High)",
      "Batch processing of leaf images",
      "Report generation in CSV format",
    ],
  },
  {
    id: "legume-root-nodule-analysis",
    category: "Internship (Agharkar Research Institute)",
    title: "Automated Legume Root Nodule Analysis",
    image: "/images/node.jpg",
    logo: "/images/agharkar-logo.png",
    description:
      "Designed and implemented an automated image processing pipeline at Agharkar Research Institute to analyze excavated legume root systems. Utilizing reference-object calibration, it converts pixel data into real-world metrics. The system employs global thresholding and edge filtering to isolate nodules, automatically generating statistical reports and reducing manual data collection time.",
    techStack: ["Python", "OpenCV", "Pandas", "NumPy", "Imutils"],
    gitHubLink: "https://github.com/yourusername/nodule-counter",
    liveLink: "https://agharkar-projects.vercel.app/",
    features: [
      "Reference object calibration for scale",
      "Auto-count and Area measurement",
      "Noise reduction algorithms",
      "Automated Excel Report Export",
    ],
  },
 
  {
    id: "agriai-hackathon-web",
    category: "Hackathon",
    title: "AgriAI Hackathon Portal",
    image: "/images/web.png",
    description:
      "Engineered a full-stack platform to manage participant logistics for an AI agricultural hackathon. It handles registration, team formation logic, and secure project submissions with a clean, responsive UI and a scalable backend database.",
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    gitHubLink: "https://github.com/Sailnagale/agriai-hackathon-website-2.git",
    liveLink: "https://agriai-hackathon-website-2-wub2.vercel.app/",
    features: [
      "Team formation logic",
      "File upload for project submissions",
      "Dynamic leaderboard",
      "Authentication with JWT",
    ],
  },
  
];

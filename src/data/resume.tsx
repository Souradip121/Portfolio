export const DATA = {
  name: "Souradip Pal",
  initials: "SP",
  url: "https://souradip.me",
  role: "Product Engineer",
  location: "Kolkata, West Bengal",
  locationLink: "https://www.google.com/maps/place/Kolkata",

  description:
    "Souradip Pal is a Product Engineer from Kolkata, the founding engineer at reeldrop.io, and building ScrollCat.",
  summary:
    "I'm a Product Engineer from Kolkata. I like owning a product end to end: talking to the people who use it, shaping the flow, writing the backend and shipping it. Right now that's [reeldrop.io](https://reeldrop.io), where I'm the founding engineer. On the side I'm building ScrollCat, a Reels limiter with a hungry cat. Before this I was a Product Engineer at CannerAI and an AI research intern at ISRO's Space Applications Centre, and my team won Smart India Hackathon 2024 on an ISRO problem statement. I also started [devdotcom](https://devdotcom.in), a community of 600+ learners, where I ran free DSA classes at 11pm.",
  avatarUrl: "/me-woodcut.png",
  photoUrl: "/me.jpg",

  // Live MRR comes from TrustMRR (src/lib/trustmrr.ts); this is the fallback.
  reeldrop: {
    url: "https://reeldrop.io",
    trustmrr: "https://trustmrr.com/startup/reeldrop",
    fallbackMrr: "$650+",
    blurb:
      "Instagram DM automation and an AI Reels scheduler. Automations attach to a post while you schedule it and go live the second it publishes.",
  },

  scrollcat: {
    name: "ScrollCat",
    url: "https://play.google.com/store/apps/details?id=com.scrollcat.app",
    blurb:
      "A Reels limiter with a hungry cat. Set a daily limit; when the bowl overflows, the feed goes to sleep. Feed the cat a short workout in front of the camera to earn ten more.",
  },

  skills: [
    "TypeScript",
    "Next.js",
    "React Native",
    "Python",
    "FastAPI",
    "Supabase",
    "PostgreSQL",
    "AWS",
    "Azure",
    "LLM agents",
  ],

  contact: {
    email: "souradip.pal.ai@gmail.com",
    social: {
      GitHub: { name: "GitHub", url: "https://github.com/Souradip121" },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/souradip-pal-codes/",
      },
      X: { name: "X", url: "https://x.com/souradip3000" },
      Medium: { name: "Medium", url: "https://medium.com/@souradip1000" },
      Youtube: { name: "YouTube", url: "https://www.youtube.com/@Souradip2004" },
    },
  },

  work: [
    {
      company: "reeldrop.io",
      href: "https://reeldrop.io",
      title: "Founding Engineer",
      logoUrl: "/reeldrop.png",
      location: "Remote",
      start: "June 2026",
      end: "Present",
      description:
        "Building ReelDrop from the ground up: Instagram DM automation, follow-gated replies, an AI Reels scheduler and carousel generator, and an MCP server so it works with Claude.",
    },
    {
      company: "CannerAI",
      href: "https://cannerai.com/",
      title: "Product Engineer",
      logoUrl: "/cannerai.webp",
      location: "Remote, Canada",
      start: "Nov 2025",
      end: "May 2026",
      description:
        "Built production backend services and shipped product features for the platform.",
    },
    {
      company: "Voltesure",
      href: "https://voltesure.com/",
      title: "AI Engineer",
      logoUrl: "/voltesure_logo.jpeg",
      location: "Remote, Israel",
      start: "Aug 2025",
      end: "Oct 2025",
      description: "Built AI agents on a Supabase backend.",
    },
    {
      company: "The CloudOps Community",
      href: "https://thecloudopscommunity.org/",
      title: "DevRel & AI Engineer",
      logoUrl: "/thecloudopscomm_logo.jpeg",
      location: "Remote, Canada",
      start: "July 2025",
      end: "Oct 2025",
      description:
        "Developer relations and AI projects for the community, plus educational content.",
    },
    {
      company: "SAC, ISRO",
      href: "https://www.sac.gov.in/",
      title: "AI Research Intern",
      logoUrl: "/isro.png",
      location: "Ahmedabad, on-site",
      start: "Feb 2025",
      end: "May 2025",
      description:
        "Satellite data processing and ML model integration. Built Flask APIs for model deployment and a pipeline for satellite imagery.",
    },
  ],

  wins: [
    { title: "Smart India Hackathon 2024", detail: "Winner, ISRO problem statement" },
    { title: "Hack4Bengal 4.0", detail: "MLH Best Use of Gemini API" },
    { title: "Global AI Hackathon", detail: "Winner, by ML Kolkata" },
    { title: "Status Code 0", detail: "Streamlit Track Prize" },
  ],

  judged: [
    "Diversion 2k26",
    "Hackolution 2k26",
    "MLH Bot to Agent Hackdays 2k26",
    "DoubleSlash 2k26",
  ],
  mentored: [
    "Hexafalls 2k25",
    "Hackspire 2k25",
    "Binary 2k26",
    "Hacktonix 2k26",
    "Hacktropica 2k26",
    "DoubleSlash 2k26",
  ],

  // Event photos (LinkedIn + originals). span: feature 2x2, wide 2x1, tall 1x2.
  // Order matters: it packs into a gap-free 4-column grid.
  gallery: [
    {
      src: "/gallery/sih-2024.webp",
      kicker: "Winner",
      title: "Smart India Hackathon 2024",
      place: "Grand Finale · ISRO problem statement · Dec 2024",
      alt: "Team DevDotCom holding the Smart India Hackathon 2024 winner's cheque and trophy",
      span: "feature",
      pos: "50% 42%",
    },
    {
      src: "/gallery/hack4bengal-4.webp",
      kicker: "Winner",
      title: "Hack4Bengal 4.0",
      place: "MLH Best Use of Gemini API · Jun 2025",
      alt: "Souradip and teammates on stage receiving the MLH Best Use of Google Gemini prize at Hack4Bengal 4.0",
      span: "wide",
      pos: "50% 45%",
    },
    {
      src: "/gallery/genai-win.webp",
      kicker: "Winner",
      title: "Global GenAI Hackathon",
      place: "ML Kolkata · Dec 2025",
      alt: "Souradip with his team holding the winners' certificate at the Global GenAI Hackathon",
      span: "wide",
      pos: "50% 85%",
    },
    {
      src: "/gallery/mlh-bot-to-agent.webp",
      kicker: "Judge",
      title: "MLH Hack Days: Bot to Agent",
      place: "IEM Kolkata · 2026",
      alt: "Souradip with two MLH Bot to Agent organisers in event T-shirts",
      span: "wide",
      pos: "50% 40%",
    },
    {
      src: "/gallery/diversion-2k26.webp",
      kicker: "Judge",
      title: "Diversion 2k26",
      place: "Where my first hackathon was",
      alt: "A large group selfie of participants and mentors at Diversion 2k26",
      span: "wide",
      pos: "50% 35%",
    },
    {
      src: "/gallery/hacktonix.webp",
      kicker: "Mentor",
      title: "Hacktonix 2k26",
      place: "Felicitated on stage",
      alt: "Souradip being felicitated with a scarf at Hacktonix",
      span: "tall",
      pos: "50% 30%",
    },
    {
      src: "/gallery/jadavpur-mentor.webp",
      kicker: "Mentor & Judge",
      title: "DoubleSlash 4.0",
      place: "Jadavpur University · Mar 2026",
      alt: "Souradip holding a trophy with an organiser in front of the DoubleSlash 4.0 finals banner",
      span: "wide",
      pos: "50% 62%",
    },
    {
      src: "/gallery/hackspire.webp",
      kicker: "Mentor",
      title: "HackSpire 2k25",
      place: "IEM · Nov 2025",
      alt: "Souradip receiving a memento on stage at HackSpire",
      span: "tall",
      pos: "60% 40%",
    },
    {
      src: "/gallery/hexafalls.webp",
      kicker: "Mentor",
      title: "HexaFalls 2k25",
      place: "JIS · my first time mentoring",
      alt: "Souradip sitting with a team of participants at HexaFalls",
      span: "wide",
      pos: "50% 40%",
    },
    {
      src: "/gallery/binary.webp",
      kicker: "Mentor",
      title: "Binary 2k26",
      place: "Under the Binary banner",
      alt: "Souradip talking with participants under the Binary hackathon banner",
      span: "tall",
      pos: "50% 50%",
    },
    {
      src: "/gallery/cloudxai.webp",
      kicker: "Demo",
      title: "CLOUDxAI Conference",
      place: "Demoing to the room",
      alt: "Souradip demoing at a table at the CLOUDxAI conference",
      span: "tall",
      pos: "50% 40%",
    },
  ],

  community: [
    {
      name: "devdotcom",
      href: "https://devdotcom.in",
      role: "Founder",
      period: "2023 – now",
      description: "A tech community of 600+ members. Free DSA classes, podcasts and mentoring.",
    },
    {
      name: "Microsoft Learn Student Ambassadors",
      href: "https://studentambassadors.microsoft.com",
      role: "Beta Student Ambassador",
      period: "2024 – now",
      description: "Workshops on Azure and cloud, and technical events for students.",
    },
    {
      name: "HackQuest",
      href: "https://hackquest.io",
      role: "Advocate & AI Mentor",
      period: "Jan – Mar 2025",
      description: "Workshops on decentralised AI and mentoring student builders.",
    },
  ],

  education: [
    {
      school: "JIS College of Engineering",
      href: "https://jiscollege.ac.in/",
      degree: "B.Tech, Computer Science and Engineering",
      start: "2022",
      end: "2026",
    },
  ],

  projects: [
    {
      title: "Vistaar",
      kicker: "SIH 2024 winner · ISRO",
      href: "https://www.youtube.com/watch?v=Pb2luuu58G4",
      dates: "Nov – Dec 2024",
      description:
        "A cloud platform for meteorologists and ISRO scientists to work with INSAT-3DR satellite data: Level 1 data projected into cloud-optimised GeoTIFFs, downloads, and an API playground that streams data straight into notebooks.",
      technologies: ["Python", "GeoTIFF", "Geospatial", "APIs"],
      links: [{ type: "Demo", href: "https://www.youtube.com/watch?v=Pb2luuu58G4" }],
      image: "/vistaar.png",
    },
    {
      title: "yourmind.space",
      kicker: "Diversion 2k25",
      href: "https://www.youtube.com/watch?v=LpaTHg5re_s",
      dates: "2025",
      description:
        "A voice-first AI journal built on the GPT Realtime API. You talk, it keeps the entry, tracks habits and charts your mood over time.",
      technologies: ["TypeScript", "GPT Realtime", "Voice"],
      links: [
        { type: "Demo", href: "https://www.youtube.com/watch?v=LpaTHg5re_s" },
        { type: "Source", href: "https://github.com/yourmindspace/diversion_proto" },
      ],
      image: "/image.png",
    },
    {
      title: "QR Kids AI",
      kicker: "Published in IJISAE",
      href: "https://www.youtube.com/watch?v=Gn3cnCRQqzs",
      dates: "2023",
      description:
        "Artistic, scannable QR codes that carry a child's contact details, for bags and clothes, so a lost child can be reunited with their family. Won the Streamlit track at Status Code 0.",
      technologies: ["Python", "Streamlit", "Generative AI", "Azure"],
      links: [
        { type: "Demo", href: "https://www.youtube.com/watch?v=Gn3cnCRQqzs" },
        { type: "Paper", href: "https://ijisae.org/index.php/IJISAE/article/view/6759" },
      ],
      image: "/qrai.png",
    },
    {
      title: "AI Chess Girl",
      kicker: "Local LLM",
      href: "https://medium.com/@souradip1000/building-an-ai-chess-girl-with-ollama-phi-3-slm-model-no-api-key-no-gpu-required-4f22d5f4d35e",
      dates: "Oct 2024",
      description:
        "A voice chatbot with a personality, running Phi-3 locally through Ollama: no API key, no GPU.",
      technologies: ["Python", "Ollama", "Speech"],
      links: [
        {
          type: "Article",
          href: "https://medium.com/@souradip1000/building-an-ai-chess-girl-with-ollama-phi-3-slm-model-no-api-key-no-gpu-required-4f22d5f4d35e",
        },
        { type: "Source", href: "https://github.com/Souradip121/AI-Chess-Girl" },
      ],
      image: "/ollama.png",
    },
    {
      title: "Rice Classifier",
      kicker: "Towards AI",
      href: "https://pub.towardsai.net/classifying-rice-with-pytorch-a-step-by-step-guide-df59f5e37d71?sk=dae962ac5d5a59048b2cfb48db3ffc40",
      dates: "Nov 2024",
      description:
        "A PyTorch CNN that tells rice varieties apart, written up as a step-by-step tutorial.",
      technologies: ["PyTorch", "CNN"],
      links: [
        {
          type: "Article",
          href: "https://pub.towardsai.net/classifying-rice-with-pytorch-a-step-by-step-guide-df59f5e37d71?sk=dae962ac5d5a59048b2cfb48db3ffc40",
        },
        { type: "Source", href: "https://github.com/Souradip121/Rice-classifier-CNN" },
      ],
      image: "/rice.png",
    },
    {
      title: "Chicken Disease MLOps",
      kicker: "MLOps",
      href: "https://github.com/Souradip121/Chicken-Disease-Classification",
      dates: "2023",
      description:
        "VGG16 transfer learning to spot coccidiosis, with DVC for data and experiments and a containerised deploy on Azure.",
      technologies: ["TensorFlow", "DVC", "Docker", "Azure"],
      links: [
        { type: "Source", href: "https://github.com/Souradip121/Chicken-Disease-Classification" },
      ],
      image: "/projectchicken.png",
    },
  ],

  certifications: [
    {
      name: "AWS Certified AI Practitioner",
      issuer: "AWS",
      url: "https://cp.certmetrics.com/amazon/en/public/verify/credential/7716c92952c04d75910e44fb76d8f3f1",
    },
    {
      name: "Associate Data Scientist",
      issuer: "DataCamp",
      url: "https://www.datacamp.com/certificate/DSA0012033562292",
    },
    {
      name: "GitHub Foundations",
      issuer: "GitHub",
      url: "https://www.credly.com/badges/d7ea0b13-eb0b-4022-9bfd-809d3badb9b8/linked_in_profile",
    },
  ],
} as const;

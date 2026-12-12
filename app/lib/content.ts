export const names = [
  "daniel",
  "amy!",
  "joyce",
  "Nam",
  "Maron",
  "Hoang-Ha",
  "Jamie",
  "flo",
  "Evil Rabbit",
  "Randy Lim",
  "Camy",
  "joyce ❤️",
  "jonathan liu",
  "kdy1",
  "Ben South",
  "Amy",
  "Seb!!",
  "Andrew🫰🏻",
  "Mark fu",
  "jia chen",
  "Angela",
  "Jackie O",
  "Brandon Lee",
  "JacobMGEvans",
  "@nibzard",
  "Dhravya",
  "Pedro Duarte",
  "Pauline Narvas",
  "harsehaj",
  "Christopher Burns",
  "Sophie",
  "emmi",
  "Sam ko",
  "samyok",
  "wilso",
  "linus",
  "alistair",
  "Eddy",
  "Jeffrey Xie",
  "Patrick Altair",
  "Pabs",
  "mitul",
  "lakshay",
  "Logan",
  "Yav",
  "roburt",
  "lele",
  "Rauno Freiberg",
  "johnphamous",
  "Ch.Srijan",
  "Danny",
  "IRON BLOOM",
  "Neesh",
  "Mai",
  "yunbin bae",
  "Jean",
];

export const quote =
  "I’m an AI/ML Engineer. I live in Hamburg, Germany.";

export type Work = {
  slug: string;
  kicker: string;
  title: string;
  summary: string;
  external: string;
  externalLabel: string;
  image: string;
};

export const works: Work[] = [
  {
    slug: "regulaido",
    kicker: "AI Engineer at Pharos Labs",
    title: "Regulaido by Pharos Labs",
    summary:
      "Regulaido is an agentic platform for medical writing from Pharos Labs. Specialist agents handle systematic reviews, document research, drafting, and review, while an orchestrator routes each request and keeps the evidence traceable from source to final document.",
    external: "https://pharos-labs.com/regulaido",
    externalLabel: "https://pharos-labs.com/regulaido",
    image: "/work/regulaido.jpg",
  },
  {
    slug: "fleet",
    kicker: "Product and engineering",
    title: "Fleet",
    summary:
      "Fleet is a macOS workspace for running installed coding-agent CLIs side by side. A Rust daemon owns every agent process and its PTY, so closing the window leaves the sessions running and the app reattaches when you come back.",
    external: "https://github.com/nsrul/fleet",
    externalLabel: "https://github.com/nsrul/fleet",
    image: "/work/fleet.jpg",
  },
  {
    slug: "tally",
    kicker: "Product and engineering",
    title: "Tally",
    summary:
      "Tally is a macOS menu bar app for watching LLM spend and subscription quotas. It reads LiteLLM gateway spend and the plans already signed in on the Mac, tracks daily and monthly budgets, and warns before either one is exceeded.",
    external: "https://github.com/nsrul/tally",
    externalLabel: "https://github.com/nsrul/tally",
    image: "/work/tally.jpg",
  },
  {
    slug: "mldrills",
    kicker: "Product and engineering",
    title: "MLdrills",
    summary:
      "MLdrills is a practice platform for machine-learning problems you solve in the browser. Drills, tracks, and larger projects stay with the account, and grading runs in an isolated Python environment so the hidden tests never sit in the client.",
    external: "https://mldrills.com",
    externalLabel: "https://mldrills.com",
    image: "/work/mldrills.png",
  },
  {
    slug: "syntwin",
    kicker: "AI Engineer",
    title: "SynTwin",
    summary:
      "SynTwin is the platform and the agents that carry digital-twin workflows through long conversations. I worked on the orchestration, the prompts, and the call interface, so a tool that fails halfway through a turn does not take the rest of the session with it.",
    external: "https://syntwin.ai",
    externalLabel: "https://syntwin.ai",
    image: "/work/syntwin.png",
  },
  {
    slug: "mirage",
    kicker: "Open source",
    title: "Mirage by Strukto.ai",
    summary:
      "Mirage is a virtual terminal for AI agents from Strukto.ai. One shell sits over files, commands, and runtimes, so an agent reaches each service with the Unix tools it already knows. I contributed the Nextcloud compatibility and integration.",
    external: "https://github.com/strukto-ai/mirage",
    externalLabel: "https://github.com/strukto-ai/mirage",
    image: "/work/mirage.png",
  },
  {
    slug: "acl-anthology",
    kicker: "Course project",
    title: "ACL Anthology Search",
    summary:
      "ACL Anthology Search finds papers by what they mean, not by the keywords they happen to use. A question in plain language, or a paper you already have, comes back as an answer with citations.",
    external: "https://acla.nasrul.info",
    externalLabel: "https://acla.nasrul.info",
    image: "/work/acl-anthology.jpg",
  },
  {
    slug: "nicheformer",
    kicker: "Course project",
    title: "Federated Nicheformer",
    summary:
      "Federated Nicheformer fine-tunes a genomics model across separate regions of mouse brain data without moving the samples. A federated run reached 92.76% accuracy, against 94.45% when the same data was pooled in one place.",
    external: "https://github.com/nsrul/ft-nicheformer",
    externalLabel: "https://github.com/nsrul/ft-nicheformer",
    image: "/work/nicheformer.jpg",
  },
  {
    slug: "bioacoustics",
    kicker: "Course project",
    title: "Bioacoustic Sound Classification",
    summary:
      "This project trains a model to recognise animal calls from only a handful of labelled clips. I trained prototypical networks on log-mel and PCEN features, and compared a few architectures on the same episodic tasks.",
    external: "https://github.com/nsrul/prototypical-networks-bioacoustics",
    externalLabel: "https://github.com/nsrul/prototypical-networks-bioacoustics",
    image: "/work/bioacoustic.jpg",
  },
  {
    slug: "nasrul-info",
    kicker: "Design and engineering",
    title: "nasrul.info",
    summary:
      "This was nasrul.info through 2025. Home was a dark outliner for what I was doing, the menu opened onto work, consulting, writing, and resources, and each project had its own page.",
    external: "https://2025.nasrul.info",
    externalLabel: "https://2025.nasrul.info",
    image: "/work/nasrul-info.jpg",
  },
  {
    slug: "pettoo",
    kicker: "Software engineer",
    title: "Pettoo",
    summary:
      "Pettoo connects pet owners with services, bookings, and products in one backend. I designed the schema and the search, coordinated a team of three, and ran the API in containers on GCP.",
    external: "https://pettoo.de",
    externalLabel: "https://pettoo.de",
    image: "/work/pettoo.jpg",
  },
  {
    slug: "mytorch",
    kicker: "Product and engineering",
    title: "MyTorch",
    summary:
      "MyTorch is a small deep-learning library written to see what sits inside PyTorch. Tensors, reverse-mode differentiation, and the training loop are in NumPy, close to the PyTorch API, and a network trained with it reached 97.16% on MNIST.",
    external: "https://github.com/nsrul/mytorch",
    externalLabel: "https://github.com/nsrul/mytorch",
    image: "/work/mytorch.jpg",
  },
  {
    slug: "dats",
    kicker: "Research Assistant",
    title: "Discourse Analysis Tool Suite",
    summary:
      "The Discourse Analysis Tool Suite is a shared application for researchers working through large text collections, in place of a notebook only its author can run. I built the interface, the services, and the analysis paths behind them at the Language Technology Lab.",
    external: "https://dats.science",
    externalLabel: "https://dats.science",
    image: "/work/dats.jpg",
  },
];

export const posts: {
  slug: string;
  date: string;
  tags: string;
  title: string;
  excerpt: string;
}[] = [];

export const experience = [
  ["Pharos Labs / AI Engineer", "Now"],
  ["Universität Hamburg / Research Assistant", "Alongside studies"],
  ["SynTwin / AI Engineer", "Previously"],
] as const;

export const education = [
  ["Universität Hamburg / Master’s in Data Science and AI", "In progress"],
  ["Jamia Millia Islamia / Computer Science, New Delhi", "Bachelor’s"],
] as const;

export const interests = [
  "AI/ML engineer at Pharos Labs",
  "Master’s in Data Science and AI at Universität Hamburg",
  "Research assistant at the university",
  "Previously an AI engineer at SynTwin",
];

export const aboutPhotos = [
  "/photography/skylight.jpg",
  "/photography/cloak.jpg",
  "/photography/lantern.jpg",
  "/photography/museum.jpg",
];

export const gallery = [
  { src: "/photography/skylight.jpg", alt: "A glass grid skylight above dark ornate gallery arches and framed paintings.", title: "Skylight" },
  { src: "/photography/cloak.jpg", alt: "A standing figure draped in a heavy mottled cloak in a blue gallery, with two people nearby.", title: "Cloak" },
  { src: "/photography/lantern.jpg", alt: "A gold frame around a painting of a young man holding a lit lantern, on a gray wall.", title: "Lantern" },
  { src: "/photography/courtyard.jpg", alt: "A dark paved courtyard at night under a lit metal walkway between two buildings.", title: "Courtyard" },
  { src: "/photography/museum.jpg", alt: "A white doorway opening onto a checkered marble floor, a dark balustrade, and landscape paintings under gilded arches.", title: "Museum" },
];

export const v2Projects = [
  {
    color: "#05503a",
    ink: "#f2f7f4",
    title: "Regulaido by Pharos Labs",
    href: "https://pharos-labs.com/regulaido",
    kicker: "work",
    summary:
      "Regulaido is an agentic platform for medical writing from Pharos Labs. Specialist agents handle systematic reviews, document research, drafting, and review, while an orchestrator routes each request and keeps the evidence traceable from source to final document.",
    shots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=800&q=70",
    ],
  },
  {
    color: "#fd6824",
    ink: "#fff6f1",
    title: "Fleet",
    href: "https://github.com/nsrul/fleet",
    kicker: "product",
    summary:
      "Fleet is a macOS workspace for running installed coding-agent CLIs side by side. A Rust daemon owns every agent process and its PTY, so closing the window leaves the sessions running and the app reattaches when you come back.",
    shots: [
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=70",
    ],
  },
  {
    color: "#000000",
    ink: "#f5f5f4",
    title: "Tally",
    href: "https://github.com/nsrul/tally",
    kicker: "product",
    summary:
      "Tally is a macOS menu bar app for watching LLM spend and subscription quotas. It reads LiteLLM gateway spend and the plans already signed in on the Mac, tracks daily and monthly budgets, and warns before either one is exceeded.",
    shots: [
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=900&q=70",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=70",
    ],
  },
  {
    color: "#201f1d",
    ink: "#f6f4f1",
    title: "MLdrills",
    href: "https://mldrills.com",
    kicker: "product",
    summary:
      "MLdrills is a practice platform for machine-learning problems you solve in the browser. Drills, tracks, and larger projects stay with the account, and grading runs in an isolated Python environment so the hidden tests never sit in the client.",
    shots: [
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=70",
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=70",
    ],
  },
  {
    color: "#45304c",
    ink: "#f7f2f6",
    title: "SynTwin",
    href: "https://syntwin.ai",
    kicker: "work",
    summary:
      "SynTwin is the platform and the agents that carry digital-twin workflows through long conversations. I worked on the orchestration, the prompts, and the call interface, so a tool that fails halfway through a turn does not take the rest of the session with it.",
    shots: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?auto=format&fit=crop&w=800&q=70",
      "https://images.unsplash.com/photo-1555421689-491a97ff2040?auto=format&fit=crop&w=800&q=70",
    ],
  },
  {
    color: "#2b3245",
    ink: "#f3f5f8",
    title: "Mirage by Strukto.ai",
    href: "https://github.com/strukto-ai/mirage",
    kicker: "open source",
    summary:
      "Mirage is a virtual terminal for AI agents from Strukto.ai. One shell sits over files, commands, and runtimes, so an agent reaches each service with the Unix tools it already knows. I contributed the Nextcloud compatibility and integration.",
    shots: [
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=70",
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=70",
    ],
  },
  {
    color: "#2778c1",
    ink: "#f3f8fc",
    title: "ACL Anthology Search",
    href: "https://acla.nasrul.info",
    kicker: "course project",
    summary:
      "ACL Anthology Search finds papers by what they mean, not by the keywords they happen to use. A question in plain language, or a paper you already have, comes back as an answer with citations.",
    shots: [
      "/work/acl-anthology.jpg",
      "/work/acl-anthology.jpg",
    ],
  },
  {
    color: "#2158e8",
    ink: "#f4f7ff",
    title: "Federated Nicheformer",
    href: "https://github.com/nsrul/ft-nicheformer",
    kicker: "course project",
    summary:
      "Federated Nicheformer fine-tunes a genomics model across separate regions of mouse brain data without moving the samples. A federated run reached 92.76% accuracy, against 94.45% when the same data was pooled in one place.",
    shots: ["/work/nicheformer.jpg"],
  },
  {
    color: "#242220",
    ink: "#f6f6f6",
    title: "Bioacoustic Sound Classification",
    href: "https://github.com/nsrul/prototypical-networks-bioacoustics",
    kicker: "course project",
    summary:
      "This project trains a model to recognise animal calls from only a handful of labelled clips. I trained prototypical networks on log-mel and PCEN features, and compared a few architectures on the same episodic tasks.",
    shots: ["/work/bioacoustic.jpg"],
  },
  {
    color: "#0a0a0a",
    ink: "#f6f6f6",
    title: "nasrul.info",
    href: "https://2025.nasrul.info",
    kicker: "2025",
    summary:
      "This was nasrul.info through 2025. Home was a dark outliner for what I was doing, the menu opened onto work, consulting, writing, and resources, and each project had its own page.",
    shots: ["/work/nasrul-info.jpg"],
  },
  {
    color: "#cc0074",
    ink: "#fff5fa",
    title: "Pettoo",
    href: "https://pettoo.de",
    kicker: "software engineer",
    summary:
      "Pettoo connects pet owners with services, bookings, and products in one backend. I designed the schema and the search, coordinated a team of three, and ran the API in containers on GCP.",
    shots: ["/work/pettoo.jpg"],
  },
  {
    color: "#2158e8",
    ink: "#f4f7ff",
    title: "MyTorch",
    href: "https://github.com/nsrul/mytorch",
    kicker: "product",
    summary:
      "MyTorch is a small deep-learning library written to see what sits inside PyTorch. Tensors, reverse-mode differentiation, and the training loop are in NumPy, close to the PyTorch API, and a network trained with it reached 97.16% on MNIST.",
    shots: ["/work/mytorch.jpg"],
  },
  {
    color: "#242220",
    ink: "#f6f6f6",
    title: "Discourse Analysis Tool Suite",
    href: "https://dats.science",
    kicker: "research",
    summary:
      "The Discourse Analysis Tool Suite is a shared application for researchers working through large text collections, in place of a notebook only its author can run. I built the interface, the services, and the analysis paths behind them at the Language Technology Lab.",
    shots: ["/work/dats.jpg"],
  },
];

export const facts = [
  "AI/ML engineer at Pharos Labs",
  "Lives in Hamburg, Germany",
  "Master’s in Data Science and AI at Universität Hamburg",
  "Previously an AI engineer at SynTwin",
  "Research assistant at the university",
  "Computer science from Jamia Millia Islamia, New Delhi",
  "Regulaido, Fleet, Tally, MLdrills, SynTwin, Mirage, and Pettoo",
  "hi@nasrul.info",
];

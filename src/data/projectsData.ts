export interface Project {
  slug: string;
  coverAlt?: string;
  gallery?: { file: string; caption: string }[];
  title: string;
  summary: string;
  description: string[];
  techStack: string[];
  image: string;
  links: {
    demo?: string;
    github: string;
    playstore?: string;
    playstoreLabel?: string;
  };
}

export const featuredProjects: Project[] = [
  {
    slug: "polishly",
    title: "Polishly – Virtual nail polish try-on",
    summary: "Try nail polish colors, finishes, shapes, and nail art on your own hand photos.",
    description: [
      "Preview nail polish shades, 14 finishes (glossy, matte, chrome, glitter, velvet, cat-eye, and more), 8 patterns (French, ombre, aura, marble, tortoiseshell, foil), and per-nail or custom-image nail art using on-device nail detection that keeps photos on the phone.",
      "Includes 9 nail shapes with extension length control, custom color mixing, before-and-after comparison, saved looks, gallery sharing, shade alerts, offline use after the first try-on, and 6 languages on a shared Compose UI for Android and iOS backed by Supabase and Firebase."
    ],
    techStack: ["Kotlin Multiplatform", "Compose Multiplatform", "On-device ML (ONNX Runtime)", "Supabase", "Firebase"],
    image: "polishly_icon.png",
    coverAlt: "Polishly nail polish try-on preview with shades, finishes, nail art, and shapes",
    gallery: [
      { file: "try-on", caption: "Trying nail polish on a photo" },
      { file: "shade-mixing", caption: "Mixing a custom shade and depth" }
    ],
    links: { playstore: "https://play.google.com/store/apps/details?id=ai.nailart.app", github: "https://github.com/jemish-169/Polishly" }
  },
  {
    slug: "elite-paper",
    title: "Elite.Paper – Exam paper builder",
    summary: "Create, shuffle, and print school exam papers with answer keys.",
    description: [
      "Built a guided exam editor for teachers with reusable board/grade/subject blueprints, a searchable question bank, and optional OR alternatives.",
      "Added live A4 preview, shuffled paper variants, print-ready PDF exports, and automatically rebuilt answer keys."
    ],
    techStack: ["React", "TypeScript", "TanStack Start", "Supabase"],
    image: "elite-paper_icon.svg",
    links: { demo: "https://elite-paper.vercel.app/", github: "https://github.com/jemish-169/Elite.paper" }
  },
  {
    slug: "pdf-scanner",
    title: "PDF Scanner – Document capture",
    summary: "Scan paper documents, edit or sign PDFs, and organize files privately.",
    description: [
      "On-device document scanner and PDF toolkit built with ML Kit automatic edge detection, multi-page capture, image-to-PDF conversion, and offline OCR across five writing systems, with categories, search, sorting, and favorites.",
      "Sign (draw or type), reorder, rotate, annotate, watermark, number, merge, split, extract, compress with size preview, and password-protect or unlock PDFs with a pinch-to-zoom viewer, print and share tools, dark theme, no login or watermark, and 14 languages."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "MVI", "Clean Architecture", "Navigation 3", "Koin", "ML Kit", "PdfBox-Android", "DataStore", "Firebase"],
    image: "pro-scanner_icon.png",
    coverAlt: "PDF Scanner auto-edge document capture and PDF tools artwork",
    gallery: [
      { file: "document-scan", caption: "Capturing a document with automatic edge detection" },
      { file: "pdf-sign", caption: "Signing a PDF on-device" }
    ],
    links: { playstore: "https://play.google.com/store/apps/details?id=com.elite.scanner", playstoreLabel: "View EliteScan on Google Play", github: "https://github.com/jemish-169/PDF-Scanner" }
  },
  {
    slug: "agri-price",
    title: "Agri Price – Daily market yard prices",
    summary: "Check daily crop rates, price trends, and earnings across Gujarat markets.",
    description: [
      "Compare daily prices for 270+ crops across 190+ Gujarat market yards (including vegetable and fruit yards) with optional nearby yard discovery, 100-day price history, and 7/30/60/100-day trend graphs against the period average.",
      "Includes a crop value calculator (man, quintal, kilo), WhatsApp and app price-list sharing, Gujarati or English digits, larger text, light and dark themes, and offline Room caching fed by a Python and Supabase pipeline."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Supabase", "Python", "Room", "Koin", "Navigation 3", "Notifications", "Offline-first", "Material Design"],
    image: "/agri-price-icon.png",
    coverAlt: "Agri Price daily crop rates across 190+ Gujarat market yards",
    gallery: [
      { file: "market-prices", caption: "Daily crop prices at a selected market yard" },
      { file: "calculator", caption: "Estimating the value of a crop at a yard’s price" }
    ],
    links: { playstore: "https://play.google.com/store/apps/details?id=com.elite.agriprice", github: "https://github.com/jemish-169/Agri-Price" }
  },
  {
    slug: "bhagavad-gita",
    title: "Bhagavad Gita – Hindi and English verses",
    summary: "Read and listen to all Bhagavad Gita verses in three languages offline.",
    description: [
      "Read all 18 chapters and 701 verses in Sanskrit with transliteration, word meanings, 7 translations in Hindi and English, 16 commentaries across Sanskrit, Hindi, and English, and chapter summaries.",
      "Listen to Sanskrit recitation with auto-play, bookmark and share verses as image cards, set daily reading reminders, switch to dark mode, and revisit opened verses offline through Room caching."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "MVVM", "Koin", "Ktor", "Navigation 3", "Room", "DataStore", "MediaPlayer", "Notifications", "Supabase"],
    image: "gita_icon.png",
    coverAlt: "Bhagavad Gita in Sanskrit, Hindi, and English with audio recitation",
    gallery: [
      { file: "verse-reader", caption: "Reading a verse with transliteration and translation" },
      { file: "verse-audio", caption: "Listening to Sanskrit verse audio" }
    ],
    links: { playstore: "https://play.google.com/store/apps/details?id=com.practice.gita", github: "https://github.com/jemish-169/Bhagavad-Gita" }
  },
  {
    slug: "2048",
    title: "2048 – Number puzzle",
    summary: "Slide and merge number tiles across four boards, themes, and daily challenges.",
    description: [
      "Offline 2048 puzzle game in Jetpack Compose with 3×3, 4×4, 5×5, and 6×6 boards, goals from 1024 to Endless, undo moves, and a hammer tool to clear blocking tiles.",
      "Includes seeded Daily Challenge puzzles with streaks, a 2-minute Rush mode, 11 themes including Material You, synthesized sound and haptics, touch swipe plus arrow and WASD controls, portrait and landscape auto-save, a visual guide, board sharing, and per-board statistics."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Material 3", "MVP", "Navigation Compose", "Roborazzi", "Firebase", "Offline-first"],
    image: "2048_icon.png",
    coverAlt: "2048 number merge puzzle with pastel tiles and multiple board sizes",
    gallery: [
      { file: "game-play", caption: "Sliding and merging tiles on a 4×4 board" },
      { file: "daily-challenge", caption: "Solving the daily seeded puzzle challenge" }
    ],
    links: { playstore: "https://play.google.com/store/apps/details?id=com.app.slidesum", github: "https://github.com/jemish-169/2048" }
  },
  {
    slug: "tidy-paws",
    title: "Tidy Paws – 3D kitten game",
    summary: "3D kitten adventures, mini-games, and dress-up for kids.",
    description: [
      "Android game for children ages 3–10 with six explorable 3D places, 19 build-a-toy activities, musical instruments, bowling, flower matching, ice-cream stacking, dress-up outfits, badges, and four pet companions.",
      "Built with Java and Android WebView hosting Three.js/WebGL scenes, with offline core gameplay, no accounts or in-app purchases, gentle haptics, WebView failure recovery, and progress restoration across app restarts."
    ],
    techStack: ["Android", "Java", "Three.js", "JavaScript", "WebGL", "Android WebView", "Firebase"],
    image: "project-media/tidy-paws/cover.webp",
    coverAlt: "Pippin the kitten driving a wooden toy train through a meadow",
    gallery: [
      { file: "train-ride", caption: "Driving Pippin’s wooden toy train" },
      { file: "bowling", caption: "Playing the 3D bowling mini-game" }
    ],
    links: { github: "https://github.com/jemish-169/TidyPaws" }
  }
];

export const minorProjects: Project[] = [
  {
    slug: "reelmeter",
    title: "ReelMeter – Short-video tracker",
    summary: "Count short videos watched and set daily screen-time goals on your phone.",
    description: [
      "Kotlin Multiplatform app for tracking daily short-video counts, watch time, 7/30-day history, and personal goals with all activity stored locally on the device.",
      "Includes optional Android Accessibility Service auto-tracking with a floating counter, manual logging on Android and iOS, and animated light/dark theme transitions."
    ],
    techStack: ["Kotlin Multiplatform", "Compose Multiplatform", "Android Accessibility Service", "Jetpack DataStore", "Coroutines"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/ReelMeter" }
  },
  {
    slug: "android-launcher",
    title: "Android-Launcher – App scaffolding",
    summary: "Web tool that builds starter Android projects from templates.",
    description: [
      "Built a web tool that generates downloadable Android starter projects from configurable templates.",
      "Used Python and Jinja2 to generate files, with a Netlify frontend and an AWS Lambda backend."
    ],
    techStack: ["Web App", "Python", "Jinja2", "Docker", "AWS Lambda", "Netlify"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Android-Launcher" }
  },
  {
    slug: "fitness91",
    title: "Fitness91 – Workout and meal tracker",
    summary: "Track daily workouts, facial exercises, meal plans, and weekly fitness progress.",
    description: [
      "Built an Android app for tracking workouts, facial exercises, and meal plans with progress dashboards backed by Supabase.",
      "Added a local-first fitness journal with date-versioned routines, weekly step syncing, and per-exercise load history."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Coroutines", "Hilt", "MVVM", "Clean Architecture", "Animations", "Material Design"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Fitness91" }
  },
  {
    slug: "stocky",
    title: "Stocky – Inventory and POS",
    summary: "Manage shop inventory, record sales, and create customer PDF bills.",
    description: [
      "Built an inventory and sales app with PDF invoices and analytics.",
      "Used Supabase RPCs to handle concurrent transactions."
    ],
    techStack: ["Android", "Kotlin", "Supabase", "Jetpack Compose", "Coroutines", "Hilt", "MVVM", "Clean Architecture", "Animations", "Material Design"],
    image: "stocky_icon.png",
    links: { github: "https://github.com/jemish-169/Stocky" }
  },
  {
    slug: "travenor",
    title: "Travenor – Travel booking prototype",
    summary: "Travel app prototype for browsing destinations and planning trips.",
    description: [
      "Built a travel-booking prototype.",
      "Added onboarding, destination search, and animated navigation."
    ],
    techStack: ["Android", "Kotlin", "Jetpack Compose", "Coroutines", "Animations", "Material Design"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Travenor" }
  },
  {
    slug: "cricketscore",
    title: "CricketScore – Live cricket scoring",
    summary: "Track live cricket runs, wickets, and overs shared across friends' phones.",
    description: [
      "Built a live cricket score tracker with automatic run totals, strike changes, and bowler management.",
      "Used Firebase to share match state across devices."
    ],
    techStack: ["Android", "Kotlin", "XML", "Firebase Realtime Database", "Navigation Component", "Material Design"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/CricketScore" }
  },
  {
    slug: "trello",
    title: "Trello – Collaborative project boards",
    summary: "Organize team tasks with shared boards, lists, cards, and user roles.",
    description: [
      "Built a Trello-style app with real-time collaboration using Firebase.",
      "Added boards, lists, cards, and role-based permissions."
    ],
    techStack: ["Android", "Kotlin", "XML", "Firebase", "Cloud Firestore", "Modular Architecture", "Coroutines", "Material Design"],
    image: "trello_icon.png",
    links: { github: "https://github.com/jemish-169/Trello" }
  },
  {
    slug: "helpdesk",
    title: "HelpDesk – Support ticketing",
    summary: "Internal app to create, assign, and track support tickets.",
    description: [
      "Built a Power Apps tool for creating, assigning, and updating support tickets.",
      "Used SharePoint for storage and Power Automate for email notifications."
    ],
    techStack: ["Microsoft Power Platform", "SharePoint", "Canvas App", "Power Automate", "Connectors"],
    image: "helpdesk_icon.png",
    links: { github: "https://github.com/jemish-169/HelpDesk" }
  },
  {
    slug: "mausam",
    title: "Mausam – Local weather forecasts",
    summary: "Check current weather, hourly forecasts, and sunrise times for any city.",
    description: [
      "Built a weather app for current conditions, hourly forecasts, and astronomy data.",
      "Integrated WeatherAPI with Retrofit."
    ],
    techStack: ["Android", "Kotlin", "XML", "Retrofit", "Lottie"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Mausam" }
  },
  {
    slug: "buzztalk",
    title: "BuzzTalk – Social feeds and chat",
    summary: "Social app for sharing posts, commenting, and real-time group chatting.",
    description: [
      "Built a social app with posts, comments, and tagging.",
      "Used Socket.IO for real-time chat and Retrofit for REST API calls."
    ],
    techStack: ["Android", "Kotlin", "XML", "MVVM", "Retrofit", "Hilt", "Socket.IO"],
    image: "buzztalk_icon.png",
    links: { github: "https://github.com/jemish-169/BuzzTalk" }
  },
  {
    slug: "chat-ai",
    title: "ChatAI – Android client for Gemini",
    summary: "Mobile chat app for talking with Google's Gemini AI.",
    description: [
      "Android WebView app for chatting with Google's Gemini AI.",
      "Includes an onboarding FAQ and user guide."
    ],
    techStack: ["Android", "Kotlin", "XML", "WebView"],
    image: "/placeholder.svg",
    links: { github: "https://github.com/jemish-169/Chat-AI" }
  },
  {
    slug: "brighter",
    title: "Brighter – Photo filters and editing",
    summary: "Photo editor with filters, frames, brightness sliders, and local saving.",
    description: [
      "Built a photo editor with filters, frames, and brightness controls.",
      "Used Lottie for animations and saved edited photos locally."
    ],
    techStack: ["Android", "Kotlin", "XML", "Lottie", "DS Photo Editor SDK"],
    image: "brighter_icon.png",
    links: { github: "https://github.com/jemish-169/Brighter" }
  }
];

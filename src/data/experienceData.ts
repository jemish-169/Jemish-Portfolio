interface Experience {
  title: string;
  company: string;
  period: string;
  skills: string[];
  responsibilities: string[];
  project?: { name: string; url: string };
}

export const experiences: Experience[] = [
  {
    title: "Software Engineer I",
    company: "Genuin LLP",
    period: "Apr 2026 – Present",
    skills: [
      "Android SDK Development", "Kotlin", "Jetpack Compose", "ExoPlayer", "Coroutines", "Kotlin Flow",
      "MVI", "Dagger", "Meta Audience Network", "Google Ad Manager", "Pangle", "Performance Optimization"
    ],
    responsibilities: [
      "Built multi-feed playback orchestration across carousel, fullscreen, and sectioned feeds with pooled-player reuse, leak recovery, audio focus handling, and depth-counted handoffs so videos keep playing without restarts or overlapping audio.",
      "Cut carousel-to-fullscreen transitions from ~400 ms to ~220 ms by keeping the same player active across open and close.",
      "Built the StandardWall nested pager layout with custom gesture arbitration, race-safe programmatic scrolling, Explore-in-wall routing, and a Compose Canvas seekbar with sprite-sheet scrub previews.",
      "Built server-driven Compose layouts and playback settings so clients could adjust feeds, autoplay, and looping without an SDK release.",
      "Built Community, Group, and Profile modules with MVI state handling for invites, join requests, moderation, and brand creator flows, sharing sheets, dialogs, and use cases through Core/socialcore.",
      "Integrated Meta, Google Ad Manager (with Meta bidding), and Pangle native ads behind one shared layout, with card-to-fullscreen ad lending, a 10-second impression watchdog, and US Limited Data Use privacy controls.",
      "Built host-app creation hand-offs so the SDK's Create buttons open the host app's group, post, and community flows with per-group upload tracking and main-thread, once-only callbacks.",
      "Reduced recomposition, memory, and main-thread work using staticCompositionLocalOf, derivedStateOf, frozen-frame masking with deferred fullscreen chrome, in-memory login checks, and off-main-thread subsampled image cropping with OOM handling.",
      "Moved colors and dimensions into BGColorPalette and design tokens, and split Compose UI into CoreUI with a per-client brand theme contract."
    ]
  },
  {
    title: "Software Engineer L2",
    company: "Crest Infosystems Pvt. Ltd.",
    period: "Jun 2024 – Apr 2026",
    skills: [
      "Android Development", "Kotlin", "Jetpack Compose", "Compose Multiplatform", "Java", "XML",
      "Room", "WorkManager", "Retrofit", "SOAP", "GraphQL", "CI/CD", "Pagination", "POS Systems", "Barcode Scanning"
    ],
    responsibilities: [
      "Automated nightly Android builds for three product flavors across three repositories, saving QA and release teams 30 minutes a day.",
      "Improved POS checkout, reducing transaction completion time by 20% with parallel payment API calls and local recovery. Loaded UI fragments dynamically for different devices.",
      "Built a cross-platform project management app with custom signature capture, path smoothing, and gesture handling for task approvals. Worked on a multiplatform POS with barcode scanning and sales reports.",
      "Built offline delivery with automatic sync, added ROA and ADJ modules, integrated Expinet payments, and added GraphQL-backed loyalty programs.",
      "Used Firebase Crashlytics to identify and fix crash sources, reducing app crashes by about 60%."
    ]
  },
  {
    title: "Software Engineer L1",
    company: "Crest Infosystems Pvt. Ltd.",
    period: "Dec 2023 – Jun 2024",
    skills: [
      "Android Development", "Kotlin", "XML", "Jetpack Compose", "MVVM", "Clean Architecture",
      "Dagger & Hilt", "Room", "Coroutines", "WorkManager", "AlarmManager"
    ],
    responsibilities: [
      "Added barcode-based search and pagination to a warehouse management app.",
      "Built Android features with Jetpack Compose and coroutines, and used WorkManager, AlarmManager, push notifications, and Android storage APIs."
    ]
  },
  {
    title: "Web Development Intern",
    company: "Tatvasoft",
    period: "May 2023 – Jun 2023",
    skills: ["Web Development", "React", "HTML5", "CSS3", "REST APIs", "Axios", "Material UI", "Formik", "React-Toastify"],
    responsibilities: [
      "Built a React bookstore with account registration, catalog search, and a shopping cart.",
      "Connected the frontend to REST APIs with Axios and built forms with React Hooks, Material UI, and Formik."
    ],
    project: { name: "BookKart", url: "https://github.com/jemish-169/BookKart" }
  },
  {
    title: "Android Development Intern",
    company: "Infinity Brains",
    period: "May 2022 – Aug 2022",
    skills: ["Android Development", "Kotlin", "XML", "MVVM", "Retrofit", "SQLite", "REST APIs"],
    responsibilities: [
      "Updated dashboard, navigation, and profile screens in a team management app.",
      "Added spreadsheet uploads for bulk work entries, saving about six minutes per use.",
      "Cached Indian city names locally, cutting loading time by about two seconds."
    ]
  }
];

/* ==========================================================================
   SITE DATA — every fact shown on the page lives in this one file.
   Edit here; the page re-renders from it. Facts come from profile.md.
   ========================================================================== */

window.SITE = {
  profile: {
    name: "Hamza Madoo",
    short: "HAMZA",
    initials: "HM",
    role: "Senior Software Engineer — Android",
    className: "ANDROID ENGINEER",
    base: "Erlangen, Bavaria, Germany",
    baseShort: "ERLANGEN",
    experience: "10",                 // from profile: "10 years of experience"
    email: "hamzamadoo@gmail.com",
    linkedin: "https://www.linkedin.com/in/hamzamadoo",

    // Set to true to show the "open to new roles" banner + work-authorization line.
    // Off by default: this page is public, including to your current employer.
    openToWork: false,
    openToWorkText: "Open to Android roles in Germany — Erlangen · Nuremberg · Munich · remote / hybrid",
    workAuth: "German permanent residency (Niederlassungserlaubnis) · no visa sponsorship required",

    bootLines: [
      "Booting HM-OS ... modules loaded.",
      "Hi, I'm Hamza — I build Android software.",
      "Automotive, smartphone, Smart TV and wearables.",
      "Pick a tile below to explore."
    ],

    about: [
      "I'm a Senior Android Engineer with <b>10 years of experience</b> building apps for <b>cars, phones, Smart TVs and wearables</b>.",
      "At e.solutions GmbH in Erlangen, I build <b>Android Automotive</b> software with premium German OEMs. I own shipped <b>Jetpack Compose</b> interfaces from end to end, and build reusable components and SDKs used across 3 car brands.",
      "I care about <b>clean architecture</b>, solid tests and usable interfaces, backed by an <b>M.Sc. in Usability Engineering</b>. I use <b>AI agents</b> daily for coding, review and debugging, and I review everything they produce before merging."
    ],

    sideQuests: ["Hosting & organizing social events", "Running", "Reading", "Cooking"]
  },

  /* Skill cards. "evidence" (card back) is taken from the experience in profile.md. */
  skills: [
    { name: "Kotlin",             icon: "K",   type: "Language",     evidence: "Main language for modern Android work, with Coroutines, Flow and LiveData for asynchronous, reactive code." },
    { name: "Java",               icon: "J",   type: "Language",     evidence: "Android apps since 2014. Also delivered a 3-month Core Java course to 20 students at APTECH." },
    { name: "Jetpack Compose",    icon: "◧",   type: "UI",           evidence: "Shipped climate and vehicle-settings UIs, navigation flows and reusable components. Migrated legacy UI at two companies." },
    { name: "Android Automotive", icon: "◎",   type: "Platform",     evidence: "Multi-module HMI software with premium German OEMs, including Porsche, Bentley and Audi." },
    { name: "Vehicle HMI",        icon: "⚙",   type: "Platform",     evidence: "Calibration interfaces for Drive Modes, Battery Charging, Seats, Climate, Tire Pressure Monitoring and Glass Roof." },
    { name: "Multi-Display UI",   icon: "▦",   type: "Platform",     evidence: "UI across mobile, automotive infotainment, Android TV and wearable screen sizes." },
    { name: "Clean Architecture", icon: "◇",   type: "Architecture", evidence: "Clean Architecture with MVVM, MVP and MVC across multi-module projects." },
    { name: "SDK Development",    icon: "⧉",   type: "Architecture", evidence: "Built libraries and SDKs for generating and distributing 2D/3D graphics across 3 car brands." },
    { name: "Gradle Flavors",     icon: "⑂",   type: "Build",        evidence: "Re-architected a single-brand graphics module into a flavor-based system reused across OEMs." },
    { name: "Hilt · Dagger · Koin", icon: "⊕", type: "Architecture", evidence: "Dependency-injection standards adopted and upheld through structured code reviews." },
    { name: "Coroutines & Flow",  icon: "≋",   type: "Async",        evidence: "ECU signals and REST APIs integrated with reactive streams, Flow and LiveData. RxJava / RxAndroid too." },
    { name: "Retrofit & Room",    icon: "⇅",   type: "Data",         evidence: "REST and SOAP via Retrofit, OkHttp, Volley, Moshi and Gson, with Room / SQLite caching." },
    { name: "Testing",            icon: "✓",   type: "Quality",      evidence: "Raised unit test coverage from 50% to 70% across multiple car modules. JUnit, Espresso, Mockk, Mockito." },
    { name: "Jenkins CI/CD",      icon: "▶",   type: "DevOps",       evidence: "Maintained and optimized Jenkins pipelines, resolving build failures for on-time delivery. Git & Bitbucket." },
    { name: "Maps & GPS",         icon: "⌖",   type: "APIs",         evidence: "Location-based search features built with Maps and GPS APIs." },
    { name: "Agentic Coding",     icon: "✦",   type: "AI",           evidence: "Tabnine agents at work, Claude Code in personal projects. I review all agent output before merging." },
    { name: "Python",             icon: "Py",  type: "Language",     evidence: "Certification in Python — IIT Madras & NPTEL (2020)." },
    { name: "Usability Eng.",     icon: "☺",   type: "UX",           evidence: "M.Sc. in Usability Engineering, Hochschule Rhein-Waal, Germany." }
  ],

  /* Full toolkit, shown as chips under the cards. */
  toolkit: [
    "Kotlin", "Java", "Python", "SQL", "HTML", "XML", "JavaScript",
    "Jetpack Compose", "Lifecycle", "Navigation", "WorkManager", "Paging", "View/Data Binding",
    "MVVM", "MVP", "MVC", "Clean Architecture", "Multi-module", "Material Design",
    "Hilt", "Dagger", "Koin", "Coroutines", "Flow", "LiveData", "RxJava", "RxAndroid",
    "REST", "SOAP", "Retrofit", "OkHttp", "Volley", "Moshi", "Gson", "Room", "SQLite",
    "JUnit", "Espresso", "Mockk", "Mockito", "Git", "Bitbucket", "Jenkins", "Gradle",
    "Android Studio", "IntelliJ IDEA", "Postman", "Jira", "Confluence", "Tabnine", "Tabnine CLI", "Claude Code", "Agile / Scrum"
  ],

  missions: [
    {
      title: "Senior Software Engineer, Android Automotive",
      org: "e.solutions GmbH · Erlangen",
      period: "Nov 2023 — Present",
      status: "active",
      tags: ["AAOS", "HMI", "Compose", "SDKs", "Jenkins", "Agentic Coding"],
      points: [
        "Co-engineered multi-module automotive HMI software with premium German OEMs, including Porsche, Bentley and Audi.",
        "Owned end-to-end delivery of shipped climate and vehicle-settings interfaces in Jetpack Compose.",
        "Designed calibration interfaces for Drive Modes, Battery Charging, Seats, Climate, Tire Pressure Monitoring and Glass Roof.",
        "Delivered driver-assistance and safety-warning controls: blind-spot, lane-departure, fatigue and distance warnings.",
        "Built Compose navigation flows and reusable components within a multi-brand UI framework.",
        "Built libraries and SDKs for generating and distributing 2D/3D graphics across 3 car brands and 4 platform targets.",
        "Re-architected a single-brand graphics module into a flavor-based system reused across OEMs.",
        "Migrated legacy XML layouts to Jetpack Compose with unidirectional data flow.",
        "Built a graphical ADB tool with clickable controls for changing vehicle and app states during testing.",
        "Integrated Tabnine AI agents into daily code generation, peer review and debugging, reviewing all output before merging.",
        "Won an internal Tabnine hackathon with a team: a web app that generates stories by age group, genre and length, with PDF book export."
      ],
      loot: "Unit test coverage 50% → 70% across multiple car modules"
    },
    {
      title: "Software Engineer, Android (Level 2)",
      org: "Priceline Technology",
      period: "Jun 2021 — Sep 2022",
      status: "done",
      tags: ["Compose", "Coroutines", "Flow", "A/B testing", "Testing"],
      points: [
        "Built and maintained unit, integration and UI test suites across core modules.",
        "Migrated legacy UI components to Jetpack Compose.",
        "Integrated REST APIs with coroutines, flow and database caching.",
        "Shipped features with A/B testing alongside product, design and QA."
      ],
      loot: "Helped reduce production regressions through a shared test strategy"
    },
    {
      title: "Software Engineer, Android",
      org: "Wcities Content Solutions",
      period: "Aug 2018 — Nov 2020",
      status: "done",
      tags: ["Infotainment", "Android TV", "Wearables", "Maps/GPS"],
      points: [
        "Turned UI/UX designs into production code for mobile, automotive infotainment, Android TV and wearables.",
        "Integrated Maps and GPS for location-based search.",
        "Created a multi-display UI for automotive and wearable screen sizes."
      ],
      loot: "One codebase, four screen families"
    },
    {
      title: "Software Engineer, Android",
      org: "NeoSOFT Technologies",
      period: "Dec 2014 — May 2018",
      status: "done",
      tags: ["Java", "Scanners", "Ads APIs", "Unit tests"],
      points: [
        "Integrated hand-held scanners and printers for warehouse inventory audits.",
        "Implemented Ads APIs for banner and full-screen ads.",
        "Gathered requirements directly with clients and turned them into technical specifications."
      ],
      loot: "Outstanding Performer Award — 2016 & 2017"
    },
    {
      title: "Java Instructor",
      org: "APTECH Computer Education",
      period: "Apr 2012 — Jun 2012",
      status: "done",
      tags: ["Core Java", "Teaching", "OOP"],
      points: [
        "Delivered a 3-month Core Java program to a batch of 20 students.",
        "Covered OOP, collections, exception handling, multithreading and file I/O."
      ],
      loot: "20 new Java developers"
    }
  ],

  academy: [
    { title: "M.Sc. Usability Engineering",  org: "Hochschule Rhein-Waal, Germany", period: "2022 — 2025", tags: ["UX", "HCI"] },
    { title: "M.Sc. Computer Science",       org: "University of Mumbai, India",    period: "2012 — 2014", tags: ["CS"] },
    { title: "B.Sc. Computer Science",       org: "University of Mumbai, India",    period: "2009 — 2012", tags: ["CS"] }
  ],

  trophies: [
    { icon: "🏆", title: "Winner (Team), Internal Tabnine Hackathon", org: "e.solutions GmbH", year: "2026" },
    { icon: "📜", title: "Tabnine AI Code Generation Training", org: "IT-Schulungen.com", year: "2026" },
    { icon: "📜", title: "Tabnine CLI Training", org: "IT-Schulungen.com", year: "2026" },
    { icon: "🏅", title: "Outstanding Performer Award", org: "NeoSOFT Technologies", year: "2017" },
    { icon: "🏅", title: "Outstanding Performer Award", org: "NeoSOFT Technologies", year: "2016" },
    { icon: "📜", title: "Certification in Python",    org: "IIT Madras & NPTEL",   year: "2020" }
  ],

  languages: [
    { name: "English",     level: "Full professional", fill: 92 },
    { name: "German",      level: "B1 · studying B2",  fill: 55 },
    { name: "Urdu / Hindi", level: "Native",           fill: 100 },
    { name: "Marathi / Arabic", level: "Elementary",   fill: 22 }
  ],

  /* Site-interaction badges (the gamified part). */
  badges: [
    { id: "boot",      icon: "⏻", title: "Powered On",       hint: "Load the page." },
    { id: "lore",      icon: "📖", title: "Read the Manual",  hint: "Scroll to About." },
    { id: "flip",      icon: "🂠", title: "Card Flipper",     hint: "Flip a skill card." },
    { id: "explorer",  icon: "🧭", title: "Explorer",         hint: "Hover every menu tile." },
    { id: "night",     icon: "🌓", title: "Day & Night",      hint: "Switch the theme." },
    { id: "console",   icon: "⌨", title: "Shell Access",     hint: "Open the console." },
    { id: "devmode",   icon: "🛠", title: "Developer Mode",   hint: "Tap something 7 times." },
    { id: "recompose", icon: "♻", title: "Recomposed",       hint: "Type a Jetpack word." }
  ],

  storageKey: "hmos.v1"
};

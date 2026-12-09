/* Single source of content for all three portfolio versions.
   House rules: no invented numbers, projections labelled, no en or em dashes, British spelling. */
window.RV = {
  person: {
    name: "Reshwadithya V B",
    first: "Reshwadithya",
    last: "V B",
    full: "Reshwadithya Vadumangudi Balasundaram",
    email: "reshwadithya@gmail.com",
    linkedin: "https://www.linkedin.com/in/vbreshwadithya",
    city: "Bengaluru",
    tz: "Asia/Kolkata",
    now: "Business Development & Product Management at Huzo",
    statement: "Product, strategy and business development. I research the market, make the plan, and build the product myself.",
    open: "Open to product, strategy and business development roles",
    relocate: "Based in Bengaluru, open to relocation",
    languages: "Tamil, English, Hindi, French",
    facts: [
      "Business Development & Product Management at Huzo",
      "MBA in International Business, IIFT Delhi; B.E. Mechanical, BIT Mesra",
      "35+ projects, proposals and RFPs across 8 regions at RocSearch",
      "Co-founded a health-tech start-up and raised INR 2.5M from 6 angels",
      "Represented India at bridge in 5 countries"
    ]
  },

  huzo: {
    id: "huzo",
    name: "Huzo",
    icon: "assets/huzo-icon.png",
    kind: "Strength training app",
    line: "A strength training log that maps your week, built for Indian lifters.",
    title: "Took a strength training app from first spec to launch on Google Play and the web.",
    year: "2026",
    dates: "Feb 2026 - Present",
    role: "Business Development & Product Management",
    status: "Live on Google Play and the web",
    audience: "18 to 34 year old regular strength trainees",
    stack: ["Kotlin", "Jetpack Compose", "Next.js", "Supabase"],
    metric: { n: "2 platforms", l: "Google Play and the web, from first spec" },
    lens: ["product", "ai", "bd"],
    play: "https://play.google.com/store/apps/details?id=app.huzo.android",
    site: "https://explore.huzo.app",
    problem: "Workout logs record sets and reps, but they rarely show what the week did to your body. Huzo's promise is in its launch line: your week, mapped, not just logged.",
    product: [
      ["Core logging loop", "Start an activity, log sets, then validate it so it counts toward the week."],
      ["Weekly muscle map", "Every set lights up the muscles it trained, front and back, for the day and the week."],
      ["Crew", "Shared streaks for groups of 2 to 5 lifters, so training partners keep each other going."],
      ["History and insights", "Each past week keeps its own map, with trends, volume and streaks over time."],
      ["Programs", "Build a plan or start from a template, then reuse it every week."]
    ],
    gtm: [
      ["Partnerships", "2 outreach playbooks, one for creators and one for gyms."],
      ["Brand and launch", "Brand, launch plan and a marketing kit, produced with GrowthOS."],
      ["Pricing restraint", "No ads and free early access. Pro pricing is held until retention data is in."],
      ["Beta", "Beta testing with 20+ testers before launch."]
    ],
    outcome: "Launched on Google Play and the web. The active user base is growing steadily.",
    shots: [
      ["assets/huzo-dashboard.jpg", "Today: the muscle map fills in as you log"],
      ["assets/huzo-session.jpg", "A live session, with Crew one tap away"],
      ["assets/huzo-validated.jpg", "Validated: the workout counts toward the week"],
      ["assets/huzo-history-heat.jpg", "History: every week keeps its own map"],
      ["assets/huzo-insights.jpg", "Insights: workouts, sets, volume and streaks"],
      ["assets/huzo-programs.jpg", "Programs: reusable plans from templates"]
    ],
    card: ["assets/growthos-huzo-card.jpg", "Launch card for Huzo, made with GrowthOS"]
  },

  roles: [
    {
      id: "huzo", org: "Huzo", title: "Business Development & Product Management",
      dates: "Feb 2026 - Present", place: "Bengaluru", case: "huzo",
      headline: "Took Huzo from first spec to launch on 2 platforms, and own its go-to-market.",
      points: [
        ["product ai", "Took Huzo from first spec to launch on 2 platforms, Google Play and huzo.app, defining the core logging loop, the weekly muscle map and Crew shared streaks for 2 to 5 lifters. Built with Kotlin, Jetpack Compose, Next.js and Supabase."],
        ["bd strategy", "Built the go-to-market plan: 2 partnership outreach playbooks for creators and gyms, brand, launch plan and a marketing kit. No ads, free early access, and Pro pricing held until retention data is in."],
        ["product", "Ran beta testing with 20+ testers before launch. The active user base is now growing steadily."]
      ]
    },
    {
      id: "rocsearch", org: "RocSearch", title: "Associate Manager, Strategic Research & Advisory",
      dates: "May 2025 - Jan 2026", place: "New Delhi",
      headline: "Delivered 35+ projects across 8 regions, and led business development for a Japanese government trade body.",
      points: [
        ["bd", "Headed business development for a prominent Japanese government trade body, matching 20+ Japanese and Indian companies for business tie-ups in one engagement, centred on the Semiconductor India and Electronics India conferences."],
        ["strategy bd", "Delivered 35+ projects, proposals and RFPs for trade and technology clients in Europe, Japan, Vietnam, Australia, the Middle East, India, Mexico and the USA."],
        ["ai", "Automated whitepaper and blog production with n8n, Hugging Face and LLM pipelines, improving research delivery efficiency by 50%."],
        ["product", "Led the Trade Portal, the firm's showcase for its trade capabilities: wrote the PRDs and roadmap and shipped it in Framer. Senior management credited it with helping convert trade clients in pitches."],
        ["strategy", "Advised on a $326M immersion cooling market for Middle East and Indian data centres, and authored 9+ whitepapers on the India-UK FTA covering tariffs, non-tariff barriers and rules of origin."]
      ]
    },
    {
      id: "shopsy", org: "Flipkart (Shopsy)", title: "Product Management Extern",
      dates: "Dec 2024 - Mar 2025", place: "Bengaluru",
      headline: "Showed Meesho held 91% of the market, then proposed how Shopsy should answer.",
      points: [
        ["strategy", "Ran competitive analysis revealing Meesho's 91% market share, which shaped Shopsy's tiered commission and influencer-led awareness campaigns for Tier-2 and Tier-3 cities."],
        ["strategy bd", "Designed a referral-based reseller strategy projecting +20-30% GMV and 100K+ resellers onboarded in 12 months."],
        ["product", "Proposed a user-generated reels feature, backed by SQL cohort analysis and APAC benchmarks, targeting +151% conversion and +28% engagement; prototyped video reviews and live commerce in Figma."]
      ],
      note: "GMV, reseller, conversion and engagement figures are projections from the proposals, not shipped results."
    },
    {
      id: "puma", org: "PUMA Group", title: "Summer Sprint Intern, Sales Strategy",
      dates: "Apr 2024 - Jun 2024", place: "Bengaluru",
      headline: "Found INR 4.65 crore in potential sales after field research across 55 stores.",
      points: [
        ["strategy bd", "Analysed stores contributing 60% of revenue and identified INR 4.65 crore in potential sales, benchmarking against Skechers, Adidas, Reebok and USPA."],
        ["strategy", "Ran field research across 55 stores in 13 cities and 8 states, then implemented visual merchandising changes across 122 counters with 6 cross-functional teams and 16 Area Retail Associates."],
        ["ai product", "Automated store data collection with Python, SQL, Power Automate and Power BI, cutting manual workload by 75% and saving about 15 hours a week."]
      ]
    },
    {
      id: "zivola", org: "Zivola LLP", title: "Co-Founder & Partner, online healthcare consultations",
      dates: "Jul 2022 - Dec 2023", place: "Salem",
      headline: "Co-founded a health-tech start-up, raised INR 2.5M from 6 angels and grew valuation 3x in a year.",
      points: [
        ["bd", "Led fundraising of INR 2.5 million in seed funding from 6 angel investors, growing the company's valuation 3x within the first year."],
        ["bd", "Hired and led a 6-member team across marketing, design and product, and built an initial pipeline of 10+ client businesses."],
        ["product strategy", "Launched 2 new service offerings worth about 35% of early revenue, and cut data collection costs by 60% with an online survey system and Power BI dashboards."]
      ]
    }
  ],

  builds: [
    {
      id: "snera", name: "Snera", icon: "assets/app-snera.svg", hue: "#8265ff",
      kind: "macOS app", year: "2026", lens: ["ai", "product"],
      line: "Private voice dictation for macOS.",
      title: "Speak anywhere on a Mac, and clean text lands at the cursor without leaving the machine.",
      status: "Working app, released as a DMG",
      role: "Solo: product, design and engineering",
      stack: ["TypeScript", "Electron", "whisper.cpp on Metal", "Ollama"],
      metric: { n: "On-device", l: "speech, cleanup and history by default" },
      problem: "Dictation tools usually send your voice to a server and paste a raw transcript. Snera keeps the whole loop on the laptop and hands back text you would actually send.",
      does: [
        ["Hold to talk", "Hold Option and Space to dictate, or tap once for sticky mode. A live pill shows the waveform, a timer and partial text."],
        ["Command Mode", "Select text, speak an instruction, and the rewrite is pasted in place."],
        ["A style per app", "Casual in Slack, terse in Jira, formal in Mail, picked by the app in front."],
        ["Learns your words", "A personal dictionary learns from your corrections; short spoken snippets expand into saved text."],
        ["History with insights", "Words per minute, streaks and top apps, with audio replay."]
      ],
      how: [
        "Mic capture through ffmpeg",
        "whisper.cpp on Apple Silicon transcribes 2.5 second segments on a warm server",
        "Cleanup by local Ollama, a cloud key you bring, or a rule engine that needs nothing",
        "Clean text pasted at the cursor and saved to local history"
      ],
      decisions: [
        ["Private by default", "Speech, cleanup and history stay on the device. A Local-Only mode refuses every network path."],
        ["Never fully broken", "With no model installed, a rule engine still cleans the text, so the core promise holds."],
        ["Keep the model warm", "A resident whisper server avoids reloading the model, so each segment comes back fast."]
      ],
      proof: [["4", "writing styles: email, commit, jira, raw"], ["2.5s", "segments transcribed while you speak"], ["0", "network calls in Local-Only mode"]]
    },
    {
      id: "killer", name: "Killer", icon: "assets/app-killer.svg", hue: "#ff4d5e", glyph: "K",
      kind: "Open-source video tool", year: "2026", lens: ["ai", "product"],
      line: "Long videos in, vertical shorts out, with a score that shows its working.",
      title: "Turns long videos into vertical shorts, and explains why each clip was picked.",
      status: "Open source, runs fully local",
      role: "Solo: product and engineering",
      stack: ["Python", "ffmpeg", "faster-whisper", "MCP"],
      metric: { n: "3.1x", l: "faster than real time on benchmark" },
      problem: "Clipping tools hand back a bare virality number. A creator cannot tell why a clip was chosen, or what to do differently next time.",
      does: [
        ["Clip anything", "A file or a URL becomes 9:16, 4:5 or 1:1 clips with word-level captions and a hook card."],
        ["A score with evidence", "Every clip ships with its breakdown: hook, emotion, clean entry, pacing and payoff, each with the reason."],
        ["Live streams", "Clips live streams from spikes in chat activity."],
        ["Upload kits", "One master that every major short-video platform accepts, plus a kit per platform."],
        ["Agent ready", "An MCP server lets AI agents run the whole pipeline."]
      ],
      how: [
        "Ingest a file or URL",
        "faster-whisper transcribes with word timestamps",
        "Highlights are selected against a transparent rubric",
        "The frame is reframed to follow the speaker",
        "One ffmpeg pass burns in captions, hook card and logo, with loudness normalised"
      ],
      decisions: [
        ["Show the evidence", "A score without reasons is a black box, so each clip lists why it scored what it did."],
        ["One encode", "All overlays are composited into a single track, so each clip renders in one pass."],
        ["No keys needed", "Runs locally end to end; AI providers are optional."]
      ],
      proof: [["3.1x", "faster than real time"], ["227", "automated tests"], ["100", "point rubric across 5 signals"]]
    },
    {
      id: "kelven", name: "Kelven", icon: "assets/app-kelven.svg", hue: "#f2994a", glyph: "Kv",
      kind: "Local voice service", year: "2026", lens: ["ai", "product"],
      line: "Text to speech and dictation on your own computer, behind a clean HTTP API.",
      title: "A voice API that runs on your own machine: 51 voices, no account, no per-character billing.",
      status: "Working service and web app",
      role: "Solo: product, design and engineering",
      stack: ["Next.js 15", "React 19", "TypeScript", "ONNX"],
      metric: { n: "51 voices", l: "in 13 languages from 26 models" },
      problem: "Hosted voice APIs bill per character and need an account. Kelven runs the same kind of service locally, with a product around it.",
      does: [
        ["Voice Library", "Browse voices by use: narration, news, social and characters, each with a sample line."],
        ["Studio", "A workspace of 11 tools, including dictation, dubbing and storytime."],
        ["HTTP API", "POST /api/v1/tts returns audio. Optional keys meter usage per caller."],
        ["Dictation", "Speech to text with faster-whisper on the same machine."]
      ],
      how: [
        "The app calls the same API anyone can call with curl",
        "The service picks a persona: a base model plus a pitch and tempo profile",
        "Piper neural text to speech synthesises locally",
        "Pitch is shifted losslessly by rewriting the WAV header"
      ],
      decisions: [
        ["More voices, same models", "Each persona is a base model with its own pitch and tempo, so 26 models give 51 distinct voices."],
        ["Use the public API", "The library and Studio run on the same service customers call, so the product proves the API."]
      ],
      proof: [["51", "voices"], ["13", "languages"], ["26", "models"]]
    },
    {
      id: "growthos", name: "GrowthOS", icon: "assets/app-growthos.svg", hue: "#c6f432", glyph: "G",
      kind: "Marketing workspace", year: "2026", lens: ["ai", "bd"],
      line: "Plans, writes, audits, schedules and launches campaigns. It runs Huzo's marketing.",
      title: "A marketing team in one app, and the engine behind Huzo's launch.",
      status: "Desktop bundles for Mac, Windows and Linux",
      role: "Solo: product and engineering",
      stack: ["TypeScript", "Node", "MCP server"],
      metric: { n: "26 tools", l: "in its MCP server, plus 29 CLI commands" },
      problem: "Marketing a new app means brand, content, SEO, social, email and outreach at the same time. GrowthOS puts all of it in one local workspace.",
      does: [
        ["Plan and write", "Brand, content, social, email and ads, with or without an AI key."],
        ["Audit", "SEO, conversion, app store and AI search audits, including llms.txt and schema."],
        ["Launch", "Readiness checks, playbooks, a calendar and auto-scheduling."],
        ["Frames", "A motion designer that renders marketing video."],
        ["Council", "A review step that critiques work before it ships."]
      ],
      how: [
        "A research pass across 30+ open-source marketing projects",
        "One engine behind a CLI, an AI chat agent and a web Studio",
        "The workspace is saved as plain JSON in .growthos/",
        "Bundled runtime: download, unzip, start"
      ],
      decisions: [
        ["No lock-in", "Everything is plain JSON on disk. No database."],
        ["Useful without AI", "Template mode works with no key; AI improves the output when present."],
        ["Built for marketers", "Bundles include the runtime, so it runs without Node or a terminal."]
      ],
      proof: [["26", "MCP tools"], ["29", "CLI commands"], ["30+", "open-source projects studied"]]
    },
    {
      id: "floapi", name: "FLOAPI", icon: "assets/app-floapi.svg", hue: "#5b8cff", glyph: "F",
      kind: "Web data platform", year: "2026", lens: ["ai", "product"],
      line: "A store, a console and a REST API for web data actors.",
      title: "A full-stack platform where small programs collect web data on demand or on a schedule.",
      status: "Working platform",
      role: "Solo: product, design and engineering",
      stack: ["Express", "React 18", "Vite", "cheerio"],
      metric: { n: "73 actors", l: "in 17 categories, 40 making live calls" },
      problem: "Web data jobs tend to live as one-off scripts. FLOAPI turns each one into a reusable product: listed in a store, run from a console, called over an API.",
      does: [
        ["Store", "Browse actors by category, with usage, ratings and a price per thousand results."],
        ["Console", "Runs, datasets, key-value stores, schedules and request queues."],
        ["Every actor is an API", "POST your input and read JSON back, synchronously or by polling a run."],
        ["Credentials vault", "Vendor keys stay in a local vault; the API masks them on read."]
      ],
      how: [
        "Pick an actor in the Store",
        "Give it input in the Console or over the API",
        "Run it now or on a schedule",
        "Read the dataset as JSON or export a CSV"
      ],
      decisions: [
        ["One schema everywhere", "Console forms and the API share the same input schema and the same datasets."],
        ["A free tier by design", "The free plan includes 5 USD of usage each month, with no card required."]
      ],
      proof: [["73", "actors"], ["17", "categories"], ["40", "making live calls"]],
      shots: [
        ["assets/floapi-landing.jpg", "Landing page with a live run log"],
        ["assets/floapi-store.jpg", "The Store: 22 actors in this view"],
        ["assets/floapi-apis.jpg", "Every actor is also an API product"],
        ["assets/floapi-run.jpg", "Run detail with its dataset"]
      ]
    },
    {
      id: "dictor", name: "Dictor", icon: "assets/app-dictor.svg", hue: "#2ec4a6", glyph: "D",
      kind: "AI co-worker", year: "2026", lens: ["ai"],
      line: "An AI co-worker in Slack or the terminal that asks before anything sensitive.",
      title: "An agent that works in Slack, runs tools in a sandbox, and asks before anything sensitive.",
      status: "Phase 0: the loop works end to end",
      role: "Solo: product and engineering",
      stack: ["TypeScript", "Node 22", "Slack Bolt", "E2B"],
      metric: { n: "4", l: "model providers behind one router" },
      problem: "Teams want an agent that can act, not just chat, but it has to stay inside limits and show what each task costs.",
      does: [
        ["Works where the team works", "Slack or the terminal, with thread history and company memory."],
        ["Tools in a sandbox", "Web fetch, code execution and file writes run in a local sandbox or a cloud microVM."],
        ["Ask, allow or deny", "Sensitive tools ask first: yes once, always, or no. Always is remembered."],
        ["Meters its own cost", "Tokens become credits, so every task has a visible price."]
      ],
      how: [
        "A gateway receives the request from Slack or the terminal",
        "The orchestrator runs a plan, act, observe loop",
        "A policy engine checks every tool call",
        "The sandbox executes; memory and the meter record it"
      ],
      decisions: [
        ["Trust is earned", "Permission starts at ask and becomes allow only when a person says always."],
        ["Provider neutral", "One router for Anthropic, OpenAI, GLM or any compatible model, plus a mock for keyless tests."]
      ],
      proof: [["4", "model providers"], ["1 credit", "equals $0.0025 of model cost"], ["0", "keys needed for the smoke test"]]
    },
    {
      id: "skillrouter", name: "Skill Router", icon: "assets/app-skillrouter.svg", hue: "#e8e6df", glyph: "SR",
      kind: "Agent tooling", year: "2026", lens: ["ai"],
      line: "Picks the right AI agent skills for a task and keeps the active set lean.",
      title: "A dispatcher that picks the right agent skills for a task, and saves about 10.7K tokens a session.",
      status: "Runs on every session through hooks",
      role: "Solo: design and engineering",
      stack: ["Bash", "awk", "agent hooks"],
      metric: { n: "160 skills", l: "bundled and indexed" },
      problem: "Every installed skill costs context in every session, and skills that overlap give an agent conflicting instructions.",
      does: [
        ["Route", "Ranks skills for a task, with pairing and conflict hints."],
        ["Catalogue", "Phase, role, pairings and conflicts for every skill."],
        ["Orchestrate", "Sequences, co-loads and parallel fan-out for multi-skill work."],
        ["Archive and restore", "Rarely used skills leave the catalogue and come back instantly when a task needs them."]
      ],
      how: [
        "Hooks re-scan installed skills whenever they change",
        "route.sh scores every skill against the task",
        "Conflicts and good pairings are flagged",
        "Archived matches are offered for instant restore"
      ],
      decisions: [
        ["Lean by default", "Each listed skill costs about 60 tokens a session, so rarely used ones are archived, not deleted."],
        ["Conflicts are explicit", "Overlapping skills are annotated, so only one lead loads."]
      ],
      proof: [["10.7K", "tokens saved per session"], ["160", "skills indexed"], ["4", "ways to combine skills"]]
    },
    {
      id: "repocy", name: "Repocy", icon: "assets/app-repocy.svg", hue: "#14b8a6", glyph: "R",
      kind: "Career data tool", year: "2026", lens: ["product", "ai", "strategy"],
      line: "Turns a pile of CVs into one provable source of truth, then tailors a CV to a job.",
      title: "Reconciles every CV, cover letter and LinkedIn export into one record that can be proved line by line.",
      status: "Local-first desktop app",
      role: "Solo: product and engineering",
      stack: ["Python", "FastAPI", "React", "Electron"],
      metric: { n: "203 files", l: "reconciled in my own career repository, where it started" },
      problem: "Most people keep several CVs that disagree with each other, so tailoring for each job starts from memory instead of evidence.",
      does: [
        ["Reconcile", "Reads CVs, cover letters and LinkedIn exports into one record, noting where each fact came from."],
        ["Gap analysis", "Compares a job description with the record and shows the missing keywords."],
        ["Tailored CV", "Builds a CV for the role from facts that can be traced."],
        ["Outputs you own", "Markdown, a metrics CSV and a 17-sheet Excel mirror."],
        ["Optional copilot", "AI helps when switched on; everything works without it."]
      ],
      how: [
        "Import documents",
        "Extract facts and reconcile them, with sources",
        "Score the record against a job description",
        "Export a tailored CV and the full record"
      ],
      decisions: [
        ["Proof over polish", "Every line points back to a source, so nothing invented reaches a CV."],
        ["A clear position", "Positioned against Teal, Rezi and Jobscan, with local data and provable facts as the difference."]
      ],
      also: "The same repository runs my own job search: each role scored for fit, skill gaps surfaced, nothing sent without my approval.",
      proof: [["203", "files reconciled"], ["17", "sheets in the Excel mirror"], ["3", "output formats: Markdown, CSV, Excel"]]
    },
    {
      id: "resbui", name: "ResBui", icon: "assets/app-resbui.svg", hue: "#0a84ff",
      kind: "Resume builder", year: "2026", lens: ["product", "ai"],
      line: "A resume builder that shows you what screening software sees.",
      title: "Shows you what screening software reads, and refuses AI edits that invent facts.",
      status: "Web app with server and Cloudflare engines",
      role: "Solo: product, design and engineering",
      stack: ["Python", "FastAPI", "React", "TypeScript", "Cloudflare"],
      metric: { n: "2 engines", l: "server and Cloudflare renderers held to matching output" },
      problem: "Applicants polish a PDF that looks right but parses wrong, and AI rewriting tools happily add numbers nobody achieved.",
      does: [
        ["ATS X-Ray", "Re-reads its own export the way screening software does."],
        ["A reviewer's rubric", "Every line is checked against a reviewer's rubric."],
        ["Honesty check", "Rejects any AI edit that invents a number or an employer."],
        ["Tailor to a job", "Picks the relevant roles for a job description."],
        ["Around the resume", "Cover letters, interview prep and a job tracker. Uploads are deleted after 24 hours."]
      ],
      how: [
        "Upload or build a resume",
        "Tailor it to a job description",
        "Check it: X-Ray, rubric and honesty",
        "Export from either engine, verified by golden tests"
      ],
      decisions: [
        ["Check the export, not the editor", "The X-Ray reads the final file, because that is what an ATS sees."],
        ["Two engines, one output", "Golden tests keep the server and Cloudflare renderers identical."],
        ["Private by design", "Uploads are deleted after 24 hours."]
      ],
      proof: [["2", "engines, matching output"], ["24h", "until uploads are deleted"], ["3", "checks on every export: X-Ray, rubric, honesty"]]
    },
    {
      id: "anime", name: "Anime", icon: "assets/app-anime.svg", hue: "#2456e6",
      kind: "Pet and plant platform", year: "2026", lens: ["product"],
      line: "Animal + Me: one platform for the welfare of pets and plants.",
      title: "A platform for pets and plants: adoption, playdates, care and emergencies, around one profile.",
      status: "PRD written, phase 1 in build",
      role: "Product owner and engineer",
      stack: ["FastAPI", "React Native with Expo", "React", "Postgres with PostGIS", "Redis"],
      metric: { n: "3 apps", l: "web, iOS and Android, plus a moderation console" },
      problem: "Adoption, vets, sitters and owner communities live in separate apps and groups. Anime brings them around one profile for each pet or plant.",
      does: [
        ["My Pets & Plants", "A profile for each animal or plant that every feature builds on."],
        ["Adoption and playdates", "Listings and nearby matches using geo queries."],
        ["Care", "Medical care, buying and selling, and emergency alerts."],
        ["Community", "With a moderation console from day one."]
      ],
      how: [
        "PRD and a phased plan",
        "A FastAPI modular monolith",
        "Phase 1 modules: core platform, adoption, playdates",
        "PostGIS geo queries with a haversine fallback"
      ],
      decisions: [
        ["Modular monolith first", "One deployable with clear modules, split only if scale demands it."],
        ["Moderation from day one", "A console ships alongside the apps."],
        ["Geo that degrades gracefully", "PostGIS when available, a haversine fallback when not."]
      ],
      proof: [["3", "client apps"], ["3", "backend modules built so far"], ["6", "areas: adoption, playdates, trade, care, alerts, community"]]
    }
  ],

  fit: {
    all: { t: "In short", h: "Hiring for a specific role? Pick it above and the page highlights the evidence that fits. The link keeps your choice.", p: [
      "Took <b>Huzo</b> from first spec to launch on Google Play and the web, and owns its go-to-market.",
      "Delivered <b>35+ projects, proposals and RFPs</b> for clients across 8 regions at RocSearch.",
      "Co-founded a health-tech start-up and raised <b>INR 2.5M</b> in seed funding from 6 angel investors.",
      "Builds <b>local-first AI products</b> end to end, from voice dictation to agent tooling."] },
    product: { t: "For a product role", h: "Highlighted below: the evidence of product work. The rest is dimmed, not hidden.", p: [
      "Took <b>Huzo</b> from first spec to launch on 2 platforms, defining the core loop, the muscle map and Crew streaks.",
      "Wrote the <b>PRDs and roadmap</b> for RocSearch's Trade Portal and shipped it in Framer.",
      "At <b>Flipkart Shopsy</b>, proposed a reels feature backed by SQL cohort analysis and prototyped it in Figma.",
      "Alongside Huzo, built <b>10 products</b> in 2026, from on-device voice AI to a resume builder and a pet-care platform."] },
    strategy: { t: "For a strategy role", h: "Highlighted below: research, market sizing and commercial analysis.", p: [
      "Delivered <b>35+ projects, proposals and RFPs</b> across 8 regions for trade and technology clients.",
      "Advised on a <b>$326M immersion cooling market</b> and wrote <b>9+ whitepapers</b> on the India-UK FTA.",
      "At PUMA, found <b>INR 4.65 crore</b> in potential sales across stores driving 60% of revenue.",
      "Surfaced <b>Meesho's 91% share</b> for Flipkart Shopsy, shaping its commission and awareness plans."] },
    bd: { t: "For a business development role", h: "Highlighted below: partnerships, fundraising, pipeline and go-to-market.", p: [
      "Headed BD for a <b>Japanese government trade body</b>, matching 20+ Japanese and Indian companies.",
      "Raised <b>INR 2.5M</b> from 6 angel investors as a co-founder; valuation grew <b>3x</b> in the first year.",
      "Wrote Huzo's go-to-market, including <b>2 partnership playbooks</b> for creators and gyms.",
      "Built a pipeline of <b>10+ client businesses</b> and led a 6-member team at Zivola."] },
    ai: { t: "For an AI or technical product role", h: "Highlighted below: automation, AI pipelines and the products I build.", p: [
      "Cut research delivery effort by <b>50%</b> with n8n, Hugging Face and LLM pipelines at RocSearch.",
      "Built <b>local-first AI tools</b>: on-device dictation, a video clipper, a voice API and an agent co-worker.",
      "Shipped <b>Huzo</b> on Kotlin and Jetpack Compose, Next.js and Supabase.",
      "Automated PUMA store reporting with Python, SQL and Power BI, cutting manual work by <b>75%</b>."] }
  },
  lensNames: { product: "Product", strategy: "Strategy", bd: "Business development", ai: "AI and building" },

  bridge: [
    ["2015", "World Youth Bridge Team Championship, U15", "Istanbul, Turkey", "Champion"],
    ["2016", "Open Nordic Junior Pairs, U21", "Falkenberg, Sweden", "6th"],
    ["2018", "World Youth Bridge Team Championship, U21", "Wujiang, China", "India team"],
    ["2021, 2022", "All India Junior Bridge Teams, U31", "Nashik, India", "Runner-up twice"]
  ],
  competitions: [
    ["Reliance", "TUP X Challenge", "Circular fashion concept built on recycled fibre, against 22,500 teams", "National semi-finalist"],
    ["2024", "Tata Imagination Challenge", "Regional-round winner among 2.5 lakh participants", "National semi-finalist"],
    ["2025", "L'Or\u00e9al Brandstorm", "AQUARAY, a UV exposure and hydration tracker for men's skincare", "Semi-finalist"],
    ["IIFT", "Pixcell, photography and film cell", "Covered 63 guest lectures and 42 media events; led an international photowalk in Paris", "Senior coordinator"]
  ],
  education: [
    ["2023 - 2025", "Indian Institute of Foreign Trade, Delhi", "MBA, International Business", "Coursework included Management Consulting, Data Analytics, Software Product Management and International Business Strategy. Dissertation on product strategies for emerging sports merchandise brands, with a 250-person survey."],
    ["2024", "EM Normandie Business School, Le Havre", "MBA exchange", "Digital marketing, e-commerce operations, internet law and cybersecurity, and a strategy business game."],
    ["2017 - 2021", "Birla Institute of Technology, Mesra", "B.E. Mechanical Engineering", "Interned at Hindustan Aeronautics on rotor blade curing, and on the Formula SAE powertrain team."]
  ],
  certs: [["Lean Six Sigma Green Belt", "KPMG India, 2024"], ["Forward Program", "McKinsey.org, 2025"], ["JIRA and Confluence", "Udemy, 2025"]],
  toolkit: [["Analysis", "SQL, Python, Power BI, Excel"], ["Product", "Figma, Framer, JIRA"], ["Automation", "n8n, LLM pipelines, Power Automate"], ["Building", "TypeScript, Kotlin, Supabase"]],
  beyond: ["Travelled to 35+ countries", "Photography and film", "Bridge, since childhood"]
};

/* Small helpers shared by the three pages */
window.RV.all = function () { return [window.RV.huzo].concat(window.RV.builds); };
window.RV.get = function (id) { return window.RV.all().filter(function (b) { return b.id === id; })[0]; };
window.RV.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
window.RV.copyEmail = function (onDone) {
  var e = window.RV.person.email;
  function ok() { onDone && onDone(true); }
  function bad() { onDone && onDone(false); }
  try { navigator.clipboard.writeText(e).then(ok, bad); } catch (x) { bad(); }
};
window.RV.localTime = function () {
  try { return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: window.RV.person.tz }).format(new Date()); }
  catch (x) { return ""; }
};

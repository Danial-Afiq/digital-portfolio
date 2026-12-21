import type { Project } from "../types";

export const projects: Project[] = [
  {
    id: "2wheelerz-trading",
    title: "2Wheelerz Trading",
    tagline: "A motorcycle oil and filter catalogue with WhatsApp checkout.",
    category: ["Client Work", "Web", "UI / UX", "Cloud / DevOps"],
    status: "Live",
    featured: true,
    year: "Dec 2026",
    role: "Freelance Software Developer",
    summary:
      "I built a storefront for a Singapore motorcycle lubricant distributor. Riders can compare 17 products and send an itemised enquiry over WhatsApp. The owner can update prices, photos and availability without touching code.",
    tech: [
      "JavaScript", "Vite", "GROQ", "HTML", "CSS", "TypeScript", "localStorage",
      "Node.js", "Playwright", "Git",
    ],
    platforms: ["Sanity CMS", "Sanity Studio", "Cloudflare Workers Static Assets", "WhatsApp", "GitHub"],
    skills: [
      "Client communication", "Responsive web design", "Content modelling",
      "API integration", "Cart validation", "Browser testing", "Deployment", "Technical writing",
    ],
    problem:
      "Two Yamaha oil filters can have the same name but different part numbers and prices. The shop needed enough detail in each enquiry to identify the right item. The owner also wanted to manage stock manually and keep monthly costs low.",
    contributions: [
      "Adapted the client’s design for phones and desktops. I revised the colour scheme, distributor logos and featured products after feedback.",
      "Organised seven engine oils, eight filters and two gear oils into a catalogue with linked brand and category filters.",
      "Built a Sanity Studio editor for products and business details, then wrote an owner’s guide to publishing changes and marking items out of stock.",
      "Added product details, quantity controls and a saved cart, plus service information, directions and direct contact links.",
    ],
    diagram: {
      caption: "The owner publishes once. The cart checks the latest listing before creating a draft.",
      nodes: [
        { id: "studio", label: "Sanity Studio", note: "Owner edits" },
        { id: "shop", label: "Storefront", note: "GROQ via CDN" },
        { id: "cart", label: "Cart review", note: "Direct API" },
        { id: "draft", label: "WhatsApp", note: "Rider sends" },
      ],
      flow: [["studio", "shop"], ["shop", "cart"], ["cart", "draft"]],
    },
    decisions: [
      {
        title: "Why WhatsApp checkout?",
        explanation:
          "The seller still needs to confirm stock, delivery and payment. I built a draft that includes each variant, quantity, price and estimated SGD subtotal. The rider reviews and sends it. The site never reserves stock or stores customer details.",
      },
      {
        title: "Keeping recurring costs low",
        explanation:
          "Vite builds static files that Cloudflare serves directly. The browser reads published listings from Sanity, so a price change needs no redeployment. This avoids running a custom server, order database or payment gateway. The setup targets free usage limits, with any custom domain priced separately.",
      },
    ],
    engineering: [
      "I used Sanity’s CDN for browsing and bypassed the cache at checkout. Changed prices and variants need approval, and unavailable items block checkout.",
      "I saved only product snapshots and quantities in localStorage, matched products by document ID and calculated totals in integer cents.",
      "I used Node.js tests for cart recovery and rounding, and Playwright to simulate stock changes, network failures and cancelled checkouts.",
    ],
    outcome:
      "The live storefront includes all 17 product photos and listings. A rider can return to a saved cart and prepare an enquiry that identifies the exact oil grade, pack size or filter part number.",
    lessons: [
      "Working through the client’s product list changed my data model. Engine oils need standards, filters need part numbers and some gear oils only need a size.",
      "I learned to make the seller’s role clear before checkout. Calling the subtotal an estimate tells riders that the seller still needs to confirm delivery and payment.",
      "Writing the owner’s guide helped me see the difference between temporarily hiding a product, marking it unavailable and replacing a variant that someone may have saved.",
    ],
    demoUrl: "https://2wheelerztradingsg.com/",
    githubUrl: "https://github.com/Danial-Afiq/2wheelerz-website",
    privateRepo: true,
    gallery: [
      { src: "images/projects/2wheelerz-trading/home.jpg", alt: "Storefront homepage with the GRANTT and PETRONAS distributor logos" },
      { src: "images/projects/2wheelerz-trading/filters.jpg", alt: "Shop filtered to 4T oils, with grades, pack sizes and SGD prices" },
      { src: "images/projects/2wheelerz-trading/cart.jpg", alt: "Cart with an engine oil and a Yamaha filter ready for a WhatsApp enquiry" },
    ],
    mobileScreens: [
      { src: "images/projects/2wheelerz-trading/mobile-shop.jpg", caption: "Browse the catalogue", alt: "Two-column mobile shop with brand and category filters" },
      { src: "images/projects/2wheelerz-trading/mobile-product.jpg", caption: "Check the part number", alt: "Yamaha oil filter details with part number, availability and quantity controls" },
      { src: "images/projects/2wheelerz-trading/mobile-cart.jpg", caption: "Review the enquiry", alt: "Mobile cart showing two products, an estimated S$36 subtotal and the WhatsApp button" },
    ],
  },

  {
    id: "tech-advisor",
    title: "Tech Advisor",
    tagline: "Personalised phone and GPU upgrade advice, backed by owner reviews.",
    category: ["Web", "AI", "Cloud / DevOps"],
    status: "Completed",
    featured: true,
    year: "Sep - Nov 2026",
    accent: "violet",
    summary:
      "A six-person SMU CS203 project that answers whether a phone or GPU upgrade is worth considering. It combines each device's budget and priorities with changing prices, specifications and owner reviews. Java computes the upgrade verdict; a separate RAG service explains the owner evidence and assigns an A-F grade.",
    tech: [
      "React", "TypeScript", "Java 21", "Spring Boot", "Python", "FastAPI",
      "PostgreSQL", "pgvector", "Docker", "GitHub Actions", "Fly.io", "Vercel",
    ],
    problem:
      "A new release or price drop is only useful if it changes what makes sense for the device you already own. The project needed to turn market changes into relevant upgrade advice while making the reasoning and limitations visible.",
    role: "Product Owner, then Tech Lead; developer in a team of six.",
    contributions: [
      "Coordinated project direction and integration, first as Product Owner and later as Tech Lead",
      "Set up CI/CD and deployment across GitHub Actions, Fly.io and Vercel",
      "Developed admin features and worked on catalogue data backfills",
      "Reviewed shared-code changes, including migration and dependency issues in the registration flow",
    ],
    features: [
      "Phone and GPU inventories with a separate budget, priorities, urgency and brand preferences for each device",
      "Personalised recommendations with indicative prices, specification comparisons and separate owner-evidence grades",
      "Market-change events that reassess affected devices and trigger email or in-app notifications",
      "Filtering, saved recommendations, dismissal feedback and seller links when available",
      "Protected admin tools for catalogue management, ingestion schedules and per-source execution logs",
    ],
    engineering: [
      "Spring Boot owns authentication, persistence and the deterministic upgrade verdict; the LLM only interprets owner evidence",
      "FastAPI retrieves product-specific review passages through pgvector, validates structured output and allows one corrective retry",
      "Missing reviews or AI failures leave the evidence grade unavailable while preserving the rules-based verdict",
      "JWT roles and device-ownership checks protect user data and restrict catalogue changes to admins",
      "Pull requests run backend, frontend and Python checks; successful main-branch CI gates backend and AI deployment with health checks",
    ],
    challenges:
      "External data sources and a shared database made integration harder than isolated features. The team tested sources earlier, reviewed schema changes sooner and added end-to-end checks. Real-AI tests also exposed missing user context in explanations, which led to a prompt fix and a successful rerun.",
    outcome:
      "Delivered the deployed user and admin journeys across five sprints. The final report records six passing rules-based scenarios and eight passing real-AI cases after the prompt fix. A local price-drop demo showed an over-budget phone becoming eligible after a market event; these focused checks do not establish quality across every product or review set.",
    lessons: [
      "Integration and end-to-end tests reveal gaps that unit tests alone can miss",
      "Keeping numeric decisions separate from AI interpretation makes disagreements and failures easier to explain",
      "Shared architecture notes and early code review help a team keep database and service boundaries consistent",
    ],
    improvements: [
      "Evaluate retrieval and AI explanations against larger, more varied owner-review sets",
      "Support configuration-specific pricing; current phone prices represent a general model and remain indicative",
    ],
    diagram: {
      caption: "The upgrade verdict stays independent of the AI evidence grade",
      nodes: [
        { id: "market", label: "Market changes", note: "Prices / specs" },
        { id: "score", label: "Upgrade verdict", note: "Spring Boot" },
        { id: "evidence", label: "Owner evidence", note: "FastAPI / pgvector" },
        { id: "dashboard", label: "User dashboard", note: "React" },
      ],
      flow: [
        ["market", "score"],
        ["score", "evidence", "viable candidates"],
        ["evidence", "dashboard"],
      ],
    },
    githubUrl: "https://github.com/Danial-Afiq/tech-advisor",
    demoUrl: "https://tech-advisor-pink.vercel.app",
    gallery: [
      { src: "images/projects/tech-advisor/01-dashboard.jpg", alt: "Live demo: personalised upgrade recommendations with indicative prices and owner-review reasoning" },
      { src: "images/projects/tech-advisor/02-devices.jpg", alt: "Live demo: phone and GPU inventory with a separate upgrade profile for each device" },
      { src: "images/projects/tech-advisor/03-preferences.jpg", alt: "Live demo: device-specific budget, weighted priorities, urgency and brand preferences" },
      { src: "images/projects/tech-advisor/04-comparison.png", alt: "From the final report: side-by-side specifications for an owned phone and a suggested upgrade" },
      { src: "images/projects/tech-advisor/05-ingestion.png", alt: "From the final report: admin ingestion dashboard with source schedules, run status and execution logs" },
      { src: "images/projects/tech-advisor/06-catalogue.png", alt: "From the final report: searchable admin catalogue with product verification, pricing and specification details" },
    ],
  },
  {
    id: "secure-folder-vault",
    title: "Vault App",
    tagline: "Encrypted desktop storage for files and photos with AES-256.",
    category: ["Desktop", "Security", "Software"],
    status: "Completed",
    featured: true,
    year: "2025",
    accent: "emerald",
    summary:
      "An Electron app for storing files locally with AES-256 encryption and integrity checks. The renderer uses a preload API instead of direct Node access, while thumbnails and lazy loading keep larger libraries responsive.",
    tech: ["Electron", "React", "Node.js", "AES-256", "Context Isolation", "IPC"],
    problem:
      "I wanted a private place to keep sensitive files on my own machine: encrypted at rest, with no cloud dependency and no decrypted data left exposed.",
    role: "Sole developer: architecture, encryption flow, UI, packaging.",
    features: [
      "Local AES-256 encryption with integrity checks on stored content",
      "Secure IPC APIs using context isolation and a preload script",
      "Thumbnail generation, an image viewer, and caching / lazy loading",
      "Packaged with Electron-Vite; automated builds via GitHub Actions (CI)",
    ],
    engineering: [
      "Local-first design: nothing leaves the machine",
      "Context isolation + preload to keep the renderer sandboxed from Node",
      "A deliberate IPC surface between renderer and main process",
      "Caching/lazy loading to keep perceived performance high on big vaults",
    ],
    challenges:
      "Keeping the renderer responsive while encryption and image work run in the main process, and getting packaging to behave across platforms.",
    outcome:
      "Implemented local encryption, file browsing, and automated builds. Key management and an IPC review remain future work.",
    lessons: [
      "Electron security (context isolation, preload, IPC) is a design decision, not an add-on",
      "Perceived performance is mostly caching and lazy loading",
    ],
    improvements: ["Formalise key management", "Add an audit of the IPC surface"],
    diagram: {
      caption: "How content stays encrypted at rest",
      nodes: [
        { id: "ui", label: "React UI", note: "Renderer" },
        { id: "ipc", label: "Secure IPC", note: "Preload" },
        { id: "main", label: "Main process", note: "Node.js" },
        { id: "crypto", label: "AES-256", note: "Encrypt" },
        { id: "vault", label: "Local vault", note: "Disk" },
      ],
      flow: [
        ["ui", "ipc", "request"],
        ["ipc", "main"],
        ["main", "crypto"],
        ["crypto", "vault", "at rest"],
      ],
    },
    githubUrl: "https://github.com/Danial-Afiq/Electron-VaultApp",
    gallery: [
      { src: "images/projects/secure-folder-vault/VaultLogin.png", alt: "Secure Folder login / unlock screen" },
      { src: "images/projects/secure-folder-vault/VaultImagePage.png", alt: "Encrypted image library with thumbnails" },
      { src: "images/projects/secure-folder-vault/VaultAudioPage.png", alt: "Audio library with an in-app player" },
    ],
  },
  {
    id: "restaurant-web-app",
    title: "Restaurant Web App",
    tagline: "Full-stack ordering & review system with payments and email.",
    category: ["Web", "Software"],
    status: "Completed",
    featured: false,
    year: "2022",
    accent: "amber",
    summary:
      "A Flask application for restaurant ordering and reviews. It includes accounts, menu browsing, checkout through Stripe, email notifications, reCAPTCHA, and an admin area.",
    tech: ["Python", "Flask", "Jinja", "Bootstrap", "Stripe API", "reCAPTCHA"],
    problem:
      "Build a complete, usable ordering-and-review system for a restaurant, front to back, as a graded team project.",
    role: "Team lead and developer in a team of four; received Distinction.",
    features: [
      "Menu browsing, ordering, and product reviews",
      "Accounts with login/registration and an admin profile area",
      "Stripe-based checkout and built-in email notifications",
      "Google reCAPTCHA to reduce spam/abuse",
    ],
    engineering: [
      "Server-rendered Flask + Jinja architecture",
      "Third-party integrations (Stripe, reCAPTCHA, email) behind clean handlers",
      "Coordinated a 4-person team and split the work across the stack",
    ],
    outcome: "Delivered the ordering, payment, review, account, and email workflows as a graded team project.",
    lessons: [
      "Most of the work in a full-stack app is the integrations and the edges",
      "Leading a small team is mostly clear interfaces and communication",
    ],
    demoUrl: "https://danserenity.pythonanywhere.com/",
    githubUrl: "https://github.com/danialafiq03/ABCRestaurant",
    gallery: [
      { src: "images/projects/restaurant-web-app/01-home.png", alt: "ABC Restaurant home page" },
      { src: "images/projects/restaurant-web-app/02-login.png", alt: "Login form" },
      { src: "images/projects/restaurant-web-app/03-admin-profile.png", alt: "Admin account profile" },
      { src: "images/projects/restaurant-web-app/04-review-product.png", alt: "Product page with reviews" },
    ],
  },
  {
    id: "secure-p2p-file-transfer",
    title: "Secure P2P Transfer",
    tagline: "Encrypted LAN file transfer hidden inside images via steganography.",
    category: ["Security", "Desktop"],
    status: "Completed",
    featured: true,
    year: "2022",
    accent: "violet",
    summary:
      "A desktop tool for transferring files across a local network. It encrypts each file before embedding it in a cover image; the receiver extracts and decrypts the original. The application also includes token-based access and event logging.",
    tech: ["Python", "Tkinter", "MySQL", "PyStego", "Plotly", "Cryptography"],
    problem:
      "A team project to move files between machines on a LAN without exposing their contents, wrapped in a usable GUI.",
    role: "UI and application developer in a team of four; received grade A.",
    features: [
      "Encrypt a file, then hide it inside a cover image before sending",
      "Receiver enters sender IP + port, then decodes and decrypts the original",
      "Access-token login that works like a lightweight 2FA",
      "Event and log monitoring for accountability",
    ],
    engineering: [
      "Confidentiality in transit via encryption before steganographic encoding",
      "Defence in depth: encryption plus concealment, not obscurity alone",
      "Authentication through an uploaded access-token file",
      "Logging so transfers can be reviewed afterwards",
    ],
    outcome: "Implemented sender and receiver workflows for encrypted file transfer over a LAN.",
    lessons: [
      "Layering encryption and steganography is about defence in depth",
      "Security tools still live or die by their UX",
    ],
    improvements: [
      "Review the authentication and key-exchange design against current practices",
      "Add automated tests for interrupted and large-file transfers",
    ],
    diagram: {
      caption: "Encrypt → hide → transfer → recover",
      nodes: [
        { id: "send", label: "Sender", note: "Tkinter" },
        { id: "enc", label: "Encrypt + hide", note: "stego" },
        { id: "lan", label: "Local network", note: "IP : port" },
        { id: "rcv", label: "Receiver", note: "decode" },
        { id: "file", label: "Original file", note: "restored" },
      ],
      flow: [
        ["send", "enc"],
        ["enc", "lan", "cover image"],
        ["lan", "rcv"],
        ["rcv", "file", "decrypt"],
      ],
    },
    githubUrl: undefined, // TODO: add GitHub repo link
    gallery: [
      { src: "images/projects/secure-p2p-file-transfer/01-send-files.png", alt: "Send Files screen with IP, port and cover image" },
      { src: "images/projects/secure-p2p-file-transfer/02-receive-files.png", alt: "Receive Files screen" },
      { src: "images/projects/secure-p2p-file-transfer/03-login-access-token.png", alt: "Login with access-token upload" },
    ],
  },
  {
    id: "web-application-security",
    title: "Web App Security",
    tagline: "Hardened a vulnerable Flask app against OWASP Top 10 issues.",
    category: ["Security", "Web"],
    status: "Completed",
    featured: false,
    year: "2021",
    accent: "emerald",
    summary:
      "A defensive application-security project focused on finding and patching weaknesses in a deliberately vulnerable restaurant web app: insecure deserialization, template injection, session/cart tampering, and other OWASP Top 10 issues. It also adds signature-based validation for cart data.",
    tech: ["Python", "Flask", "OWASP Top 10", "Secure cookies"],
    problem:
      "A deliberately vulnerable app shipped with common web vulnerabilities. The goal was to find them, fix them, and reason about why each fix works.",
    role: "Defensive security: identification and patching.",
    features: [
      "Hardened cart/cookie handling against tampering",
      "Signature-based validation: base64-serialised cart data with an appended signature",
      "Reviewed and patched OWASP Top 10 categories",
    ],
    engineering: [
      "Secure session and cart handling",
      "Input validation and template safety",
      "Avoiding insecure deserialization and server-side template injection",
    ],
    outcome: "Documented and patched insecure deserialization, template injection, and session/cart tampering in the training application.",
    lessons: ["Most web vulnerabilities come down to trusting input you shouldn't"],
    diagram: {
      caption: "Signed cart data validation",
      nodes: [
        { id: "client", label: "Browser", note: "cart cookie" },
        { id: "flask", label: "Flask app", note: "server" },
        { id: "verify", label: "Verify signature", note: "base64 + sig" },
        { id: "ok", label: "Trusted cart", note: "or reject" },
      ],
      flow: [
        ["client", "flask", "request"],
        ["flask", "verify"],
        ["verify", "ok"],
      ],
    },
    githubUrl: "https://github.com/danialafiq03/ASPJ",
    gallery: [
      { src: "images/projects/web-application-security/01-cart-cookies.png", alt: "Cart with cookie/session values inspected in DevTools" },
      { src: "images/projects/web-application-security/02-ssti-code.png", alt: "Server-side template injection in a 404 handler" },
      { src: "images/projects/web-application-security/03-serialization.png", alt: "Serialization / deserialization cycle diagram" },
    ],
    // Defensive write-up only, no exploit payloads or step-by-step attack guides.
  },
  {
    id: "mobile-632-furniture",
    title: "632 Furniture",
    tagline: "AR furniture-shopping mobile app: Figma prototype.",
    category: ["UI / UX"],
    status: "Prototype",
    featured: false,
    year: "2022",
    accent: "cyan",
    summary:
      "A mobile shopping app concept for a furniture store, with an AR preview feature so customers can see pieces in their space before buying. Designed end-to-end from onboarding and account creation through checkout and post-purchase feedback.",
    tech: ["Figma", "UX Research", "Prototyping", "AR concept", "Interaction Design"],
    role: "UX & interaction design.",
    features: [
      "Onboarding and account creation flow",
      "AR preview of furniture in the user's space",
      "Checkout with a digital receipt and post-purchase feedback prompt",
    ],
    outcome: "Produced a clickable prototype covering onboarding, browsing, checkout, and post-purchase feedback.",
    figmaUrl: "https://www.figma.com/proto/AUVmBm2aM2AKXKWYEtAGq5/Untitled?node-id=0-3",
    gallery: [
      { src: "images/projects/mobile-632-furniture/01-welcome.png", alt: "632 Furniture welcome screen" },
      { src: "images/projects/mobile-632-furniture/02-create-account.png", alt: "Create an account screen" },
      { src: "images/projects/mobile-632-furniture/03-purchase-ar-feedback.png", alt: "Purchase confirmation with feedback prompt" },
    ],
  },
  {
    id: "ecoeats",
    title: "EcoEats",
    tagline: "Surplus-food marketplace concept: vendor & customer flows.",
    category: ["UI / UX"],
    status: "Prototype",
    featured: false,
    year: "2024",
    accent: "amber",
    summary:
      "A product/UX concept that helps vendors sell surplus food at a discount while customers discover and reserve it for self-pickup. Designed around real vendor constraints from an interview, with end-to-end flows from listing to QR pickup.",
    tech: ["Figma", "UX Research", "Prototyping", "Interaction Design"],
    problem:
      "Vendors throw away usable surplus at the end of the day; customers would buy it cheaply if it were easy to find and collect.",
    role: "UX research and interaction design within an SMU group project.",
    features: [
      "Vendor flow: add surplus items, set discount timing and rates",
      "Customer flow: discover, reserve, and collect via QR confirmation",
      "Orders dashboard with pending/completed states and a vendor analytics view",
    ],
    engineering: [
      "Interviewed a real food vendor to ground the design",
      "Designed around perishability and peak-hour workflow constraints",
      "Iterated the flows after feedback",
    ],
    outcome: "Produced a clickable prototype for the vendor and customer flows, informed by a vendor interview.",
    lessons: ["Talking to one real user reshapes the whole design"],
    figmaUrl:
      "https://www.figma.com/proto/4qgz8jLmZ2irUIpDPkRCfv/EcoEats--HI-FI-Prototype---A-Testing-?node-id=49-745&starting-point-node-id=13%3A729",
    gallery: [
      {
        src: "images/projects/ecoeats/01-vendor-home.png",
        alt: "EcoEats vendor dashboard with quick actions and daily impact summary",
      },
      {
        src: "images/projects/ecoeats/02-menu-management.png",
        alt: "Vendor menu management with stock controls and discount creation",
      },
      {
        src: "images/projects/ecoeats/03-create-discount.png",
        alt: "Create Discount flow for selecting surplus food and promotion timing",
      },
      {
        src: "images/projects/ecoeats/04-paused-pending-order.png",
        alt: "Paused surplus-food promotion with pending customer orders",
      },
      {
        src: "images/projects/ecoeats/05-batch-cooking-overview.png",
        alt: "Batch cooking overview grouping active orders by menu item",
      },
    ],
  },
  {
    id: "danschat",
    title: "DansChat",
    tagline: "Realtime web chat room with WebSockets.",
    category: ["Web", "Software"],
    status: "Completed",
    featured: false,
    year: "2022",
    accent: "cyan",
    summary:
      "A realtime chat application with live rooms, an online-users list, and instant message delivery over WebSockets, backed by a Flask server and MS SQL.",
    tech: ["Python", "Flask", "WebSockets", "JavaScript", "MS SQL"],
    role: "Personal project.",
    features: [
      "Realtime messaging over WebSockets",
      "Live online-users list and a shared chat room",
      "Login and persistent backend with MS SQL",
    ],
    outcome: "Implemented live messaging, user presence, login, and persistence with Flask and MS SQL.",
    githubUrl: "https://github.com/danialafiq03/ChatApp",
    gallery: [
      { src: "images/projects/danschat/01-chat-room.png", alt: "DansChat chat room with online users" },
    ],
  },
  {
    id: "hotel-abc",
    title: "ABC Hotel",
    tagline: "Hotel booking experience: Figma prototype.",
    category: ["UI / UX"],
    status: "Prototype",
    featured: false,
    year: "2022",
    accent: "amber",
    summary:
      "An interactive Figma prototype for a hotel booking experience: a marketing home page with seasonal offers and a quick-book flow, plus room detail screens with features, pricing, and selection.",
    tech: ["Figma", "UX Research", "Prototyping", "Interaction Design"],
    role: "UX & interaction design.",
    features: [
      "Marketing home page with seasonal offers and a quick-book flow",
      "Room detail screens with features and pricing",
      "End-to-end booking click-through prototype",
    ],
    outcome: "Produced a clickable Figma prototype of the browsing and booking flow.",
    figmaUrl:
      "https://www.figma.com/proto/IhalcDbfxtQfLbkU1K30zo/Untitled?node-id=2-23&scaling=min-zoom&page-id=2%3A22&starting-point-node-id=2%3A23",
    gallery: [
      { src: "images/projects/hotel-abc/01-home.png", alt: "ABC Hotel home page with offers and quick-book" },
      { src: "images/projects/hotel-abc/02-king-room.png", alt: "King room detail and pricing" },
    ],
  },
  {
    id: "dansweb",
    title: "DansWeb",
    tagline: "Web-courses site: early HTML, CSS & JavaScript build.",
    category: ["Web"],
    status: "Archived",
    featured: false,
    year: "2020",
    accent: "violet",
    summary:
      "An early front-end project: a fictional web-development courses site with home, pricing, and reviews pages including a review submission form. From my first steps in HTML, CSS, and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    role: "Solo: front-end.",
    features: ["Multi-page layout (home, pricing, reviews)", "Review submission form", "Responsive styling"],
    outcome: "Kept as an early project from learning HTML, CSS, and JavaScript.",
    githubUrl: undefined,
    gallery: [
      { src: "images/projects/dansweb/01-home.png", alt: "DansWeb home page" },
      { src: "images/projects/dansweb/02-pricing.png", alt: "DansWeb pricing page" },
      { src: "images/projects/dansweb/03-reviews.png", alt: "DansWeb reviews page" },
    ],
  },
  {
    id: "discord-bot",
    title: "Discord Bot",
    tagline: "Music player, minigames, and MySQL-backed economy.",
    category: ["Software"],
    status: "Completed",
    year: "2022",
    accent: "emerald",
    featured: false,
    summary:
      "A Discord bot built with discord.js featuring a music player with a queue, minigames like a coinflip economy, and MySQL-backed CRUD for accounts and balances.",
    tech: ["JavaScript", "discord.js", "Node.js", "MySQL"],
    role: "Personal project.",
    features: [
      "Music playback with a queue (connect / play / enqueue)",
      "Coinflip minigame with a persistent balance economy",
      "Account commands backed by MySQL CRUD",
    ],
    outcome: "Implemented music queues, game commands, and persistent account balances.",
    githubUrl: "https://github.com/danialafiq03/DiscordBot",
    gallery: [
      { src: "images/projects/discord-bot/01-help-commands.png", alt: "Bot help: list of all commands" },
      { src: "images/projects/discord-bot/02-music-queue.png", alt: "Music queue commands" },
      { src: "images/projects/discord-bot/03-coinflip.png", alt: "Coinflip minigame with balance" },
    ],
  },
  {
    id: "fpl-nagbot",
    title: "FPL NagBot",
    tagline: "Mobile app tracking Fantasy Premier League player availability.",
    category: ["Software"],
    status: "Completed",
    featured: false,
    year: "2026",
    accent: "emerald",
    summary:
      "A React Native (Expo) mobile app that tracks player injuries and availability for Fantasy Premier League users and sends notifications before team deadlines.",
    tech: ["React Native", "Expo", "JavaScript", "REST APIs"],
    role: "Personal project.",
    features: [
      "Tracks player injury and availability status",
      "Timely push notifications before deadlines",
      "Mobile-first interface built with Expo",
    ],
    outcome: "Implemented injury tracking and notification flows in React Native.",
    githubUrl: "https://github.com/ravichandran-gokool/AntiZombieFPL",
  },
  {
    id: "roblox-rpg-prototype",
    title: "Multiplayer RPG Prototype",
    tagline: "Roblox RPG with quests, combat, shop, and progression.",
    category: ["Software"],
    status: "Completed",
    year: "2023",
    accent: "violet",
    featured: false,
    summary:
      "A multiplayer RPG prototype built in Roblox Studio with Lua, featuring quests, combat, a shop, and character progression. Game logic is modular across leveling, inventory, and reward-based gameplay.",
    tech: ["Roblox Studio", "Lua"],
    role: "Solo: gameplay systems and game logic.",
    features: [
      "Quest, combat, and shop systems",
      "Enemy encounters, reward-based quests, and weapon purchasing",
      "Modular logic for leveling, inventory, and progression",
    ],
    outcome: "Implemented quest, combat, shop, and reward systems in a playable Roblox prototype.",
    githubUrl: undefined,
    gallery: [
      { src: "images/projects/roblox-rpg-prototype/RPG_1.png", alt: "In-world gameplay with health and currency HUD" },
      { src: "images/projects/roblox-rpg-prototype/RPG_2.png", alt: "Weapon shop with purchasable items" },
      { src: "images/projects/roblox-rpg-prototype/RPG_3.png", alt: "Quests and daily login rewards" },
    ],
  },
  {
    id: "splendor-game",
    title: "Splendor",
    tagline: "Console version of the Splendor board game, with AI opponents.",
    category: ["Software"],
    status: "Completed",
    featured: true,
    year: "2026",
    accent: "emerald",
    summary:
      "A console implementation of the board game Splendor, built as an SMU CS102 team project in Java. Models the full rule set: the token and development-card economy, nobles, turn flow, and win conditions. Ships with AI opponents at Easy/Medium/Hard difficulty.",
    tech: ["Java", "OOP"],
    role: "Team project (SMU CS102).",
    features: [
      "Complete Splendor rules, gem bank, nobles, and 3-tier card decks",
      "Configurable 2–4 players, human or AI",
      "AI bot opponents with Easy / Medium / Hard difficulty",
      "Turn flow, scoring, and win-condition tracking",
    ],
    outcome: "Implemented the game rules, scoring, setup, and configurable computer opponents.",
    improvements: ["Expand automated tests for rule and turn-order edge cases"],
    githubUrl: "https://github.com/Danial-Afiq/CS102-Splendor",
    gallery: [
      { src: "images/projects/splendor-game/Splendor_Board.png", alt: "Splendor game board: gem bank, nobles, and card tiers" },
      { src: "images/projects/splendor-game/Splendor_Start.png", alt: "Game setup: players, AI bots, and difficulty" },
      { src: "images/projects/splendor-game/GameOver.png", alt: "Final scores and winner" },
      {
        src: "images/projects/splendor-game/Splendor.mp4",
        alt: "Gameplay demo video",
        type: "video",
        poster: "images/projects/splendor-game/Splendor_Board.png",
      },
    ],
  },
  {
    id: "brainhack-til-ai-2026",
    title: "BrainHack TIL-AI",
    tagline: "AI competition work across ASR, CV, NLP/RAG, and game agents.",
    category: ["AI", "Cloud / DevOps", "CTF / Hackathon"],
    status: "Completed",
    featured: false,
    year: "2026",
    accent: "cyan",
    summary:
      "Competition work spanning several AI task categories: speech-to-text, computer vision, NLP/RAG, and an autonomous game agent. Used a Dockerised workflow and a cloud development environment.",
    tech: ["Python", "Docker", "Google Cloud", "Whisper", "RAG"],
    role: "Participant.",
    features: [
      "Tested Whisper models for speech-to-text",
      "Worked within a Dockerised competition workflow",
      "Explored ASR, CV, NLP/RAG, and autonomous-agent tasks",
    ],
    engineering: ["Reproducible, containerised builds", "Working under competition time and resource constraints"],
    outcome: "Worked across speech, vision, retrieval, and agent tasks under competition time and resource constraints.",
    lessons: ["Containerising early saves you when the environment isn't yours"],
    githubUrl: undefined, // TODO: add GitHub / writeup link
    // High-level only, no private competition material.
  },
  {
    id: "brainhack-cddc-2026",
    title: "BrainHack CDDC 2026",
    tagline: "National cybersecurity CTF: team shortlisted for the Finals.",
    category: ["CTF / Hackathon", "Security"],
    status: "Completed",
    featured: false,
    year: "2026",
    accent: "violet",
    summary:
      "DSTA BrainHack's Cyber Defenders Discovery Camp (CDDC), Singapore's national cybersecurity Capture-the-Flag. After weeks of online preparatory training and a qualifying round, my team was shortlisted for the physical Finals (10–11 June 2026), solving jeopardy-style challenges across multiple security domains.",
    tech: ["CTF", "Reverse Engineering", "Digital Forensics", "Cryptography", "Steganography", "Linux"],
    role: "Competitor (team).",
    features: [
      "Completed weeks of online preparatory training (code dissection, malware reverse engineering)",
      "Qualified through the online round to the physical Finals at BrainHack 2026",
      "Tackled challenges spanning cryptography, reverse engineering, digital forensics, hardware hacking, and steganography",
      "Competed against 400+ participants from JCs, polytechnics, and universities",
    ],
    outcome:
      "Shortlisted for the CDDC Finals. Flags, solutions, and sensitive challenge material are intentionally omitted; write-ups focus on methodology and defensive learning.",
    githubUrl: undefined, // TODO: add a write-up link if you publish one
    // Defensive framing only, no active flags or private challenge material.
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const projectById = (id: string) => projects.find((p) => p.id === id);

/** First gallery image, used as the tile/cover. */
export const coverOf = (p: Project) => p.gallery?.[0]?.src;

export type ProjectLinkKind = "github" | "demo" | "figma";

/** External links available for a project, in display order. */
export function projectLinks(p: Project): { kind: ProjectLinkKind; href: string; label: string }[] {
  const links: { kind: ProjectLinkKind; href: string; label: string }[] = [];
  if (p.demoUrl) links.push({ kind: "demo", href: p.demoUrl, label: "Live demo" });
  if (p.figmaUrl) links.push({ kind: "figma", href: p.figmaUrl, label: "Prototype" });
  if (p.githubUrl) links.push({ kind: "github", href: p.githubUrl, label: p.privateRepo ? "GitHub (private)" : "GitHub" });
  return links;
}

/** The single most relevant external link for a compact card button. */
export const primaryLink = (p: Project) => projectLinks(p)[0];

export const allCategories = Array.from(
  new Set(projects.flatMap((p) => p.category)),
).sort();

/* ------------------------------------------------------------------ */
/*  Sorting                                                            */
/* ------------------------------------------------------------------ */

/**
 * Curated display order for the default Projects view. Any project id not
 * listed falls to the end.
 */
export const FEATURED_ORDER: string[] = [
  "2wheelerz-trading",
  "tech-advisor",
  "secure-folder-vault",
  "secure-p2p-file-transfer",
  "splendor-game",
  "web-application-security",
  "restaurant-web-app",
  "roblox-rpg-prototype",
  "fpl-nagbot",
  "discord-bot",
  "ecoeats",
  "brainhack-cddc-2026",
  "brainhack-til-ai-2026",
  "danschat",
  "mobile-632-furniture",
  "hotel-abc",
  "dansweb",
];

export type SortKey = "featured" | "newest" | "oldest" | "type";

const featuredRank = (p: Project) => {
  const i = FEATURED_ORDER.indexOf(p.id);
  return i === -1 ? Number.MAX_SAFE_INTEGER : i;
};

/** Parse the leading 4-digit year from `project.year` (e.g. "Jan 2026" → 2026). */
const yearOf = (p: Project) => {
  const m = p.year?.match(/\d{4}/);
  return m ? Number(m[0]) : undefined;
};

export function sortProjects(list: Project[], key: SortKey): Project[] {
  const copy = [...list];
  switch (key) {
    case "newest":
      return copy.sort(
        (a, b) => (yearOf(b) ?? -Infinity) - (yearOf(a) ?? -Infinity) || featuredRank(a) - featuredRank(b),
      );
    case "oldest":
      return copy.sort(
        (a, b) => (yearOf(a) ?? Infinity) - (yearOf(b) ?? Infinity) || featuredRank(a) - featuredRank(b),
      );
    case "type":
      return copy.sort(
        (a, b) => a.category[0].localeCompare(b.category[0]) || featuredRank(a) - featuredRank(b),
      );
    case "featured":
    default:
      return copy.sort((a, b) => featuredRank(a) - featuredRank(b));
  }
}

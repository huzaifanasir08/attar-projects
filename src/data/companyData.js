export const companyInfo = {
  name: "Attar Projects",
  tagline: "Architecting Next-Generation Digital Ecosystems",
  shortDesc: "Attar Projects is a premier tech solutions engineering firm specializing in bespoke software architectures, AI-driven automation, cloud infrastructure, and enterprise digital modernization.",
  foundedYear: 2018,
  headquarters: "Silicon Tech District, Level 14, Tower A",
  email: "contact@attarprojects.com",
  salesEmail: "solutions@attarprojects.com",
  phone: "+1 (800) 529-8827",
  operatingHours: "Mon - Fri: 9:00 AM - 6:00 PM EST (24/7 SRE Support)",
  stats: [
    { label: "Successful Enterprise Deployments", value: "240+", suffix: "" },
    { label: "Uptime Reliability SLA", value: "99.99%", suffix: "" },
    { label: "Global Technology Partners", value: "45+", suffix: "" },
    { label: "Client Satisfaction Rating", value: "4.9/5", suffix: "" },
  ],
  features: [
    {
      title: "Agile Precision Engineering",
      desc: "Iterative sprints with automated CI/CD pipelines, test-driven validation, and continuous user-centric refinement."
    },
    {
      title: "Zero-Trust Cloud Security",
      desc: "Built-in SOC2, HIPAA, and ISO 27001 compliant architectures with end-to-end data encryption."
    },
    {
      title: "Cognitive AI Integration",
      desc: "Leveraging LLMs, neural networks, and computer vision to supercharge business velocity and predictive intelligence."
    },
    {
      title: "Elastic Scalability",
      desc: "Microservices and serverless topologies designed to scale seamlessly from thousands to millions of concurrent requests."
    }
  ]
};

export const servicesData = [
  {
    id: "cloud-engineering",
    slug: "cloud-engineering",
    title: "Cloud Architecture & Migration",
    category: "Infrastructure",
    shortDesc: "Modernize legacy infrastructure into resilient, multi-cloud topologies across AWS, Azure, and Google Cloud with zero downtime.",
    icon: "Cloud",
    accentColor: "from-cyan-500 to-blue-600",
    badge: "Enterprise Ready",
    overview: "We architect, build, and optimize hyper-scalable cloud ecosystems. Whether you are executing a full datacenter evacuation or migrating monoliths to Kubernetes-orchestrated microservices, our certified cloud architects guarantee bulletproof resilience, automated disaster recovery, and maximum cost efficiency.",
    capabilities: [
      "Multi-Cloud & Hybrid Cloud Strategy (AWS, GCP, Azure)",
      "Kubernetes & Container Orchestration",
      "Serverless Architecture (AWS Lambda, Cloudflare Workers)",
      "FinOps & Cloud Cost Optimization (averaging 35% savings)",
      "Zero-Downtime Database & Data Warehouse Migration",
      "Infrastructure as Code (Terraform, Pulumi, Ansible)"
    ],
    deliverables: [
      "Well-Architected Framework Audit",
      "Terraform / IaC Blueprints Repository",
      "Automated Multi-Region Failover Architecture",
      "24/7 Datadog / Prometheus Monitoring Dashboards"
    ],
    technologies: ["AWS", "Google Cloud", "Kubernetes", "Docker", "Terraform", "PostgreSQL", "Kafka"]
  },
  {
    id: "custom-software",
    slug: "custom-software",
    title: "Enterprise Software Engineering",
    category: "Development",
    shortDesc: "End-to-end software development crafting performant web applications, mission-critical backends, and modular distributed systems.",
    icon: "Code2",
    accentColor: "from-blue-500 to-indigo-600",
    badge: "Core Expertise",
    overview: "Off-the-shelf software rarely fits complex business logic. Attar Projects engineers custom enterprise solutions engineered from the ground up for speed, security, and extensibility. We transform convoluted manual workflows into lightning-fast, automated digital applications.",
    capabilities: [
      "Bespoke SaaS Platforms & Portals",
      "High-Throughput Distributed Microservices",
      "Event-Driven Reactive Topologies (Kafka, RabbitMQ)",
      "High-Performance API Design (REST, GraphQL, gRPC)",
      "Legacy Code Refactoring & Micro-Frontend Decomposition",
      "Relational & NoSQL Schema Design for Terabyte Scales"
    ],
    deliverables: [
      "Full Source Code with Comprehensive Documentation",
      "Unit, Integration & E2E Automated Test Suites",
      "Swagger / OpenAPI 3.0 Documentation",
      "Production Deployment Playbooks & Runbooks"
    ],
    technologies: ["React", "TypeScript", "Node.js", "Python", "Go", "GraphQL", "Redis"]
  },
  {
    id: "ai-solutions",
    slug: "ai-solutions",
    title: "AI & Machine Learning Systems",
    category: "Artificial Intelligence",
    shortDesc: "Integrate specialized Large Language Models, generative AI pipelines, and predictive analytics directly into your workflow.",
    icon: "Cpu",
    accentColor: "from-purple-500 to-pink-600",
    badge: "Cutting-Edge",
    overview: "Move beyond standard AI chat prompts. We build custom retrieval-augmented generation (RAG) engines, autonomous AI agents, document comprehension pipelines, and real-time computer vision models trained specifically on your proprietary business domain.",
    capabilities: [
      "Enterprise RAG & Domain-Trained Knowledge Bases",
      "Autonomous AI Agents & Task Orchestration",
      "Computer Vision & Edge Model Inference",
      "Predictive Forecasting & Customer Churn Modeling",
      "Natural Language Processing & Intelligent Document Extraction",
      "Vector Search & Semantic Vector Databases (Milvus, Pinecone, pgvector)"
    ],
    deliverables: [
      "Custom Fine-Tuned Model Weights & Weights Artifacts",
      "API Middleware with Hallucination Guardrails",
      "Real-time Token Optimization & Cost Caching Layer",
      "Model Performance & Drift Monitoring Dashboard"
    ],
    technologies: ["PyTorch", "OpenAI / Claude API", "LangChain", "LlamaIndex", "Hugging Face", "Pinecone", "FastAPI"]
  },
  {
    id: "devops-sre",
    slug: "devops-sre",
    title: "DevOps & Site Reliability Engineering",
    category: "Operations",
    shortDesc: "Automate build, test, and release cycles while maintaining 99.99% availability through robust observability and SRE practices.",
    icon: "Terminal",
    accentColor: "from-emerald-500 to-teal-600",
    badge: "Automation",
    overview: "Accelerate your feature velocity without sacrificing system reliability. Our SRE engineers implement modern GitOps pipelines, blue-green deployment strategies, and continuous chaos testing to ensure your systems withstand unpredictable traffic spikes.",
    capabilities: [
      "GitOps Workflows with ArgoCD & GitHub Actions",
      "Blue-Green, Canary & Progressive Delivery Systems",
      "Full-Stack Observability (OpenTelemetry, Grafana, Jaeger)",
      "Automated Rollbacks & Synthetic Transaction Testing",
      "Chaos Engineering & Disaster Recovery Simulations",
      "Self-Healing Kubernetes Pod Scheduling & Scaling"
    ],
    deliverables: [
      "Configured CI/CD Pipeline Automation",
      "Prometheus & Grafana SLI/SLO Alerting Dashboards",
      "Incident Response Playbooks & PagerDuty Integration",
      "Post-Incident Review Templates & Retrospective Protocols"
    ],
    technologies: ["GitHub Actions", "ArgoCD", "Prometheus", "Grafana", "Helm", "ELK Stack"]
  },
  {
    id: "cybersecurity",
    slug: "cybersecurity",
    title: "Cybersecurity & Governance",
    category: "Security",
    shortDesc: "Protect your proprietary intellectual property and client data with penetration testing, vulnerability audits, and zero-trust policies.",
    icon: "ShieldCheck",
    accentColor: "from-amber-500 to-red-600",
    badge: "Critical",
    overview: "In an era of relentless cyber threats, security cannot be an afterthought. Attar Projects infuses DevSecOps into every layer of software development: from static code vulnerability scans and dynamic penetration testing to IAM policies and SOC 2 Type II compliance preparation.",
    capabilities: [
      "Zero-Trust Network Architecture & Policy Enforcement",
      "Automated SAST / DAST Vulnerability Pipeline Scanning",
      "SOC 2 Type II, ISO 27001, and HIPAA Readiness Audits",
      "Penetration Testing & Red Teaming Simulations",
      "Identity & Access Management (OAuth2, SAML, Keycloak)",
      "Secrets Management & Hardware Security Module (HSM) Setup"
    ],
    deliverables: [
      "Comprehensive Threat Model & Risk Assessment Report",
      "Remediation Code Patches for Discovered CVEs",
      "Continuous Compliance Verification Scripts",
      "Security Best Practices Guideline for Engineering Teams"
    ],
    technologies: ["HashiCorp Vault", "SonarQube", "Snyk", "OWASP ZAP", "Keycloak", "WAF / Cloudflare"]
  },
  {
    id: "uiux-design",
    slug: "uiux-design",
    title: "Digital Product & UI/UX Engineering",
    category: "Design & UX",
    shortDesc: "Design intuitive, conversion-optimized, and aesthetically commanding user interfaces with modern reactive design systems.",
    icon: "Layout",
    accentColor: "from-violet-500 to-cyan-500",
    badge: "User Experience",
    overview: "Great software must feel effortless to use. We combine deep user research, interactive wireframing, and pixel-perfect design systems to deliver web and mobile experiences that delight enterprise power users and retail consumers alike.",
    capabilities: [
      "Design Systems & Component Libraries (Tailwind, Storybook)",
      "High-Fidelity Interactive Prototypes in Figma",
      "Complex Data Visualization & Real-time Dashboards",
      "Accessibility (WCAG 2.1 AA) Compliance Optimization",
      "User Journey Mapping, Heatmap Audits & Usability Testing",
      "Micro-Interactions & Fluid Motion Choreography"
    ],
    deliverables: [
      "Figma Design System with Tokens & Variables",
      "Production-Ready React Component Library",
      "Interactive Prototype & Design Handoff Specs",
      "Accessibility & Usability Evaluation Report"
    ],
    technologies: ["Figma", "Tailwind CSS", "Framer Motion", "Storybook", "D3.js", "Radix UI"]
  }
];

export const projectsData = [
  {
    id: "apex-fintech",
    slug: "apex-fintech-core",
    title: "Apex Core: High-Frequency Settlement Engine",
    client: "Apex Financial Holdings",
    category: "Fintech & Banking",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1642543492481-44e81e3914a7?auto=format&fit=crop&w=1600&q=80",
    tags: ["Distributed Systems", "Kafka", "PostgreSQL", "Go", "Docker"],
    completionDate: "Q3 2025",
    duration: "9 Months",
    liveDemoUrl: "#",
    challenge: "Apex Financial was experiencing transaction bottlenecks during peak market openings, with settlement latency exceeding 1,200ms and intermittent timeouts leading to severe financial reconciliation overhead.",
    solution: "Attar Projects architected a distributed, event-driven ledger utilizing Apache Kafka partition queuing, Go microservices with optimized in-memory lock-free data structures, and multi-region database sharding.",
    metrics: [
      { label: "Latency Reduction", value: "85%", change: "From 1200ms down to 14ms" },
      { label: "Throughput Capacity", value: "45,000", change: "Transactions / sec" },
      { label: "Annual Infrastructure Savings", value: "$420K", change: "Through memory optimization" }
    ],
    highlights: [
      "Sub-20 millisecond p99 execution across international payment rails",
      "Strict ACID compliance with distributed idempotent transactions",
      "Real-time anti-money laundering (AML) anomaly detection hook"
    ],
    technologies: ["Golang", "Kafka", "PostgreSQL", "Redis Enterprise", "Kubernetes", "Prometheus"]
  },
  {
    id: "lumina-ai-health",
    slug: "lumina-clinical-ai",
    title: "Lumina: Autonomous Clinical Diagnostics Assistant",
    client: "Lumina Health Network",
    category: "Healthcare & AI",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=1600&q=80",
    tags: ["Computer Vision", "PyTorch", "HIPAA Cloud", "FastAPI", "React"],
    completionDate: "Q1 2026",
    duration: "7 Months",
    liveDemoUrl: "#",
    challenge: "Radiologists faced an unprecedented backlog of chest scans, causing diagnostic delays in time-sensitive pulmonary assessments.",
    solution: "We deployed a dual-stage vision transformer and dense convolutional network paired with a specialized medical LLM for automated preliminary triage, highlighting anomalies and drafting clinical notes for physician sign-off.",
    metrics: [
      { label: "Scan Triage Acceleration", value: "4.2x", change: "Faster radiologist review" },
      { label: "Diagnostic Concordance", value: "98.4%", change: "Validated against senior panel" },
      { label: "Patient Records Processed", value: "1.2M+", change: "Zero compliance breaches" }
    ],
    highlights: [
      "HIPAA and HITECH certified zero-data retention pipelines",
      "Interactive DICOM medical image viewer with layered neural heatmap overlays",
      "Automated summary generation in HL7 FHIR structured format"
    ],
    technologies: ["PyTorch", "FastAPI", "React", "Cornerstone.js", "Docker", "AWS HealthLake"]
  },
  {
    id: "strata-logistics",
    slug: "strata-fleet-telematics",
    title: "Strata: Global Fleet Telematics & Dynamic Routing",
    client: "Strata Global Logistics",
    category: "Logistics & IoT",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1600&q=80",
    tags: ["IoT Telemetry", "MQTT", "TimeScaleDB", "Mapbox GL", "Node.js"],
    completionDate: "Q4 2025",
    duration: "6 Months",
    liveDemoUrl: "#",
    challenge: "Managing 12,000 freight carriers worldwide with fragmented GPS trackers and delayed fuel telemetry resulted in exorbitant route deviations and fuel waste.",
    solution: "Engineered an IoT telemetry ingestion hub handling 80,000 messages/sec via MQTT brokers, integrated with dynamic traffic graph routing algorithms that recalculate paths in real-time.",
    metrics: [
      { label: "Fuel Consumption Reduction", value: "18.3%", change: "Saved $2.4M in year one" },
      { label: "On-Time Delivery Rate", value: "99.1%", change: "Up from 87.4%" },
      { label: "Real-time Telemetry Latency", value: "< 250ms", change: "Worldwide coverage" }
    ],
    highlights: [
      "Live interactive vector maps with 12,000 animated vehicular nodes",
      "Predictive maintenance triggers based on engine vibration telemetry",
      "Offline mobile driver sync with automatic mesh-network upload"
    ],
    technologies: ["Node.js", "MQTT / EMQX", "TimescaleDB", "Mapbox GL", "React Native", "Google Cloud"]
  },
  {
    id: "velox-ecommerce",
    slug: "velox-headless-commerce",
    title: "Velox: Sub-Second Headless Commerce Infrastructure",
    client: "Velox Luxury Goods Group",
    category: "E-Commerce",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1556742049-0a67e557224f?auto=format&fit=crop&w=1600&q=80",
    tags: ["Next.js", "GraphQL", "Algolia", "Stripe", "Edge Caching"],
    completionDate: "Q2 2025",
    duration: "5 Months",
    liveDemoUrl: "#",
    challenge: "During flash sales and holiday promotions, legacy monolithic storefronts suffered crashes, slow 4.5s load times, and poor conversion rates across mobile browsers.",
    solution: "Transitioned to a composable headless commerce architecture with localized edge-rendered pages, instant search indexing, and resilient multi-gateway checkout.",
    metrics: [
      { label: "Mobile Page Load Time", value: "0.6s", change: "From 4.5s previously" },
      { label: "Conversion Uplift", value: "+34%", change: "First 60 days post-launch" },
      { label: "Peak Black Friday Uptime", value: "100%", change: "Zero dropped carts" }
    ],
    highlights: [
      "Global CDN edge caching with stale-while-revalidate invalidation",
      "Real-time inventory synchronization across 80 physical brick-and-mortar stores",
      "Biometric Apple Pay / Google Pay one-tap checkout flow"
    ],
    technologies: ["React", "GraphQL", "Tailwind CSS", "Cloudflare Workers", "Stripe", "Algolia"]
  },
  {
    id: "sentinel-cloud-security",
    slug: "sentinel-cloud-shield",
    title: "Sentinel: Automated Cloud Threat Shield",
    client: "CyberVanguard Defense",
    category: "Cybersecurity",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1600&q=80",
    tags: ["DevSecOps", "eBPF", "Kubernetes", "Rust", "Grafana"],
    completionDate: "Q4 2025",
    duration: "8 Months",
    liveDemoUrl: "#",
    challenge: "Enterprise clients needed unified kernel-level runtime security across heterogeneous Kubernetes clusters without causing CPU overhead penalties.",
    solution: "Built a lightweight eBPF-based security daemon in Rust that inspects syscalls at line rate, alerting on anomalous privilege escalations and blocking zero-day exploits instantaneously.",
    metrics: [
      { label: "Runtime CPU Overhead", value: "< 1.5%", change: "Compared to 12% industry avg" },
      { label: "Incident Detection Time", value: "< 50ms", change: "Automated isolation" },
      { label: "Zero-Day Exploits Mitigated", value: "19", change: "In first production quarter" }
    ],
    highlights: [
      "Kernel space monitoring via eBPF without code instrumentation",
      "Automated ephemeral pod quarantine on suspicious outbound socket activity",
      "Compliance report export for ISO 27001 auditor verification"
    ],
    technologies: ["Rust", "eBPF", "Kubernetes", "Prometheus", "Tailscale", "Terraform"]
  },
  {
    id: "novus-iot-grid",
    slug: "novus-smart-grid",
    title: "Novus: Renewable Energy Microgrid Controller",
    client: "Novus Clean Energy",
    category: "CleanTech & IoT",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80",
    bannerImage: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1600&q=80",
    tags: ["IoT", "Edge Computing", "Predictive Analytics", "React", "Python"],
    completionDate: "Q2 2026",
    duration: "7 Months",
    liveDemoUrl: "#",
    challenge: "Balancing solar array output with industrial battery storage against volatile hourly wholesale electricity pricing required continuous micro-adjustments.",
    solution: "Created an autonomous edge-computing microgrid manager that forecasts solar irradiance and electricity spot prices 48 hours in advance, orchestrating battery storage cycles automatically.",
    metrics: [
      { label: "Grid Energy Cost Reduction", value: "28.7%", change: "Optimized arbitrage" },
      { label: "Renewable Utilization", value: "94.2%", change: "Up from 68%" },
      { label: "Battery Cycle Life Extension", value: "+2.4 Yrs", change: "Thermal degradation control" }
    ],
    highlights: [
      "Real-time SCADA protocol bridging (Modbus & DNP3)",
      "Solar irradiance forecast model using satellite imagery feeds",
      "Full offline fallback mode during utility blackout events"
    ],
    technologies: ["Python", "Rust", "InfluxDB", "React", "WebSockets", "Docker Edge"]
  }
];

export const testimonialsData = [
  {
    quote: "Attar Projects re-architected our transaction settlement engine from scratch. What used to choke during morning trading peaks now processes 45,000 transactions per second with sub-20ms latency. Their engineering depth is unrivaled.",
    name: "Marcus Sterling",
    role: "Chief Technology Officer",
    company: "Apex Financial Holdings",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80"
  },
  {
    quote: "The clinical AI triage system built by Attar Projects cut our radiologist backlog by over 70% while maintaining flawless compliance with HIPAA. They delivered on schedule, on budget, and exceeded every technical SLA.",
    name: "Dr. Elena Rostova",
    role: "VP of Medical Informatics",
    company: "Lumina Health Network",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80"
  },
  {
    quote: "From day one, Attar Projects operated not as an outsourced agency, but as an elite SWAT team embedded within our engineering organization. Their cloud architecture has saved us over $2.4M in logistics operating expenses.",
    name: "Tariq Al-Mansoor",
    role: "Head of Infrastructure & Cloud",
    company: "Strata Global Logistics",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  }
];

export const teamMembers = [
  {
    name: "Zaid Attar",
    role: "Chief Executive Officer & Founder",
    bio: "Former Principal Architect at Tier-1 tech institutions. Over 15 years leading enterprise digital transformations and cloud-native systems.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80",
    specialty: "Distributed Systems & Enterprise Strategy"
  },
  {
    name: "Sophia Chen, Ph.D.",
    role: "Chief Artificial Intelligence Officer",
    bio: "Ph.D. in Computer Science with a focus on neural architectures. Pioneer in enterprise LLM deployment and computer vision systems.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80",
    specialty: "AI/ML, RAG & Edge Vision Models"
  },
  {
    name: "Alexander Vance",
    role: "VP of Cloud Architecture & SRE",
    bio: "AWS Certified Solution Architect Fellow. Specializes in multi-region Kubernetes deployments, zero-trust security, and automated disaster recovery.",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=600&q=80",
    specialty: "Kubernetes, DevSecOps & Cloud Reliability"
  },
  {
    name: "Layla Jamieson",
    role: "Director of Product Design & Experience",
    bio: "Award-winning design lead with 10+ years crafting intuitive UX systems for complex data-dense SaaS and enterprise products.",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80",
    specialty: "Design Systems & High-Load Dashboards"
  }
];

export const techStackCategories = [
  {
    name: "Frontend & Interfaces",
    techs: ["React", "TypeScript", "Next.js", "Tailwind CSS", "Vue.js", "React Native", "WebAssembly"]
  },
  {
    name: "Backend & Systems",
    techs: ["Node.js", "Go", "Python", "Rust", "Java Spring Boot", "GraphQL", "gRPC"]
  },
  {
    name: "Cloud & DevOps",
    techs: ["AWS", "Google Cloud", "Azure", "Kubernetes", "Docker", "Terraform", "ArgoCD"]
  },
  {
    name: "Data & Artificial Intelligence",
    techs: ["PostgreSQL", "Redis", "Kafka", "TimescaleDB", "PyTorch", "Milvus", "OpenAI"]
  },
  {
    name: "Security & Governance",
    techs: ["Vault", "Keycloak", "OAuth2 / OIDC", "SonarQube", "eBPF", "Cloudflare"]
  }
];

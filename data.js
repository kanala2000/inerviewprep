window.PREP_PULSE_DATA = {
  companies: [
    {
      id: "google",
      name: "Google",
      industry: "Search, Cloud, AI & Consumer Platforms",
      hq: "Mountain View, CA",
      size: "180,000+ employees",
      mission: "Organize the world's information and make it universally accessible and useful.",
      cultureValues: [
        "Googleyness: intellectual humility, comfort with ambiguity, collaborative problem-solving",
        "Focus on the user and all else will follow",
        "Data-driven engineering and large-scale reliability"
      ],
      techStack: ["C++", "Java", "Go", "Python", "TypeScript", "Spanner", "Borg / Kubernetes", "TensorFlow / JAX"],
      recentFocus: [
        "Gemini multimodal AI models & AI-assisted Search",
        "Google Cloud enterprise AI infrastructure & TPUs",
        "Android ecosystem & Workspace productivity AI"
      ],
      interviewLoop: [
        "Recruiter Screen (30 min): background, role alignment, and logistics",
        "Technical Phone / Virtual Screen (45–60 min): 1–2 algorithmic or domain problems",
        "Onsite Loop (4–5 rounds): Coding/Algorithms, System Design (L5+), and Googleyness & Leadership",
        "Hiring Committee Review: packet evaluated independently across all feedback"
      ],
      prepTips: [
        "Think out loud continuously and clarify edge cases before writing code.",
        "Analyze time and space complexity proactively and discuss trade-offs.",
        "For behavioral answers, highlight navigating ambiguity without top-down direction."
      ]
    },
    {
      id: "amazon",
      name: "Amazon",
      industry: "E-Commerce, Cloud Computing (AWS) & Logistics",
      hq: "Seattle, WA",
      size: "1,500,000+ employees",
      mission: "To be Earth's most customer-centric company, Earth's best employer, and Earth's safest place to work.",
      cultureValues: [
        "Customer Obsession & Ownership",
        "Bias for Action, Dive Deep & Earn Trust",
        "Deliver Results & Have Backbone; Disagree and Commit"
      ],
      techStack: ["Java", "Python", "TypeScript", "Rust", "AWS (DynamoDB, S3, Lambda, ECS/EKS)"],
      recentFocus: [
        "AWS Bedrock, custom silicon (Trainium/Inferentia), and cloud infrastructure",
        "Same-day regionalized fulfillment robotics and supply chain optimization",
        "Prime Video & retail personalization at global scale"
      ],
      interviewLoop: [
        "Online Assessment (OA): coding challenges + Work Style Leadership Principles survey",
        "Technical Phone Screen (60 min): 1 coding/design question + 2 Leadership Principle questions",
        "Onsite Loop (4–5 rounds): every round includes 15–20 mins of Leadership Principles",
        "Bar Raiser Round: independent senior interviewer assessing long-term talent bar"
      ],
      prepTips: [
        "Prepare 6–8 distinct STAR stories mapped to Amazon's 16 Leadership Principles.",
        "Include concrete metrics (latency reduced, revenue saved, customers impacted) in every story.",
        "Ask clarifying questions early; Amazon interviewers value pragmatic production trade-offs."
      ]
    },
    {
      id: "stripe",
      name: "Stripe",
      industry: "Financial Infrastructure & Payments",
      hq: "South San Francisco, CA & Dublin, Ireland",
      size: "8,000+ employees",
      mission: "Increase the GDP of the internet.",
      cultureValues: [
        "Users first & meticulous craftsmanship in APIs and developer experience",
        "Rigorous written communication over slide decks",
        "High reliability, idempotency, and financial accuracy"
      ],
      techStack: ["Ruby", "Go", "Java", "TypeScript", "React", "MongoDB", "Kafka", "AWS"],
      recentFocus: [
        "Stripe Billing, Revenue Recognition & Adaptive Acceptance AI",
        "Global payment methods, stablecoin/instant payouts, and Connect platforms",
        "Stripe Radar fraud prevention using real-time machine learning"
      ],
      interviewLoop: [
        "Recruiter Chat & Technical Screen (60 min): practical coding focused on real-world data parsing",
        "Bug Squash / Debugging Round: navigate an existing codebase and fix real defects",
        "Integration Round: consume a live or mocked REST API and handle edge cases cleanly",
        "Architecture / System Design & Manager Chat: resilience, idempotency, and written clarity"
      ],
      prepTips: [
        "Stripe favors clean, readable, maintainable code over obscure competitive-programming tricks.",
        "Practice reading unfamiliar repositories quickly and writing clear unit tests.",
        "Emphasize failure handling, retries, idempotency keys, and auditability in design rounds."
      ]
    },
    {
      id: "netflix",
      name: "Netflix",
      industry: "Streaming Entertainment, Live Events & Gaming",
      hq: "Los Gatos, CA",
      size: "13,000+ employees",
      mission: "Entertain the world.",
      cultureValues: [
        "Freedom and Responsibility — high autonomy with minimal process",
        "Keeper Test & Dream Team mindset",
        "Candid, constructive feedback and context not control"
      ],
      techStack: ["Java", "Spring Boot", "Node.js", "Python", "React", "GraphQL Federation", "Cassandra", "AWS"],
      recentFocus: [
        "Ad-supported tier infrastructure and real-time ad measurement",
        "Live sports/event streaming at ultra-low latency and massive concurrency",
        "Cloud gaming & personalized content discovery algorithms"
      ],
      interviewLoop: [
        "Recruiter & Hiring Manager Screens: deep alignment on culture memo and domain impact",
        "Technical Screening Rounds: architecture, distributed systems, and practical coding",
        "Onsite / Final Panel: split between technical depth and dedicated Culture & Values interviews"
      ],
      prepTips: [
        "Read the Netflix Culture Memo thoroughly and prepare examples of candid feedback you gave or received.",
        "Discuss times you owned a high-stakes decision end-to-end without waiting for approval.",
        "In system design, focus on chaos engineering, graceful degradation, and multi-region failover."
      ]
    },
    {
      id: "airbnb",
      name: "Airbnb",
      industry: "Travel Marketplace & Hospitality",
      hq: "San Francisco, CA",
      size: "7,000+ employees",
      mission: "Create a world where anyone can belong anywhere.",
      cultureValues: [
        "Champion the Mission & Be a Host",
        "Embrace the Adventure & Be a Cereal Entrepreneur",
        "Design-led product craft and cohesive single-roadmap execution"
      ],
      techStack: ["Java", "Kotlin", "Ruby on Rails", "TypeScript", "React", "GraphQL", "MySQL / Vitess", "Airflow"],
      recentFocus: [
        "AI-powered trip matching, host pricing tools, and guest concierge",
        "Icons & Experiences marketplace expansion",
        "Trust, identity verification, and review integrity"
      ],
      interviewLoop: [
        "Recruiter Screen & Technical Phone Interview",
        "Onsite Technical Rounds (2 Coding + 1 Architecture/Experience Deep Dive)",
        "Cross-Functional Core Values Interviews (2 rounds): evaluates culture alignment outside engineering"
      ],
      prepTips: [
        "Take Core Values interviews as seriously as coding rounds—they carry equal veto weight.",
        "Demonstrate empathy for both sides of a two-sided marketplace (hosts and guests).",
        "Practice clean modular coding with strong edge-case handling and clear communication."
      ]
    },
    {
      id: "microsoft",
      name: "Microsoft",
      industry: "Enterprise Cloud, Productivity Software & AI",
      hq: "Redmond, WA",
      size: "220,000+ employees",
      mission: "Empower every person and every organization on the planet to achieve more.",
      cultureValues: [
        "Growth Mindset: learn-it-all over know-it-all",
        "Customer Obsessed, Diverse & Inclusive",
        "One Microsoft cross-team collaboration"
      ],
      techStack: ["C#", ".NET", "C++", "TypeScript", "Python", "Azure", "Cosmos DB", "React"],
      recentFocus: [
        "Microsoft Copilot integration across Microsoft 365, GitHub, and Windows",
        "Azure AI infrastructure and enterprise cloud migration",
        "Cybersecurity and zero-trust identity platforms"
      ],
      interviewLoop: [
        "Recruiter Screen & Initial Technical Screen",
        "Final Loop (4 rounds): Coding, System Design, Domain Depth, and As-Appropriate (AA) Executive Round"
      ],
      prepTips: [
        "Demonstrate a Growth Mindset by sharing lessons learned from a technical mistake or pivot.",
        "Write clean, bug-free code with strong attention to API contracts and testability.",
        "In the As-Appropriate (AA) round, connect your work to broader customer and business outcomes."
      ]
    }
  ],

  questions: [
    {
      id: "q1",
      companyId: "google",
      companyName: "Google",
      roles: ["Software Engineer", "Backend Engineer", "Full Stack Engineer"],
      category: "coding",
      categoryLabel: "Coding & Algorithms",
      difficulty: "Medium",
      question: "Given a stream of timestamped log messages, design a rate-limiter that returns true only if the message has not been printed in the last 10 seconds, and discuss how to bound memory under high QPS.",
      approach: "Use a hash map storing message -> lastPrintedTimestamp for O(1) lookup. To prevent unbounded memory growth from unique messages, pair the hash map with a doubly linked list (LRU) or a circular bucket array of 10 one-second sets, evicting entries older than 10 seconds on each call.",
      keySignals: ["O(1) time complexity", "Memory eviction strategy", "Thread-safety / sharding discussion"]
    },
    {
      id: "q2",
      companyId: "google",
      companyName: "Google",
      roles: ["Software Engineer", "Distributed Systems Engineer", "Staff Engineer"],
      category: "system-design",
      categoryLabel: "System Design & Architecture",
      difficulty: "Hard",
      question: "Design Google Autocomplete (Typeahead) supporting 100,000 queries per second with sub-50ms p99 latency and real-time trending query updates.",
      approach: "Serve prefix lookups from in-memory Trie shards replicated across global edge PoPs, storing precomputed top-K suggestions at each node for O(prefix_length) reads. Update weights asynchronously via a streaming pipeline (Kafka/Dataflow) aggregating query logs over sliding windows and pushing periodic Trie snapshots.",
      keySignals: ["Precomputed top-K Trie nodes", "Prefix sharding & hot-key mitigation", "Offline/streaming index rebuilds"]
    },
    {
      id: "q3",
      companyId: "google",
      companyName: "Google",
      roles: ["Product Manager", "Associate Product Manager"],
      category: "product-strategy",
      categoryLabel: "Product & Domain Sense",
      difficulty: "Medium",
      question: "How would you improve Google Maps for daily commuters in dense emerging-market cities where two-wheelers and informal transit dominate?",
      approach: "Segment commuters by vehicle mode and trip predictability. Identify core pain points: inaccurate ETAs on narrow lanes, multi-modal handoffs, and offline/low-bandwidth reliability. Propose dedicated two-wheeler routing signals, crowdsourced transit stop verification, and lightweight offline corridor caching, measured by ETA accuracy and weekly active commuter retention.",
      keySignals: ["User segmentation", "Localized constraints", "Clear north-star & guardrail metrics"]
    },
    {
      id: "q4",
      companyId: "amazon",
      companyName: "Amazon",
      roles: ["Software Engineer", "Product Manager", "Engineering Manager", "Data Scientist"],
      category: "behavioral",
      categoryLabel: "Behavioral & Leadership",
      difficulty: "Medium",
      question: "Tell me about a time you had to make a critical decision with incomplete data under tight deadline pressure. Which Leadership Principles applied?",
      approach: "Structure with STAR: specify the business urgency (Bias for Action), what data you gathered quickly vs. what remained unknown (Dive Deep), why waiting was riskier than acting (two-way door vs. one-way door decision), and the measurable post-launch result plus follow-up validation.",
      keySignals: ["One-way vs. two-way door framing", "Quantified impact", "Clear ownership without blaming"]
    },
    {
      id: "q5",
      companyId: "amazon",
      companyName: "Amazon",
      roles: ["Software Engineer", "Backend Engineer"],
      category: "system-design",
      categoryLabel: "System Design & Architecture",
      difficulty: "Hard",
      question: "Design a flash-sale inventory reservation system for Amazon Prime Day that prevents overselling while handling 50,000 checkout attempts per second.",
      approach: "Separate hot-item inventory counters into Redis Lua scripts or partitioned DynamoDB conditional writes with TTL-based soft reservations (e.g., 5-minute checkout holds). Use an event-driven queue (SQS/Kafka) to decouple payment confirmation from inventory release and prevent thundering herds via token-bucket admission control.",
      keySignals: ["Atomic conditional decrements", "TTL reservation expiry", "Backpressure & queue leveling"]
    },
    {
      id: "q6",
      companyId: "amazon",
      companyName: "Amazon",
      roles: ["Data Scientist", "Machine Learning Engineer"],
      category: "product-strategy",
      categoryLabel: "Product & Domain Sense",
      difficulty: "Medium",
      question: "How would you detect and mitigate review manipulation on an e-commerce marketplace without penalizing legitimate viral products?",
      approach: "Combine graph features (reviewer-seller bipartite clustering, bursty IP/device patterns) with behavioral signals (verified purchase ratio, time-to-review distribution, semantic similarity). Use a precision-tiered intervention: shadow-suppress review weight during investigation while routing borderline spikes to human moderation.",
      keySignals: ["Graph & temporal anomaly features", "False-positive guardrails", "Offline & online evaluation metrics"]
    },
    {
      id: "q7",
      companyId: "stripe",
      companyName: "Stripe",
      roles: ["Software Engineer", "Backend Engineer", "Full Stack Engineer"],
      category: "coding",
      categoryLabel: "Coding & Algorithms",
      difficulty: "Medium",
      question: "Given a list of multi-currency ledger transactions and exchange rates, compute net balances per merchant and generate the minimum number of settlement transfers.",
      approach: "Normalize or group balances by currency, filter out zero-balance accounts, and match debtors with creditors using greedy matching on largest surpluses/deficits (or exact subset matching for small groups). Ensure integer minor-unit arithmetic (cents) to avoid floating-point rounding errors.",
      keySignals: ["Integer minor-unit precision", "Edge cases (missing FX pairs, zero balances)", "Clean modular helper functions"]
    },
    {
      id: "q8",
      companyId: "stripe",
      companyName: "Stripe",
      roles: ["Software Engineer", "Backend Engineer"],
      category: "system-design",
      categoryLabel: "System Design & Architecture",
      difficulty: "Hard",
      question: "Design an idempotent Payment Intents API and webhook delivery engine that guarantees at-most-once card charges and reliable merchant notifications.",
      approach: "Require client-supplied Idempotency-Key headers stored in a transactional database with request payload hashes and state machine locks (CREATED -> PROCESSING -> SUCCEEDED/FAILED). Emit webhook events via a transactional outbox table into workers with exponential backoff, HMAC signatures, and dead-letter replay endpoints.",
      keySignals: ["Transactional outbox pattern", "Idempotency key state machine", "Webhook HMAC verification & backoff"]
    },
    {
      id: "q9",
      companyId: "netflix",
      companyName: "Netflix",
      roles: ["Software Engineer", "Backend Engineer", "Site Reliability Engineer"],
      category: "system-design",
      categoryLabel: "System Design & Architecture",
      difficulty: "Hard",
      question: "Design a global playback bookmarking ('Continue Watching') service that syncs across TVs, mobile devices, and browsers during live traffic spikes.",
      approach: "Accept high-frequency heartbeat writes via an edge ingestion gateway into Kafka, coalescing updates per user-title pair before persisting to a multi-region active-active store (Cassandra/DynamoDB with last-write-wins timestamps). Serve home-screen reads from a low-latency distributed cache invalidated asynchronously.",
      keySignals: ["Write coalescing", "Multi-region active-active consistency", "Graceful fallback when cache degrades"]
    },
    {
      id: "q10",
      companyId: "netflix",
      companyName: "Netflix",
      roles: ["Software Engineer", "Product Manager", "Engineering Manager"],
      category: "behavioral",
      categoryLabel: "Behavioral & Leadership",
      difficulty: "Medium",
      question: "Describe a situation where you strongly disagreed with a peer or manager's technical direction. How did you handle feedback and align on a path forward?",
      approach: "Highlight Netflix's 'Candid Feedback' and 'Disagree and Commit' principles: focus critique on objective risks and user impact rather than ego, propose a lightweight experiment or benchmark to test assumptions, and commit wholeheartedly once a decision is reached.",
      keySignals: ["Direct, empathetic candor", "Evidence over hierarchy", "Full commitment post-decision"]
    },
    {
      id: "q11",
      companyId: "airbnb",
      companyName: "Airbnb",
      roles: ["Software Engineer", "Frontend Engineer", "Full Stack Engineer"],
      category: "coding",
      categoryLabel: "Coding & Algorithms",
      difficulty: "Medium",
      question: "Implement a paginated search results combiner that interleaves featured listings and standard listings while preserving deterministic pagination across page requests.",
      approach: "Use cursor-based pagination encoding separate offsets (featuredOffset, standardOffset) rather than a single numeric page offset. Apply deterministic cadence rules (e.g., 1 featured every 4 results) so newly inserted items do not cause duplicates or skipped listings between pages.",
      keySignals: ["Composite cursor pagination", "Deduplication guarantees", "Clean handling of exhausted buckets"]
    },
    {
      id: "q12",
      companyId: "airbnb",
      companyName: "Airbnb",
      roles: ["Product Manager", "Data Scientist"],
      category: "product-strategy",
      categoryLabel: "Product & Domain Sense",
      difficulty: "Medium",
      question: "A new Instant Book filter increases guest conversion by 4% in an A/B test, but host cancellation rates rise by 1.2%. Would you ship it?",
      approach: "Evaluate net marketplace health rather than top-line conversion alone: host cancellations severely damage guest trust and rebooking LTV. Segment by host tenure and calendar sync freshness, and propose shipping only for hosts with automated calendar sync or verified response SLAs.",
      keySignals: ["Two-sided marketplace trade-offs", "Root-cause segmentation", "Targeted rollout mitigation"]
    },
    {
      id: "q13",
      companyId: "microsoft",
      companyName: "Microsoft",
      roles: ["Software Engineer", "Frontend Engineer", "Full Stack Engineer"],
      category: "coding",
      categoryLabel: "Coding & Algorithms",
      difficulty: "Easy",
      question: "Design an in-memory Undo/Redo command manager for a collaborative document editor supporting bounded history size.",
      approach: "Maintain two stacks (or a bounded doubly linked list) for undo and redo operations. Executing a new command pushes onto the undo stack, evicts the oldest entry if capacity is exceeded, and clears the redo stack. Discuss encapsulating reversible state diffs rather than full document snapshots.",
      keySignals: ["Stack / deque data structures", "Memory-efficient delta commands", "Clean edge-case handling on empty stacks"]
    },
    {
      id: "q14",
      companyId: "microsoft",
      companyName: "Microsoft",
      roles: ["Software Engineer", "Machine Learning Engineer", "Product Manager"],
      category: "system-design",
      categoryLabel: "System Design & Architecture",
      difficulty: "Hard",
      question: "Design an enterprise RAG (Retrieval-Augmented Generation) Copilot assistant that strictly enforces per-user document ACL permissions in real time.",
      approach: "Index document chunks in a hybrid vector + keyword store tagged with security group and document ACL metadata. Enforce security trimming at query time (pre-filtering or post-filtering against live identity tokens before LLM context assembly) and log citation provenance for enterprise compliance.",
      keySignals: ["Zero-trust ACL security trimming", "Hybrid lexical + semantic retrieval", "Citation grounding & latency budget"]
    }
  ]
};

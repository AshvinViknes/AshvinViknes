// ============================================================
//  SKILLS  ·  tabbed skill cards (Languages / Infra / Observability / Data / Domains)
// ============================================================

CONTENT.skills = {
  heading: "One stack, end to end.",
  sub:     "From the language runtime to the cluster it runs on, the data it produces, and the telemetry that proves it works.",
  // Real logos (assets/icons/<id>.svg) shown in the strip under the stats.
  stack: ["go", "python", "java", "kotlin", "nextjs-icon", "kubernetes", "helm", "docker", "terraform-icon", "aws", "github-actions", "keycloak", "opentelemetry", "prometheus", "grafana", "loki", "jaeger", "kafka", "postgres", "mongodb-icon", "influxdb", "redis", "pytorch"],
  tabs: [
    {
      id: "p-langs", label: "Languages",
      cards: [
        {
          tag: "Primary", title: "Go", logos: ["go"],
          desc:  "Concurrent services built on goroutines and channels. I use it for gRPC and REST APIs, saga-pattern orchestration with rollbacks, CLI tooling, and Kubernetes operators.",
          chips: ["gRPC", "Goroutines", "Channels", "REST", "Operators", "Microservices"],
        },
        {
          tag: "ML & services", title: "Python", logos: ["python", "pytorch"],
          desc:  "Machine learning and feature engineering on time-series data, REST services, and end-to-end training pipelines with PyTorch, pandas, and scikit-learn. I also use it to generate infrastructure artefacts, like the renderer that builds my Grafana dashboards.",
          chips: ["PyTorch", "Feature engineering", "REST", "pandas", "Tooling"],
        },
        {
          tag: "Backend", title: "Java", logos: ["java"],
          desc:  "API development for production diagnostics services: building, extending, and performance-tuning REST endpoints.",
          chips: ["API development", "REST", "Performance"],
        },
        {
          tag: "Backend", title: "Kotlin", logos: ["kotlin"],
          desc:  "API development on the JVM with concise, modern service code. I use it daily alongside Java at volytica.",
          chips: ["API development", "Services", "JVM"],
        },
        {
          tag: "Front end", title: "TypeScript & Next.js", logos: ["nextjs-icon"],
          desc:  "App Router front ends in TypeScript: server components, route handlers that act as a BFF in front of my Go APIs, Tailwind styling, charts, and a rich-text editor. It is how I ship the interface on top of the services I write, and how I run a production site I self-host.",
          chips: ["App Router", "React 19", "TypeScript", "Tailwind", "BFF routes"],
        },
      ],
    },
    {
      id: "p-infra", label: "Infra",
      cards: [
        {
          tag: "Orchestration", title: "Kubernetes & Helm", logos: ["kubernetes", "helm"],
          desc:  "Custom operators, deployments, secrets management, NetworkPolicies, and Helm-driven release pipelines, developed and tested locally on microk8s, minikube, and kind.",
          chips: ["Operators", "Helm charts", "Secrets", "NetworkPolicies", "kind"],
        },
        {
          tag: "Infrastructure as code", title: "Terraform", logos: ["terraform-icon"],
          desc:  "Declarative provisioning of cloud infrastructure, keeping environments reproducible and reviewable.",
          chips: ["IaC", "Provisioning"],
        },
        {
          tag: "Containers", title: "Docker", logos: ["docker", "nginx"],
          desc:  "Multi-stage builds, registry and credential management, Compose deployments behind nginx, and aggressive binary and image-size optimization. I run multi-service stacks where only the proxy publishes a port and everything else stays on a private network.",
          chips: ["Multi-stage builds", "Compose", "nginx", "Optimization"],
        },
        {
          tag: "Events & delivery", title: "AWS & CI pipelines", logos: ["aws", "github-actions", "argo-icon"],
          desc:  "Event-driven architectures on SNS and SQS, S3 document APIs, CI pipelines, GitHub Actions, and GitOps deployments with ArgoCD.",
          chips: ["SNS", "SQS", "S3", "CI/CD", "GitHub Actions", "ArgoCD"],
        },
        {
          tag: "Identity & SSO", title: "Keycloak", logos: ["keycloak"],
          desc:  "OIDC single sign-on in front of a Go API: authorization code with PKCE, a realm and its clients imported from version-controlled JSON, a service account scoped to user provisioning only, and a custom login theme. Identities are pinned by their subject claim on first sign-in.",
          chips: ["OIDC", "PKCE", "Realm as code", "Token rotation", "Provisioning"],
        },
        {
          tag: "Event streaming", title: "Kafka", logos: ["kafka"],
          desc:  "Event streaming between services: producers, consumers, and topics that keep systems decoupled and replayable.",
          chips: ["Topics", "Consumers", "Events"],
        },
      ],
    },
    {
      id: "p-obs", label: "Observability",
      cards: [
        {
          tag: "Instrumentation", title: "OpenTelemetry & Alloy", logos: ["opentelemetry"],
          desc:  "I instrumented a Go API and a Next.js front end with the OTLP SDKs and carried W3C trace context across the hop between them. Grafana Alloy receives the spans, derives span metrics and a service graph with trace-ID exemplars, remote-writes those to Prometheus, and ships container logs through a secret-redaction stage on the way to Loki.",
          chips: ["OTLP", "W3C trace context", "Head sampling", "Span metrics", "Service graph"],
        },
        {
          tag: "Metrics & alerting", title: "Prometheus & Alertmanager", logos: ["prometheus"],
          desc:  "Scrape configuration and exporters for the host, containers, PostgreSQL, Redis, and blackbox HTTP and TLS probes, feeding 36 alert rules. Alertmanager owns grouping, routing, and silences, and a Watchdog alert goes to an independently hosted heartbeat service, so losing the monitoring host still reaches a person.",
          chips: ["PromQL", "Alert rules", "Exporters", "Blackbox probes", "Watchdog"],
        },
        {
          tag: "Logs & traces", title: "Loki & Jaeger", logos: ["loki", "jaeger"],
          desc:  "Structured JSON logs in Loki with deliberate label discipline: only service, environment, container, and stream are indexed, while request and trace IDs stay fields rather than labels. Jaeger holds the sampled traces, so an exemplar on a latency chart opens the waterfall and a log line links straight to its trace.",
          chips: ["LogQL", "Label cardinality", "Trace waterfall", "Dependency graph", "Correlation"],
        },
        {
          tag: "Profiling & RUM", title: "Continuous profiling & browser telemetry", glyph: "cpu",
          desc:  "Pyroscope scrapes Go pprof on a private listener and keeps a rolling week of profiles. On the browser side, the Grafana Faro SDK reports Web Vitals, page views, and exceptions through a same-origin relay that sanitizes routes, caps the body size, and rate-limits each client before anything reaches the collector.",
          chips: ["pprof", "Pyroscope", "Faro", "Web Vitals", "Sanitized relay"],
        },
        {
          tag: "Dashboards as code", title: "Grafana", logos: ["grafana", "playwright"],
          desc:  "Six Grafana dashboards generated as committed JSON by a Python renderer, with provisioned datasources and a drift check that fails CI when the JSON and the generator disagree. A smoke test raises a disposable stack with real exporters and synthetic traffic, runs every panel query, checks log filtering and redaction, and takes Playwright screenshots. Panels say \"no telemetry\" instead of inventing a healthy zero.",
          chips: ["Provisioning", "Generated JSON", "Drift check", "Smoke tests", "Playwright"],
        },
      ],
    },
    {
      id: "p-data", label: "Data",
      cards: [
        {
          tag: "Time series", title: "InfluxDB", logos: ["influxdb"],
          desc:  "High-volume time-series handling for battery telemetry: ingestion, querying, and downsampling for diagnostics workloads.",
          chips: ["Telemetry", "Downsampling"],
        },
        {
          tag: "Document store", title: "MongoDB", logos: ["mongodb-icon"],
          desc:  "Schema design, indexing strategies, and performance optimization. Certified, and battle-tested in production charging systems.",
          chips: ["Indexing", "ACID"],
        },
        {
          tag: "Relational", title: "PostgreSQL", logos: ["postgres", "redis"],
          desc:  "Relational modeling and queries backing diagnostic services and reporting, plus a durable Postgres-backed job queue using SKIP LOCKED claims and commit notifications.",
          chips: ["SQL", "Modeling", "Job queues"],
        },
        {
          tag: "Craft", title: "Performance optimization", glyph: "gauge",
          desc:  "It keeps coming up in my work: 90% faster S3 document APIs, ~30 ms PDF invoice generation, slimmer binaries, and tuned diagnostics queries. Profiles and traces are how I find out where the time actually goes.",
          chips: ["Profiling", "Latency", "Footprint"],
        },
        {
          tag: "Data collection", title: "Web scraping", glyph: "scan-search",
          desc:  "Scrapers that collect data from websites and turn messy pages into clean, structured records ready for analysis.",
          chips: ["Scrapers", "Parsing", "Structured data"],
        },
      ],
    },
    {
      id: "p-domains", label: "Domains",
      cards: [
        {
          tag: "Industry", title: "Telco & EV charging", glyph: "plug-zap",
          desc:  "Charging and rating engines for telecommunications and OCPP-standard EV platforms: session management, rate consumption, and multi-charger compatibility.",
          chips: ["OCPP", "Rating", "Sessions"],
        },
        {
          tag: "Industry", title: "Battery diagnostics", glyph: "battery-charging",
          desc:  "Time-series analysis and ML on battery data at volytica, turning fleet telemetry into health insights.",
          chips: ["Time series", "ML", "Fleets"],
        },
        {
          tag: "Research", title: "Confidential computing", glyph: "lock-keyhole",
          desc:  "From a Go meta-operator that installs the SCONE platform to my master thesis: reproducible CI for GitHub Actions, where builds are locked, attested, signed, and independently verified.",
          chips: ["SCONE", "Attestation", "Reproducible builds", "Supply chain"],
        },
        {
          tag: "Security", title: "Security engineering", glyph: "shield-check",
          desc:  "Authorized-target security assessment tooling (SentinelForge), permission-based RBAC engines, secrets management, malware-scanned upload pipelines, and signed-evidence audit trails.",
          chips: ["RBAC", "Audit trails", "Evidence", "MCP"],
        },
      ],
    },
  ],
};

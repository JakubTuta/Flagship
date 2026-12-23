import type { IResume } from '~/models/resume'

export const RESUME_DATA: IResume = {
  personalInfo: {
    name: 'Jakub Tutka',
    title: { en: 'Backend / Full Stack Developer — Python & TypeScript', pl: 'Backend / Full Stack Developer — Python & TypeScript' },
    email: 'jakubtutka02@gmail.com',
    phone: '+48 730 166 888',
    location: { en: 'Kraków, Poland (Remote)', pl: 'Kraków (praca zdalna)' },
  },
  education: [
    {
      institution: { en: 'Lodz University of Technology', pl: 'Politechnika Łódzka' },
      startDate: new Date('2021-10-01'),
      endDate: new Date('2026-02-25'),
      field: { en: 'Computer Science', pl: 'Informatyka' },
      specialization: { en: 'Software Engineering', pl: 'Inżynieria oprogramowania' },
      level: { en: 'B.Eng.', pl: 'Inżynier' },
    },
  ],
  workExperience: [
    {
      position: { en: 'Full Stack Developer (Freelance)', pl: 'Full Stack Developer (freelance)' },
      company: { en: 'Self-employed', pl: 'Samozatrudnienie' },
      startDate: new Date('2026-01-01'),
      endDate: null,
      responsibilities: [
        { en: 'Build LLM features into client web applications using the Anthropic and Gemini APIs, with FastAPI or Django REST Framework backends and React/TypeScript frontends.', pl: 'Wdrażam funkcje oparte na LLM w aplikacjach webowych klientów, korzystając z API Anthropic i Gemini; backend w FastAPI lub Django REST Framework, frontend w React/TypeScript.' },
        { en: 'Own projects end to end: scoping, PostgreSQL data storage, caching and background jobs (Redis, Celery), Docker and GitHub Actions CI/CD, deployment to GCP Cloud Run or a Linux VPS, and post-launch support.', pl: 'Prowadzę projekty od początku do końca: zakres, baza PostgreSQL, cache i zadania w tle (Redis, Celery), Docker i CI/CD w GitHub Actions, wdrożenie na GCP Cloud Run lub VPS z Linuksem oraz wsparcie po wdrożeniu.' },
        { en: 'Completed 10+ projects for startups and small businesses (EU, UK, US); repeat clients, 4.8/5 average rating.', pl: 'Zrealizowałem ponad 10 projektów dla firm z UE, Wielkiej Brytanii i USA; powracający klienci, średnia ocena 4,8/5.' },
      ],
    },
    {
      position: { en: 'Full Stack Web Developer', pl: 'Full Stack Web Developer' },
      company: 'Waber sp. z o.o.',
      startDate: new Date('2023-07-01'),
      endDate: new Date('2025-12-01'),
      responsibilities: [
        { en: 'Built and maintained 30+ serverless Python functions on GCP Cloud Run handling thousands of requests per day; cut p95 response time by 60% by moving blocking work to asynchronous processing.', pl: 'Stworzyłem i utrzymywałem ponad 30 funkcji serverless w Pythonie na GCP Cloud Run (tysiące żądań dziennie); skróciłem czas odpowiedzi p95 o 60%, wykonując operacje blokujące asynchronicznie.' },
        { en: 'Redesigned Firebase Firestore data models and composite indexes; cut query latency by 30%, read costs by 35%.', pl: 'Przeprojektowałem modele danych i indeksy złożone w Firebase Firestore, zmniejszając opóźnienia zapytań o 30%, a koszty odczytów o 35%.' },
        { en: 'Delivered responsive Vue.js/Nuxt.js applications for 5 client projects serving 10,000+ users; halved average page load time by profiling and removing frontend and backend bottlenecks.', pl: 'Stworzyłem responsywne aplikacje w Vue.js/Nuxt.js w 5 projektach dla klientów (ponad 10 000 użytkowników); skróciłem średni czas ładowania strony o połowę, usuwając wąskie gardła na frontendzie i backendzie.' },
        { en: 'Worked in a development team using pull requests, regularly giving and receiving code reviews.', pl: 'Pracowałem w zespole z użyciem pull requestów, regularnie uczestnicząc w code review jako autor i recenzent.' },
      ],
    },
  ],
  highlightedProjects: [
    {
      name: { en: 'Ledger', pl: 'Ledger' },
      url: 'https://ledger.jtuta.cloud',
      description: {
        en: 'Open-source log and trace analytics platform. A microservices backend that accepts logs, traces and metrics from any OpenTelemetry SDK (OTLP/HTTP): a FastAPI gateway, gRPC services and background workers. RabbitMQ buffers incoming data so workers can write it to PostgreSQL in batches, sustaining 11,000+ logs/second on a single node in benchmarks. Multi-tenant access with API keys, rate limits and quotas (Redis), error grouping with regression detection, live log streaming (SSE), and alerts by email, webhook, Slack and Discord. Python client on PyPI, public OpenAPI docs, 80%+ pytest coverage, Nuxt.js dashboard.',
        pl: 'Platforma open source do analizy logów i trace\'ów. Backend oparty na mikroserwisach przyjmuje logi, trace\'y i metryki z dowolnego SDK OpenTelemetry (OTLP/HTTP): gateway w FastAPI, serwisy gRPC i workery działające w tle. RabbitMQ działa jako bufor, dzięki czemu workery zapisują dane do PostgreSQL partiami; w testach wydajności system utrzymywał ponad 11 000 logów/s na jednym serwerze. Obsługa wielu klientów (multi-tenant) z kluczami API i limitami (Redis), grupowanie błędów z wykrywaniem regresji, podgląd logów na żywo (SSE) oraz alerty przez e-mail, webhook, Slack i Discord. Klient w Pythonie na PyPI, publiczna dokumentacja OpenAPI, ponad 80% pokrycia testami pytest, dashboard w Nuxt.js.',
      },
    },
    {
      name: { en: 'Minsik', pl: 'Minsik' },
      url: 'https://minsik.jtuta.cloud',
      description: {
        en: 'Book discovery and tracking app. Six microservices (FastAPI REST gateway, internal gRPC) with PostgreSQL, Elasticsearch full-text search and Redis caching; catalog of 300,000 books and 40,000 authors. Automated continuous imports from the Open Library and Google Books APIs, and personalized recommendations.',
        pl: 'Aplikacja do odkrywania książek i śledzenia lektur. Sześć mikroserwisów (gateway REST w FastAPI, wewnętrznie gRPC) z PostgreSQL, wyszukiwaniem w Elasticsearch i cache w Redisie; katalog 300 000 książek i 40 000 autorów. Zautomatyzowany, ciągły import danych z API Open Library i Google Books oraz spersonalizowane rekomendacje.',
      },
    },
  ],
  skills: [
    {
      title: { en: 'Backend', pl: 'Backend' },
      icon: 'mdi-code-braces',
      showOnHome: true,
      skills: [
        { name: 'Python' },
        { name: 'FastAPI' },
        { name: 'Django' },
        { name: 'Django REST Framework' },
        { name: 'Flask' },
        { name: 'SQLAlchemy' },
        { name: 'Pydantic' },
        { name: 'Celery' },
        { name: 'asyncio' },
        { name: 'REST API' },
        { name: 'gRPC' },
        { name: 'GraphQL' },
        { name: 'WebSocket' },
        { name: 'OpenAPI' },
        { name: 'JWT' },
      ],
    },
    {
      title: { en: 'Databases', pl: 'Bazy danych' },
      icon: 'mdi-database-outline',
      showOnHome: true,
      skills: [
        { name: 'PostgreSQL' },
        { name: 'SQL' },
        { name: 'Redis' },
        { name: 'Elasticsearch' },
        { name: 'MongoDB' },
        { name: 'Firebase Firestore' },
      ],
    },
    {
      title: { en: 'Cloud and DevOps', pl: 'Chmura i DevOps' },
      icon: 'mdi-cloud-outline',
      showOnHome: true,
      skills: [
        { name: 'Google Cloud Platform (GCP)' },
        { name: 'Cloud Run' },
        { name: 'Firebase' },
        { name: 'Docker' },
        { name: 'Docker Compose' },
        { name: 'GitHub Actions' },
        { name: 'GitLab CI/CD' },
        { name: 'Linux' },
        { name: 'Bash' },
      ],
    },
    {
      title: { en: 'Frontend', pl: 'Frontend' },
      icon: 'mdi-monitor',
      showOnHome: true,
      skills: [
        { name: 'TypeScript' },
        { name: 'JavaScript' },
        { name: 'React' },
        { name: 'Vue.js' },
        { name: 'Nuxt.js' },
        { name: 'HTML' },
        { name: 'CSS' },
      ],
    },
    {
      title: { en: 'AI', pl: 'AI' },
      icon: 'mdi-robot-outline',
      showOnHome: true,
      skills: [
        { name: { en: 'LLM API integration (Anthropic, Gemini)', pl: 'Integracja API modeli LLM (Anthropic, Gemini)' } },
        { name: 'RAG' },
        { name: { en: 'Embeddings', pl: 'Embeddingi' } },
        { name: 'pgvector' },
        { name: 'MCP' },
        { name: 'Ollama' },
      ],
    },
    {
      title: { en: 'Architecture', pl: 'Architektura' },
      icon: 'mdi-sitemap-outline',
      showOnHome: false,
      skills: [
        { name: { en: 'Microservices', pl: 'Mikroserwisy' } },
        { name: { en: 'Event-driven architecture', pl: 'Event-driven' } },
        { name: { en: 'Message queues (RabbitMQ)', pl: 'Kolejki komunikatów (RabbitMQ)' } },
        { name: 'Multi-tenant SaaS' },
        { name: { en: 'API design', pl: 'Projektowanie API' } },
      ],
    },
    {
      title: { en: 'Testing and monitoring', pl: 'Testy i monitoring' },
      icon: 'mdi-chart-line',
      showOnHome: true,
      skills: [
        { name: 'pytest' },
        { name: 'OpenTelemetry' },
        { name: 'Sentry' },
      ],
    },
    {
      title: { en: 'Languages', pl: 'Języki' },
      icon: 'mdi-translate',
      showOnHome: false,
      skills: [
        { name: { en: 'English (C1)', pl: 'Angielski (C1)' } },
        { name: { en: 'Polish (native)', pl: 'Polski (ojczysty)' } },
      ],
    },
  ],
  links: [
    {
      name: { en: 'GitHub', pl: 'GitHub' },
      url: 'https://github.com/JakubTuta',
      icon: 'mdi-github',
      color: 'secondary',
    },
    {
      name: { en: 'LinkedIn', pl: 'LinkedIn' },
      url: 'https://www.linkedin.com/in/jakub-tutka-dev',
      icon: 'mdi-linkedin',
      color: 'primary',
    },
    {
      name: { en: 'Portfolio', pl: 'Portfolio' },
      url: 'https://jakubtutka.com',
      icon: 'mdi-web',
      color: 'accent',
    },
  ],
  footerText: {
    en: 'I agree to the processing of personal data provided in this document for the purpose of the recruitment process, pursuant to the Personal Data Protection Act of 10 May 2018 (Journal of Laws 2018, item 1000) and in agreement with Regulation (EU) 2016/679 (GDPR).',
    pl: 'Wyrażam zgodę na przetwarzanie moich danych osobowych zawartych w niniejszym dokumencie na potrzeby realizacji procesu rekrutacji, zgodnie z ustawą z dnia 10 maja 2018 r. o ochronie danych osobowych (Dz.U. 2018 poz. 1000) oraz zgodnie z Rozporządzeniem Parlamentu Europejskiego i Rady (UE) 2016/679 z dnia 27 kwietnia 2016 r. (RODO).',
  },
}

export const PROFILE = {
  name: 'Chandan Boga',
  email: 'chandanboga28@gmail.com',
  githubUrl: 'https://github.com/chandanboga28',
  githubHandle: '@chandanboga28',
  linkedinUrl: 'https://www.linkedin.com/in/chandan-boga-0a35b0414/',
  codeforcesUrl: 'https://codeforces.com/profile/chandanboga28',
  saiRepoUrl: 'https://github.com/S-AI-Projects/public-apis',
  location: 'Pune, India',
  institution: 'Newton School of Technology, Pune',
  degree: 'B.Tech in Computer Science and Engineering',
  year: 'First Year (2026–2030)',
  expectedGraduation: 'May 2030 (4-year B.Tech cohort)',
};

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'PROGRAMMING LANGUAGES',
    items: [
      {
        name: 'Python',
        evidenceLabel: 'S-AI-Projects/public-apis (PR #61–#71) & AMENDMENT',
        evidenceUrl: 'https://github.com/S-AI-Projects/public-apis/pull/71',
        application:
          'Built 10 standalone CLI validators, Markdown table parsers, HTTP status classifiers, and FastAPI backend logic.',
      },
      {
        name: 'TypeScript & JavaScript',
        evidenceLabel: 'SwapStudy & AMENDMENT',
        evidenceUrl: 'https://github.com/chandanboga28/SwapStudy',
        application:
          'Implemented Next.js App Router credit-escrow routes, peer booking workflows, and typed React board-game interfaces.',
      },
      {
        name: 'Dart (Flutter)',
        evidenceLabel: 'SolveLog',
        evidenceUrl: 'https://github.com/chandanboga28/SolveLog/blob/main/lib/database/database_helper.dart',
        application:
          'Authored cross-platform coding journal screens, local SQLite helper queries, and multi-user storage scoping.',
      },
    ],
  },
  {
    id: 'development',
    title: 'DEVELOPMENT',
    items: [
      {
        name: 'React & Next.js',
        evidenceLabel: 'SwapStudy (Next.js 16 / React 19)',
        evidenceUrl: 'https://github.com/chandanboga28/SwapStudy',
        application:
          'Developed modular UI pages for skill listings, peer session booking, credit balances, and real-time messaging.',
      },
      {
        name: 'FastAPI & REST APIs',
        evidenceLabel: 'AMENDMENT (backend/app.py)',
        evidenceUrl: 'https://github.com/sarveshchawan1000-gif/AMENDMENT/blob/main/backend/app.py',
        application:
          'Exposed REST endpoints connecting the React client with schema-validated AI rule compilation and deterministic game state.',
      },
      {
        name: 'SQLite & Supabase RLS',
        evidenceLabel: 'SolveLog & SwapStudy',
        evidenceUrl: 'https://github.com/chandanboga28/SolveLog/blob/main/SUPABASE_SCHEMA_DESIGN.md',
        application:
          'Engineered relational sqflite tables locally alongside documented Supabase Row Level Security schemas and SQL migrations.',
      },
      {
        name: 'Git & GitHub',
        evidenceLabel: 'S-AI PRs (#61–#71), AMENDMENT PR #2 & minigit',
        evidenceUrl: 'https://github.com/chandanboga28/minigit',
        application:
          'Managed feature branches, atomic pull requests with fixture suites, secret cleanup (PR #2), and a Python VCS prototype.',
      },
    ],
  },
  {
    id: 'cs-core',
    title: 'CORE COMPUTER SCIENCE',
    items: [
      {
        name: 'Data Structures & Algorithms',
        evidenceLabel: 'Codeforces (chandanboga28 · 279 solved)',
        evidenceUrl: 'https://codeforces.com/profile/chandanboga28',
        application:
          'Solved 279 unique problems across 8 rated contests spanning implementation, math, greedy, brute force, strings, and sorting.',
      },
      {
        name: 'Problem Solving & Deterministic Testing',
        evidenceLabel: 'S-AI-Projects/public-apis PR #68 & PR #71',
        evidenceUrl: 'https://github.com/S-AI-Projects/public-apis/pull/68',
        application:
          'Designed offline JSON/Markdown edge-case fixtures, HTTP failure decision trees, and URL normalization boundaries.',
      },
      {
        name: 'Object-Oriented Design & Schemas',
        evidenceLabel: 'SolveLog & AMENDMENT docs/contracts.md',
        evidenceUrl: 'https://github.com/sarveshchawan1000-gif/AMENDMENT/blob/main/docs/contracts.md',
        application:
          'Structured encapsulated data models in Dart and strict JSON schema contracts separating LLM compilers from state engines.',
      },
    ],
  },
  {
    id: 'ai-ml',
    title: 'AI / ML & LLM APPLICATIONS',
    items: [
      {
        name: 'LLM Rule Synthesis (Google Gemma / Ollama)',
        evidenceLabel: 'AMENDMENT (backend/court/)',
        evidenceUrl: 'https://github.com/sarveshchawan1000-gif/AMENDMENT/tree/main/backend/court',
        application:
          'Built the AI Court module translating natural-language rule proposals into strictly validated JSON mechanics.',
      },
      {
        name: 'Machine Learning Catalogue Auditing',
        evidenceLabel: 'S-AI-Projects/public-apis PR #68',
        evidenceUrl: 'https://github.com/S-AI-Projects/public-apis/pull/68',
        application:
          'Created automated HTTP failure-classification checkers auditing Machine Learning APIs without false removals.',
      },
      {
        name: 'Multimodal Gemini Integration',
        evidenceLabel: 'TrueLens (geminiService.js)',
        evidenceUrl: 'https://github.com/chandanboga28/TrueLens/blob/main/backend%203/services/geminiService.js',
        application:
          'Integrated Google Gemini explanations with EXIF and C2PA provenance signals to summarize authenticity verdicts.',
      },
    ],
  },
];

export const SAI_PULL_REQUESTS = [
  {
    taskId: 'R02-T021',
    prNumber: '#61',
    status: 'Open',
    title: 'Add Currency Exchange parser',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/61',
    problem:
      'Extracting structured metadata for assigned Currency Exchange entries (Currencylayer, Exchangerate.host, Exchangeratesapi.io) while preserving exact README line numbers, query strings, URL fragments, and fenced code exclusions.',
    files: [
      'tools/course_checks/r02-t021.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t021/currency_exchange.md',
      'tools/course_checks/fixtures/r02-t021/missing_category.md',
      'work/R02-T021/actual.json · expected.json · test-input.md',
    ],
    modifications:
      'Implemented parse_markdown_row(), extract_entries(), and run_self_tests() tracking lines 609–611 alongside offline Markdown fixtures.',
    rationale:
      'Preserving original 1-based line numbers and URL fragments makes audit results traceable to exact README rows, while offline fixtures prevent flaky network dependencies.',
  },
  {
    taskId: 'R02-T022',
    prNumber: '#62',
    status: 'Open',
    title: 'Add Data Validation redirect checker',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/62',
    problem:
      'Verifying live reachability, redirect chains, and stale HTTPS/Auth/CORS metadata for VATlayer (line 643), Attestwire (line 644), and invowerk (line 645).',
    files: [
      'README.md (Attestwire & invowerk metadata)',
      'tools/course_checks/r02-t022.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t022/redirect_cases.json',
    ],
    modifications:
      'Added check_url(), classify(), looks_like_login_wall(), and redirect fixtures; updated Attestwire (CORS: Yes → No) and invowerk (Auth: apiKey → No) in root README.md.',
    rationale:
      'Bounded redirect resolution exposes silent migrations, redirect loops, and login walls before broken or inaccurate metadata misleads API consumers.',
  },
  {
    taskId: 'R02-T023',
    prNumber: '#64',
    status: 'Open',
    title: 'Add Personality Duplicate Detection',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/64',
    problem:
      'Detecting duplicate URLs among assigned Personality entries (Advice Slip, Astro Agents, AstroWay at lines 2005–2007) without falsely colliding distinct API routes.',
    files: [
      'tools/course_checks/r02-t023.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t023/duplicate_cases.json',
      'tools/course_checks/fixtures/r02-t023/test_personality.md',
    ],
    modifications:
      'Implemented normalize_url(), explain_match(), group_duplicates(), and analyze_entry_duplicates() tested across case, default-port, query, and trailing-slash fixtures.',
    rationale:
      'Conservative normalization catches genuine URL duplicates (host casing, root slashes) while preserving query parameters and subpaths so separate endpoints stay distinct.',
  },
  {
    taskId: 'R02-T024',
    prNumber: '#65',
    status: 'Open',
    title: 'Category Consistency — Email',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/65',
    problem:
      'Confirming assigned Email entries (mailboxlayer, AGPC Domain Check, Atomic Mail at lines 983–985) sit under valid unique category headings without false keyword flags.',
    files: [
      'tools/course_checks/r02-t024.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t024/*.md (7 fixtures)',
    ],
    modifications:
      'Built parse_markdown_categories() and analyze_entry_consistency() with 7 fixtures covering repeated headings, intro headings, and cross-category keywords.',
    rationale:
      'Scoping validation to structural category headers avoids false reclassification from ambiguous words while flagging genuinely misplaced rows.',
  },
  {
    taskId: 'R02-T025',
    prNumber: '#66',
    status: 'Open',
    title: 'Verify Entry Metadata — Social',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/66',
    problem:
      'Validating 5-column Markdown structure and Auth/HTTPS/CORS enum conformance for Social APIs (4chan, API Direct, Ayrshare at lines 2289–2291).',
    files: [
      'tools/course_checks/r02-t025.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t025/*.md (6 fixtures)',
    ],
    modifications:
      'Implemented parse_social_entries() and validate_entry() alongside 6 fixtures checking missing fields, extra columns, invalid enums, and source line tracking.',
    rationale:
      'Strict column-arity and vocabulary checks prevent malformed Markdown cells from breaking automated consumers of the public-apis table.',
  },
  {
    taskId: 'R02-T026',
    prNumber: '#67',
    status: 'Open',
    title: 'Verify Entry Metadata — Development',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/67',
    problem:
      'Verifying table syntax, escaped/literal pipes, and documented Auth/CORS accuracy for Development APIs (Userstack, 24 Pull Requests, Aether Bridge at lines 666–668).',
    files: [
      'README.md (Userstack & 24 Pull Requests metadata)',
      'tools/course_checks/r02-t026.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t026/*.md (17 fixtures)',
    ],
    modifications:
      'Added split_markdown_row(), has_literal_pipe_in_link(), and 17 edge fixtures; updated Userstack (Auth: OAuth → apiKey) and 24 Pull Requests (CORS: Yes → No).',
    rationale:
      'Official docs and live probing showed 24 Pull Requests supports legacy JSONP rather than native CORS headers (OPTIONS returns 404), preventing client-side fetch failures.',
  },
  {
    taskId: 'R02-T027',
    prNumber: '#68',
    status: 'Open',
    title: 'Classify Failures Correctly — Machine Learning',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/68',
    problem:
      'Separating temporary rate limits and access blocks from permanent link death across Machine Learning entries (AI Economics Tools, AI For Thai, AI Stupid Level).',
    files: [
      'tools/course_checks/r02-t027.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t027/* (13 JSON/MD fixtures)',
    ],
    modifications:
      'Built classify_http_status(), classify_exception(), HEAD-to-GET 405 fallback probing, and evaluate_removal() requiring manual confirmation for ambiguous failures.',
    rationale:
      'Treating HTTP 403 bot blocks, 429 rate limits, or timeouts identically to HTTP 404 would wrongly delete working APIs; explicit classification enforces safe triage.',
  },
  {
    taskId: 'R02-T028',
    prNumber: '#69',
    status: 'Open',
    title: 'Check News list formatting',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/69',
    problem:
      'Checking CONTRIBUTING.md formatting, alphabetical order, description limits, and HTTPS metadata for News entries (Mediastack, Associated Press, Chronicling America).',
    files: [
      'README.md (Chronicling America HTTPS fix)',
      'tools/course_checks/r02-t028.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t028/* (11 JSON/MD fixtures)',
    ],
    modifications:
      'Added check_heading_hierarchy() and check_alphabetical_order() validators; updated Chronicling America HTTPS (No → Yes) in README.md after verifying redirects.',
    rationale:
      'Automated linting of alphabetical sort, heading hierarchy, and punctuation limits prevents formatting regressions without corrupting URL query strings.',
  },
  {
    taskId: 'R02-T029',
    prNumber: '#70',
    status: 'Open',
    title: 'Verify Access Requirements — Documents & Productivity',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/70',
    problem:
      'Distinguishing account Auth from payment authorization headers (x402 HTTP 402), registration, and Unknown CORS cells for AgentPay Doc Tools, Airtable, and Api2Convert.',
    files: [
      'README.md (Airtable & Api2Convert metadata)',
      'tools/course_checks/r02-t029.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t029/* (15 JSON/MD fixtures)',
    ],
    modifications:
      'Built evaluate_access_evidence() and 15 fixtures; updated Airtable (Auth: apiKey → OAuth, CORS: Unknown → Yes) and Api2Convert (CORS: Unknown → No) and documented AgentPay x402 headers.',
    rationale:
      'Recording Airtable’s 2024 API-key deprecation and separating payment protocols (x402) from identity Auth gives developers accurate prerequisite constraints upfront.',
  },
  {
    taskId: 'R02-T030',
    prNumber: '#71',
    status: 'Open',
    title: 'Document a repeatable maintenance pass — Animals',
    url: 'https://github.com/S-AI-Projects/public-apis/pull/71',
    problem:
      'Establishing a repeatable audit pass for Animals APIs (Axolotl, Breed Health Score, Cat Facts) while disambiguating duplicate names (`alexwohlbruck` line 186 vs `catfact.ninja` line 187).',
    files: [
      'tools/course_checks/r02-t030.py',
      'tools/course_checks/README.md',
      'tools/course_checks/fixtures/r02-t030/* (9 JSON/MD fixtures)',
    ],
    modifications:
      'Implemented classify_response(), check_duplicate_and_missing_urls(), and determine_recommendation() producing JSON reports with explicit retained_unconfirmed tracking.',
    rationale:
      'Scoping entries strictly by URL prevents cross-entry collisions and logging inconclusive probes transparently avoids overclaiming unverified metadata.',
  },
];

export const PROJECTS = [
  {
    id: 'amendment',
    number: '01',
    title: 'AMENDMENT',
    subtitle: 'Self-Modifying Strategic Board Game',
    context: '3-member team · Hacktoberfest 2026 Award Winner · Under Active Improvement · Not Publicly Deployed',
    problem:
      'Conventional digital and tabletop board games enforce static rulebooks, limiting emergent play and preventing players from adapting core mechanics mid-match.',
    architecture:
      'Decoupled React 19 + TypeScript client communicating via REST (/court/compile, game state & turn endpoints) with a FastAPI backend (backend/app.py). A deterministic engine (backend/engine/) validates and executes structured JSON contracts produced by the isolated Google Gemma / Ollama AI Court (backend/court/) under docs/contracts.md.',
    stack: ['Python', 'FastAPI', 'Pydantic', 'Google Gemma / Ollama', 'React 19', 'TypeScript', 'Pytest'],
    contribution:
      'Primary code contributor across 34 of 44 repository commits: built the natural-language amendment compiler and Gemma/Ollama checks (backend/court/), integrated FastAPI schema validation endpoints, aligned JSON rulebook contracts, added points-history reason tracking, hybrid presets, rule-adding timer, and removed an exposed API key from .env.example (PR #2).',
    teamNote:
      'Developed collaboratively by a three-member team for Hacktoberfest 2026 (with initial scaffolding and deployment helpers led by repository owner @sarveshchawan1000-gif). Not publicly deployed.',
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/sarveshchawan1000-gif/AMENDMENT', primary: true },
      { label: 'Architecture Contracts ↗', url: 'https://github.com/sarveshchawan1000-gif/AMENDMENT/blob/main/docs/contracts.md' },
      { label: 'README Documentation ↗', url: 'https://github.com/sarveshchawan1000-gif/AMENDMENT/blob/main/README.md' },
    ],
  },
  {
    id: 'swapstudy',
    number: '02',
    title: 'SWAPSTUDY',
    subtitle: 'Peer-to-Peer Skill-Credit Exchange Platform',
    context: '5-member team · CoNSTruct 2.0 Hackathon · Reached MVP Stage (Band B Shortlisted) · Not Publicly Deployed',
    problem:
      'University students often lack affordable peer tutoring with structured session booking, accountability, and fair reciprocity across skills.',
    architecture:
      'Next.js 16 App Router full-stack web app (routes for /skills, /teach, /dashboard, /sessions, /credits, /messages) backed by Supabase Auth and SQL migrations (supabase/migrations/) supporting 1–3 escrow-locked credits per teaching hour, cancellation refunds, Google Meet session sharing, and an offline-capable demo sandbox.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase Auth & SQL', 'Three.js / R3F'],
    contribution:
      'Authored 18 commits in lead repository chandanboga28/SwapStudy: initialized the Next.js workspace, wired Supabase auth and PostgreSQL persistence, built skill-listing flows, escrow credit booking & cancellation refunds, mutual skill swaps, Google Meet sharing, and messaging fixes.',
    teamNote:
      'Built by a five-member team during CoNSTruct 2.0; reached MVP stage and shortlisted in Band B. Not publicly deployed.',
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/chandanboga28/SwapStudy', primary: true },
      { label: 'README & Architecture ↗', url: 'https://github.com/chandanboga28/SwapStudy/blob/main/README.md' },
      { label: 'Supabase SQL Schemas ↗', url: 'https://github.com/chandanboga28/SwapStudy/tree/main/supabase' },
    ],
  },
  {
    id: 'solvelog',
    number: '03',
    title: 'SOLVELOG',
    subtitle: 'Cross-Platform Coding Problem Journal & Sync Schema',
    context: 'Personal Engineering Build · Verified GitHub Repository (10 Commits)',
    problem:
      'Competitive programmers solving problems across multiple judges lose track of failed attempts, subtle edge cases, and problems queued for revision without structured logs.',
    architecture:
      'Flutter client running local relational SQLite storage (lib/database/database_helper.dart via sqflite / sqflite_common_ffi) with tables for problems, approaches, and do_later review queues, engineered alongside an 18KB documented Supabase schema (SUPABASE_SCHEMA_DESIGN.md) enforcing per-user Row Level Security (RLS) isolation and Google Sign-In.',
    stack: ['Flutter', 'Dart', 'SQLite (sqflite)', 'Supabase & RLS', 'Google Sign-In'],
    contribution:
      'Sole author across all 10 commits in chandanboga28/SolveLog: built local SQLite persistence, category CRUD, search and detail views, multi-user isolation fixes, Google authentication, and the full database schema documentation.',
    teamNote:
      'Public source repository with extensive schema and authentication implementation docs on GitHub.',
    links: [
      { label: 'GitHub Repository ↗', url: 'https://github.com/chandanboga28/SolveLog', primary: true },
      { label: 'Supabase Schema Docs ↗', url: 'https://github.com/chandanboga28/SolveLog/blob/main/SUPABASE_SCHEMA_DESIGN.md' },
      { label: 'SQLite Helper Code ↗', url: 'https://github.com/chandanboga28/SolveLog/blob/main/lib/database/database_helper.dart' },
    ],
  },
];

export const EDUCATION = [
  {
    institution: 'Newton School of Technology, Pune',
    degree: 'B.Tech in Computer Science and Engineering',
    period: '2026 – 2030',
    detail: 'Current Academic Year: First Year · Expected Graduation: May 2030',
    location: 'Pune, Maharashtra',
  },
  {
    institution: 'Ignite Junior College, Telangana',
    degree: 'Senior Secondary Education (12th Board)',
    period: '2026',
    detail: 'Score: 991 / 1000',
    location: 'Telangana, India',
  },
  {
    institution: 'Ushodaya High School, Telangana',
    degree: 'Secondary Education (10th Board)',
    period: '2024',
    detail: 'CGPA: 9.8 / 10',
    location: 'Telangana, India',
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Hacktoberfest 2026 — Team Award ("Best Use of Gemma")',
    date: 'October 2026',
    description:
      'Awarded with our three-member team for building AMENDMENT, compiling natural-language board game amendments through Google Gemma while guaranteeing deterministic rule execution in FastAPI.',
    links: [
      { label: 'Winning Repository (AMENDMENT) ↗', url: 'https://github.com/sarveshchawan1000-gif/AMENDMENT' },
      { label: 'LinkedIn Profile ↗', url: 'https://www.linkedin.com/in/chandan-boga-0a35b0414/' },
    ],
    evidenceNote: 'Prize-presentation photograph & direct announcement link available to attach once uploaded.',
  },
  {
    title: 'CoNSTruct 2.0 Hackathon — SwapStudy Shortlisted (Band B)',
    date: 'November 2026',
    description:
      'Five-member team project SwapStudy reached MVP stage and earned Band B shortlisting at CoNSTruct 2.0 for its escrow-credit student skill exchange workflows.',
    links: [
      { label: 'SwapStudy Repository ↗', url: 'https://github.com/chandanboga28/SwapStudy' },
      { label: 'README Documentation ↗', url: 'https://github.com/chandanboga28/SwapStudy/blob/main/README.md' },
    ],
    evidenceNote: 'Direct CoNSTruct 2.0 shortlist confirmation screenshot/link pending upload.',
  },
  {
    title: 'Codeforces Competitive Programming (chandanboga28)',
    date: '2026 – Present',
    description:
      'Solved 279 unique accepted problems across 448 submissions in 8 rated contests (peak rating 954, current 822) using Python 3 and PyPy 3-64.',
    links: [
      { label: 'Verify Codeforces Profile ↗', url: 'https://codeforces.com/profile/chandanboga28' },
    ],
    evidenceNote: null,
  },
  {
    title: 'S&AI Open-Source Engineering Verification (10 Pull Requests)',
    date: 'November 2026',
    description:
      'Submitted 10 verified Python parsing, redirect, duplicate-detection, schema, failure-classification, and maintenance pull requests (#61, #62, #64–#71) to S-AI-Projects/public-apis.',
    links: [
      { label: 'Verify S-AI-Projects/public-apis ↗', url: 'https://github.com/S-AI-Projects/public-apis' },
    ],
    evidenceNote: null,
  },
];

/* ══════════════════════════════════════════════════════════════════
   CHANDAN BOGA — PORTFOLIO INTERACTION ENGINE
   ══════════════════════════════════════════════════════════════════ */
(function () {
    /* ── Complete Verified Project Dossiers ── */
    const PROJECT_SPECS = {
        amendment: {
            badge: 'Hacktoberfest 2026 Winner · Under Improvement (Not Publicly Deployed)',
            title: 'AMENDMENT',
            subtitle: 'Self-Modifying Strategic Board Game · Award-Winning Team Project',
            blocks: [
                {
                    label: '1. Problem Statement',
                    text: 'Conventional digital and tabletop board games enforce fixed rulebooks, limiting emergent strategy and preventing players from adapting gameplay mechanics mid-match.'
                },
                {
                    label: '2. Our Solution',
                    text: 'A self-modifying turn-based strategic board game where players propose new game laws in plain English, which an AI "Court" compiles into structured, enforceable rules.'
                },
                {
                    label: '3. Architecture & How It Works',
                    text: 'Decoupled React 19 + TypeScript frontend communicating via REST (/court/compile, state & turn endpoints) with a FastAPI server (backend/app.py). A deterministic engine (backend/engine/) executes board state and scoring while the Gemma/Ollama Court (backend/court/) is isolated behind docs/contracts.md so the LLM never mutates state directly.'
                },
                {
                    label: '4. Technology Stack',
                    text: 'Python, FastAPI, Pydantic, JSON Schema, Google Gemma / Ollama, React 19, TypeScript, Vite, Pytest & Vitest.'
                },
                {
                    label: '5. My Individual Contribution',
                    text: 'Primary code contributor (34 of 44 repository commits): built the natural-language amendment compiler and Gemma/Ollama checks (backend/court/), integrated FastAPI endpoints with rulebook schema validation, aligned structured JSON contracts, added points-history reason tracking, hybrid presets, rule-adding timer, and removed an exposed API key from .env.example (PR #2).'
                },
                {
                    label: '6. Team Contribution & Status',
                    text: 'Developed as a team project (sarveshchawan1000-gif/AMENDMENT): teammate sarveshchawan1000-gif (10 commits) initialized the repo, built initial frontend scaffolding, and added deployment helpers. Currently under improvement; not publicly deployed.'
                }
            ],
            links: [
                { label: 'GitHub Repository ↗', url: 'https://github.com/sarveshchawan1000-gif/AMENDMENT', primary: true }
            ]
        },
        swapstudy: {
            badge: 'CoNSTruct 2.0 — Replit Hackathon · MVP Stage (Not Publicly Deployed)',
            title: 'SwapStudy',
            subtitle: 'Credit-Based Peer-to-Peer Student Skill-Sharing Platform · 5-Member Team',
            blocks: [
                {
                    label: '1. Problem Statement',
                    text: 'University students often face financial barriers to private tutoring across technical and creative subjects, while informal peer help lacks structured scheduling, accountability, or fair reciprocity.'
                },
                {
                    label: '2. Our Solution',
                    text: 'A peer-to-peer student skill exchange where every student acts as both teacher and learner—earning 1 to 3 credits per hour taught (held in escrow during booking) and spending credits to learn from peers, backed by a 3-credit starter grant.'
                },
                {
                    label: '3. Architecture & How It Works',
                    text: 'Next.js 16 App Router full-stack web application (app/ routes for /skills, /teach, /dashboard, /sessions, /credits, /messages) backed by Supabase Auth and SQL migrations (supabase/migrations/), including cancellation credit refunds, Google Meet link sharing, and an interactive local demo sandbox.'
                },
                {
                    label: '4. Technology Stack',
                    text: 'Next.js 16, React 19, TypeScript, Tailwind CSS v4, Supabase, Three.js / R3F, Framer Motion.'
                },
                {
                    label: '5. My Individual Contribution',
                    text: 'In the lead repository (18 commits), implemented Next.js initialization, Supabase auth and database integration, skill listing creation, booking and cancellation credit refunds, mutual skill swap workflows, Google Meet link sharing, and messaging fixes. (Sub-module splits across the five teammates are pending confirmation.)'
                },
                {
                    label: '6. Team Contribution & Status',
                    text: 'Built collaboratively as a five-member team project during the CoNSTruct 2.0 Replit hackathon. Currently at MVP stage; not publicly deployed.'
                }
            ],
            links: [
                { label: 'GitHub Repository ↗', url: 'https://github.com/chandanboga28/SwapStudy', primary: true }
            ]
        },
        solvelog: {
            badge: 'Cross-Platform Flutter App · Personal Engineering Build',
            title: 'SolveLog',
            subtitle: 'Personal Coding Problem Journal & Cloud Sync Architecture',
            blocks: [
                {
                    label: '1. Problem Statement',
                    text: 'Competitive programmers solve problems across multiple platforms, making it easy to forget subtle edge cases, failed approaches, and problems marked for future review without structured reflection.'
                },
                {
                    label: '2. Our Solution',
                    text: 'A structured coding problem journal capturing problem metadata, rating, code snippets, understanding notes, problems faced, key takeaways, multiple approaches, and a dedicated "Do Later" review queue.'
                },
                {
                    label: '3. Architecture & How It Works',
                    text: 'Built in Flutter using local SQLite (sqflite / sqflite_common_ffi) with relational tables (problems, approaches, do_later), engineered with a Supabase cloud schema (SUPABASE_SCHEMA_DESIGN.md) enforcing multi-user Row Level Security (RLS) isolation and Google Sign-In.'
                },
                {
                    label: '4. Technology Stack',
                    text: 'Flutter, Dart, SQLite (sqflite), Supabase (supabase_flutter & RLS), Shared Preferences, Google Authentication.'
                },
                {
                    label: '5. My Individual Contribution',
                    text: 'Sole author across 10 commits in chandanboga28/SolveLog—implementing local SQLite persistence, category management, problem detail and search screens, user isolation fixes, Google authentication, and Supabase schema documentation.'
                },
                {
                    label: '6. Repository Status',
                    text: 'Public source code and full architecture/schema documentation hosted on GitHub.'
                }
            ],
            links: [
                { label: 'GitHub Repository ↗', url: 'https://github.com/chandanboga28/SolveLog', primary: true }
            ]
        },
        truelens: {
            badge: 'NST Vanguards Hackathon (Pre-NST) · Live Deployment',
            title: 'TrueLens',
            subtitle: 'Multi-Layer AI & Deepfake Image Authenticity Verifier',
            blocks: [
                {
                    label: '1. Problem Statement',
                    text: 'Generative AI makes synthetic and manipulated media visually indistinguishable from authentic photographs, while single-model detectors offer opaque scores without cryptographic provenance inspection.'
                },
                {
                    label: '2. Our Solution',
                    text: 'A multi-layer media authenticity verifier accepting image uploads or URLs that runs forensic checks concurrently, computes a composite trust verdict, generates plain-English Gemini explanations, and exports PDF forensic reports.'
                },
                {
                    label: '3. Architecture & How It Works',
                    text: 'React 18 + Vite frontend (frontend 4/src/) paired with a Node.js/Express backend (backend 3/app.js) protected by Helmet and express-rate-limit. The forensicPipeline.js orchestrator runs Sharp EXIF/IPTC/XMP parsing, @contentauth/c2pa-node provenance checks, and Sightengine scoring in parallel via Promise.allSettled (8s layer timeout) plus Gemini (/explain).'
                },
                {
                    label: '4. Technology Stack',
                    text: 'React 18, Vite, Tailwind CSS, Node.js, Express, @contentauth/c2pa-node, Sharp, Google Gemini API, Sightengine API, jsPDF & html2canvas.'
                },
                {
                    label: '5. My Individual Contribution',
                    text: 'Completed prior to joining NST for the NST Vanguards Hackathon; authored all 31 commits in chandanboga28/TrueLens—wiring Express routes, FormData upload alignment, CORS and rate-limiting, Gemini integration, UI redesign, and PDF export.'
                },
                {
                    label: '6. Deployment & Repository',
                    text: 'Live web interface deployed at true-lens-navy.vercel.app alongside source code in chandanboga28/TrueLens.'
                }
            ],
            links: [
                { label: 'Live Demo ↗', url: 'https://true-lens-navy.vercel.app/', primary: true },
                { label: 'GitHub Repository ↗', url: 'https://github.com/chandanboga28/TrueLens', primary: false }
            ]
        }
    };

    /* ── Mobile Navigation Drawer ── */
    const proMobileBtn = document.getElementById('proMobileBtn');
    const proMobileDrawer = document.getElementById('proMobileDrawer');

    function closeDrawers() {
        if (proMobileDrawer) proMobileDrawer.classList.add('hidden');
        if (proMobileBtn) proMobileBtn.setAttribute('aria-expanded', 'false');
    }

    if (proMobileBtn && proMobileDrawer) {
        proMobileBtn.addEventListener('click', () => {
            const open = !proMobileDrawer.classList.contains('hidden');
            proMobileDrawer.classList.toggle('hidden', open);
            proMobileBtn.setAttribute('aria-expanded', String(!open));
        });
        proMobileDrawer.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawers));
    }

    /* ── Project Details Modal ── */
    const projectModal = document.getElementById('projectModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBackdrop = document.getElementById('modalBackdrop');
    let lastFocusedTrigger = null;

    function openProjectModal(projectId, triggerEl) {
        const spec = PROJECT_SPECS[projectId];
        if (!spec || !projectModal) return;
        lastFocusedTrigger = triggerEl || document.activeElement;

        document.getElementById('modalBadge').textContent = spec.badge;
        document.getElementById('modalTitle').textContent = spec.title;
        document.getElementById('modalSubtitle').textContent = spec.subtitle;

        const bodyGrid = document.getElementById('modalBodyGrid');
        bodyGrid.innerHTML = '';
        spec.blocks.forEach(b => {
            const div = document.createElement('div');
            div.className = 'modal-spec-item';
            const lbl = document.createElement('span');
            lbl.className = 'modal-spec-label';
            lbl.textContent = b.label;
            const p = document.createElement('p');
            p.textContent = b.text;
            div.append(lbl, p);
            bodyGrid.appendChild(div);
        });

        const footerLinks = document.getElementById('modalFooterLinks');
        footerLinks.innerHTML = '';
        spec.links.forEach(l => {
            const a = document.createElement('a');
            a.href = l.url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.className = l.primary ? 'modal-action-primary' : 'modal-action-secondary';
            a.textContent = l.label;
            footerLinks.appendChild(a);
        });

        projectModal.classList.remove('hidden');
        if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeProjectModal() {
        if (!projectModal) return;
        projectModal.classList.add('hidden');
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
            lastFocusedTrigger.focus();
        }
    }

    document.querySelectorAll('[data-open-project]').forEach(btn => {
        btn.addEventListener('click', () => {
            openProjectModal(btn.getAttribute('data-open-project'), btn);
        });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeDrawers();
            if (projectModal && !projectModal.classList.contains('hidden')) {
                closeProjectModal();
            }
        }
    });

    /* ── Toast & Clipboard Copy ── */
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toastMsg');
    let toastTimer;

    function showToast(msg) {
        if (!toast || !toastMsg) return;
        toastMsg.textContent = msg;
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    document.querySelectorAll('[data-copy-email], #copyEmailBtn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText('chandanboga28@gmail.com')
                    .then(() => showToast('Email copied: chandanboga28@gmail.com'))
                    .catch(() => showToast('Email: chandanboga28@gmail.com'));
            } else {
                showToast('Email: chandanboga28@gmail.com');
            }
        });
    });

    /* ── Mailto Contact Form ── */
    document.querySelectorAll('.js-contact-form, #contactForm').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const fd = new FormData(form);
            const name = (fd.get('name') || document.getElementById('senderName')?.value || '').toString().trim();
            const email = (fd.get('email') || document.getElementById('senderEmail')?.value || '').toString().trim();
            const subject = (fd.get('subject') || document.getElementById('senderSubject')?.value || '').toString().trim();
            const message = (fd.get('message') || document.getElementById('senderMsg')?.value || '').toString().trim();

            const mailtoSubject = encodeURIComponent(`[Portfolio Request] ${subject} - from ${name}`);
            const mailtoBody = encodeURIComponent(`Hello Chandan,\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`);
            window.location.href = `mailto:chandanboga28@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
            showToast('Opening email client...');
            form.reset();
        });
    });

    /* ── Inner Page Mobile Drawer (e.g., contributions.html) ── */
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNavDrawer = document.getElementById('mobileNavDrawer');

    if (mobileMenuBtn && mobileNavDrawer) {
        mobileMenuBtn.addEventListener('click', () => {
            const open = !mobileNavDrawer.classList.contains('hidden');
            mobileNavDrawer.classList.toggle('hidden', open);
            mobileMenuBtn.setAttribute('aria-expanded', String(!open));
        });
    }
})();

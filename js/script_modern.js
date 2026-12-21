"use strict";

// Publications Data
const publicationsData = {
    "papers": [
        {
            "title": "ThinkerBell: Understanding Before Generation for Track-Conditioned Video Motion Editing",
            "authors": "<strong>Minjung Shin</strong>, Sooyeon Go, Dongseok Shim, Takashi Shibuya, Shusuke Takahashi, Wei-Yao Wang, Youngjung Uh, Yuki Mitsufuji",
            "venue": "Preprint",
            "url": "https://minjung-s.github.io/thinkerbell",
            "paper_pdf": "https://arxiv.org/abs/2611.40295",
            "media": "/assets/publications/2026_arxiv_2/thinkerbell_thumb.mp4",
            "highlight": true,
            "selected": true
        },
        {
            "title": "BindEdit: Taming Attention Leakage for Precise Multi-Object Image Editing",
            "authors": "Chaewon Park, Soyoon Lee, Naeun Lee, <strong>Minjung Shin</strong><sup>†</sup>, Seogkyu Jeon<sup>†</sup>, Kibeom Hong<sup>†</sup>",
            "venue": "AAAI 2027",
            "url": "https://chaew0nii.github.io/chaewo0nii.github.io/bindedit/",
            "paper_pdf": "https://arxiv.org/abs/2606.18906",
            "media": "/assets/publications/2026_arxiv/bindedit_teaser.gif",
            "anim": "bindedit",
            "highlight": false,
            "corresponding": true
        },
        {
            "title": "ASemConsist: Adaptive Semantic Feature Control for Training-Free Identity-Consistent Generation",
            "authors": "Shin Seong Kim*, <strong>Minjung Shin</strong>*, Hyunin Cho, Youngjung Uh",
            "venue": "Preprint",
            "url": "https://minjung-s.github.io/asemconsist",
            "paper_pdf": "https://arxiv.org/abs/2512.23245",
            "media": "/assets/publications/2025_arxiv_2/asemconsist_thumb.mp4",
            "tall": true,
            "highlight": true
        },
        {
            "title": "MVCustom: Multi-View Customized Diffusion via Geometric Latent Rendering and Completion",
            "authors": "<strong>Minjung Shin</strong>, Hyunin Cho, Sooyeon Go, Jin-Hwa Kim, Youngjung Uh",
            "venue": "ICLR 2026",
            "url": "https://minjung-s.github.io/mvcustom",
            "paper_pdf": "https://arxiv.org/abs/2510.13702",
            "media": "/assets/publications/2026_ICLR/mvcustom_thumb.mp4",
            "highlight": true,
            "selected": true
        },
        {
            "title": "Eye‑for‑an‑eye: Appearance Transfer with Semantic Correspondence in Diffusion Models",
            "authors": "Sooyeon Go, Kyungmook Choi, <strong>Minjung Shin</strong>, Youngjung Uh",
            "venue": "WACV 2026",
            "url": "https://sooyeon-go.github.io/eye_for_an_eye/",
            "paper_pdf": "https://arxiv.org/pdf/2406.07008",
            "media": "/assets/publications/2026_WACV/teaser.png",
            "highlight": false
        },
        {
            "title": "BallGAN: 3D-aware Image Synthesis with a Spherical Background",
            "authors": "<strong>Minjung Shin</strong>, Yunji Seo, Jeongmin Bae, Young Sun Choi, Hyunsu Kim, Hyeran Byun, Youngjung Uh",
            "venue": "ICCV 2023",
            "url": "https://minjung-s.github.io/ballgan",
            "paper_pdf": "https://arxiv.org/abs/2301.09091",
            "media": "/assets/publications/2023_ICCV/teaser.gif",
            "highlight": true,
            "selected": true
        },
        {
            "title": "Source-free Subject Adaptation for EEG-based Visual Recognition",
            "authors": "Pilhyeon Lee, Seogkyu Jeon, Sunhee Hwang, <strong>Minjung Shin</strong>, Hyeran Byun",
            "venue": "BCI 2023",
            "url": null,
            "paper_pdf": "https://arxiv.org/abs/2301.08448",
            "media": "/assets/publications/2023_BCI/teaser.png",
            "highlight": false
        },
        {
            "title": "Inter-subject contrastive learning for subject adaptive eeg-based visual recognition",
            "authors": "Pilhyeon Lee, Sunhee Hwang, Jewook Lee, <strong>Minjung Shin</strong>, Seogkyu Jeon, Hyeran Byun",
            "venue": "BCI 2022",
            "url": null,
            "paper_pdf": "https://arxiv.org/abs/2202.02901",
            "media": "/assets/publications/2022_BCI/teaser.png",
            "highlight": false
        },
        {
            "title": "Detectable Object-Sizes Range Estimation Based Multi-Task Cascaded Convolutional Neural Networks in the Vehicle Environments",
            "authors": "Whui Kim, Hyun Kyun Choi, <strong>Minjung Shin</strong>",
            "venue": "VTC 2019-fall",
            "url": null,
            "paper_pdf": "https://ieeexplore.ieee.org/document/8890976",
            "media": "/assets/publications/2019_VTC/VTC2019.PNG",
            "highlight": false
        }
    ]
};

// Experience Data
const experienceData = {
    "experience": [
        {
            "company": "SONY",
            "title": "Research Scientist, Intern",
            "subtitle": "Creative AI Lab",
            "time": "Jul 2026 – now",
            "logo": "assets/experiences/SONY.jpg",
            "logo_bg": "#ffffff"
        },
        {
            "company": "SONY & SONY AI",
            "title": "Research Collaborator",
            "subtitle": "Creative AI Lab",
            "time": "Mar 2026 – Jun 2026",
            "logo": "assets/experiences/SONY_SONYAI.jpg",
            "logo_bg": "#ffffff"
        },
        {
            "company": "NAVER AI Lab",
            "title": "Research Scientist, Intern",
            "subtitle": "Generative Research",
            "time": "Dec 2022 – Jun 2023",
            "logo": "assets/experiences/NAVER.png",
            "logo_bg": "#ffffff"
        },
        {
            "company": "ETRI",
            "title": "Research Scientist, Intern",
            "subtitle": "AI Lab, Intelligent Robotics Division",
            "time": "Jan 2019 – Feb 2019",
            "logo": "assets/experiences/ETRI.png",
            "logo_bg": "#ffffff"
        }
    ],
    "education": [
        {
            "company": "Yonsei University",
            "title": "Ph.D. Candidate",
            "subtitle": "Artificial Intelligence<br>Under the supervision of Prof. Youngjung Uh.",
            "time": "Mar 2021 – now",
            "logo": "https://www.yonsei.ac.kr/_res/sc/img/intro/img_symbol9.png",
            "logo_bg": "#ffffff"
        },
        {
            "company": "Kwangwoon University",
            "title": "B.S. Student",
            "subtitle": "Electronics and Communications Engineering",
            "time": "2016 - 2021",
            "logo": "https://www.kw.ac.kr/ko/img/symbol01.png",
            "logo_bg": "#ffffff"
        }
    ]
};

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Bootstrap tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.forEach((tooltipTriggerEl) => {
        new bootstrap.Tooltip(tooltipTriggerEl);
    });

    initTheme();
    displayExperience(experienceData.experience, 'timeline-experience');
    initPublicationToggle();
    displayPublications(publicationsData.papers);
    initSectionNav();
});

/**
 * Theme Management
 */
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const icon = themeToggle.querySelector('i');

    function setTheme(theme) {
        html.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        const profileImage = document.querySelector('.profile-image');
        if (profileImage) {
            // Update profile image if you have different versions for dark/light mode
            // profileImage.src = theme === 'dark' ? 'assets/img/profile_dark.jpg' : 'assets/img/profile.jpg';
        }

        if (theme === 'dark') {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    }

    // Check for saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    setTheme(savedTheme || systemTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
}

/**
 * Publications Logic
 */
let publications = publicationsData.papers;
let debounceTimer;

function toggleAbstract(index) {
    const card = document.getElementById(`publication-${index}`);
    const abstractContent = document.getElementById(`abstract-${index}`);
    
    if (!card || !abstractContent) return;

    const isExpanded = card.classList.contains("expanded");
    card.classList.toggle("expanded");
    
    // Animate height
    abstractContent.style.maxHeight = isExpanded ? "0" : `${abstractContent.scrollHeight}px`;
    
    const chevronIcon = card.querySelector(".fa-chevron-down");
    if (chevronIcon) chevronIcon.classList.toggle("is-flipped");
}

/**
 * BindEdit thumbnail animation, ported from the BindEdit project's own thumbnail:
 * source + edit masks, attention concentrating into each region, then the edited result wipes in.
 */
const BE_BASE = "/assets/publications/2026_arxiv/be/";
const BE_CASES = [
    ["m4", 'An <b style="color:#ff7a59">orange</b>, a <b style="color:#ffbf3c">green apple</b> and a <b style="color:#3cc49a">lemon</b> with a <b style="color:#5aa6ff">wooden bowl</b> on a dark court'],
    ["s6", 'Vintage furniture including <b style="color:#ff7a59">a white leather lounge chair</b>, <b style="color:#ffbf3c">a brown sofa</b>, <b style="color:#3cc49a">glass display cabinet</b>, <b style="color:#5aa6ff">a golden statue</b>, <b style="color:#a084ff">a clock</b> ...'],
    ["m1", 'A <b style="color:#ff7a59">crochet cat</b> and <b style="color:#ffbf3c">a golden cup</b>'],
    ["s1", '<b style="color:#ff7a59">Grapes</b>, a <b style="color:#ffbf3c">blueberry</b>, a <b style="color:#3cc49a">steel spoon</b>, a <b style="color:#5aa6ff">checkered table cloth</b> and <b style="color:#a084ff">plastic straws</b> on a wooden table'],
    ["m0", 'An <b style="color:#ff7a59">origami duck</b> and a <b style="color:#ffbf3c">crochet duck</b> on wooden table'],
    ["s2", 'An <b style="color:#ff7a59">origami rabbit</b> wearing glasses lay on <b style="color:#ffbf3c">a newspaper</b>'],
    ["m2", 'A <b style="color:#ff7a59">stone statue</b> holding a <b style="color:#ffbf3c">golden pole</b> in the wild']
];
const BE_PALETTE = ["#ff7a59", "#ffbf3c", "#3cc49a", "#5aa6ff", "#a084ff"];
const BE_COLORS = { m4: 4, s6: 5, m1: 2, s1: 5, m0: 2, s2: 2, m2: 2 };
const BE_RING = '<svg class="be-ring" viewBox="0 0 16 16"><defs><linearGradient id="be-ring-grad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a59"/><stop offset=".4" stop-color="#ff5fa2"/><stop offset=".7" stop-color="#a084ff"/><stop offset="1" stop-color="#5aa6ff"/></linearGradient></defs><circle cx="8" cy="8" r="6" fill="none" stroke="rgba(255,255,255,.25)" stroke-width="2.2"/><circle class="be-rc" cx="8" cy="8" r="6" fill="none" stroke="url(#be-ring-grad)" stroke-width="2.2" stroke-linecap="round" stroke-dasharray="37.7" stroke-dashoffset="37.7" transform="rotate(-90 8 8)"/></svg>';
const BE_GRID = 16;
const beCache = {};
let beRunToken = 0;
let bePreloaded = false;

function createBindEditMarkup() {
    return `<div class="be-anim" role="img" aria-label="BindEdit examples: source image with edit masks, then the edited result">
        <img class="be-src" alt=""><img class="be-mask" alt=""><canvas class="be-att"></canvas><img class="be-out" alt="">
        <span class="be-line"></span><span class="be-lab"></span><span class="be-prompt"></span>
    </div>`;
}

function beBlur(a, w, h) {
    const o = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let s = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const X = x + dx, Y = y + dy;
            if (X >= 0 && Y >= 0 && X < w && Y < h) { s += a[Y * w + X]; n++; }
        }
        o[y * w + x] = s / n;
    }
    return o;
}

// Reads the coloured mask at a 16x16 grid and builds a scattered start state and a per-region target state.
function bePrepare(id, cb) {
    if (beCache[id]) return cb(beCache[id]);
    const G = BE_GRID, im = new Image();
    im.onload = () => {
        const c = document.createElement("canvas"); c.width = G; c.height = G;
        const g = c.getContext("2d"); g.imageSmoothingEnabled = false; g.drawImage(im, 0, 0, G, G);
        let px; try { px = g.getImageData(0, 0, G, G).data; } catch (e) { return; }
        const hex = (x) => [1, 3, 5].map((k) => parseInt(x.slice(k, k + 2), 16));
        const cl = BE_PALETTE.slice(0, BE_COLORS[id]).map(hex);
        const own = cl.map((q) => {
            const m = new Float32Array(G * G);
            for (let k = 0; k < G * G; k++) {
                m[k] = (px[k * 4 + 3] > 100 && Math.abs(px[k * 4] - q[0]) + Math.abs(px[k * 4 + 1] - q[1]) + Math.abs(px[k * 4 + 2] - q[2]) < 60) ? 1 : 0;
            }
            return m;
        });
        let sd = 7; const r = () => (sd = sd * 16807 % 2147483647) / 2147483647;
        const init = own.map((m, k) => {
            const ot = new Float32Array(G * G);
            own.forEach((o, j) => { if (j !== k) for (let q = 0; q < o.length; q++) ot[q] += o[q]; });
            const nz = beBlur(Float32Array.from({ length: G * G }, r), G, G), b = beBlur(ot, G, G);
            return m.map((v, q) => Math.min(1, .5 * v * (.4 + .9 * nz[q]) + .95 * b[q] * (.15 + nz[q]) + .15 * nz[q]));
        });
        cb(beCache[id] = { cl, init, tgt: own });
    };
    im.src = BE_BASE + id + "_maskp.png";
}

function bePaint(cv, d, u) {
    const G = BE_GRID, W = cv.clientWidth, H = cv.clientHeight, dp = Math.min(window.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(W * dp)) { cv.width = Math.round(W * dp); cv.height = Math.round(H * dp); }
    const x = cv.getContext("2d"), cw = cv.width / G, ch = cv.height / G;
    x.clearRect(0, 0, cv.width, cv.height);
    x.fillStyle = "rgba(10,10,14,.3)"; x.fillRect(0, 0, cv.width, cv.height);
    for (let q = 0; q < G * G; q++) {
        let mx = 0, am = 0;
        d.cl.forEach((c, k) => { const v = d.init[k][q] + (d.tgt[k][q] - d.init[k][q]) * u; if (v > mx) { mx = v; am = k; } });
        if (mx < .06) continue;
        const s = Math.sqrt(Math.min(1, mx)) * .84, w = cw * s, h = ch * s, c = d.cl[am];
        x.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${.3 + .3 * Math.min(1, mx)})`;
        x.fillRect((q % G) * cw + (cw - w) / 2, ((q / G) | 0) * ch + (ch - h) / 2, w, h);
    }
}

function initBindEditAnimation() {
    const token = ++beRunToken; // a re-render (Selected/All) stops the previous loop
    const el = document.querySelector(".be-anim");
    if (!el) return;
    if (!bePreloaded) {
        bePreloaded = true;
        BE_CASES.forEach((c) => ["src.jpg", "maskp.png", "out.jpg"].forEach((t) => { new Image().src = BE_BASE + c[0] + "_" + t; }));
    }
    const src = el.querySelector(".be-src"), mk = el.querySelector(".be-mask"), out = el.querySelector(".be-out");
    const cv = el.querySelector(".be-att"), pr = el.querySelector(".be-prompt"), lab = el.querySelector(".be-lab");
    const alive = () => token === beRunToken && el.isConnected;
    const later = (fn, ms) => setTimeout(() => { if (alive()) fn(); }, ms);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;

    function set(n) {
        const c = BE_CASES[n];
        src.src = BE_BASE + c[0] + "_src.jpg"; mk.src = BE_BASE + c[0] + "_maskp.png"; out.src = BE_BASE + c[0] + "_out.jpg";
        pr.innerHTML = c[1]; lab.style.opacity = ""; lab.textContent = "Source + Mask";
    }
    function run() {
        el.className = "be-anim"; set(i);
        if (reduce) { el.classList.add("mark"); return; }
        const id = BE_CASES[i][0];
        later(() => el.classList.add("mark"), 300);
        bePrepare(id, (d) => {
            if (!alive()) return;
            bePaint(cv, d, 0);
            later(() => { el.classList.add("att"); lab.style.opacity = 0; }, 1700);
            later(() => {
                lab.style.opacity = "";
                lab.innerHTML = BE_RING + '<span>BindEdit · Optimizing z<sub>t</sub></span><span class="be-ld"><i></i><i></i><i></i></span>';
                const rc = lab.querySelector(".be-rc"), t0 = performance.now(), D = 2600;
                const f = (n) => {
                    if (!alive()) return;
                    const u = Math.min(1, (n - t0) / D);
                    bePaint(cv, d, u < .5 ? 2 * u * u : 1 - ((-2 * u + 2) ** 2) / 2);
                    rc.style.strokeDashoffset = String(37.7 * (1 - u));
                    if (u < 1) requestAnimationFrame(f);
                };
                requestAnimationFrame(f);
            }, 2500);
        });
        later(() => el.classList.add("wipe"), 5700);
        later(() => el.classList.add("done"), 7150);
        later(() => el.classList.add("swap"), 8900);
        later(() => { i = (i + 1) % BE_CASES.length; run(); }, 9350);
    }
    run();
}

function createMediaElement(paper) {
    if (paper.anim === "bindedit") return createBindEditMarkup();
    if (paper.media && paper.media.trim() !== "") {
        // Check if it's a video (excluding gif which should be treated as image)
        const isVideo = paper.media.match(/\.(mp4|webm|mov|avi|mkv)$/);
        const className = isVideo ? "video-media lazy-video" : "image-media lazy-image";
        const tag = isVideo ? "video" : "img";
        const extraAttrs = isVideo ? 'muted playsinline loop preload="none"' : '';
        const alt = isVideo ? '' : `alt="${paper.title} Preview"`;

        return `<${tag} class="${className}" data-src="${paper.media}" ${extraAttrs} ${alt} onerror="this.style.display='none'"></${tag}>`;
    }

    return `
        <div class="media-placeholder">
            <div class="media-placeholder-icon-container">
                <i class="fas fa-image media-icon" aria-hidden="true"></i>
            </div>
        </div>
    `;
}

function createPublicationElement(paper, index) {
    const mediaContent = createMediaElement(paper);
    const authorsHtml = paper.authors;
    
    const colDiv = document.createElement('div');
    colDiv.className = 'col-md-12';
    
    const cardClass = `card publication-card publication-card-custom ${paper.abstract ? "pointer" : ""}`;
    const onClickAttr = paper.abstract ? `onclick="toggleAbstract(${index})"` : "";
    
    // Build links section
    let linksHtml = '';
    if (paper.url || paper.paper_pdf) {
        linksHtml = '<div class="mt-3 d-flex gap-2 flex-wrap">';
        if (paper.url) {
            linksHtml += `<a href="${paper.url}" target="_blank" class="project-link" onclick="event.stopPropagation()">
                           <i class="fas fa-external-link-alt"></i>Project Page
                         </a>`;
        }
        if (paper.paper_pdf) {
            // Use arXiv icon for arXiv links, document icon for others
            const isArxiv = paper.paper_pdf.includes('arxiv.org');
            const icon = isArxiv ? '<i class="ai ai-arxiv"></i>' : '<i class="fas fa-file-alt"></i>';
            linksHtml += `<a href="${paper.paper_pdf}" target="_blank" class="project-link" onclick="event.stopPropagation()">
                           ${icon}Paper
                         </a>`;
        }
        linksHtml += '</div>';
    }
    const projectLink = linksHtml;
        
    const abstractSection = paper.abstract
        ? `<div class="abstract-content" id="abstract-${index}">
             <p class="mt-2 mb-0 small">${paper.abstract}</p>
           </div>
           <div class="text-center mt-2 abstract-toggle">
             <i class="fas fa-chevron-down text-gray-400 abstract-chevron"></i>
           </div>`
        : "";

    // Always show venue badge, including for Preprint
    const venueBadge = `<span class="venue-badge">${paper.venue}</span>`;

    let titleClass = 'publication-title mb-2';
    if (paper.highlight) {
        titleClass += ' publication-title-first-author';
    } else if (paper.corresponding) {
        titleClass += ' publication-title-corresponding-author';
    }

    colDiv.innerHTML = `
    <div class="${cardClass}" id="publication-${index}" ${onClickAttr}>
        <div class="row g-0 align-items-stretch" style="min-height:0;">
            <div class="col-md-5 publication-media-col">
                <div class="media-container-custom${paper.tall ? " media-tall" : ""}">
                    ${mediaContent}
                </div>
            </div>
            <div class="col-md-7 d-flex align-items-center" style="padding:0;">
                <div class="publication-body-custom">
                    ${venueBadge}
                    <h4 class="${titleClass}">${paper.title}</h4>
                    <p class="publication-authors mb-0">${authorsHtml}</p>
                    ${projectLink}
                    ${abstractSection}
                </div>
            </div>
        </div>
    </div>`;
    
    return colDiv;
}

let publicationView = "selected";

function displayPublications(papers) {
    const container = document.getElementById("publications-container");
    if (!container) return;

    const visible = publicationView === "selected"
        ? papers.filter((paper) => paper.selected)
        : papers;

    container.innerHTML = "";
    const fragment = document.createDocumentFragment();
    visible.forEach((paper, index) => {
        fragment.appendChild(createPublicationElement(paper, index));
    });
    container.appendChild(fragment);
    initLazyLoading();
    initBindEditAnimation();
}

function initPublicationToggle() {
    const buttons = document.querySelectorAll(".pub-toggle-btn");
    buttons.forEach((button) => {
        button.addEventListener("click", () => {
            publicationView = button.dataset.view;
            buttons.forEach((b) => {
                const active = b === button;
                b.classList.toggle("active", active);
                b.setAttribute("aria-pressed", String(active));
            });
            displayPublications(publications);
        });
    });
}

function filterPublications() {
    const searchInput = document.getElementById("publicationSearch");
    if (!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase();
    const filteredPapers = publications.filter((paper) =>
        paper.title.toLowerCase().includes(searchTerm) ||
        paper.authors.toLowerCase().includes(searchTerm) ||
        paper.venue.toLowerCase().includes(searchTerm) ||
        (paper.abstract && paper.abstract.toLowerCase().includes(searchTerm))
    );
    displayPublications(filteredPapers);
}

// Make accessible globally for the input oninput
window.debouncedFilterPublications = function() {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(filterPublications, 300);
};

// Make accessible globally for onclick
window.toggleAbstract = toggleAbstract;

/**
 * Lazy Loading
 */
function initLazyLoading() {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                if (element.tagName === 'IMG') {
                    element.src = element.dataset.src;
                    element.classList.remove('lazy-image');
                } else if (element.tagName === 'VIDEO') {
                    element.src = element.dataset.src;
                    element.load();
                    // Only autoplay videos that are in viewport
                    element.play().catch(() => {});
                    element.classList.remove('lazy-video');
                }
                observer.unobserve(element);
            }
        });
    }, {
        rootMargin: '50px 0px',
        threshold: 0.01
    });

    document.querySelectorAll('.lazy-image, .lazy-video').forEach(element => {
        imageObserver.observe(element);
    });
}

/**
 * Experience Section Logic
 */
function displayExperience(experience, timelineId = "timeline") {
    const timeline = document.getElementById(timelineId);
    if (!timeline) return;
    timeline.innerHTML = "";
    const fragment = document.createDocumentFragment();
    
    for (let i = experience.length - 1; i >= 0; i--) {
        const item = experience[i];
        const div = document.createElement('div');
        div.className = 'timeline-item';
        
        const bgStyle = item.logo_bg ? `style="background-color: ${item.logo_bg}"` : '';
        const onloadAttr = item.logo_bg ? '' : 'onload="adjustLogoBackground(this)"';

        const subtitleHtml = item.subtitle ? `<p class="mb-1">${item.subtitle}</p>` : '';
        
        div.innerHTML = `
            <div class="d-flex align-items-center w-100">
                <div class="experience-logo-container me-3" ${bgStyle}>
                    <img src="${item.logo}" alt="${item.company}" class="experience-logo" crossorigin="anonymous" ${onloadAttr}>
                </div>
                <div class="timeline-text">
                    <h4 class="mb-1">${item.company}</h4>
                    <p class="mb-1">${item.title}</p>
                    ${subtitleHtml}
                    <p class="time-range mb-0">${item.time}</p>
                </div>
            </div>
        `;
        fragment.insertBefore(div, fragment.firstChild);
    }
    timeline.appendChild(fragment);
}

// Global exposure for onload attribute
window.adjustLogoBackground = function(img) {
    if (!img.complete || img.naturalWidth === 0) return;

    try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);
        
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        let totalLuminance = 0;
        let pixelCount = 0;

        // Sample every 40th pixel to save performance
        for (let i = 0; i < data.length; i += 40) {
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];

            // Consider only pixels that are opaque enough
            if (a > 20) {
                // Perceived luminance: 0.299R + 0.587G + 0.114B
                const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
                totalLuminance += luminance;
                pixelCount++;
            }
        }

        if (pixelCount > 0) {
            const avgLuminance = totalLuminance / pixelCount;
            // Threshold: if average luminance > 200 (mostly white/light), switch to dark bg
            if (avgLuminance > 200) {
                img.parentElement.style.backgroundColor = '#1d1d1f';
            }
        }
    } catch (e) {
        console.warn('Could not analyze image for background adjustment:', e);
    }
};

/**
 * Section Navigation Logic
 */
function initSectionNav() {
    const navCurrent = document.getElementById('nav-current');
    const navList = document.getElementById('nav-list');
    const currentSectionName = document.getElementById('current-section-name');
    const sections = document.querySelectorAll('section');
    
    if (!navCurrent || !navList || !currentSectionName || sections.length === 0) return;

    // Populate list
    sections.forEach(section => {
        const id = section.id;
        // Use h1 for Home section if no h2, or default to ID
        let name = '';
        const h2 = section.querySelector('h2');
        if (h2) {
            name = h2.innerText;
        } else if (id === 'home') {
            name = 'Home';
        } else {
            name = id.charAt(0).toUpperCase() + id.slice(1);
        }
        
        const li = document.createElement('li');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nav-item';
        button.innerText = name;
        button.dataset.target = id;

        button.addEventListener('click', () => {
            const target = document.getElementById(id);
            if (target) {
                // Offset so the section heading clears the fixed nav pill / theme toggle
                const offset = 88; 
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
            setNavOpen(false);
        });

        li.appendChild(button);
        navList.appendChild(li);
    });

    function setNavOpen(isOpen) {
        navList.classList.toggle('show', isOpen);
        navCurrent.classList.toggle('active', isOpen);
        navCurrent.setAttribute('aria-expanded', String(isOpen));
    }

    // Toggle menu
    navCurrent.addEventListener('click', (e) => {
        e.stopPropagation();
        setNavOpen(!navList.classList.contains('show'));
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
        if (!navCurrent.contains(e.target) && !navList.contains(e.target)) {
            setNavOpen(false);
        }
    });
    
    // Scroll spy
    const observerOptions = {
        root: null,
        // Trigger when section touches the top part of the screen (15% from top)
        rootMargin: '-15% 0px -85% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                // Update text
                let name = '';
                const h2 = entry.target.querySelector('h2');
                if (h2) {
                    name = h2.innerText;
                } else if (id === 'home') {
                    name = 'Home';
                } else {
                    name = id.charAt(0).toUpperCase() + id.slice(1);
                }
                
                currentSectionName.innerText = name;
                
                // Update list active state
                document.querySelectorAll('.nav-item').forEach(item => {
                    if (item.dataset.target === id) {
                        item.classList.add('active');
                    } else {
                        item.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    sections.forEach(section => observer.observe(section));
}

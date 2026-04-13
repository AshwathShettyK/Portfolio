/**
 * projects.js
 * Renders project cards dynamically and handles 3D tilt interactions.
 *
 * Responsibilities:
 *  - Render .project-card elements from PROJECTS_DATA
 *  - 3D perspective tilt on mouse move / leave
 *  - Staggered card entry animations
 */

'use strict';

/* ──────────────────────────────────────────────
   PROJECTS DATA
   Add new projects here — no HTML changes needed.
   ────────────────────────────────────────────── */
const PROJECTS_DATA = [
  {
    imgClass: 'webauthai',
    title:  'WebAuthAI',
    desc:   'Website vulnerability checker with AI-powered summarization and remediation guidance. Includes website downtime monitor and domain reputation analysis.',
    tech:   ['Python', 'FastAPI', 'Security', 'AI'],
    delay:  0,
    github: 'https://github.com/AshwathShettyK/WebAuthAI',
  },
  {
    imgClass: 'diabetes',
    title:  'Diabetes Prediction Using Machine Learning',
    desc:   'Built a predictive ML pipeline from Kaggle data, including preprocessing, model training, and inference on unseen patient data.',
    tech:   ['Python', 'scikit-learn', 'Pandas', 'NumPy'],
    delay:  0.10,
    github: 'https://github.com/AshwathShettyK/Diabetes-Prediction-Machine-Learning',
  },
  {
    imgClass: 'medicine-preference',
    title:  'Awareness and Preference of Medicine Types',
    desc:   'Data analytics project that cleaned raw survey data and produced interactive dashboards to reveal medicine preferences and awareness trends.',
    tech:   ['Python', 'Pandas', 'Seaborn', 'Dashboard'],
    delay:  0.20,
    github: '',
  },
  {
    imgClass: 'career-recommendation',
    title:  'Career Recommendation System Using Machine Learning',
    desc:   'Collected and cleaned career-path data, then trained a model to recommend suitable careers based on user attributes.',
    tech:   ['Python', 'scikit-learn', 'Pandas', 'ML'],
    delay:  0.30,
    github: '',
  },
  {
    imgClass: 'faceswapper',
    title:  'Face Swapper',
    desc:   'Python-based face swap tool that transfers a source face onto a destination image using image-processing techniques.',
    tech:   ['Python', 'OpenCV', 'Image Processing'],
    delay:  0.40,
    github: 'https://github.com/AshwathShettyK/FaceSwap',
  },
  {
    imgClass: 'file-converter',
    title:  'File Converter',
    desc:   'Multi-format file converter supporting image, audio, video, and document conversion with a clean Java GUI.',
    tech:   ['Java Swing', 'JavaFX', 'File I/O'],
    delay:  0.50,
    github: 'https://github.com/AshwathShettyK/FileConverter',
  },
  {
    imgClass: 'color-code-generator',
    title:  'Color Code Generator',
    desc:   'Java AWT/Swing application for generating and managing hex/RGB color codes with a live preview panel.',
    tech:   ['Java', 'AWT', 'Swing'],
    delay:  0.60,
    github: '',
  },
];

/* ──────────────────────────────────────────────
   PUBLIC API
   ────────────────────────────────────────────── */

/**
 * initProjects
 * Renders all project cards and wires up interactions.
 * Call from main.js on DOMContentLoaded.
 */
export function initProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  renderProjectCards(grid);
  // Note: 3D tilt removed — CSS handles hover lift
}

/* ──────────────────────────────────────────────
   PRIVATE HELPERS
   ────────────────────────────────────────────── */

/**
 * renderProjectCards
 * Builds and inserts one card per entry in PROJECTS_DATA.
 */
function renderProjectCards(grid) {
  PROJECTS_DATA.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal-up';
    card.style.setProperty('--pd', `${project.delay}s`);

    const githubDisabled = !project.github;

    // Build tech tag HTML
    const tagsHTML = project.tech
      .map((t) => `<span class="project-tag">${t}</span>`)
      .join('');

    card.innerHTML = /* html */`
      <div class="project-img-wrap">
        <div class="project-img project-img--${project.imgClass}"></div>
      </div>
      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.desc}</p>
        <div class="project-tags">${tagsHTML}</div>
        <div class="project-links">
          <a href="${project.github || '#'}"
             class="proj-btn proj-btn-github${githubDisabled ? ' proj-btn-disabled' : ''}"
             ${githubDisabled ? 'onclick="event.preventDefault()" aria-disabled="true" tabindex="-1"' : 'target="_blank" rel="noopener noreferrer"'}>
            <span class="github-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M12 .297C5.37.297 0 5.667 0 12.297c0 5.302 3.438 9.801 8.205 11.387.6.113.82-.258.82-.577 0-.286-.01-1.04-.015-2.04-3.338.725-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.082-.729.082-.729 1.205.085 1.838 1.24 1.838 1.24 1.07 1.835 2.807 1.305 3.492.998.108-.775.418-1.305.76-1.605-2.665-.304-5.466-1.332-5.466-5.931 0-1.31.468-2.38 1.235-3.22-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.53 11.53 0 0 1 3.003-.404c1.02.004 2.04.138 3.003.404 2.286-1.552 3.292-1.23 3.292-1.23.655 1.653.244 2.874.12 3.176.77.84 1.234 1.91 1.234 3.22 0 4.61-2.804 5.625-5.476 5.922.43.37.814 1.104.814 2.22 0 1.604-.015 2.896-.015 3.293 0 .32.216.694.825.577C20.565 22.095 24 17.597 24 12.297 24 5.667 18.63.297 12 .297z"/>
              </svg>
            </span>
            GitHub
          </a>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}



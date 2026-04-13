/* ──────────────────────────────────────────────
   SKILLS DATA
   ────────────────────────────────────────────── */

const SKILLS_DATA = [
  {
    "categoryTitle": "Languages & Core",
    "categoryDesc": "Comfortable across scripting, compiled, and styling languages.",
    "categoryId": "languages",
    "skills": [
      {
        "name": "Python",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
      },
      {
        "name": "JavaScript",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg"
      },
      {
        "name": "HTML5",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg"
      },
      {
        "name": "CSS3",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg"
      },
      {
        "name": "C/C++",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg"
      },
      {
        "name": "Java",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg"
      },
      {
        "name": "PHP",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg"
      },
      {
        "name": "R",
        "tag": "LANGUAGES & SYSTEMS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/r/r-original.svg"
      }
    ]
  },
  {
    "categoryTitle": "AI & ML Engineering",
    "categoryDesc": "Deep understanding of machine learning workflows, algorithms, and data.",
    "categoryId": "ai-ml",
    "skills": [
      {
        "name": "Scikit-learn",
        "tag": "ML & DATA",
        "iconImg": "https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg"
      },
      {
        "name": "Pandas",
        "tag": "ML & DATA",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg"
      },
      {
        "name": "NumPy",
        "tag": "ML & DATA",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/numpy/numpy-original.svg"
      },
      {
        "name": "Matplotlib",
        "tag": "ML & DATA",
        "iconImg": "https://upload.wikimedia.org/wikipedia/commons/8/84/Matplotlib_icon.svg"
      },
      {
        "name": "Seaborn",
        "tag": "ML & DATA",
        "iconImg": "https://seaborn.pydata.org/_images/logo-mark-lightbg.svg"
      },
      {
        "name": "PyTorch",
        "tag": "ML & DATA",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pytorch/pytorch-original.svg"
      }
    ]
  },
  {
    "categoryTitle": "Tools & Frameworks",
    "categoryDesc": "Frameworks, libraries, and platforms I rely on in delivery.",
    "categoryId": "tools",
    "skills": [
      {
        "name": "Django / FastAPI",
        "tag": "FRAMEWORKS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/django/django-plain.svg"
      },
      {
        "name": "Tailwind CSS",
        "tag": "FRAMEWORKS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
      },
      {
        "name": "Firebase",
        "tag": "TOOLS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-original.svg"
      },
      {
        "name": "Git & VC",
        "tag": "TOOLS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
      },
      {
        "name": "MongoDB",
        "tag": "DATABASES",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
      },
      {
        "name": "Tableau",
        "tag": "TOOLS",
        "iconImg": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/eslint/eslint-original.svg" /* Placeholder for Tableau */
      }
    ]
  }
];

/* ──────────────────────────────────────────────
   INITIALIZATION
   ────────────────────────────────────────────── */

export function initSkills() {
  const container = document.getElementById('skillsContainer');
  if (!container) return;

  renderSkills(container);
}

function renderSkills(container) {
  let html = '';

  SKILLS_DATA.forEach((category, idx) => {
    html += `
      <div class="skills-category reveal-up" style="--delay: ${idx * 0.1}s">
        <h3 class="category-heading">${category.categoryTitle}</h3>
        <p class="category-desc">${category.categoryDesc}</p>
        <div class="skills-grid" id="grid-${category.categoryId}">
    `;

    category.skills.forEach(skill => {
      html += `
          <div class="skill-card">
            <div class="skill-icon">
              <img src="${skill.iconImg}" alt="${skill.name} logo" width="48" height="48" />
            </div>
            <h4 class="skill-name">${skill.name}</h4>
            <div class="skill-tag">${skill.tag}</div>
          </div>
      `;
    });

    html += `
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

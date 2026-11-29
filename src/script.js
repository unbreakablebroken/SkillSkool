import {
  enrollInCourse,
  markCourseCompleted,
  signInWithApple,
  signInWithGithub,
  signInWithGoogle,
  signOutUser,
  subscribeToAuth,
  subscribeToEnrollments,
  unenrollFromCourse,
  ensureUserProfile,
} from './firebase.js';

const courses = [
  {
    id: 'html-css-foundations',
    title: 'Modern HTML & CSS Layout Systems',
    category: 'Engineering',
    price: 0,
    duration: '6h 20m',
    lessons: 18,
    level: 'Beginner',
    instructor: 'Maya Lin',
    image: '/src/assets/images/course_web_engineering_1795932297496.jpg',
    imageAlt: 'Software developer writing modern layout code on a laptop',
    description:
      'Build responsive, accessible web pages from scratch using semantic HTML, CSS Grid, Flexbox, and fluid typography.',
    syllabus: [
      'Semantic document structure and landmark regions',
      'Flexbox alignment patterns for navigation and toolbars',
      'CSS Grid editorial layouts and responsive breakpoints',
      'Fluid clamp typography and accessible focus states',
    ],
  },
  {
    id: 'typography-grid-design',
    title: 'Editorial Typography & Interface Grids',
    category: 'Design',
    price: 59,
    duration: '12h 40m',
    lessons: 28,
    level: 'Intermediate',
    instructor: 'Jonas Becker',
    image: '/src/assets/images/course_product_design_1795932298480.jpg',
    imageAlt: 'Typography print proofs, brass ruler, and drawing tablet on a drafting table',
    description:
      'Master font pairing, vertical rhythm, modular scales, and multi-column grid systems for digital products.',
    syllabus: [
      'Choosing display and body typefaces that hold contrast',
      'Modular scale math and optical tracking adjustments',
      'Designing 12-column and asymmetric editorial layouts',
      'Capstone: Complete multi-page web design system review',
    ],
  },
  {
    id: 'documentary-video-editing',
    title: 'Documentary Video Editing & Sound',
    category: 'Media',
    price: 79,
    duration: '14h 15m',
    lessons: 32,
    level: 'Intermediate',
    instructor: 'Tariq Haddad',
    image: '/src/assets/images/course_motion_video_1795932298265.jpg',
    imageAlt: 'Cinema camera lens, audio field recorder, and monitor on a studio desk',
    description:
      'Cut narrative scenes, balance dialogue with field audio, and grade natural color profiles from raw footage.',
    syllabus: [
      'Structuring B-roll and A-roll story arcs',
      'Dialogue cleanup, EQ, and loudness normalization',
      'Color matching across daylight and tungsten cameras',
      'Capstone: 3-minute short documentary cut with critique',
    ],
  },
  {
    id: 'javascript-dom-craft',
    title: 'Interactive JavaScript Without Frameworks',
    category: 'Engineering',
    price: 0,
    duration: '7h 45m',
    lessons: 22,
    level: 'Beginner',
    instructor: 'Elena Rostova',
    accentColor: '#1d4ed8',
    description:
      'Write clean vanilla JavaScript for state management, live filtering, accessible modals, and cloud persistence.',
    syllabus: [
      'DOM queries, event delegation, and keyboard navigation',
      'Filtering and searching structured arrays in real time',
      'Accessible dialog focus management and ARIA attributes',
      'Syncing user state cleanly with Firestore',
    ],
  },
  {
    id: 'sql-analytics-bootcamp',
    title: 'Practical SQL & Business Metrics',
    category: 'Data',
    price: 0,
    duration: '5h 30m',
    lessons: 15,
    level: 'Beginner',
    instructor: 'Devon Patel',
    accentColor: '#047857',
    description:
      'Query relational databases confidently using joins, window functions, and cohort tables on real order datasets.',
    syllabus: [
      'SELECT, filtering, and multi-table JOIN fundamentals',
      'Aggregations, GROUP BY, and revenue reporting',
      'Window functions for retention and rolling averages',
      'Exporting clean tables for executive briefings',
    ],
  },
  {
    id: 'full-stack-node-apis',
    title: 'Production APIs & Database Architecture',
    category: 'Engineering',
    price: 99,
    duration: '18h 10m',
    lessons: 40,
    level: 'Advanced',
    instructor: 'Marcus Vance',
    accentColor: '#0f172a',
    description:
      'Design resilient REST endpoints, relational schemas, authentication flows, and automated integration tests.',
    syllabus: [
      'Schema modeling, indexing, and safe migrations',
      'Session security, rate limiting, and input validation',
      'Structured error handling and observability',
      'Capstone: Deploy a tested multi-user service',
    ],
  },
  {
    id: 'product-ux-research',
    title: 'User Interviews & Usability Testing',
    category: 'Design',
    price: 0,
    duration: '4h 50m',
    lessons: 14,
    level: 'Beginner',
    instructor: 'Claire Novak',
    accentColor: '#0369a1',
    description:
      'Plan unbiased customer interviews, run structured usability sessions, and turn raw notes into product fixes.',
    syllabus: [
      'Writing non-leading interview scripts',
      'Running 30-minute task-based prototype tests',
      'Synthesizing friction patterns without guesswork',
      'Presenting prioritized fixes to engineering teams',
    ],
  },
  {
    id: 'python-data-storytelling',
    title: 'Data Analysis & Charting in Python',
    category: 'Data',
    price: 69,
    duration: '11h 20m',
    lessons: 25,
    level: 'Intermediate',
    instructor: 'Priya Nair',
    accentColor: '#1d4ed8',
    description:
      'Clean messy CSV datasets, run exploratory statistics, and produce clear publication-grade charts.',
    syllabus: [
      'Cleaning missing records and normalizing messy columns',
      'Exploratory distributions and correlation checks',
      'Designing clear multi-series charts without clutter',
      'Capstone: Reproducible notebook report',
    ],
  },
  {
    id: 'pricing-independent-studio',
    title: 'Pricing & Proposals for Freelancers',
    category: 'Business',
    price: 49,
    duration: '6h 45m',
    lessons: 16,
    level: 'All Levels',
    instructor: 'Samir Kulkarni',
    accentColor: '#b45309',
    description:
      'Scope client projects accurately, present fixed-fee proposals, and negotiate retainers without undercharging.',
    syllabus: [
      'Discovery call questions that uncover real budgets',
      'Structuring tiered fixed-price project proposals',
      'Milestone schedules and scope-change clauses',
      'Template pack: Contracts, invoices, and follow-ups',
    ],
  },
  {
    id: 'podcast-audio-production',
    title: 'Clean Voice Recording & Mastering',
    category: 'Media',
    price: 0,
    duration: '3h 55m',
    lessons: 12,
    level: 'Beginner',
    instructor: 'Hannah Cho',
    accentColor: '#047857',
    description:
      'Eliminate room echo, set microphone gain properly, and deliver broadcast-ready spoken audio from home.',
    syllabus: [
      'Microphone placement and acoustic quick fixes',
      'Compression, de-essing, and noise reduction chains',
      'Exporting stereo and mono mixes to -16 LUFS',
      'Checklist for remote interview recording',
    ],
  },
  {
    id: 'motion-systems-css-js',
    title: 'UI Micro-Interactions & Motion',
    category: 'Design',
    price: 64,
    duration: '9h 30m',
    lessons: 21,
    level: 'Intermediate',
    instructor: 'Lucas Meyer',
    accentColor: '#4338ca',
    description:
      'Craft crisp, GPU-friendly interface transitions using CSS curves, FLIP math, and reduced-motion safeguards.',
    syllabus: [
      'Timing curves that feel physical and responsive',
      'Animating transform and opacity without layout thrash',
      'Interactive drawer, tab, and filter transitions',
      'Honoring prefers-reduced-motion cleanly',
    ],
  },
  {
    id: 'b2b-content-distribution',
    title: 'Technical Writing & Product Launches',
    category: 'Business',
    price: 39,
    duration: '7h 10m',
    lessons: 17,
    level: 'All Levels',
    instructor: 'Nora Lindqvist',
    accentColor: '#0f172a',
    description:
      'Write clear launch pages, documentation guides, and customer case studies that explain complex tools plainly.',
    syllabus: [
      'Cutting vague buzzwords in favor of concrete proof',
      'Structuring product announcement pages that convert',
      'Interviewing customers for outcome-driven case studies',
      'Editorial review checklist for shipping day',
    ],
  },
];

const state = {
  priceFilter: 'all',
  categoryFilter: 'all',
  searchQuery: '',
  currentUser: null,
  authReady: false,
  enrollments: new Map(),
  unsubscribeEnrollments: null,
  activeCourseId: null,
  pendingEnrollCourseId: null,
  isSubmittingAuth: false,
  isSavingCourse: false,
};

const gridEl = document.getElementById('course-grid');
const countEl = document.getElementById('catalog-count');
const emptyEl = document.getElementById('empty-state');
const searchInput = document.getElementById('course-search');
const priceButtons = document.querySelectorAll('[data-price-filter]');
const catButtons = document.querySelectorAll('[data-cat-filter]');

const headerAuthBtn = document.getElementById('header-auth-btn');

const modalEl = document.getElementById('course-modal');
const modalMetaEl = document.getElementById('modal-meta');
const modalTitleEl = document.getElementById('modal-title');
const modalDescEl = document.getElementById('modal-desc');
const modalSyllabusEl = document.getElementById('modal-syllabus');
const modalPriceEl = document.getElementById('modal-price');
const modalEnrollBtn = document.getElementById('modal-enroll-btn');
const modalSecondaryBtn = document.getElementById('modal-secondary-btn');
const modalCloseBtn = document.getElementById('modal-close-btn');

const authModalEl = document.getElementById('auth-modal');
const authCloseBtn = document.getElementById('auth-close-btn');
const authSignedOutView = document.getElementById('auth-signed-out-view');
const authSignedInView = document.getElementById('auth-signed-in-view');
const authErrorMsg = document.getElementById('auth-error-msg');
const providerSignInButtons = document.querySelectorAll('[data-auth-provider]');
const signOutBtn = document.getElementById('signout-btn');
const authBrowseBtn = document.getElementById('auth-browse-btn');
const accountAvatarEl = document.getElementById('account-avatar');
const accountAvatarFallbackEl = document.getElementById('account-avatar-fallback');
const accountNameEl = document.getElementById('account-name');
const accountEmailEl = document.getElementById('account-email');
const accountEnrolledCountEl = document.getElementById('account-enrolled-count');
const accountCourseListEl = document.getElementById('account-course-list');

function formatPrice(price) {
  return price === 0 ? 'Free' : `$${price}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildSvgCover(course) {
  const stroke = course.accentColor || '#1d4ed8';
  return `
    <div class="course-svg-cover" aria-hidden="true">
      <svg viewBox="0 0 320 200" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="16" width="288" height="168" rx="8" stroke="#cbd5e1" stroke-width="1.5" fill="#ffffff" />
        <line x1="16" y1="54" x2="304" y2="54" stroke="#e2e8f0" stroke-width="1.5" />
        <circle cx="38" cy="35" r="5" fill="${stroke}" />
        <rect x="54" y="31" width="92" height="8" rx="4" fill="#cbd5e1" />
        <rect x="38" y="76" width="144" height="14" rx="4" fill="${stroke}" opacity="0.18" />
        <rect x="38" y="102" width="220" height="8" rx="4" fill="#e2e8f0" />
        <rect x="38" y="120" width="184" height="8" rx="4" fill="#e2e8f0" />
        <rect x="38" y="144" width="76" height="20" rx="4" stroke="${stroke}" stroke-width="1.5" />
        <path d="M242 96L278 132M278 96L242 132" stroke="${stroke}" stroke-width="2" stroke-linecap="round" opacity="0.35" />
      </svg>
    </div>
  `;
}

function getFilteredCourses() {
  const query = state.searchQuery.trim().toLowerCase();
  return courses.filter((course) => {
    if (state.priceFilter === 'free' && course.price !== 0) return false;
    if (state.priceFilter === 'paid' && course.price === 0) return false;
    if (state.categoryFilter !== 'all' && course.category !== state.categoryFilter) return false;

    if (query) {
      const searchable = [
        course.title,
        course.category,
        course.description,
        course.instructor,
        course.level,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) return false;
    }

    return true;
  });
}

function renderCourses() {
  const visible = getFilteredCourses();
  countEl.textContent = `Showing ${visible.length} of ${courses.length} courses`;

  if (visible.length === 0) {
    gridEl.innerHTML = '';
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  gridEl.innerHTML = visible
    .map((course) => {
      const enrollment = state.enrollments.get(course.id);
      const isEnrolled = Boolean(enrollment);
      const isCompleted = enrollment?.status === 'completed';
      const isFree = course.price === 0;
      const priceLabel = formatPrice(course.price);

      let actionLabel = isFree ? 'Start Free' : `Enroll ${priceLabel}`;
      if (isCompleted) {
        actionLabel = 'Completed';
      } else if (isEnrolled) {
        actionLabel = 'Enrolled';
      }

      const thumbHtml = course.image
        ? `
          <div class="course-thumb media-frame">
            <img
              src="${course.image}"
              alt="${course.imageAlt}"
              referrerpolicy="no-referrer"
              class="course-img"
              loading="lazy"
            />
            <div class="media-fallback" aria-hidden="true">
              <span class="fallback-label">${course.category}</span>
            </div>
          </div>
        `
        : `<div class="course-thumb">${buildSvgCover(course)}</div>`;

      return `
        <article class="course-card" data-course-id="${course.id}">
          ${thumbHtml}
          <div class="course-body">
            <div class="course-meta-line">
              <span>${course.category}</span>
              <span aria-hidden="true">&middot;</span>
              <span class="price-tag ${isFree ? 'is-free' : 'is-paid'}">${priceLabel}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${course.duration}</span>
              <span aria-hidden="true">&middot;</span>
              <span>${course.level}</span>
            </div>
            <h3 class="course-title">${course.title}</h3>
            <p class="course-desc">${course.description}</p>
            <div class="course-footer">
              <span class="course-instructor">${course.instructor} &middot; ${course.lessons} lessons</span>
              <button
                type="button"
                class="btn ${isEnrolled ? 'btn-enrolled' : 'btn-secondary'} course-action"
                data-open-course="${course.id}"
              >
                ${actionLabel}
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  gridEl.querySelectorAll('.course-img').forEach((img) => {
    img.addEventListener('error', () => {
      img.closest('.media-frame')?.classList.add('is-broken');
    });
  });
}

function updateHeaderAuthUI() {
  if (!state.authReady) {
    headerAuthBtn.textContent = 'Sign In';
    headerAuthBtn.className = 'btn btn-primary';
    return;
  }

  if (state.currentUser) {
    const firstName = (state.currentUser.displayName || 'Account').split(' ')[0];
    headerAuthBtn.textContent = firstName;
    headerAuthBtn.className = 'btn btn-secondary';
  } else {
    headerAuthBtn.textContent = 'Sign In';
    headerAuthBtn.className = 'btn btn-primary';
  }
}

function renderAccountView() {
  const user = state.currentUser;
  if (!user) {
    authSignedOutView.hidden = false;
    authSignedInView.hidden = true;
    return;
  }

  authSignedOutView.hidden = true;
  authSignedInView.hidden = false;

  const displayName = user.displayName || 'SkillSkool Learner';
  accountNameEl.textContent = displayName;
  accountEmailEl.textContent = user.email || '';

  if (user.photoURL) {
    accountAvatarEl.src = user.photoURL;
    accountAvatarEl.alt = displayName;
    accountAvatarEl.hidden = false;
    accountAvatarFallbackEl.hidden = true;
  } else {
    accountAvatarEl.hidden = true;
    accountAvatarFallbackEl.hidden = false;
    accountAvatarFallbackEl.textContent = displayName.charAt(0).toUpperCase();
  }

  const enrolledList = Array.from(state.enrollments.values());
  accountEnrolledCountEl.textContent = `${enrolledList.length} ${enrolledList.length === 1 ? 'course' : 'courses'}`;

  if (enrolledList.length === 0) {
    accountCourseListEl.innerHTML =
      '<li class="account-empty">No enrolled courses yet. Pick any free or paid course from the catalog to begin.</li>';
    return;
  }

  accountCourseListEl.innerHTML = enrolledList
    .map((entry) => {
      const statusLabel = entry.status === 'completed' ? 'Completed' : 'In Progress';
      const priceLabel = formatPrice(Number(entry.price) || 0);
      return `
        <li class="account-course-item">
          <div class="account-course-info">
            <p class="account-course-title">${escapeHtml(entry.title)}</p>
            <p class="account-course-meta">${escapeHtml(entry.category)} &middot; ${escapeHtml(priceLabel)} &middot; ${escapeHtml(statusLabel)}</p>
          </div>
          <button
            type="button"
            class="btn btn-secondary course-action"
            data-account-open-course="${escapeHtml(entry.courseId)}"
          >
            Open
          </button>
        </li>
      `;
    })
    .join('');
}

function setPriceFilter(filter) {
  state.priceFilter = filter;
  priceButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.priceFilter === filter);
  });
  renderCourses();
}

function setCategoryFilter(category) {
  state.categoryFilter = category;
  catButtons.forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.catFilter === category);
  });
  renderCourses();
}

function scrollToCatalog() {
  const catalogSection = document.getElementById('catalog');
  if (catalogSection) {
    catalogSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function openAuthModal(errorText = '') {
  if (errorText) {
    authErrorMsg.textContent = errorText;
    authErrorMsg.hidden = false;
  } else {
    authErrorMsg.hidden = true;
    authErrorMsg.textContent = '';
  }

  renderAccountView();
  authModalEl.hidden = false;
  document.body.style.overflow = 'hidden';
  authCloseBtn.focus();
}

function closeAuthModal() {
  authModalEl.hidden = true;
  if (modalEl.hidden) {
    document.body.style.overflow = '';
  }
}

function openCourseModal(courseId) {
  const course = courses.find((item) => item.id === courseId);
  if (!course) return;

  state.activeCourseId = course.id;
  const priceLabel = formatPrice(course.price);

  modalMetaEl.textContent = `${course.category} · ${course.level} · ${course.duration} · ${course.lessons} lessons · Taught by ${course.instructor}`;
  modalTitleEl.textContent = course.title;
  modalDescEl.textContent = course.description;
  modalSyllabusEl.innerHTML = course.syllabus
    .map((item) => `<li>${item}</li>`)
    .join('');

  modalPriceEl.textContent = course.price === 0 ? 'Free Access' : `${priceLabel} One-Time`;
  updateCourseModalButtons(course);

  modalEl.hidden = false;
  document.body.style.overflow = 'hidden';
  modalCloseBtn.focus();
}

function updateCourseModalButtons(course) {
  const enrollment = state.enrollments.get(course.id);
  const isEnrolled = Boolean(enrollment);
  const isCompleted = enrollment?.status === 'completed';

  modalEnrollBtn.disabled = state.isSavingCourse;
  modalSecondaryBtn.disabled = state.isSavingCourse;

  if (!state.currentUser) {
    modalSecondaryBtn.hidden = true;
    modalEnrollBtn.textContent =
      course.price === 0 ? 'Sign In to Start Free' : `Sign In to Enroll — $${course.price}`;
    modalEnrollBtn.className = 'btn btn-primary btn-lg';
    return;
  }

  if (isCompleted) {
    modalEnrollBtn.textContent = 'Completed';
    modalEnrollBtn.className = 'btn btn-enrolled btn-lg';
    modalSecondaryBtn.textContent = 'Remove';
    modalSecondaryBtn.hidden = false;
  } else if (isEnrolled) {
    modalEnrollBtn.textContent = 'Mark Completed';
    modalEnrollBtn.className = 'btn btn-primary btn-lg';
    modalSecondaryBtn.textContent = 'Leave Course';
    modalSecondaryBtn.hidden = false;
  } else {
    modalSecondaryBtn.hidden = true;
    modalEnrollBtn.textContent =
      course.price === 0 ? 'Start Free Course' : `Enroll Now — $${course.price}`;
    modalEnrollBtn.className = 'btn btn-primary btn-lg';
  }
}

function closeCourseModal() {
  modalEl.hidden = true;
  if (authModalEl.hidden) {
    document.body.style.overflow = '';
  }
  state.activeCourseId = null;
}

// Subscribe to Firebase Auth state changes
subscribeToAuth(async (user) => {
  state.authReady = true;
  state.currentUser = user || null;

  if (state.unsubscribeEnrollments) {
    state.unsubscribeEnrollments();
    state.unsubscribeEnrollments = null;
  }

  if (user) {
    try {
      await ensureUserProfile(user);
      state.unsubscribeEnrollments = subscribeToEnrollments(
        user.uid,
        (records) => {
          state.enrollments = records;
          renderCourses();
          renderAccountView();
          if (state.activeCourseId) {
            const activeCourse = courses.find((c) => c.id === state.activeCourseId);
            if (activeCourse) updateCourseModalButtons(activeCourse);
          }
        },
        () => {
          renderCourses();
        }
      );

      if (state.pendingEnrollCourseId) {
        const pendingCourse = courses.find((c) => c.id === state.pendingEnrollCourseId);
        state.pendingEnrollCourseId = null;
        if (pendingCourse) {
          closeAuthModal();
          await enrollInCourse(user, pendingCourse);
          openCourseModal(pendingCourse.id);
        }
      }
    } catch (error) {
      console.error('Failed to initialize user session:', error);
    }
  } else {
    state.enrollments = new Map();
  }

  updateHeaderAuthUI();
  renderCourses();
  renderAccountView();
  if (state.activeCourseId) {
    const activeCourse = courses.find((c) => c.id === state.activeCourseId);
    if (activeCourse) updateCourseModalButtons(activeCourse);
  }
});

// Wire header auth button
headerAuthBtn.addEventListener('click', () => {
  openAuthModal();
});

// Wire Google, Apple, & GitHub Sign-In
const providerLabels = {
  google: 'Google',
  apple: 'Apple',
  github: 'GitHub',
};

const providerHandlers = {
  google: signInWithGoogle,
  apple: signInWithApple,
  github: signInWithGithub,
};

providerSignInButtons.forEach((btn) => {
  btn.addEventListener('click', async () => {
    if (state.isSubmittingAuth) return;
    const providerKey = btn.dataset.authProvider;
    const signInFn = providerHandlers[providerKey];
    const providerName = providerLabels[providerKey] || 'Provider';
    if (!signInFn) return;

    const labelSpan = btn.querySelector('span');
    const originalText = labelSpan ? labelSpan.textContent : `Continue with ${providerName}`;

    state.isSubmittingAuth = true;
    providerSignInButtons.forEach((b) => {
      b.disabled = true;
    });
    if (labelSpan) {
      labelSpan.textContent = `Signing in with ${providerName}...`;
    }
    authErrorMsg.hidden = true;

    try {
      await signInFn();
      if (!state.pendingEnrollCourseId) {
        closeAuthModal();
      }
    } catch (error) {
      const code = error && typeof error === 'object' ? error.code : '';
      if (code === 'auth/popup-closed-by-user') {
        authErrorMsg.textContent = 'Sign-in popup was closed before completing login.';
      } else if (code === 'auth/popup-blocked') {
        authErrorMsg.textContent = 'Popup was blocked by your browser. Please allow popups for this site and try again.';
      } else if (code === 'auth/operation-not-allowed') {
        authErrorMsg.textContent = `${providerName} sign-in is not enabled in the Firebase console yet.`;
      } else if (code === 'auth/account-exists-with-different-credential') {
        authErrorMsg.textContent = 'An account already exists with this email using a different sign-in provider.';
      } else {
        authErrorMsg.textContent = `Could not sign in with ${providerName}. Please try again.`;
      }
      authErrorMsg.hidden = false;
    } finally {
      state.isSubmittingAuth = false;
      providerSignInButtons.forEach((b) => {
        b.disabled = false;
      });
      if (labelSpan) {
        labelSpan.textContent = originalText;
      }
    }
  });
});

signOutBtn.addEventListener('click', async () => {
  signOutBtn.disabled = true;
  try {
    await signOutUser();
    closeAuthModal();
  } finally {
    signOutBtn.disabled = false;
  }
});

authBrowseBtn.addEventListener('click', () => {
  closeAuthModal();
  scrollToCatalog();
});

accountCourseListEl.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-account-open-course]');
  if (!btn) return;
  const courseId = btn.dataset.accountOpenCourse;
  closeAuthModal();
  openCourseModal(courseId);
});

authCloseBtn.addEventListener('click', closeAuthModal);

authModalEl.addEventListener('click', (event) => {
  if (event.target === authModalEl) {
    closeAuthModal();
  }
});

// Wire filter controls
priceButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setPriceFilter(btn.dataset.priceFilter || 'all');
  });
});

catButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    setCategoryFilter(btn.dataset.catFilter || 'all');
  });
});

searchInput.addEventListener('input', (event) => {
  state.searchQuery = event.target.value;
  renderCourses();
});

document.getElementById('reset-filters-btn').addEventListener('click', () => {
  state.searchQuery = '';
  searchInput.value = '';
  setPriceFilter('all');
  setCategoryFilter('all');
});

// Wire hero & navigation controls
document.getElementById('hero-free-btn').addEventListener('click', () => {
  setPriceFilter('free');
  scrollToCatalog();
});

document.getElementById('hero-paid-link').addEventListener('click', (event) => {
  event.preventDefault();
  setPriceFilter('paid');
  scrollToCatalog();
});

document.querySelectorAll('[data-nav-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    setPriceFilter(link.dataset.navFilter || 'all');
  });
});

document.querySelectorAll('[data-jump-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setPriceFilter(btn.dataset.jumpFilter || 'all');
    scrollToCatalog();
  });
});

document.querySelectorAll('[data-footer-filter]').forEach((link) => {
  link.addEventListener('click', () => {
    setPriceFilter(link.dataset.footerFilter || 'all');
  });
});

document.querySelectorAll('[data-footer-cat]').forEach((link) => {
  link.addEventListener('click', () => {
    setPriceFilter('all');
    setCategoryFilter(link.dataset.footerCat || 'all');
  });
});

// Wire course card modal opening
gridEl.addEventListener('click', (event) => {
  const trigger = event.target.closest('[data-open-course]');
  const card = event.target.closest('[data-course-id]');
  const courseId = trigger?.dataset.openCourse || card?.dataset.courseId;
  if (courseId) {
    openCourseModal(courseId);
  }
});

// Wire course modal primary action (Sign In / Enroll / Complete)
modalEnrollBtn.addEventListener('click', async () => {
  if (!state.activeCourseId || state.isSavingCourse) return;
  const course = courses.find((item) => item.id === state.activeCourseId);
  if (!course) return;

  if (!state.currentUser) {
    state.pendingEnrollCourseId = course.id;
    closeCourseModal();
    openAuthModal();
    return;
  }

  const enrollment = state.enrollments.get(course.id);
  if (enrollment?.status === 'completed') {
    closeCourseModal();
    return;
  }

  state.isSavingCourse = true;
  updateCourseModalButtons(course);

  try {
    if (!enrollment) {
      await enrollInCourse(state.currentUser, course);
    } else {
      await markCourseCompleted(state.currentUser.uid, course.id);
    }
  } finally {
    state.isSavingCourse = false;
    updateCourseModalButtons(course);
  }
});

modalSecondaryBtn.addEventListener('click', async () => {
  if (!state.activeCourseId || !state.currentUser || state.isSavingCourse) return;
  const course = courses.find((item) => item.id === state.activeCourseId);
  if (!course) return;

  state.isSavingCourse = true;
  updateCourseModalButtons(course);

  try {
    await unenrollFromCourse(state.currentUser.uid, course.id);
  } finally {
    state.isSavingCourse = false;
    updateCourseModalButtons(course);
  }
});

modalCloseBtn.addEventListener('click', closeCourseModal);

modalEl.addEventListener('click', (event) => {
  if (event.target === modalEl) {
    closeCourseModal();
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!authModalEl.hidden) {
      closeAuthModal();
    } else if (!modalEl.hidden) {
      closeCourseModal();
    }
  }
});

// Hero image broken fallback guard
document.querySelectorAll('.hero-img').forEach((img) => {
  img.addEventListener('error', () => {
    img.closest('.media-frame')?.classList.add('is-broken');
  });
});

// Initial render
updateHeaderAuthUI();
renderCourses();

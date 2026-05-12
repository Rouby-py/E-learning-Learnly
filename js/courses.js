/* ============================================
   E-LEARN — Course Data & Rendering
   ============================================ */

const COURSES = [
  {
    id: 1,
    title: "The Complete Web Development Bootcamp",
    category: "development",
    instructor: "Dr. Angela Yu",
    rating: 4.8,
    reviews: 12450,
    price: 49.99,
    originalPrice: 199.99,
    enrolled: 18320,
    duration: "63 hours",
    level: "Beginner",
    language: "English",
    certificate: true,
    description: "Become a full-stack web developer with just one course. HTML, CSS, JavaScript, Node, React, PostgreSQL, Web3 and DApps.",
    thumbnail: "💻",
    thumbnailBg: "linear-gradient(135deg, #6C5CE7, #a29bfe)",
    curriculum: [
      {
        module: "Front-End Web Development",
        lessons: [
          { title: "How the Internet Works", duration: "12:30", type: "video" },
          { title: "Introduction to HTML", duration: "18:45", type: "video" },
          { title: "HTML Document Structure", duration: "15:20", type: "video" },
          { title: "CSS Fundamentals", duration: "22:10", type: "video" },
          { title: "Practice Project: Personal Site", duration: "30:00", type: "project" }
        ]
      },
      {
        module: "CSS & Responsive Design",
        lessons: [
          { title: "CSS Box Model Deep Dive", duration: "20:15", type: "video" },
          { title: "Flexbox Mastery", duration: "25:30", type: "video" },
          { title: "CSS Grid Layout", duration: "28:00", type: "video" },
          { title: "Media Queries & Mobile First", duration: "18:45", type: "video" }
        ]
      },
      {
        module: "JavaScript Essentials",
        lessons: [
          { title: "Variables & Data Types", duration: "16:40", type: "video" },
          { title: "Functions & Scope", duration: "22:30", type: "video" },
          { title: "DOM Manipulation", duration: "30:15", type: "video" },
          { title: "Async JavaScript & APIs", duration: "35:20", type: "video" }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "UI/UX Design Masterclass: Design System & Figma",
    category: "design",
    instructor: "Sarah Chen",
    rating: 4.9,
    reviews: 8730,
    price: 39.99,
    originalPrice: 149.99,
    enrolled: 12540,
    duration: "42 hours",
    level: "All Levels",
    language: "English",
    certificate: true,
    description: "Learn UI/UX design from scratch. Master Figma, design systems, user research, wireframing, prototyping and more.",
    thumbnail: "🎨",
    thumbnailBg: "linear-gradient(135deg, #FD79A8, #fab1a0)",
    curriculum: [
      {
        module: "Design Foundations",
        lessons: [
          { title: "What is UI/UX Design?", duration: "10:30", type: "video" },
          { title: "Design Thinking Process", duration: "20:15", type: "video" },
          { title: "Color Theory for Digital", duration: "18:45", type: "video" },
          { title: "Typography Essentials", duration: "22:30", type: "video" }
        ]
      },
      {
        module: "Figma Deep Dive",
        lessons: [
          { title: "Figma Interface Tour", duration: "15:20", type: "video" },
          { title: "Components & Variants", duration: "28:00", type: "video" },
          { title: "Auto Layout Mastery", duration: "25:30", type: "video" },
          { title: "Prototyping & Animations", duration: "32:10", type: "video" }
        ]
      }
    ]
  },
  {
    id: 3,
    title: "Python for Data Science & Machine Learning",
    category: "data-science",
    instructor: "Jose Portilla",
    rating: 4.7,
    reviews: 15200,
    price: 59.99,
    originalPrice: 229.99,
    enrolled: 22100,
    duration: "78 hours",
    level: "Intermediate",
    language: "English",
    certificate: true,
    description: "Learn Python for Data Science, Machine Learning, Deep Learning, NLP, and AI with hands-on projects and real datasets.",
    thumbnail: "📊",
    thumbnailBg: "linear-gradient(135deg, #00CEC9, #55efc4)",
    curriculum: [
      {
        module: "Python Fundamentals",
        lessons: [
          { title: "Python Setup & Environment", duration: "8:30", type: "video" },
          { title: "Data Types & Variables", duration: "18:30", type: "video" },
          { title: "Control Flow & Loops", duration: "22:15", type: "video" },
          { title: "Functions & Modules", duration: "25:00", type: "video" }
        ]
      },
      {
        module: "Data Analysis with Pandas",
        lessons: [
          { title: "NumPy Arrays", duration: "20:45", type: "video" },
          { title: "Pandas DataFrames", duration: "32:30", type: "video" },
          { title: "Data Cleaning Techniques", duration: "28:00", type: "video" },
          { title: "Exploratory Data Analysis", duration: "35:15", type: "video" }
        ]
      }
    ]
  },
  {
    id: 4,
    title: "Digital Marketing Strategy: From Zero to Hero",
    category: "marketing",
    instructor: "Mark Thompson",
    rating: 4.6,
    reviews: 6890,
    price: 34.99,
    originalPrice: 129.99,
    enrolled: 9870,
    duration: "38 hours",
    level: "Beginner",
    language: "English",
    certificate: true,
    description: "Master digital marketing: SEO, social media marketing, Google Ads, email marketing, analytics and conversion optimization.",
    thumbnail: "📣",
    thumbnailBg: "linear-gradient(135deg, #FDCB6E, #f9ca24)",
    curriculum: [
      {
        module: "Marketing Foundations",
        lessons: [
          { title: "Digital Marketing Landscape", duration: "12:30", type: "video" },
          { title: "Understanding Your Audience", duration: "18:00", type: "video" },
          { title: "Building a Marketing Strategy", duration: "25:30", type: "video" }
        ]
      },
      {
        module: "SEO & Content Marketing",
        lessons: [
          { title: "SEO Fundamentals", duration: "20:15", type: "video" },
          { title: "Keyword Research", duration: "22:30", type: "video" },
          { title: "Content Strategy", duration: "18:45", type: "video" }
        ]
      }
    ]
  },
  {
    id: 5,
    title: "Business Strategy & Entrepreneurship",
    category: "business",
    instructor: "Alex Rivera",
    rating: 4.8,
    reviews: 5430,
    price: 44.99,
    originalPrice: 179.99,
    enrolled: 7650,
    duration: "45 hours",
    level: "All Levels",
    language: "English",
    certificate: true,
    description: "Learn business strategy, startup fundamentals, financial planning, team building, and scaling from experienced entrepreneurs.",
    thumbnail: "📈",
    thumbnailBg: "linear-gradient(135deg, #00B894, #55efc4)",
    curriculum: [
      {
        module: "Startup Foundations",
        lessons: [
          { title: "Finding Your Business Idea", duration: "15:30", type: "video" },
          { title: "Market Research & Validation", duration: "22:00", type: "video" },
          { title: "Business Model Canvas", duration: "28:30", type: "video" }
        ]
      },
      {
        module: "Financial Planning",
        lessons: [
          { title: "Revenue Models", duration: "18:45", type: "video" },
          { title: "Budgeting for Startups", duration: "20:15", type: "video" },
          { title: "Fundraising Strategies", duration: "25:30", type: "video" }
        ]
      }
    ]
  },
  {
    id: 6,
    title: "Professional Photography: Capture Stunning Images",
    category: "photography",
    instructor: "Emma Wilson",
    rating: 4.9,
    reviews: 4280,
    price: 29.99,
    originalPrice: 119.99,
    enrolled: 6200,
    duration: "32 hours",
    level: "Beginner",
    language: "English",
    certificate: true,
    description: "Master photography from basics to advanced techniques. Learn composition, lighting, editing with Lightroom & Photoshop.",
    thumbnail: "📷",
    thumbnailBg: "linear-gradient(135deg, #636e72, #b2bec3)",
    curriculum: [
      {
        module: "Camera Fundamentals",
        lessons: [
          { title: "Understanding Your Camera", duration: "18:30", type: "video" },
          { title: "Exposure Triangle", duration: "22:15", type: "video" },
          { title: "Composition Rules", duration: "20:00", type: "video" }
        ]
      },
      {
        module: "Lighting & Post-Processing",
        lessons: [
          { title: "Natural Light Mastery", duration: "25:30", type: "video" },
          { title: "Studio Lighting Setup", duration: "28:00", type: "video" },
          { title: "Lightroom Editing Workflow", duration: "35:15", type: "video" }
        ]
      }
    ]
  },
  {
    id: 7,
    title: "React & Next.js — The Complete Developer Guide",
    category: "development",
    instructor: "Maximilian Schwarzmüller",
    rating: 4.8,
    reviews: 9870,
    price: 54.99,
    originalPrice: 189.99,
    enrolled: 15400,
    duration: "55 hours",
    level: "Intermediate",
    language: "English",
    certificate: true,
    description: "Build production-ready React apps with Next.js. Learn hooks, context, Redux, TypeScript, authentication, and deployment.",
    thumbnail: "⚛️",
    thumbnailBg: "linear-gradient(135deg, #0984e3, #74b9ff)",
    curriculum: [
      {
        module: "React Fundamentals",
        lessons: [
          { title: "Why React?", duration: "10:30", type: "video" },
          { title: "JSX & Components", duration: "22:30", type: "video" },
          { title: "Props & State", duration: "28:15", type: "video" },
          { title: "Hooks Deep Dive", duration: "35:30", type: "video" }
        ]
      },
      {
        module: "Next.js Framework",
        lessons: [
          { title: "Pages & Routing", duration: "20:15", type: "video" },
          { title: "Server Components", duration: "25:00", type: "video" },
          { title: "Data Fetching Patterns", duration: "30:30", type: "video" },
          { title: "Authentication & Middleware", duration: "28:45", type: "video" }
        ]
      }
    ]
  },
  {
    id: 8,
    title: "Music Production in Ableton Live 12",
    category: "music",
    instructor: "David Park",
    rating: 4.7,
    reviews: 3650,
    price: 39.99,
    originalPrice: 159.99,
    enrolled: 5100,
    duration: "48 hours",
    level: "Beginner",
    language: "English",
    certificate: true,
    description: "Create professional music from scratch. Learn synthesis, mixing, mastering, sound design and arrangement in Ableton Live.",
    thumbnail: "🎵",
    thumbnailBg: "linear-gradient(135deg, #A29BFE, #6C5CE7)",
    curriculum: [
      {
        module: "Getting Started",
        lessons: [
          { title: "Ableton Live Interface", duration: "15:00", type: "video" },
          { title: "MIDI & Audio Basics", duration: "20:30", type: "video" },
          { title: "Your First Beat", duration: "25:15", type: "video" }
        ]
      },
      {
        module: "Sound Design",
        lessons: [
          { title: "Synthesis Fundamentals", duration: "28:00", type: "video" },
          { title: "Wavetable Synth Mastery", duration: "32:30", type: "video" },
          { title: "Effects & Processing", duration: "22:15", type: "video" }
        ]
      }
    ]
  },
  {
    id: 9,
    title: "Advanced CSS Animations & Creative Coding",
    category: "design",
    instructor: "Kevin Powell",
    rating: 4.9,
    reviews: 7210,
    price: 34.99,
    originalPrice: 139.99,
    enrolled: 10800,
    duration: "36 hours",
    level: "Intermediate",
    language: "English",
    certificate: true,
    description: "Master CSS animations, transitions, SVG animation, scroll-driven effects, and creative coding techniques for the modern web.",
    thumbnail: "✨",
    thumbnailBg: "linear-gradient(135deg, #e17055, #fab1a0)",
    curriculum: [
      {
        module: "Animation Foundations",
        lessons: [
          { title: "CSS Transitions Deep Dive", duration: "18:30", type: "video" },
          { title: "Keyframe Animations", duration: "25:00", type: "video" },
          { title: "Timing Functions & Easing", duration: "20:15", type: "video" }
        ]
      },
      {
        module: "Advanced Techniques",
        lessons: [
          { title: "SVG Path Animations", duration: "30:30", type: "video" },
          { title: "Scroll-Driven Animations", duration: "28:00", type: "video" },
          { title: "3D CSS Transforms", duration: "32:15", type: "video" }
        ]
      }
    ]
  },
  {
    id: 10,
    title: "AWS Cloud Practitioner & Solutions Architect",
    category: "development",
    instructor: "Stephane Maarek",
    rating: 4.7,
    reviews: 11300,
    price: 49.99,
    originalPrice: 199.99,
    enrolled: 16800,
    duration: "68 hours",
    level: "Beginner",
    language: "English",
    certificate: true,
    description: "Pass your AWS certifications! Learn EC2, S3, Lambda, CloudFormation, VPC, databases, and real-world cloud architecture.",
    thumbnail: "☁️",
    thumbnailBg: "linear-gradient(135deg, #fdcb6e, #f39c12)",
    curriculum: [
      {
        module: "Cloud Fundamentals",
        lessons: [
          { title: "What is Cloud Computing?", duration: "12:30", type: "video" },
          { title: "AWS Global Infrastructure", duration: "15:00", type: "video" },
          { title: "IAM & Security", duration: "28:30", type: "video" }
        ]
      },
      {
        module: "Core Services",
        lessons: [
          { title: "EC2 Instances", duration: "35:15", type: "video" },
          { title: "S3 Storage", duration: "25:30", type: "video" },
          { title: "Lambda & Serverless", duration: "30:00", type: "video" }
        ]
      }
    ]
  },
  {
    id: 11,
    title: "Social Media Marketing & Content Creation",
    category: "marketing",
    instructor: "Nina Patel",
    rating: 4.6,
    reviews: 5150,
    price: 29.99,
    originalPrice: 109.99,
    enrolled: 8400,
    duration: "28 hours",
    level: "Beginner",
    language: "English",
    certificate: true,
    description: "Build a powerful social media presence. Learn Instagram, TikTok, YouTube growth strategies, content planning, and analytics.",
    thumbnail: "📱",
    thumbnailBg: "linear-gradient(135deg, #e84393, #fd79a8)",
    curriculum: [
      {
        module: "Social Media Strategy",
        lessons: [
          { title: "Platform Overview & Selection", duration: "14:30", type: "video" },
          { title: "Content Calendar Creation", duration: "18:00", type: "video" },
          { title: "Audience Growth Tactics", duration: "22:45", type: "video" }
        ]
      },
      {
        module: "Content Creation",
        lessons: [
          { title: "Visual Content Best Practices", duration: "20:15", type: "video" },
          { title: "Video Content for Social", duration: "25:30", type: "video" },
          { title: "Analytics & Optimization", duration: "18:45", type: "video" }
        ]
      }
    ]
  },
  {
    id: 12,
    title: "Blockchain & Web3 Development with Solidity",
    category: "development",
    instructor: "Patrick Collins",
    rating: 4.8,
    reviews: 4670,
    price: 59.99,
    originalPrice: 249.99,
    enrolled: 7200,
    duration: "52 hours",
    level: "Advanced",
    language: "English",
    certificate: true,
    description: "Build decentralized apps on Ethereum. Learn Solidity, smart contracts, DeFi protocols, NFTs, and Web3 security best practices.",
    thumbnail: "⛓️",
    thumbnailBg: "linear-gradient(135deg, #2d3436, #636e72)",
    curriculum: [
      {
        module: "Blockchain Basics",
        lessons: [
          { title: "How Blockchain Works", duration: "20:30", type: "video" },
          { title: "Ethereum Architecture", duration: "25:15", type: "video" },
          { title: "Setting Up Dev Environment", duration: "15:00", type: "video" }
        ]
      },
      {
        module: "Solidity Programming",
        lessons: [
          { title: "Solidity Syntax & Types", duration: "28:30", type: "video" },
          { title: "Smart Contract Patterns", duration: "35:00", type: "video" },
          { title: "Testing & Deployment", duration: "30:15", type: "video" }
        ]
      }
    ]
  }
];

/* ── Rendering ───────────────────────────────── */
function generateStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  let html = '';
  for (let i = 0; i < full; i++) html += '<span class="course-card__star">★</span>';
  if (half) html += '<span class="course-card__star">★</span>';
  for (let i = 0; i < empty; i++) html += '<span class="course-card__star empty">★</span>';
  return html;
}

function formatNumber(num) {
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

function getInitials(name) {
  return name.split(' ').map(w => w[0]).join('').toUpperCase();
}

function getStorage() {
  if (window.LearnVerseStorage) return window.LearnVerseStorage;
  return null;
}

function renderCourseCard(course) {
  const store = getStorage();
  const wishlisted = store ? store.isWishlisted(course.id) : false;

  return `
    <a href="course.html?id=${course.id}" class="course-card" id="course-${course.id}" data-course-id="${course.id}">
      <div class="course-card__thumb">
        <div class="course-card__thumb-img" style="background: ${course.thumbnailBg}; display:flex; align-items:center; justify-content:center; font-size:3rem;">
          ${course.thumbnail}
        </div>
        <span class="course-card__badge">${course.category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
        <span class="course-card__price-badge">$${course.price}</span>
        <span class="course-card__wishlist ${wishlisted ? 'active' : ''}" data-wishlist-btn="${course.id}" role="button" tabindex="0" aria-pressed="${wishlisted ? 'true' : 'false'}" aria-label="${wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
          ♥
        </span>
        <div class="course-card__thumb-overlay">
          <span class="btn btn--primary btn--sm">View Course</span>
        </div>
      </div>
      <div class="course-card__body">
        <span class="course-card__category">${course.category.replace('-', ' ')}</span>
        <h3 class="course-card__title">${course.title}</h3>
        <div class="course-card__instructor">
          <div class="course-card__instructor-avatar">${getInitials(course.instructor)}</div>
          <span class="course-card__instructor-name">${course.instructor}</span>
        </div>
        <div class="course-card__meta">
          <div class="course-card__rating">
            <div class="course-card__stars">${generateStars(course.rating)}</div>
            <span class="course-card__rating-num">${course.rating}</span>
          </div>
          <span class="course-card__students">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            ${formatNumber(course.enrolled)}
          </span>
        </div>
      </div>
    </a>
  `;
}

function renderCourses(courses) {
  const grid = document.getElementById('courses-grid');
  const count = document.getElementById('course-count');
  
  if (!grid) return;

  if (courses.length === 0) {
    grid.innerHTML = `
      <div class="no-results" style="grid-column: 1 / -1;">
        <div class="no-results__icon">🔍</div>
        <p class="no-results__text">No courses found</p>
        <p class="no-results__sub">Try adjusting your search or filter to find what you're looking for.</p>
      </div>
    `;
  } else {
    grid.innerHTML = courses.map(renderCourseCard).join('');
  }

  if (count) {
    count.textContent = `Showing ${courses.length} of ${COURSES.length} courses`;
  }
}

/* ── Filtering ───────────────────────────────── */
let currentCategory = 'all';
let currentSearch = '';
let currentSort = 'popular';
let wishlistOnly = false;

function sortCourses(courses) {
  const sorted = [...courses];

  switch (currentSort) {
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'price-low':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-high':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'title':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'popular':
    default:
      sorted.sort((a, b) => b.enrolled - a.enrolled);
      break;
  }

  return sorted;
}

function updateWishlistBadge() {
  const countEl = document.getElementById('wishlist-count');
  if (!countEl) return;
  const store = getStorage();
  const total = store ? store.getWishlist().length : 0;
  countEl.textContent = String(total);
}

function updateWishlistFilterButton() {
  const filterButton = document.getElementById('wishlist-filter');
  if (!filterButton) return;
  const store = getStorage();
  const total = store ? store.getWishlist().length : 0;
  filterButton.classList.toggle('active', wishlistOnly);
  filterButton.setAttribute('aria-pressed', wishlistOnly ? 'true' : 'false');
  filterButton.textContent = `Wishlisted Only (${total})`;
}

function renderRecentlyViewed() {
  const grid = document.getElementById('recent-courses-grid');
  const emptyText = document.getElementById('recent-courses-empty');
  if (!grid || !emptyText) return;

  const store = getStorage();
  const ids = store ? store.getRecentViews(3) : [];
  const recentCourses = ids
    .map(id => COURSES.find(course => course.id === id))
    .filter(Boolean);

  if (!recentCourses.length) {
    grid.innerHTML = '';
    emptyText.textContent = 'Your recently opened courses will appear here.';
    return;
  }

  emptyText.textContent = 'Jump back in where you left off.';
  grid.innerHTML = recentCourses.map(renderCourseCard).join('');
}

function filterCourses() {
  let filtered = COURSES;
  const store = getStorage();

  if (currentCategory !== 'all') {
    filtered = filtered.filter(c => c.category === currentCategory);
  }

  if (currentSearch.trim()) {
    const q = currentSearch.toLowerCase().trim();
    filtered = filtered.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  }

  if (wishlistOnly && store) {
    const wishlist = store.getWishlist();
    filtered = filtered.filter(course => wishlist.includes(course.id));
  }

  filtered = sortCourses(filtered);
  renderCourses(filtered);
  updateWishlistFilterButton();
}

function initCourses() {
  const coursesGrid = document.getElementById('courses-grid');
  const store = getStorage();

  updateWishlistBadge();
  updateWishlistFilterButton();

  // Category pills (both in categories section and catalog toolbar)
  document.querySelectorAll('[data-category]').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('[data-category]').forEach(p => p.classList.remove('active'));
      // Activate all pills with the same category
      const cat = pill.dataset.category;
      document.querySelectorAll(`[data-category="${cat}"]`).forEach(p => p.classList.add('active'));
      currentCategory = cat;
      filterCourses();
    });
  });

  // Search input
  const searchInput = document.getElementById('course-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      filterCourses();
    });
  }

  const sortSelect = document.getElementById('course-sort');
  if (sortSelect) {
    sortSelect.addEventListener('change', (e) => {
      currentSort = e.target.value;
      filterCourses();
    });
  }

  const wishlistFilter = document.getElementById('wishlist-filter');
  if (wishlistFilter) {
    wishlistFilter.addEventListener('click', () => {
      wishlistOnly = !wishlistOnly;
      filterCourses();
    });
  }

  document.addEventListener('click', (event) => {
    const wishlistBtn = event.target.closest('[data-wishlist-btn]');
    if (wishlistBtn) {
      event.preventDefault();
      event.stopPropagation();

      if (store) {
        const id = Number.parseInt(wishlistBtn.dataset.wishlistBtn, 10);
        store.toggleWishlist(id);
      }

      if (coursesGrid) {
        filterCourses();
      } else {
        updateWishlistBadge();
      }

      renderRecentlyViewed();
      return;
    }

    const card = event.target.closest('.course-card[data-course-id]');
    if (card && store) {
      const id = Number.parseInt(card.dataset.courseId, 10);
      if (Number.isFinite(id)) {
        store.addRecentView(id);
      }
    }
  });

  document.addEventListener('keydown', (event) => {
    const target = event.target;
    if (!target || !target.matches('[data-wishlist-btn]')) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      target.click();
    }
  });

  window.addEventListener('learnverse:statechange', () => {
    updateWishlistBadge();
    updateWishlistFilterButton();
    renderRecentlyViewed();
  });

  if (coursesGrid) {
    filterCourses();
    renderRecentlyViewed();
  }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', initCourses);

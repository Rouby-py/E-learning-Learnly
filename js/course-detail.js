/* ============================================
   E-LEARN — Course Detail Page Logic
   ============================================ */

(function () {
  'use strict';

  let activeCourse = null;

  function getCourseIdFromQuery() {
    const params = new URLSearchParams(window.location.search);
    const id = Number.parseInt(params.get('id'), 10);
    return Number.isFinite(id) ? id : null;
  }

  function formatNumber(num) {
    return new Intl.NumberFormat('en-US').format(num);
  }

  function formatCompact(num) {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1).replace(/\.0$/, '')}K`;
    }
    return String(num);
  }

  function categoryLabel(category) {
    return category
      .split('-')
      .map(part => part.charAt(0).toUpperCase() + part.slice(1))
      .join(' ');
  }

  function getInitials(name) {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  }

  function generateStars(rating) {
    const full = Math.round(rating);
    const total = 5;
    let html = '';

    for (let i = 0; i < full; i += 1) {
      html += '<span class="course-card__star">★</span>';
    }

    for (let i = full; i < total; i += 1) {
      html += '<span class="course-card__star empty">★</span>';
    }

    return html;
  }

  function lessonIcon(type) {
    if (type === 'project') {
      return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M12 4h9"/><path d="M4 9h16"/><path d="M4 15h16"/></svg>';
    }

    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg>';
  }

  function escapeHtml(value) {
    return value
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function totalLessons(curriculum) {
    return curriculum.reduce((sum, module) => sum + module.lessons.length, 0);
  }

  function createLearningPoints(course) {
    return [
      `Build confidence with ${categoryLabel(course.category).toLowerCase()} workflows from fundamentals to advanced techniques.`,
      `Complete hands-on exercises and real project tasks taught by ${course.instructor}.`,
      `Apply best practices used by professionals and create portfolio-ready work.`
    ];
  }

  function createReviewCards(course) {
    const reviewerTemplates = [
      {
        name: 'Aisha Morgan',
        role: 'Junior Developer',
        text: `"This course by ${course.instructor} is structured really well. Every lesson builds naturally on the previous one."`
      },
      {
        name: 'Daniel Reed',
        role: 'Career Switcher',
        text: '"I loved the project-based approach. The curriculum is practical and made complex topics feel approachable."'
      },
      {
        name: 'Mina Torres',
        role: 'Product Designer',
        text: '"Great pacing and clear explanations. I finished with tangible skills I could use at work right away."'
      }
    ];

    return reviewerTemplates
      .map(review => {
        return `
          <article class="testimonial-card">
            <div class="testimonial-card__stars"><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span><span class="star">★</span></div>
            <p class="testimonial-card__text">${escapeHtml(review.text)}</p>
            <div class="testimonial-card__author">
              <div class="testimonial-card__avatar">${getInitials(review.name)}</div>
              <div class="testimonial-card__author-info">
                <h5>${escapeHtml(review.name)}</h5>
                <p>${escapeHtml(review.role)}</p>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderCurriculum(course) {
    const curriculumList = document.getElementById('curriculum-list');
    const curriculumMeta = document.getElementById('curriculum-meta');

    if (!curriculumList || !curriculumMeta) return;

    const lessonsCount = totalLessons(course.curriculum);
    curriculumMeta.textContent = `${course.curriculum.length} modules • ${lessonsCount} lessons`;

    curriculumList.innerHTML = course.curriculum
      .map((module, index) => {
        const lessonsMarkup = module.lessons
          .map(lesson => {
            return `
              <div class="curriculum__lesson">
                <div class="curriculum__lesson-title">
                  ${lessonIcon(lesson.type)}
                  <span>${escapeHtml(lesson.title)}</span>
                </div>
                <span class="curriculum__lesson-duration">${escapeHtml(lesson.duration)}</span>
              </div>
            `;
          })
          .join('');

        return `
          <article class="curriculum__module ${index === 0 ? 'open' : ''}">
            <button class="curriculum__module-header" type="button" aria-expanded="${index === 0 ? 'true' : 'false'}">
              <span class="curriculum__module-title">${escapeHtml(module.module)}</span>
              <span class="curriculum__module-meta">${module.lessons.length} lessons</span>
            </button>
            <div class="curriculum__lessons">${lessonsMarkup}</div>
          </article>
        `;
      })
      .join('');
  }

  function refreshOpenCurriculumHeights() {
    document.querySelectorAll('.curriculum__module.open').forEach(module => {
      const lessons = module.querySelector('.curriculum__lessons');
      if (lessons) {
        lessons.style.maxHeight = `${lessons.scrollHeight}px`;
      }
    });
  }

  function initCurriculumAccordion() {
    const modules = document.querySelectorAll('.curriculum__module');
    if (!modules.length) return;

    modules.forEach(module => {
      const header = module.querySelector('.curriculum__module-header');
      const lessons = module.querySelector('.curriculum__lessons');

      if (!header || !lessons) return;

      if (module.classList.contains('open')) {
        lessons.style.maxHeight = `${lessons.scrollHeight}px`;
      }

      header.addEventListener('click', () => {
        const isOpen = module.classList.contains('open');

        modules.forEach(other => {
          const otherHeader = other.querySelector('.curriculum__module-header');
          const otherLessons = other.querySelector('.curriculum__lessons');
          if (!otherHeader || !otherLessons) return;

          other.classList.remove('open');
          otherHeader.setAttribute('aria-expanded', 'false');
          otherLessons.style.maxHeight = '0';
        });

        if (!isOpen) {
          module.classList.add('open');
          header.setAttribute('aria-expanded', 'true');
          lessons.style.maxHeight = `${lessons.scrollHeight}px`;
        }
      });
    });

    window.addEventListener('resize', refreshOpenCurriculumHeights);
  }

  function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    if (!tabButtons.length || !tabPanels.length) return;

    function activateTab(tabName) {
      tabButtons.forEach(button => {
        const isActive = button.dataset.tab === tabName;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-selected', isActive ? 'true' : 'false');
      });

      tabPanels.forEach(panel => {
        panel.classList.toggle('active', panel.id === `tab-${tabName}`);
      });

      if (tabName === 'curriculum') {
        // Wait one paint frame so maxHeight is calculated on visible content.
        window.requestAnimationFrame(refreshOpenCurriculumHeights);
      }
    }

    tabButtons.forEach(button => {
      button.addEventListener('click', () => activateTab(button.dataset.tab));
    });
  }

  function renderRelatedCourses(currentCourse) {
    const relatedGrid = document.getElementById('related-courses-grid');
    if (!relatedGrid) return;

    const sameCategory = COURSES.filter(course => {
      return course.id !== currentCourse.id && course.category === currentCourse.category;
    });

    const fallbackCourses = COURSES.filter(course => course.id !== currentCourse.id);

    const selected = [...sameCategory];
    for (const course of fallbackCourses) {
      if (selected.length >= 3) break;
      if (!selected.find(item => item.id === course.id)) {
        selected.push(course);
      }
    }

    const related = selected.slice(0, 3);

    if (!related.length) {
      relatedGrid.innerHTML = '<p style="color: var(--clr-text-muted);">No related courses available.</p>';
      return;
    }

    if (typeof renderCourseCard === 'function') {
      relatedGrid.innerHTML = related.map(renderCourseCard).join('');
      return;
    }

    relatedGrid.innerHTML = related
      .map(course => {
        return `
          <a href="course.html?id=${course.id}" class="course-card">
            <div class="course-card__thumb">
              <div class="course-card__thumb-img" style="background: ${course.thumbnailBg}; display:flex; align-items:center; justify-content:center; font-size:3rem;">
                ${course.thumbnail}
              </div>
              <span class="course-card__badge">${categoryLabel(course.category)}</span>
              <span class="course-card__price-badge">$${course.price}</span>
            </div>
            <div class="course-card__body">
              <h3 class="course-card__title">${escapeHtml(course.title)}</h3>
              <div class="course-card__instructor">
                <div class="course-card__instructor-avatar">${getInitials(course.instructor)}</div>
                <span class="course-card__instructor-name">${escapeHtml(course.instructor)}</span>
              </div>
            </div>
          </a>
        `;
      })
      .join('');
  }

  function setText(id, text) {
    const element = document.getElementById(id);
    if (element) {
      element.textContent = text;
    }
  }

  function setHtml(id, html) {
    const element = document.getElementById(id);
    if (element) {
      element.innerHTML = html;
    }
  }

  function getStorage() {
    if (window.LearnVerseStorage) return window.LearnVerseStorage;
    return null;
  }

  function syncCourseActionButtons(course) {
    const store = getStorage();
    const enrollBtn = document.getElementById('course-enroll-btn');
    const wishlistBtn = document.getElementById('course-wishlist-btn');
    const status = document.getElementById('course-action-status');

    if (!enrollBtn || !wishlistBtn || !status || !store) return;

    const isEnrolled = store.isEnrolled(course.id);
    const isWishlisted = store.isWishlisted(course.id);

    enrollBtn.textContent = isEnrolled ? 'Enrolled ✓' : 'Enroll Now';
    enrollBtn.classList.toggle('btn--secondary', isEnrolled);
    enrollBtn.classList.toggle('btn--primary', !isEnrolled);

    wishlistBtn.textContent = isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist';
    wishlistBtn.classList.toggle('btn--outline', isWishlisted);
    wishlistBtn.classList.toggle('btn--secondary', !isWishlisted);
    wishlistBtn.setAttribute('aria-pressed', isWishlisted ? 'true' : 'false');

    if (isEnrolled) {
      status.textContent = 'You are enrolled in this course.';
    } else if (isWishlisted) {
      status.textContent = 'Saved to your wishlist.';
    } else {
      status.textContent = 'Not enrolled yet.';
    }
  }

  function initCourseActions(course) {
    const store = getStorage();
    const enrollBtn = document.getElementById('course-enroll-btn');
    const wishlistBtn = document.getElementById('course-wishlist-btn');

    if (!store || !enrollBtn || !wishlistBtn) return;

    enrollBtn.addEventListener('click', () => {
      store.toggleEnrollment(course.id);
      syncCourseActionButtons(course);
    });

    wishlistBtn.addEventListener('click', () => {
      store.toggleWishlist(course.id);
      syncCourseActionButtons(course);
    });
  }

  function renderCourseDetail(course) {
    const lessonsCount = totalLessons(course.curriculum);

    setText('course-breadcrumb-category', categoryLabel(course.category));
    setText('course-title', course.title);
    setText('course-description', course.description);
    setText('course-rating-meta', `${course.rating} (${formatNumber(course.reviews)} reviews)`);
    setText('course-enrolled-meta', `${formatNumber(course.enrolled)} students`);
    setText('course-duration-meta', course.duration);
    setText('course-level-meta', course.level);
    setText('course-instructor-meta', `By ${course.instructor}`);

    setText('course-preview-title', course.title);
    setHtml('course-preview-stars', generateStars(course.rating));
    setText('course-preview-rating', String(course.rating));
    setText('course-preview-students', formatCompact(course.enrolled));

    const heroThumb = document.getElementById('course-hero-thumbnail');
    if (heroThumb) {
      heroThumb.textContent = course.thumbnail;
      heroThumb.style.background = course.thumbnailBg;
    }

    setText('course-category-badge', categoryLabel(course.category));

    setText('course-sidebar-price', `$${course.price}`);
    setText('course-sidebar-original-price', `$${course.originalPrice}`);
    setText('sidebar-duration', course.duration);
    setText('sidebar-level', course.level);
    setText('sidebar-language', course.language);
    setText('sidebar-certificate', course.certificate ? 'Included' : 'Not included');
    setText('sidebar-students', formatCompact(course.enrolled));
    setText('sidebar-lessons', String(lessonsCount));

    setText('overview-description', course.description);
    const learningPoints = createLearningPoints(course)
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join('');
    setHtml('overview-learnings', learningPoints);

    setText('instructor-name', course.instructor);
    setText('instructor-role', `${categoryLabel(course.category)} Instructor`);
    setText('instructor-bio', `${course.instructor} has helped thousands of learners build real-world skills through practical lessons, concise explanations, and project-based learning.`);
    setText('instructor-avatar', getInitials(course.instructor));

    setText('reviews-summary', `Rated ${course.rating} by ${formatNumber(course.reviews)} learners`);
    setHtml('reviews-list', createReviewCards(course));

    renderCurriculum(course);
    initCurriculumAccordion();
    renderRelatedCourses(course);
    syncCourseActionButtons(course);
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (typeof COURSES === 'undefined' || !Array.isArray(COURSES) || COURSES.length === 0) {
      return;
    }

    const requestedId = getCourseIdFromQuery();
    const selectedCourse = COURSES.find(course => course.id === requestedId) || COURSES[0];
    activeCourse = selectedCourse;

    renderCourseDetail(selectedCourse);
    initTabs();
    initCourseActions(selectedCourse);

    const store = getStorage();
    if (store) {
      store.addRecentView(selectedCourse.id);
    }

    window.addEventListener('learnverse:statechange', () => {
      if (activeCourse) {
        syncCourseActionButtons(activeCourse);
      }
    });
  });
})();

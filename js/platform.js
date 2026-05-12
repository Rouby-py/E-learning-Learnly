/* ============================================
   E-LEARN — Shared Client State
   ============================================ */

(function () {
  'use strict';

  const KEY_WISHLIST = 'learnverse-wishlist';
  const KEY_ENROLLED = 'learnverse-enrolled';
  const KEY_RECENT = 'learnverse-recent';

  function safeRead(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (_error) {
      return [];
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_error) {
      return false;
    }
  }

  function normalizeIds(list) {
    return list
      .map(item => Number.parseInt(item, 10))
      .filter(Number.isFinite);
  }

  function emitStateChange(type) {
    window.dispatchEvent(
      new CustomEvent('learnverse:statechange', {
        detail: {
          type,
          wishlist: api.getWishlist(),
          enrolled: api.getEnrolled(),
          recent: api.getRecentViews(10)
        }
      })
    );
  }

  const api = {
    getWishlist() {
      return normalizeIds(safeRead(KEY_WISHLIST));
    },

    isWishlisted(courseId) {
      return api.getWishlist().includes(courseId);
    },

    toggleWishlist(courseId) {
      const id = Number.parseInt(courseId, 10);
      if (!Number.isFinite(id)) return false;

      const next = api.isWishlisted(id)
        ? api.getWishlist().filter(item => item !== id)
        : [...api.getWishlist(), id];

      safeWrite(KEY_WISHLIST, next);
      emitStateChange('wishlist');
      return next.includes(id);
    },

    getEnrolled() {
      return normalizeIds(safeRead(KEY_ENROLLED));
    },

    isEnrolled(courseId) {
      return api.getEnrolled().includes(courseId);
    },

    toggleEnrollment(courseId) {
      const id = Number.parseInt(courseId, 10);
      if (!Number.isFinite(id)) return false;

      const next = api.isEnrolled(id)
        ? api.getEnrolled().filter(item => item !== id)
        : [...api.getEnrolled(), id];

      safeWrite(KEY_ENROLLED, next);
      emitStateChange('enrollment');
      return next.includes(id);
    },

    addRecentView(courseId) {
      const id = Number.parseInt(courseId, 10);
      if (!Number.isFinite(id)) return;

      const withoutCurrent = api.getRecentViews(10).filter(item => item !== id);
      const next = [id, ...withoutCurrent].slice(0, 10);

      safeWrite(KEY_RECENT, next);
      emitStateChange('recent');
    },

    getRecentViews(limit) {
      const all = normalizeIds(safeRead(KEY_RECENT));
      if (!Number.isFinite(limit)) return all;
      return all.slice(0, Math.max(0, limit));
    }
  };

  window.LearnVerseStorage = api;
})();

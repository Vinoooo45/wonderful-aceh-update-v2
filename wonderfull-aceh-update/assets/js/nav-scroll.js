/* ==========================================================
   Scroll halus nyata ke section di halaman utama & sejarah
   Muat paling akhir, setelah custom.js dan page-transition.js.

   Memakai animasi requestAnimationFrame (easeInOutCubic) dan
   menonaktifkan scroll-behavior CSS sementara selama animasi
   agar tidak teleport maupun double-smooth di browser mana pun.
   ========================================================== */
(function () {
    'use strict';

    var OFFSET = 80; // tinggi header sticky
    var SCROLL_KEY = 'wa_scroll_target';
    var scrollRaf = null;
    var prevScrollBehavior = null;

    // Matikan handler scroll lama milik template (kalau ada jQuery)
    if (window.jQuery) {
        window.jQuery(document).off('scroll');
    }

    // Matikan lompatan otomatis browser saat kembali/memuat dengan #hash
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    function sectionTop(hash) {
        if (hash === '#top') return 0;
        var el = document.querySelector(hash);
        if (!el) return null;
        return Math.max(el.getBoundingClientRect().top + window.pageYOffset - OFFSET + 1, 0);
    }

    function restoreScrollBehavior() {
        if (prevScrollBehavior !== null) {
            document.documentElement.style.scrollBehavior = prevScrollBehavior;
            prevScrollBehavior = null;
        }
    }

    function cancelScrollAnim() {
        if (scrollRaf !== null) {
            cancelAnimationFrame(scrollRaf);
            scrollRaf = null;
        }
        restoreScrollBehavior();
    }

    function easeInOutCubic(t) {
        return t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function setScrollY(y) {
        window.scrollTo(0, y);
    }

    function smoothScrollTo(targetY, onDone) {
        cancelScrollAnim();

        var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        var toY = Math.max(0, Math.min(targetY, maxY));
        var startY = window.pageYOffset;
        var distance = toY - startY;

        if (Math.abs(distance) < 2) {
            if (typeof onDone === 'function') onDone();
            return;
        }

        // Durasi 650ms - 1200ms agar perpindahan selalu terasa scroll nyata
        var duration = Math.min(1200, Math.max(650, Math.abs(distance) * 0.55));
        var startTime = null;

        prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';

        function frame(now) {
            if (startTime === null) startTime = now;
            var progress = Math.min((now - startTime) / duration, 1);
            var eased = easeInOutCubic(progress);

            setScrollY(startY + distance * eased);

            if (progress < 1) {
                scrollRaf = requestAnimationFrame(frame);
            } else {
                scrollRaf = null;
                restoreScrollBehavior();
                if (typeof onDone === 'function') onDone();
            }
        }

        scrollRaf = requestAnimationFrame(frame);
    }

    function closeMobileMenu() {
        if (window.innerWidth > 767) return;
        var nav = document.querySelector('.header-area .main-nav .nav');
        var trigger = document.querySelector('.menu-trigger');
        if (nav) nav.style.display = 'none';
        if (trigger) trigger.classList.remove('active');
    }

    // Hentikan animasi jika pengguna scroll manual
    window.addEventListener('wheel', cancelScrollAnim, { passive: true });
    window.addEventListener('touchmove', cancelScrollAnim, { passive: true });
    window.addEventListener('keydown', function (e) {
        var keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
        if (keys.indexOf(e.key) !== -1) cancelScrollAnim();
    });

    // Klik menu (#about, #features, ...) atau tombol panah ke bawah
    document.addEventListener('click', function (e) {
        var link = e.target.closest ? e.target.closest('a[href^="#"]') : null;
        if (!link) return;

        var hash = link.getAttribute('href');
        if (!hash || hash === '#') return;

        var top;
        try { top = sectionTop(hash); } catch (err) { return; }
        if (top === null) return;

        // hentikan semua handler lain untuk klik ini
        e.preventDefault();
        e.stopImmediatePropagation();

        smoothScrollTo(top, function () {
            if (history.replaceState) history.replaceState(null, '', hash);
        });
        closeMobileMenu();
    }, true);

    // Tangani perpindahan dari halaman lain ke #section (contoh: kuliner_aceh.html -> index.html#about)
    var pendingHash = null;
    try {
        pendingHash = sessionStorage.getItem(SCROLL_KEY);
        if (pendingHash) sessionStorage.removeItem(SCROLL_KEY);
    } catch (err) {
        pendingHash = null;
    }

    if (!pendingHash && window.location.hash && window.location.hash !== '#') {
        pendingHash = window.location.hash;
        // mulai dari atas lalu scroll turun dengan mulus
        var origBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        setScrollY(0);
        document.documentElement.style.scrollBehavior = origBehavior;
    }

    if (pendingHash && pendingHash !== '#') {
        window.addEventListener('load', function () {
            var top;
            try { top = sectionTop(pendingHash); } catch (err) { return; }
            if (top === null) return;

            var origBehavior = document.documentElement.style.scrollBehavior;
            document.documentElement.style.scrollBehavior = 'auto';
            setScrollY(0);
            document.documentElement.style.scrollBehavior = origBehavior;

            setTimeout(function () {
                smoothScrollTo(top, function () {
                    if (history.replaceState) history.replaceState(null, '', pendingHash);
                });
            }, 180);
        });
    }

    // Tandai menu aktif sesuai posisi scroll
    var spyLinks = Array.prototype.slice.call(
        document.querySelectorAll('.main-nav .nav li.scroll-to-section a[href^="#"]')
    );

    function spy() {
        var y = window.pageYOffset + OFFSET + 20;
        var current = null;
        spyLinks.forEach(function (a) {
            var top = sectionTop(a.getAttribute('href'));
            if (top !== null && top + OFFSET - 1 <= y) current = a;
        });
        if (!current) return;
        spyLinks.forEach(function (a) { a.classList.remove('active'); });
        current.classList.add('active');
    }

    window.addEventListener('scroll', spy, { passive: true });
    window.addEventListener('resize', spy);
    window.addEventListener('load', spy);
    spy();
})();

// Scroll halus nyata ke section (easeInOutCubic) + tandai tombol yang aktif
(function () {
    'use strict';

    var OFFSET = 80;
    var scrollRaf = null;
    var prevScrollBehavior = null;
    var links = document.querySelectorAll('.wk-jump a');
    var sections = [];

    function restoreScrollBehavior() {
        if (prevScrollBehavior !== null) {
            document.documentElement.style.scrollBehavior = prevScrollBehavior;
            prevScrollBehavior = null;
        }
    }

    function cancelScroll() {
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

    function smoothScrollTo(el, hash) {
        cancelScroll();
        var maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        var targetY = Math.max(0, Math.min(el.getBoundingClientRect().top + window.pageYOffset - OFFSET + 1, maxY));
        var startY = window.pageYOffset;
        var distance = targetY - startY;

        if (Math.abs(distance) < 2) return;

        var duration = Math.min(1150, Math.max(600, Math.abs(distance) * 0.55));
        var startTime = null;

        prevScrollBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';

        function frame(now) {
            if (startTime === null) startTime = now;
            var progress = Math.min((now - startTime) / duration, 1);
            window.scrollTo(0, startY + distance * easeInOutCubic(progress));

            if (progress < 1) {
                scrollRaf = requestAnimationFrame(frame);
            } else {
                scrollRaf = null;
                restoreScrollBehavior();
                if (hash && history.replaceState) {
                    history.replaceState(null, '', hash);
                }
            }
        }

        scrollRaf = requestAnimationFrame(frame);
    }

    window.addEventListener('wheel', cancelScroll, { passive: true });
    window.addEventListener('touchmove', cancelScroll, { passive: true });
    window.addEventListener('keydown', function (e) {
        var keys = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];
        if (keys.indexOf(e.key) !== -1) cancelScroll();
    });

    links.forEach(function (a) {
        var hash = a.getAttribute('href');
        var target = document.querySelector(hash);
        if (!target) return;
        sections.push({ link: a, el: target });
        a.addEventListener('click', function (e) {
            e.preventDefault();
            smoothScrollTo(target, hash);
        });
    });

    if (!('IntersectionObserver' in window)) return;
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            sections.forEach(function (s) {
                s.link.classList.toggle('active', s.el === en.target);
            });
        });
    }, { rootMargin: '-40% 0px -50% 0px' });
    sections.forEach(function (s) { io.observe(s.el); });
})();

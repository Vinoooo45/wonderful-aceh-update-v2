// Transisi halaman halus + dukungan hash & file://
(function () {
    'use strict';

    var LEAVE_MS = 380; // samakan dengan durasi transition CSS di page-transition.css
    var SCROLL_KEY = 'wa_scroll_target';
    var isLeaving = false;

    function isSameOrigin(url) {
        if (url.protocol !== location.protocol) return false;
        if (location.protocol === 'file:') return true;
        return url.origin === location.origin;
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a') : null;
        if (!a || isLeaving) return;

        var href = a.getAttribute('href');
        if (!href || href.charAt(0) === '#') return;                  // link anchor dalam halaman
        if (/^(mailto|tel|javascript):/i.test(href)) return;
        if (a.target === '_blank' || a.hasAttribute('download')) return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;

        var url;
        try {
            url = new URL(a.href, location.href);
        } catch (err) {
            return;
        }
        if (!isSameOrigin(url)) return;                               // link ke situs lain
        if (url.pathname === location.pathname) return;               // halaman yang sama (hash)

        // Jika pindah ke halaman lain dengan #section, simpan hash agar
        // halaman tujuan mulai dari atas lalu benar-benar scroll ke section
        var targetHref = url.href;
        if (url.hash && url.hash !== '#') {
            try {
                sessionStorage.setItem(SCROLL_KEY, url.hash);
                url.hash = '';
                targetHref = url.href;
            } catch (err) {
                targetHref = a.href;
            }
        }

        e.preventDefault();
        isLeaving = true;
        document.body.classList.add('page-leaving');
        setTimeout(function () {
            location.href = targetHref;
        }, LEAVE_MS);
    });

    // Tombol Back/Forward (bfcache): pastikan halaman kembali terlihat halus
    window.addEventListener('pageshow', function (e) {
        isLeaving = false;
        if (e.persisted) {
            document.body.classList.remove('page-leaving');
        }
    });
})();

// Navbar selalu terlihat, hanya di halaman wisata & kuliner
(function () {
    if (!document.body.classList.contains('page-wk')) return;
    var header = document.querySelector('.header-area');
    if (!header) return;

    function keepVisible() { header.classList.add('background-header'); }
    keepVisible();
    window.addEventListener('scroll', keepVisible);
    window.addEventListener('load', keepVisible);
})();

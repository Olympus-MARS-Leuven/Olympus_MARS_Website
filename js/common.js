/* ============================================================
   COMMON.JS - small behaviours shared by every page:
   - opens and closes the phone menu (hamburger)
   - makes the top bar compact once you scroll down
   - removes things that have expired: any element with
     data-hide-after="2026-12-14T22:00:00+01:00" disappears after that moment
     (the info-session banner uses this, so taking it down costs no update)
   - any element with data-show-after="..." (and the attribute hidden) appears after that moment
   The menu and footer are written directly into every page, so the page
   never jumps while it loads.
   ============================================================ */

(function () {
    function initHamburger() {
        var hamburger = document.getElementById('hamburger');
        var mobileNav = document.getElementById('mobileNav');
        if (!hamburger || !mobileNav) return;

        function setOpen(open) {
            hamburger.classList.toggle('open', open);
            mobileNav.classList.toggle('open', open);
            hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
            hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
            document.body.style.overflow = open ? 'hidden' : '';
        }

        hamburger.addEventListener('click', function () {
            setOpen(!mobileNav.classList.contains('open'));
        });
        mobileNav.querySelectorAll('a').forEach(function (a) {
            a.addEventListener('click', function () { setOpen(false); });
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('open')) { setOpen(false); hamburger.focus(); }
        });
        window.addEventListener('resize', function () {
            if (window.innerWidth > 900 && mobileNav.classList.contains('open')) setOpen(false);
        });
    }

    function initHeaderScroll() {
        var header = document.querySelector('.site-header');
        if (!header) return;

        // The bar gets smaller once you scroll. To stop the page from jumping when that happens,
        // we measure both sizes and give the small bar a bottom margin that makes up the difference.
        function measure() {
            header.classList.add('no-anim');
            var was = header.classList.contains('is-scrolled');
            header.classList.remove('is-scrolled');
            var full = header.offsetHeight;
            header.classList.add('is-scrolled');
            var compact = header.offsetHeight;
            if (!was) header.classList.remove('is-scrolled');
            document.documentElement.style.setProperty('--hdr-gap', Math.max(0, full - compact) + 'px');
            void header.offsetHeight;
            header.classList.remove('no-anim');
        }
        function update() { header.classList.toggle('is-scrolled', window.scrollY > 40); }

        measure();
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', function () { measure(); update(); });
        window.addEventListener('load', measure);
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    }

    function handleExpiry() {
        var now = Date.now();
        document.querySelectorAll('[data-hide-after]').forEach(function (el) {
            if (now > new Date(el.getAttribute('data-hide-after')).getTime()) el.remove();
        });
        document.querySelectorAll('[data-show-after]').forEach(function (el) {
            if (now > new Date(el.getAttribute('data-show-after')).getTime()) el.hidden = false;
        });
    }

    document.addEventListener('DOMContentLoaded', function () {
        initHamburger();
        initHeaderScroll();
        handleExpiry();
    });
})();

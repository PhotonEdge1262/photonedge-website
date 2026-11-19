/* PhotonEdge shared interactions
 * V173: this file was previously empty (0 bytes). 44 pages referenced it and
 * called toggleMobileMenu(), which threw "toggleMobileMenu is not defined"
 * and left the mobile navigation completely dead. Restored here so a single
 * file fixes every affected page.
 * Style constraint: ES5 only (var + function), no arrow functions or let/const.
 */

function toggleMobileMenu() {
    var navList = document.querySelector('.nav-list');
    if (!navList) return;
    var isOpen = navList.classList.toggle('active');
    var btn = document.querySelector('.mobile-menu-toggle');
    if (btn) {
        btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }
    if (document.body) {
        if (isOpen) {
            document.body.classList.add('menu-open');
        } else {
            document.body.classList.remove('menu-open');
        }
    }
}

function closeMobileMenu() {
    var navList = document.querySelector('.nav-list');
    if (navList) {
        navList.classList.remove('active');
    }
    var btn = document.querySelector('.mobile-menu-toggle');
    if (btn) {
        btn.setAttribute('aria-expanded', 'false');
    }
    if (document.body) {
        document.body.classList.remove('menu-open');
    }
}

/* Close the drawer when tapping outside of it */
document.addEventListener('click', function (e) {
    var navList = document.querySelector('.nav-list');
    if (!navList || !navList.classList.contains('active')) return;
    if (navList.contains(e.target)) return;
    var btn = document.querySelector('.mobile-menu-toggle');
    if (btn && btn.contains(e.target)) return;
    closeMobileMenu();
});

/* Close on Escape */
document.addEventListener('keydown', function (e) {
    var key = e.key || '';
    if (key === 'Escape' || key === 'Esc' || e.keyCode === 27) {
        closeMobileMenu();
    }
});

/* Reset the drawer once the viewport grows back to desktop width */
var _peMenuResizeTimer = null;
window.addEventListener('resize', function () {
    if (_peMenuResizeTimer) {
        clearTimeout(_peMenuResizeTimer);
    }
    _peMenuResizeTimer = setTimeout(function () {
        if (window.innerWidth > 768) {
            closeMobileMenu();
        }
    }, 150);
});

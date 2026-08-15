document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navright = document.getElementById('navright');
    const container = document.querySelector('.container');

    let ignoreScroll = false;
    let isScrubbing = false;
    let scrubStartY = 0;
    const scrubDistance = 300;
    const openTop = 60;
    const closedTop = -1000;

    let currentTop = openTop;   // what's actually rendered
    let targetTop = openTop;    // where we want to be
    let rafId = null;

    function animate() {
        currentTop += (targetTop - currentTop) * 0.15;

        if (Math.abs(targetTop - currentTop) < 0.5) {
            currentTop = targetTop;
        }

        navright.style.top = currentTop + 'px';

        if (currentTop !== targetTop) {
            rafId = requestAnimationFrame(animate);
        } else {
            rafId = null;
            if (currentTop === closedTop) {
                hamburger.classList.remove('active');
                navright.classList.remove('active');
                container.classList.remove('menu-open');
                navright.style.top = '';
                isScrubbing = false;
            }
        }
    }

    function startAnimating() {
        if (!rafId) rafId = requestAnimationFrame(animate);
    }

    hamburger.addEventListener('click', () => {
        if (rafId) cancelAnimationFrame(rafId);
        navright.style.top = '';
        navright.style.transition = ''; // restore CSS-driven transition
        currentTop = openTop;
        targetTop = openTop;
        isScrubbing = false; // <-- the fix: always clear scrub state on manual toggle

        hamburger.classList.toggle('active');
        navright.classList.toggle('active');
        container.classList.toggle('menu-open');

        ignoreScroll = true;
        setTimeout(() => {
            ignoreScroll = false;
        }, 350);
    });

    window.addEventListener('scroll', () => {
        if (ignoreScroll) return;

        if (navright.classList.contains('active')) {
            if (!isScrubbing) {
                isScrubbing = true;
                scrubStartY = window.scrollY;
                navright.style.transition = 'none';
                currentTop = openTop;
            }

            const scrolled = Math.abs(window.scrollY - scrubStartY);
            const progress = Math.min(scrolled / scrubDistance, 1);
            targetTop = openTop + (closedTop - openTop) * progress;

            startAnimating();
        }
    });
});
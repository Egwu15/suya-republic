(function () {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ready = () => {
        document.documentElement.classList.add('suya-admin-ready');
        document.body.classList.add('suya-admin');

        const items = document.querySelectorAll('[data-suya-reveal], .fi-wi-widget, .fi-ta-ctn, .fi-section:not(.animate-pulse), .fi-simple-main');
        items.forEach((item, index) => {
            item.style.setProperty('--suya-delay', `${Math.min(index * 55, 360)}ms`);
            item.classList.add('suya-reveal');
        });

        if (reduceMotion) {
            items.forEach((item) => item.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
        );

        items.forEach((item) => observer.observe(item));
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', ready);
    } else {
        ready();
    }

    document.addEventListener('livewire:navigated', ready);
})();

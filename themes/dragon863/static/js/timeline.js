// Keep native details behaviour for reduced motion and browsers without Web Animations.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

document.querySelectorAll('.experience-timeline details').forEach(card => {
    const summary = card.querySelector('summary');
    const image = summary.querySelector('img');
    const copy = summary.querySelector('.milestone-copy');
    const body = card.querySelector('.milestone-body');
    let animations = [];

    summary.addEventListener('click', event => {
        if (reducedMotion.matches || !card.animate || event.defaultPrevented) return;
        event.preventDefault();

        // Start at the visible frame, even when a second click reverses the motion.
        const height = card.getBoundingClientRect().height;
        const from = image.getBoundingClientRect();
        const radius = parseFloat(getComputedStyle(image).borderRadius);
        animations.forEach(animation => animation.cancel());
        card.open = !card.open;

        const target = card.getBoundingClientRect().height;
        const to = image.getBoundingClientRect();
        const timing = { duration: 260, easing: 'ease-in-out' };
        animations = [
            card.animate({ height: [height + 'px', target + 'px'] }, timing),
            copy.animate({ opacity: [0, 0, 1] }, timing)
        ];
        if (card.open) animations.push(body.animate({ opacity: [0, 1] }, timing));

        // Compensate for the initial scale so the corner radius stays continuous.
        if (image.naturalWidth && from.width && to.width) {
            const scale = from.width / to.width;
            const x = from.left - to.left + (from.width - to.width) / 2;
            const y = from.top - to.top + (from.height - to.height) / 2;
            animations.push(image.animate({
                borderRadius: [radius / scale + 'px', getComputedStyle(image).borderRadius],
                transform: [`translate(${x}px, ${y}px) scale(${scale})`, 'none']
            }, timing));
        }
    });
});

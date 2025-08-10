document.addEventListener("DOMContentLoaded", () => {
    const ease = "power4.inOut";

    document.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const href = link.getAttribute("href");

            if (href && !href.startsWith("#") && href !== window.location.pathname) {
                animationTransition().then(() => {
                    window.location.href = href;
                });
            }
        });
    });

    gsap.set(".block", { visibillity: "visible", scaleY: 1 });

    revealTransition().then(() => {
        gsap.set(".block", { visibillity: "hidden" });
    });

    function revealTransition() {
        return new Promise((resolve) => {
            gsap.to(".block", {
                scaleY: 0,
                duration: 1,
                stagger: {
                    each: 0.1,
                    from: "start",
                    grid: [2, 5],
                    axis: "x",
                },
                ease: ease,
                onComplete: resolve,
            });
        });
    }

    function animationTransition() {
        return new Promise((resolve) => {
            gsap.to(".block", { visibillity: "visible", scaleY: 0 });

            gsap.to(".block", {
                scaleY: 1,
                duration: 1,
                stagger: {
                    each: 0.1,
                    from: "start",
                    grid: [2, 5],
                    axis: "x",
                },
                ease: ease,
                onComplete: resolve,
            });
        });
    }
});

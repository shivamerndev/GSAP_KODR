window.addEventListener("mousemove", (e) => {
    gsap.to(".inner", {
        x: e.clientX,
        y: e.clientY,
        transform: "translate(-50%, -50%)",
        ease: "power2.out",
        stagger: 0.1,
    })
})

document.querySelectorAll(".image").forEach(img => {
    img.addEventListener("mouseenter", () => {
        gsap.to(img, {
            flexGrow: 2,
        })
    })
    img.addEventListener("mouseleave", () => {
        gsap.to(img, {
            flexGrow: 1,
        })
    })
})
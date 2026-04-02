// gsap.from(".box",{
//     duration:2,
//     x:1000,
//     ease:"bounce",
// })

// gsap.to(".box",{
//     borderRadius:"50%",
//     delay:1,
//     duration:1,
//     y:400,
//     delay:2,
//     ease:"bounce"
// })

gsap.fromTo(".box", {
    backgroundColor: "red",
    x: 0,
}, {
    background: "blue",
    borderRadius: "50%",
    delay: 1,
    x: 1200,
    duration: 3,
    ease: "bounce",
})


gsap.from("nav h1", {
    delay: .1,
    duration: 1,
    y: -200,
    ease: "bounce.out",
    stagger: 0.2
})
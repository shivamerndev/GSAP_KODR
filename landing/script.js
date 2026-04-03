const locomotiveScroll = new LocomotiveScroll();
const counter = document.querySelector("#loader p");
let count = 0;

const interval = setInterval(() => {
    count += 1;
    counter.textContent = `${count}%`;
    if (count >= 100) {
        clearInterval(interval);
        master.play();
    }
}, 20);

const AnimateLoader = () => {
    return gsap.to("#loader", {
        yPercent: 100,
        duration: 0.3
    });
};

const AnimateContent = () => {
    return gsap.to("#content", {
        yPercent: 0,
        duration: 0.3
    });
};

const master = gsap.timeline({ paused: true })

master.add(AnimateLoader())



gsap.to("figure", {
    width: "100%",
    scrollTrigger: {
        trigger: "section",
        start: "top 50%",
        end: "top 1%",
        scrub: 3,
    },
})

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: "#content2",
        start: "top 30%",
        end: "top 1%",
        scrub: true,
        markers: true,
    },
})

tl.from("h1", {
    y: 100,
    opacity: 0,
}).from("p", {
    y: 100,
    opacity: 0,
})


const tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: "#pin",
        start: "top 0%",
        end: "top -300%",
        scrub: true,
        pin: true,
        // pinSpacing: false,
        markers: true,
    },
})

tl2.to("#pin figure", {
    x:"-300%"
})
"play none none none"
"restart none none none"  // for again play the animation from start wihtout scrub
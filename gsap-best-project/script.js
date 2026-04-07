const loaderCount = document.querySelector(".loader-count");
const loaderFill = document.querySelector(".loader-fill");
const loader = document.querySelector("#loader");
const header = document.querySelector(".site-header");
const heroReveals = gsap.utils.toArray(".reveal-up");
const heroVisualItems = gsap.utils.toArray(".hero-visual > *");

let count = 0;

gsap.set([header, heroReveals, heroVisualItems], {
  autoAlpha: 0,
});

const introTimeline = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

introTimeline
  .to(loader, {
    yPercent: -100,
    duration: 0.9,
    ease: "power4.inOut",
  })
  .fromTo(
    header,
    { y: -32, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, duration: 0.7 },
    "-=0.25"
  )
  .fromTo(
    heroReveals,
    { y: 54, autoAlpha: 0 },
    { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.85 },
    "-=0.45"
  )
  .fromTo(
    heroVisualItems,
    { y: 40, autoAlpha: 0, scale: 0.96 },
    { y: 0, autoAlpha: 1, scale: 1, stagger: 0.08, duration: 0.75 },
    "-=0.65"
  )
  .set(loader, { display: "none" });

const counterInterval = setInterval(() => {
  count += 1;
  loaderCount.textContent = `${count}%`;
  loaderFill.style.width = `${count}%`;

  if (count >= 100) {
    clearInterval(counterInterval);
    introTimeline.play();
  }
}, 18);

if (typeof ScrollTrigger !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion) {
    gsap.utils.toArray(".reveal-on-scroll").forEach((element) => {
      gsap.fromTo(
        element,
        { y: 60, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
          },
        }
      );
    });

    gsap.utils.toArray(".gallery-card").forEach((card) => {
      const image = card.querySelector("img");

      gsap.to(image, {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: card,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    gsap.to(".orb-one", {
      y: -24,
      x: 16,
      duration: 3.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".orb-two", {
      y: 22,
      x: -18,
      duration: 4.4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    const media = gsap.matchMedia();

    media.add("(min-width: 821px)", () => {
      const pinWrap = document.querySelector(".pin-wrap");
      const pinTrack = document.querySelector(".pin-track");

      const getDistance = () => Math.max(0, pinTrack.scrollWidth - pinWrap.clientWidth);

      gsap.to(pinTrack, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: pinWrap,
          start: "top top",
          end: () => `+=${getDistance() + window.innerHeight * 0.35}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });
  } else {
    gsap.set(".reveal-on-scroll", { autoAlpha: 1, y: 0 });
  }
}

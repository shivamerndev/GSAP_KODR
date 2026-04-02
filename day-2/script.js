// const tl = gsap.timeline()

// tl.to(".box1", {
//     x: 1000,
//     duration: 1,
//     ease: "bounce",
// }, "a").to(".box2", {
//     x: 1000,
//     duration: 1,
//     ease: "bounce"
// },"<=2").to(".box3", {
//     x: 1000,
//     duration: 1,
//     ease: "bounce"
// }, "a").to(".box4", {
//     x: 1000,
//     duration: 1,
//     ease: "bounce",
// })



let play = document.querySelector(".play")
let pause = document.querySelector(".pause")
let reverse = document.querySelector(".reverse")
let restart = document.querySelector(".restart")
let seek = document.querySelector(".seek")
let seekbyLabel = document.querySelector(".seekByLabel")
let speed = document.querySelector(".speed")
let slow = document.querySelector(".slow")


const tl = gsap.timeline({ paused: true })

tl.to(".box1", {
    y: 470,
    ease: "bounce",
    duration: 1
}).to(".box2", {
    y: 470,
    ease: "bounce",
    duration: 1
}).to(".box3", {
    y: 470,
    ease: "bounce",
    duration: 1
}, "label").to(".box4", {
    y: 470,
    ease: "bounce",
    duration: 1
})


play.addEventListener("click", () => {
    tl.play()
})

pause.addEventListener("click", () => {
    tl.pause()
})

reverse.addEventListener("click", () => {
    tl.reverse()
})

restart.addEventListener("click", () => {
    tl.restart()
})

seek.addEventListener("click", () => {
    tl.seek(0.3)
})

seekbyLabel.addEventListener("click", () => {
    tl.seek("label")
})

speed.addEventListener("click", () => {
    tl.timeScale(2)
})

slow.addEventListener("click",()=>{
    tl.timeScale(0.5)
})
// ヘッダー表示
window.addEventListener("load", () => {
  document.querySelector(".header").classList.add("show")
})

// スクロールフェード
const fades = document.querySelectorAll(".fade")

window.addEventListener("scroll", () => {
  fades.forEach((el) => {
    const pos = el.getBoundingClientRect().top
    if (pos < window.innerHeight - 100) {
      el.classList.add("active")
    }
  })
})

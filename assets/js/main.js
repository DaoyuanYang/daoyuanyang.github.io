// 移动端导航 + 下拉（零依赖）
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  // 触屏：点击展开项目下拉
  var dd = document.querySelector(".dropdown > a");
  if (dd && window.matchMedia("(hover: none)").matches) {
    dd.addEventListener("click", function (e) {
      e.preventDefault();
      dd.parentElement.classList.toggle("open");
    });
  }
})();

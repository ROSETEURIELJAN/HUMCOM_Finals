// Bayan Park Hub: basic interactions

// 1. Mobile menu toggle
var btn = document.querySelector(".menu-btn");
var list = document.getElementById("site-nav");
if (btn && list) {
  btn.addEventListener("click", function () {
    var open = list.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
}

// 2. Dropdown groups: only one open at a time, Escape closes
var groups = document.querySelectorAll(".menu-group");
groups.forEach(function (g) {
  g.addEventListener("toggle", function () {
    if (g.open) {
      groups.forEach(function (o) { if (o !== g) o.open = false; });
    }
  });
});
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    groups.forEach(function (g) {
      if (g.open) { g.open = false; g.querySelector("summary").focus(); }
    });
  }
});
document.addEventListener("click", function (e) {
  groups.forEach(function (g) { if (!g.contains(e.target)) g.open = false; });
});

// 3. Text size control (A- / A+), remembered between pages
var size = 100;
try { size = parseInt(localStorage.getItem("textSize"), 10) || 100; } catch (err) {}
function applySize() {
  document.documentElement.style.fontSize = size + "%";
  try { localStorage.setItem("textSize", size); } catch (err) {}
}
applySize();
var smaller = document.getElementById("text-smaller");
var larger = document.getElementById("text-larger");
if (smaller) smaller.addEventListener("click", function () { size = Math.max(85, size - 10); applySize(); });
if (larger) larger.addEventListener("click", function () { size = Math.min(160, size + 10); applySize(); });

// 4. Simple form validation (keyboard and screen reader friendly)
function setupForm(formId, fields, okId, okMsg) {
  var form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var valid = true;
    fields.forEach(function (f) {
      var input = document.getElementById(f.id);
      var err = document.getElementById(f.err);
      if (input.value.trim() === "") {
        err.textContent = f.msg;
        input.setAttribute("aria-invalid", "true");
        if (valid) input.focus();
        valid = false;
      } else {
        err.textContent = "";
        input.removeAttribute("aria-invalid");
      }
    });
    if (valid) {
      document.getElementById(okId).textContent = okMsg;
      form.reset();
    }
  });
}
setupForm("report-form",
  [{id: "name", err: "name-err", msg: "Enter your name."},
   {id: "details", err: "details-err", msg: "Describe the issue."}],
  "form-ok", "Report received. Thank you.");
setupForm("volunteer-form",
  [{id: "v-name", err: "v-name-err", msg: "Enter your name."}],
  "v-ok", "You are signed up. Thank you.");

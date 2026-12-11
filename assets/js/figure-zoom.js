// Click-to-enlarge for figures. Without JavaScript, each figure link simply
// opens the full-size image file, so nothing breaks.
(function () {
  if (typeof HTMLDialogElement !== "function") return;
  var dialog = document.createElement("dialog");
  dialog.className = "zoom";
  dialog.setAttribute("aria-label", "Enlarged figure");
  dialog.innerHTML =
    '<div class="zoom-bar"><button type="button">Close ✕</button></div>' +
    '<div class="zoom-body"><img alt=""></div>';
  document.body.appendChild(dialog);
  var img = dialog.querySelector("img");
  var lastLink = null;

  dialog.querySelector("button").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener("close", function () { if (lastLink) lastLink.focus(); });

  document.querySelectorAll("figure a.frame").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var inner = link.querySelector("img");
      img.src = link.getAttribute("href");
      img.alt = inner ? inner.alt : "";
      img.className = link.closest("figure").classList.contains("portrait") ? "portrait" : "";
      lastLink = link;
      dialog.showModal();
    });
  });
})();

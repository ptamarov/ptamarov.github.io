/* Tap-to-open margin notes for narrow screens. Puts a small button before
   each .marginnote / .sidenote; fstyle2.css shows the button, and hides the
   closed notes, only when there is no room for the margin.

   A post using it adds <script src="../notes.js"></script> before </body>.
   Without JavaScript every note is shown in the text. */
document.querySelectorAll(".marginnote, .sidenote").forEach(function (note, i) {
  if (note.classList.contains("inline")) return;   // always in the text
  if (!note.id) note.id = "note-" + (i + 1);

  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "note-toggle";
  btn.setAttribute("aria-label", "Show note");
  btn.setAttribute("aria-controls", note.id);
  btn.setAttribute("aria-expanded", "false");
  note.classList.add("toggled");

  // punctuation after the note goes before the button, as with a footnote
  // mark; otherwise it would start a new line below the open note
  var next = note.nextSibling;
  var punct = next && next.nodeType === 3 && next.data.match(/^[.,:;]/);
  if (punct) {
    next.data = next.data.slice(1);
    note.parentNode.insertBefore(document.createTextNode(punct[0]), note);
  }
  note.parentNode.insertBefore(btn, note);

  btn.addEventListener("click", function () {
    var open = note.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
    // MathJax 2 can mis-measure math that was hidden when it was typeset
    if (open && window.MathJax && MathJax.Hub &&
        note.querySelector("script[type^='math/']")) {
      MathJax.Hub.Queue(["Rerender", MathJax.Hub, note]);
    }
  });
});

/* Shared helpers for the Nuova Italia sample pages. No build step, no dependencies. */
(function () {
  var css = document.createElement("style");
  css.textContent =
    ".chip{font:inherit;font-size:15px;font-weight:600;cursor:pointer;min-height:46px;border-radius:999px;border:1px solid #CFC3B2;background:#FFFFFF;color:#1F1A17;padding:0 20px}" +
    ".chip:hover{border-color:#7A1F2B}" +
    ".chip.on{background:#7A1F2B;border-color:#7A1F2B;color:#FFFFFF}" +
    ".chip.sq{border-radius:10px;min-width:52px;padding:0 12px}" +
    ".chip:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible,button:focus-visible{outline:3px solid #C9A227;outline-offset:2px}";
  document.head.appendChild(css);
})();

var NI = {
  /* Render a row of toggle buttons into a slot and keep one selected. */
  chips: function (slotId, values, current, onPick, opts) {
    opts = opts || {};
    var slot = document.getElementById(slotId);
    function draw() {
      slot.innerHTML = "";
      values.forEach(function (v) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "chip" + (opts.square ? " sq" : "") + (v === current ? " on" : "");
        if (opts.role === "tab") {
          b.setAttribute("role", "tab");
          b.setAttribute("aria-selected", v === current ? "true" : "false");
        } else {
          b.setAttribute("aria-pressed", v === current ? "true" : "false");
        }
        b.textContent = opts.label ? opts.label(v) : v;
        b.addEventListener("click", function () {
          current = v;
          draw();
          onPick(v);
        });
        slot.appendChild(b);
      });
    }
    draw();
  },
  setText: function (name, value) {
    document.querySelectorAll('[data-v="' + name + '"]').forEach(function (el) { el.textContent = value; });
  },
  prettyDate: function (iso, fallback) {
    if (!iso) return fallback;
    var p = iso.split("-");
    var d = new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
    return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  },
  firstName: function (full) {
    return (full || "").trim().split(" ")[0] || "friend";
  },
  /* Wire a form: show a confirmation panel on submit. Nothing is sent anywhere. */
  form: function (onDone) {
    var form = document.getElementById("theForm");
    var wrap = document.getElementById("formWrap");
    var done = document.getElementById("doneWrap");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      onDone(form);
      wrap.hidden = true;
      done.hidden = false;
      done.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    document.getElementById("resetBtn").addEventListener("click", function () {
      done.hidden = true;
      wrap.hidden = false;
    });
  },
  field: function (key) {
    var el = document.querySelector('[data-set="' + key + '"]');
    return el ? el.value : "";
  }
};

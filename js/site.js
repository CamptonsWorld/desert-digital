{
  const $ = (i) => document.getElementById(i);
  const needs = [
    ["ai_training", "🧠 AI training"],
    ["advice", "💬 Advice"],
    ["scaling", "📈 Monthly scaling"],
    ["kickstart", "🚀 Business Kickstart"],
    ["phone_help", "📱 Phone help"],
    ["pc_help", "💻 Computer help"],
    ["repair", "🛠️ Repair"],
    ["first_look", "👋 Free first look"],
    ["news", "📬 Just send me news"],
  ];
  $("needs").innerHTML = needs
    .map(
      ([v, t]) =>
        `<label class="chip"><input type="checkbox" name="need" id="need-${v}" value="${v}"><span>${t}</span></label>`,
    )
    .join("");
  const code = {
    "Free first look": "first_look",
    "Team AI training": "ai_training",
    "Advice hour": "advice",
    "Monthly scaling plan": "scaling",
    "Business Kickstart": "kickstart",
    "HelloFix phone help": "phone_help",
    "Remote computer help": "pc_help",
    Repairs: "repair",
    "Just send me news": "news",
  };
  const picked = (n) => [...document.querySelectorAll(`[name="${n}"]:checked`)].map((e) => e.value);
  const sync = () => {
    const n = picked("need"),
      only = n.length === 1 && n[0] === "news";
    document.querySelectorAll("#form .q").forEach((e) => (e.hidden = only));
    $("size").hidden = $("bizw").hidden = !only && picked("who")[0] === "personal";
    if (only) $("bizw").hidden = true;
    $("send").textContent = only ? "Sign me up" : "Send my request";
  };
  const need = (n) => {
    const e = $("need-" + code[n]);
    if (!e.checked) e.click();
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-need]");
    if (a) {
      showForm();
      need(a.dataset.need);
    }
  });
  $("form").addEventListener("change", (e) => {
    if (e.target.name === "need" && e.target.checked) {
      if (e.target.value === "news") {
        picked("need").filter((v) => v !== "news").length || ($("f-news").checked = true);
      } else $("need-news").checked = false;
    }
    if (e.target.value === "phone_help" && e.target.checked && !picked("who").length)
      $("who-personal").checked = true;
    $("err").textContent = "";
    sync();
  });
  let problem = null;

  const fixes = {
    "Battery dies fast": [
      "If the phone is very hot or the back is bulging, stop using it and don't charge it. Take it to a repair shop.",
      "Open Settings, then Battery. Find the app using the most power.",
      "Update that app. If you don't need it, delete it.",
      "Turn the screen brightness down, and set the screen to lock after 30 seconds.",
    ],
    "Storage is full": [
      "Find what's taking space. iPhone: Settings, General, iPhone Storage. Android: Settings, Storage.",
      "Delete apps you no longer use.",
      "Delete long videos you don't need. Check that anything you want to keep is saved somewhere else first.",
      "Empty the trash in your photos app. On iPhone, it's the Recently Deleted album.",
    ],
    "It's slow": [
      "Turn the phone off, wait 30 seconds, and turn it back on.",
      'Check for an update. iPhone: Settings, General, Software Update. Android: Settings, then search for "update".',
      "Check your storage. A nearly full phone runs slowly.",
      "Think back to when it started. Delete any app you added around then.",
    ],
    "No signal": [
      "Turn airplane mode on, wait 10 seconds, and turn it off.",
      "Turn the phone off and back on.",
      "Go outside or to another room and check again.",
      "Using Wi-Fi, look up your phone company's outage page, and check that your bill is paid.",
    ],
    "Cracked or wet": [
      "If it's wet, unplug it and turn it off. Don't charge it.",
      "Wipe it dry and leave it somewhere with moving air for a full day. Don't use rice or a hair dryer.",
      "If the glass is cracked, cover it with clear tape so it doesn't cut you.",
      "If it still turns on and is dry, back up your photos now, before a repair.",
    ],
    "Scam or hacked": [
      "Stop replying. Hang up, and don't send money, gift cards or codes.",
      "If you paid or shared bank details, call your bank using the number on the back of your card.",
      "If you shared a password, change it from a different device. Change it anywhere else you used it too.",
      "Report it at ReportFraud.ftc.gov.",
    ],
  };
  const fi = {
    "Battery dies fast": "🔋",
    "Storage is full": "🗂️",
    "It's slow": "🐢",
    "No signal": "📶",
    "Cracked or wet": "💧",
    "Scam or hacked": "🚨",
  };
  let cur = null,
    at = 0;
  const draw = (focus) => {
    const s = $("scr");
    if (!cur)
      s.innerHTML =
        '<h3>What\'s wrong?</h3><div class="tiles">' +
        Object.keys(fixes)
          .map((k) => `<button data-fix="${k}"><span aria-hidden="true">${fi[k]}</span> ${k}</button>`)
          .join("") +
        "</div>";
    else {
      const st = fixes[cur],
        end = at >= st.length,
        scam = cur === "Scam or hacked";
      s.innerHTML = `<button class="back" data-go="home">All problems</button><h3 tabindex="-1">${at < 0 ? "Glad that worked 🎉" : end ? (scam ? "You've done the urgent part" : "Still not fixed?") : cur}</h3><div class="step">${at < 0 ? "Come back any time something else goes wrong." : end ? "A person can help you from here. A session is up to 30 minutes, and we tell you the price first." : `<div class="prog"><i style="width:${((at + 1) / st.length) * 100}%"></i></div><div class="pic" aria-hidden="true">${fi[cur]}</div><small>Step ${at + 1} of ${st.length}</small>${st[at]}`}</div><div class="acts">${at < 0 ? '<button class="main" data-go="home">Done</button>' : end ? '<button class="main" data-go="person">Ask for a person</button><button data-go="back">Go back a step</button>' : `<button class="main" data-go="next">${at === st.length - 1 ? "I did that" : "Next step"}</button>${scam ? "" : '<button data-go="fixed">That fixed it</button>'}${at ? '<button data-go="back">Go back a step</button>' : ""}`}</div>`;
    }
    s.scrollTop = 0;
    if (focus) s.querySelector(cur ? "h3" : "button").focus({ preventScroll: true });
  };
  $("scr").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.fix) {
      cur = b.dataset.fix;
      at = 0;
    } else if (b.dataset.go === "home") cur = null;
    else if (b.dataset.go === "next") at++;
    else if (b.dataset.go === "back") at--;
    else if (b.dataset.go === "fixed") at = -1;
    else {
      toForm();
      return;
    }
    draw(true);
  });
  draw();

  function showForm() {
    $("form").hidden = false;
    $("out").hidden = true;
  }
  const toForm = () => {
    showForm();
    need("HelloFix phone help");
    if (cur) {
      problem = cur;
      if (!$("f-msg").value) {
        $("f-msg").value =
          "My phone problem: " +
          cur +
          "." +
          (at >= fixes[cur].length ? " I tried the steps in the guide." : "");
        $("f-msg").dispatchEvent(new Event("input", { bubbles: true }));
      }
    }
    $("ask").scrollIntoView();
    $("f-name").focus({ preventScroll: true });
  };
  $("t-fix").onclick = () => {
    cur = null;
    draw(true);
  };
  $("try").onclick = () => {
    cur = null;
    draw();
    $("scr").scrollIntoView({ block: "center" });
    $("scr").querySelector("button").focus({ preventScroll: true });
  };
  $("t-person").onclick = $("person2").onclick = toForm;
  const sort = (r) => {
    const has = (v) => r.needs.includes(v);
    r.lane = ["phone_help", "pc_help", "repair"].some(has) ? "support" : has("news") ? "news" : "business";
    let s = 0;
    if (r.timing === "this_week") s += 3;
    if (r.timing === "this_month") s += 2;
    if (has("scaling") || has("ai_training") || has("kickstart")) s += 2;
    if (["2-10", "11-50", "51+"].includes(r.team_size)) s += 1;
    if (r.phone) s += 1;
    if (r.phone_problem === "Scam or hacked") s += 4;
    r.priority = r.lane === "news" ? "none" : s >= 5 ? "high" : s >= 2 ? "medium" : "low";
    r.status = r.lane === "news" ? "subscriber" : "new";
    return r;
  };
  $("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = (i) => $(i).value.trim(),
      n = picked("need"),
      only = n.length === 1 && n[0] === "news";
    if (!n.length) {
      $("err").textContent = "Pick at least one thing we can help with.";
      $("needs").querySelector("input").focus();
      return;
    }
    if (!only && !v("f-name")) {
      $("err").textContent = "Please add your name.";
      $("f-name").focus();
      return;
    }
    const who = only ? null : picked("who")[0] || null,
      biz = who !== "personal";
    const r = sort({
      created_at: new Date().toISOString(),
      source: "website",
      needs: n,
      customer_type: who,
      name: only ? null : v("f-name"),
      business: only || !biz ? null : v("f-biz") || null,
      email: v("f-mail"),
      phone: only ? null : v("f-tel") || null,
      team_size: only || !biz ? null : picked("size")[0] || null,
      timing: only ? null : picked("when")[0] || null,
      message: only ? null : v("f-msg") || null,
      phone_problem: n.includes("phone_help") ? problem : null,
      news_opt_in: only || $("f-news").checked,
    });
    $("rec").textContent = "";
    for (const [k, x] of Object.entries(r)) {
      if (x === null) continue;
      const a = document.createElement("dt"),
        b = document.createElement("dd");
      a.textContent = k;
      b.textContent = Array.isArray(x) ? x.join(", ") : x === true ? "yes" : x === false ? "no" : x;
      $("rec").append(a, b);
    }
    $("form").hidden = true;
    $("out").hidden = false;
    $("out").focus();
  });
  $("edit").onclick = () => {
    showForm();
    $("needs").querySelector("input").focus();
  };
  sync();
  setTimeout(sync, 300);
}

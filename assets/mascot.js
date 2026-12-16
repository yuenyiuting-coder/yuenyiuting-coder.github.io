/* Ding, the site mascot. One file for the whole site.
   Every page loads it with <script src=".../assets/mascot.js"></script>.
   Games call:
     Mascot.answer(ok, streak)   after every question
     Mascot.timeLow()            when one minute is left
     Mascot.end(accuracy)        on the end screen
   Everything else (greeting, tapping Ding) is automatic.
   To rename the mascot or change its lines, edit NAME and LINES below. */
(function () {
  var NAME = "Ding";

  var LINES = {
    greetStart: ["Hi, I'm " + NAME + "! Type your name and let's go.", "Ready? Ding ding, here we go!", "Hello! I'm " + NAME + ". Your 10 minutes start when you press Start."],
    greetPick: ["Hi, I'm " + NAME + "! Pick a card to start.", "Ding ding! Which one shall we do?", "Hello! Tap a card. I'll be here."],
    greetPlain: ["Hi, I'm " + NAME + "!", "Ding! Welcome back."],
    right1: ["Ding! Correct.", "Nice one!", "That's the one.", "Spot on!"],
    right2: ["Two in a row! Ding ding.", "Double ding!"],
    right3: ["Three in a row. You're on a roll!", "Hat trick! Keep ringing."],
    right5: ["Five in a row! Unstoppable.", "The bell won't stop ringing for you."],
    right8: ["Eight in a row. Someone stop this student!", "Ding ding ding! Legendary."],
    right12: ["Twelve in a row. Are you a dictionary?", "I am out of bells. Keep going!"],
    wrong1: ["Almost! Read the rule below.", "Not quite. Mistakes are how the brain learns.", "Close! The next one is yours."],
    wrong2: ["Two in a row. Breathe, then open the rules under the question.", "Tricky one. Tap me if you want the rules."],
    wrong3: ["Three misses. No panic: open the rules under the question.", "Let's slow down. The next question is easier."],
    wrong5: ["Still stuck? Tap me and I'll open the rules.", "You are not failing, you are collecting data. One more try."],
    timeLow: ["One minute left! Go go go.", "The bell is about to ring!", "Last minute. Finish strong!"],
    endHigh: ["Legend! Ding ding ding!", "Outstanding. Take a bow!"],
    endGood: ["Sharp work today!", "Nice! That is a solid score."],
    endMid: ["Steady climb. Play again to beat it!", "Good effort. One more round?"],
    endLow: ["Fresh start! Every expert was once a beginner.", "Rough round, but you finished. That counts."],
    tapRules: ["Rules open. Take a look!", "Here are the rules. No rush."],
    tapIdle: ["Need a hint? I am a bell, not a magician.", "You are doing great. Keep going!", "Ding ding! Still here.", "Tip: read the question twice."]
  };

  var CSS = [
    "#ding{position:fixed;right:10px;bottom:10px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;font-family:inherit}",
    "#ding.lift{bottom:150px}",
    "#ding .ding-bubble{position:relative;background:#fff;color:#1a1d33;border:2px solid #1b2433;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.35;max-width:210px;text-align:left;box-shadow:0 6px 18px rgba(0,0,0,.28);opacity:0;transform:translateY(6px) scale(.96);transition:opacity .2s,transform .2s}",
    "#ding .ding-bubble.on{opacity:1;transform:none}",
    "#ding .ding-bubble:after{content:'';position:absolute;right:24px;bottom:-9px;width:12px;height:12px;background:#fff;border-right:2px solid #1b2433;border-bottom:2px solid #1b2433;transform:rotate(45deg)}",
    "#ding .ding-body{pointer-events:auto;width:58px;height:auto;background:none;border:0;padding:0;margin:0;cursor:pointer;animation:ding-bob 3.4s ease-in-out infinite}",
    "#ding .ding-body svg{display:block;width:100%;height:auto;overflow:visible}",
    "#ding .face,#ding .arms-up,#ding .sparkles{display:none}",
    "#ding.m-idle .f-idle,#ding.m-happy .f-happy,#ding.m-cheer .f-cheer,#ding.m-comfort .f-comfort,#ding.m-alert .f-alert{display:inline}",
    "#ding.m-cheer .arms-up{display:inline}",
    "#ding.m-cheer .arms-rest{display:none}",
    "#ding.m-cheer .sparkles{display:inline}",
    "#ding.m-idle .ding-body{animation:ding-bob 3.4s ease-in-out infinite}",
    "#ding.m-happy .ding-body{animation:ding-hop .5s ease-in-out 2}",
    "#ding.m-cheer .ding-body{animation:ding-hop .45s ease-in-out 3}",
    "#ding.m-comfort .ding-body{animation:ding-wobble .7s ease-in-out 1}",
    "#ding.m-alert .ding-body{animation:ding-wobble .5s ease-in-out 2}",
    "#ding .eye{transform-box:fill-box;transform-origin:center;animation:ding-blink 4.2s infinite}",
    "#ding .star{transform-box:fill-box;transform-origin:center;animation:ding-pop .5s ease-out both}",
    "#ding .star.s2{animation-delay:.12s}#ding .star.s3{animation-delay:.24s}",
    "@keyframes ding-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}",
    "@keyframes ding-hop{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-14px) scale(1.06)}70%{transform:translateY(0) scale(.97)}}",
    "@keyframes ding-wobble{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}",
    "@keyframes ding-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.12)}}",
    "@keyframes ding-pop{0%{transform:scale(0) rotate(0)}60%{transform:scale(1.25) rotate(25deg)}100%{transform:scale(1) rotate(0)}}",
    "@app{padding-bottom:124px!important}",
    ".wrap{padding-bottom:132px!important}",
    ".overlay{padding-bottom:132px!important}",
    "@media (max-width:640px){#btn-next,#bNext{width:calc(100% - 76px)}}",
    "@media (prefers-reduced-motion:reduce){#ding .ding-body,#ding .eye,#ding .star{animation:none!important}}"
  ].join("");

  var SVG = [
    '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + NAME + ', the bell mascot">',
    '<g fill="none" stroke="#1b2433" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">',
    '<g class="sparkles">',
    '<path class="star s1" d="M12 26 L15 34 L23 34 L16 39 L19 47 L12 42 L5 47 L8 39 L1 34 L9 34 Z" fill="#f5b942"/>',
    '<path class="star s2" d="M108 20 L111 28 L119 28 L112 33 L115 41 L108 36 L101 41 L104 33 L97 28 L105 28 Z" fill="#7c5cf0"/>',
    '<path class="star s3" d="M60 0 L62 6 L68 6 L63 10 L65 16 L60 12 L55 16 L57 10 L52 6 L58 6 Z" fill="#f5b942"/>',
    '</g>',
    '<path d="M48 114 L46 130"/><path d="M72 114 L74 130"/>',
    '<ellipse cx="42" cy="133" rx="9" ry="5" fill="#1b2433"/>',
    '<ellipse cx="78" cy="133" rx="9" ry="5" fill="#1b2433"/>',
    '<g class="arms-rest">',
    '<path d="M30 74 C20 74 14 68 12 58"/><circle cx="12" cy="54" r="5" fill="#f5b942"/>',
    '<path d="M90 74 C100 74 106 68 108 58"/><circle cx="108" cy="54" r="5" fill="#f5b942"/>',
    '</g>',
    '<g class="arms-up">',
    '<path d="M30 72 C20 62 16 48 16 36"/><circle cx="16" cy="32" r="5" fill="#f5b942"/>',
    '<path d="M90 72 C100 62 104 48 104 36"/><circle cx="104" cy="32" r="5" fill="#f5b942"/>',
    '</g>',
    '<circle cx="60" cy="8" r="6" fill="#e0a52e"/>',
    '<path d="M60 10 C38 10 28 36 28 60 C28 82 22 92 12 102 L108 102 C98 92 92 82 92 60 C92 36 82 10 60 10 Z" fill="#f5b942"/>',
    '<path d="M42 30 C36 40 34 52 34 64" stroke="#fff3c4" stroke-width="5"/>',
    '<path d="M8 102 L112 102 C112 111 106 116 98 116 L22 116 C14 116 8 111 8 102 Z" fill="#e0a52e"/>',
    '<circle cx="60" cy="122" r="8" fill="#c98a1a"/>',
    '<g class="face f-idle">',
    '<circle class="eye" cx="46" cy="58" r="6" fill="#1b2433" stroke="none"/>',
    '<circle class="eye" cx="74" cy="58" r="6" fill="#1b2433" stroke="none"/>',
    '<path d="M50 74 C56 82 64 82 70 74"/>',
    '</g>',
    '<g class="face f-happy">',
    '<path d="M39 62 C43 52 51 52 55 62"/><path d="M65 62 C69 52 77 52 81 62"/>',
    '<path d="M46 72 C54 86 66 86 74 72"/>',
    '<circle cx="36" cy="70" r="5" fill="#f7a6a0" stroke="none"/><circle cx="84" cy="70" r="5" fill="#f7a6a0" stroke="none"/>',
    '</g>',
    '<g class="face f-cheer">',
    '<path d="M39 62 C43 52 51 52 55 62"/><path d="M65 62 C69 52 77 52 81 62"/>',
    '<path d="M47 70 C52 90 68 90 73 70 Z" fill="#a3271f"/>',
    '<circle cx="36" cy="70" r="5" fill="#f7a6a0" stroke="none"/><circle cx="84" cy="70" r="5" fill="#f7a6a0" stroke="none"/>',
    '</g>',
    '<g class="face f-comfort">',
    '<path d="M38 50 L52 46"/><path d="M82 50 L68 46"/>',
    '<circle class="eye" cx="46" cy="60" r="5" fill="#1b2433" stroke="none"/>',
    '<circle class="eye" cx="74" cy="60" r="5" fill="#1b2433" stroke="none"/>',
    '<path d="M52 78 C56 75 64 75 68 78"/>',
    '<path d="M92 34 C96 42 96 46 92 48 C88 46 88 42 92 34 Z" fill="#8fd0f5" stroke="none"/>',
    '</g>',
    '<g class="face f-alert">',
    '<circle class="eye" cx="46" cy="58" r="8" fill="#ffffff"/><circle cx="46" cy="58" r="4" fill="#1b2433" stroke="none"/>',
    '<circle class="eye" cx="74" cy="58" r="8" fill="#ffffff"/><circle cx="74" cy="58" r="4" fill="#1b2433" stroke="none"/>',
    '<ellipse cx="60" cy="78" rx="5" ry="6" fill="#a3271f"/>',
    '</g>',
    '</g>',
    '</svg>'
  ].join("");

  var root = null, bubble = null, timer = null, wrongRun = 0, asked = 0;

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function setMood(mood) {
    if (!root) return;
    root.className = root.className.replace(/\bm-[a-z]+\b/g, "").replace(/\s+/g, " ").trim();
    root.classList.add("m-" + mood);
  }

  function say(text, mood, ms) {
    if (!root) return;
    bubble.textContent = text;
    bubble.classList.add("on");
    setMood(mood || "idle");
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      bubble.classList.remove("on");
      setMood("idle");
    }, ms || 2800);
  }

  function visible(el) { return !!el && el.getClientRects().length > 0; }

  function openRules() {
    var boxes = document.querySelectorAll("details");
    for (var i = 0; i < boxes.length; i++) {
      var d = boxes[i];
      if (visible(d)) {
        d.open = true;
        if (d.scrollIntoView) d.scrollIntoView({ block: "nearest" });
        return true;
      }
    }
    var ids = ["bWords", "bHelp", "bHelp2"];
    for (var j = 0; j < ids.length; j++) {
      var b = document.getElementById(ids[j]);
      if (visible(b)) { b.click(); return true; }
    }
    var all = document.querySelectorAll("button");
    for (var k = 0; k < all.length; k++) {
      var t = (all[k].textContent || "").toLowerCase();
      if (/close/.test(t)) continue;
      if (/(show the word list|show the rules|grammar help|word list|rules)/.test(t) && visible(all[k])) {
        all[k].click();
        return true;
      }
    }
    return false;
  }

  function syncLift() {
    if (!root) return;
    var cam = document.getElementById("cam");
    var covering = document.querySelector(".overlay.show");
    var show = !!cam && !covering && cam.getClientRects().length > 0;
    if (show) root.classList.add("lift"); else root.classList.remove("lift");
  }

  function build() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    root = document.createElement("div");
    root.id = "ding";
    root.className = "m-idle";
    bubble = document.createElement("div");
    bubble.className = "ding-bubble";
    bubble.setAttribute("role", "status");
    bubble.setAttribute("aria-live", "polite");
    var body = document.createElement("button");
    body.className = "ding-body";
    body.type = "button";
    body.setAttribute("aria-label", NAME + " the mascot. Tap for a tip.");
    body.innerHTML = SVG;
    body.addEventListener("click", function () {
      if (openRules()) { say(pick(LINES.tapRules), "happy", 2600); return; }
      say(pick(LINES.tapIdle), "idle", 2600);
    });
    root.appendChild(bubble);
    root.appendChild(body);
    document.body.appendChild(root);
    syncLift();
    setInterval(syncLift, 500);
  }

  function greet() {
    var line;
    if (document.getElementById("btn-start") || document.getElementById("bStart")) line = pick(LINES.greetStart);
    else if (document.querySelector("a.card")) line = pick(LINES.greetPick);
    else line = pick(LINES.greetPlain);
    say(line, "happy", 3600);
  }

  window.Mascot = {
    name: NAME,
    say: say,
    greet: greet,
    answer: function (ok, streak) {
      asked++;
      if (ok) {
        wrongRun = 0;
        var s = streak || 1;
        var pool = s >= 12 ? LINES.right12 : (s >= 8 ? LINES.right8 : (s >= 5 ? LINES.right5 : (s >= 3 ? LINES.right3 : (s === 2 ? LINES.right2 : LINES.right1))));
        say(pick(pool), s >= 3 ? "cheer" : "happy", s >= 3 ? 3000 : 2400);
      } else {
        wrongRun++;
        var w = wrongRun >= 5 ? LINES.wrong5 : (wrongRun === 3 ? LINES.wrong3 : (wrongRun === 2 ? LINES.wrong2 : LINES.wrong1));
        say(pick(w), "comfort", wrongRun >= 2 ? 3600 : 2800);
      }
    },
    timeLow: function () { say(pick(LINES.timeLow), "alert", 3200); },
    end: function (acc) {
      var a = typeof acc === "number" ? acc : 0;
      var pool = a >= 85 ? LINES.endHigh : (a >= 70 ? LINES.endGood : (a >= 50 ? LINES.endMid : LINES.endLow));
      say(pick(pool), a >= 70 ? "cheer" : "happy", 6000);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { build(); setTimeout(greet, 700); });
  } else {
    build(); setTimeout(greet, 700);
  }
})();

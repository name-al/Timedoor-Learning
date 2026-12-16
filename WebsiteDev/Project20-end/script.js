const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
if (window.AOS) AOS.init();

const menuItems = [
  ["box", "rounded-8"],
  ["box1", "rounded-8"],
  ["box2", "rounded-8"],
  ["box3", "rounded-8"],
  ["home", "rounded-circle"],
];

menuItems.forEach(([id, shape]) => {
  const el = document.getElementById(id);
  if (!el) return;
  const hoverClasses = ["opacity-100", shape, "bg-danger"];
  el.style.transition = "all 0.35s ease";
  el.addEventListener("mouseenter", () => el.classList.add(...hoverClasses));
  el.addEventListener("mouseleave", () => el.classList.remove(...hoverClasses));
});

const nav = document.getElementById("nav");
const kontak = document.getElementById("kontak");
const kontak1 = document.getElementById("kontak1");
const kontak2 = document.getElementById("kontak2");
const kontak3 = document.getElementById("kontak3");
let timeout;

if (nav) {
  nav.style.transition = "all 0.5s ease";

  nav.addEventListener("mouseenter", () => {
    clearTimeout(timeout);
    nav.classList.add(
      "shadow-xl",
      "bg-opacity-100",
      "opacity-100",
      "disable-translate",
    );
  });

  nav.addEventListener("mouseleave", () => {
    nav.classList.remove("shadow-xl", "bg-opacity-100", "opacity-100");
    timeout = setTimeout(() => {
      nav.classList.remove("disable-translate");
    }, 2500);
  });
}
const kelas = ["shadow-xl", "shadow-danger", "opacity-100", "bg-danger",];
document.querySelectorAll(".kontak").forEach((oi) => {
  oi.style.transition = "all 0.3s ease";

  oi.addEventListener("mouseenter", () => {
    clearTimeout(timeout);
    oi.classList.add(...kelas);
  });

  oi.addEventListener("mouseleave", () => {
    oi.classList.remove(...kelas);
  });
});

 /* Game ular */
      (function () {
        var N = 20;
        var gameEl = document.getElementById("game");
        var canvas = document.getElementById("sg-canvas");
        var ctx = canvas.getContext("2d");
        var scoreEl = document.getElementById("sg-score");
        var bestEl = document.getElementById("sg-best");
        var overlay = document.getElementById("sg-overlay");
        var ovTitle = document.getElementById("sg-ovTitle");
        var ovText = document.getElementById("sg-ovText");
        var ovBtn = document.getElementById("sg-ovBtn");
        var pauseBtn = document.getElementById("sg-pause");
        var levelSel = document.getElementById("sg-level");
        var wrapChk = document.getElementById("sg-wrap");

        var DIRS = {
          up: { x: 0, y: -1 },
          down: { x: 0, y: 1 },
          left: { x: -1, y: 0 },
          right: { x: 1, y: 0 },
        };
        var size = 480,
          cell = 24,
          dpr = 1;
        var snake,
          dir,
          queue,
          food,
          score,
          best = 0;
        var state = "ready",
          timer = null,
          tickCount = 0,
          visible = true;

        try {
          best = parseInt(localStorage.getItem("game-ular-best"), 10) || 0;
        } catch (e) {}
        bestEl.textContent = best;

        function resize() {
          var rect = canvas.getBoundingClientRect();
          size = Math.max(200, Math.floor(rect.width));
          dpr = window.devicePixelRatio || 1;
          canvas.width = size * dpr;
          canvas.height = size * dpr;
          cell = size / N;
          draw();
        }

        function reset() {
          var mid = Math.floor(N / 2);
          snake = [
            { x: mid, y: mid },
            { x: mid - 1, y: mid },
            { x: mid - 2, y: mid },
          ];
          dir = DIRS.right;
          queue = [];
          score = 0;
          scoreEl.textContent = 0;
          placeFood();
        }

        function placeFood() {
          var free = [];
          for (var x = 0; x < N; x++)
            for (var y = 0; y < N; y++) {
              if (
                !snake.some(function (s) {
                  return s.x === x && s.y === y;
                })
              )
                free.push({ x: x, y: y });
            }
          food = free.length
            ? free[Math.floor(Math.random() * free.length)]
            : null;
        }

        function delay() {
          var base = parseInt(levelSel.value, 10);
          return Math.max(45, base - Math.floor(score / 5) * 4);
        }

        function schedule() {
          clearTimeout(timer);
          timer = setTimeout(step, delay());
        }

        function focusOverlay() {
          if (visible) ovBtn.focus({ preventScroll: true });
        }

        function showOverlay(title, text, btn) {
          ovTitle.textContent = title;
          ovText.textContent = text;
          ovBtn.textContent = btn;
          overlay.hidden = false;
          focusOverlay();
        }

        function start() {
          reset();
          state = "running";
          overlay.hidden = true;
          pauseBtn.textContent = "Pause";
          schedule();
          draw();
        }

        function togglePause() {
          if (state === "running") {
            state = "paused";
            clearTimeout(timer);
            pauseBtn.textContent = "Lanjut";
            showOverlay(
              "Pause",
              "Tekan spasi atau tombol Lanjut untuk melanjutkan.",
              "Lanjut",
            );
          } else if (state === "paused") {
            state = "running";
            overlay.hidden = true;
            pauseBtn.textContent = "Pause";
            schedule();
          }
        }

        function gameOver() {
          state = "over";
          clearTimeout(timer);
          if (score > best) {
            best = score;
            bestEl.textContent = best;
            try {
              localStorage.setItem("game-ular-best", String(best));
            } catch (e) {}
          }
          showOverlay(
            "Game Over",
            "Score " + score + ". Best score " + best + ".",
            "Main lagi",
          );
          draw();
        }

        function step() {
          if (state !== "running") return;
          if (queue.length) dir = queue.shift();
          var head = snake[0];
          var nx = head.x + dir.x,
            ny = head.y + dir.y;

          if (wrapChk.checked) {
            nx = (nx + N) % N;
            ny = (ny + N) % N;
          } else if (nx < 0 || ny < 0 || nx >= N || ny >= N) {
            return gameOver();
          }

          var eating = food && nx === food.x && ny === food.y;
          var body = eating ? snake : snake.slice(0, -1);
          if (
            body.some(function (s) {
              return s.x === nx && s.y === ny;
            })
          )
            return gameOver();

          snake.unshift({ x: nx, y: ny });
          if (eating) {
            score++;
            scoreEl.textContent = score;
            placeFood();
            if (!food) {
              draw();
              return gameOver();
            }
          } else {
            snake.pop();
          }
          tickCount++;
          draw();
          schedule();
        }

        function turn(name) {
          var d = DIRS[name];
          var last = queue.length ? queue[queue.length - 1] : dir;
          if (d.x === -last.x && d.y === -last.y) return;
          if (d.x === last.x && d.y === last.y) return;
          if (queue.length < 2) queue.push(d);
        }

        function rr(x, y, w, h, r) {
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.arcTo(x + w, y, x + w, y + h, r);
          ctx.arcTo(x + w, y + h, x, y + h, r);
          ctx.arcTo(x, y + h, x, y, r);
          ctx.arcTo(x, y, x + w, y, r);
          ctx.closePath();
        }

        function mix(a, b, t) {
          return [
            Math.round(a[0] + (b[0] - a[0]) * t),
            Math.round(a[1] + (b[1] - a[1]) * t),
            Math.round(a[2] + (b[2] - a[2]) * t),
          ];
        }

        function draw() {
          if (!snake) reset();
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, size, size);

          for (var x = 0; x < N; x++)
            for (var y = 0; y < N; y++) {
              ctx.fillStyle = (x + y) % 2 ? "#0a0a0a" : "#121212";
              ctx.fillRect(x * cell, y * cell, cell + 0.5, cell + 0.5);
            }

          if (food) {
            var pulse = 1 + Math.sin(tickCount / 2) * 0.06;
            ctx.fillStyle = "#ffd166";
            ctx.beginPath();
            ctx.arc(
              (food.x + 0.5) * cell,
              (food.y + 0.5) * cell,
              cell * 0.33 * pulse,
              0,
              Math.PI * 2,
            );
            ctx.fill();
            ctx.fillStyle = "rgba(255,255,255,0.45)";
            ctx.beginPath();
            ctx.arc(
              (food.x + 0.4) * cell,
              (food.y + 0.4) * cell,
              cell * 0.08,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          }

          var c1 = [255, 77, 94],
            c2 = [120, 20, 34];
          var pad = cell * 0.08;
          for (var i = snake.length - 1; i >= 0; i--) {
            var s = snake[i];
            var t = snake.length > 1 ? i / (snake.length - 1) : 0;
            var col = mix(c1, c2, t);
            ctx.fillStyle = "rgb(" + col[0] + "," + col[1] + "," + col[2] + ")";
            rr(
              s.x * cell + pad,
              s.y * cell + pad,
              cell - pad * 2,
              cell - pad * 2,
              cell * 0.28,
            );
            ctx.fill();
          }

          var h = snake[0];
          var cx = (h.x + 0.5) * cell,
            cy = (h.y + 0.5) * cell;
          var px = -dir.y,
            py = dir.x;
          ctx.fillStyle = "#fff";
          [-1, 1].forEach(function (side) {
            ctx.beginPath();
            ctx.arc(
              cx + dir.x * cell * 0.16 + px * side * cell * 0.17,
              cy + dir.y * cell * 0.16 + py * side * cell * 0.17,
              cell * 0.07,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          });
        }

        var KEYMAP = {
          ArrowUp: "up",
          ArrowDown: "down",
          ArrowLeft: "left",
          ArrowRight: "right",
          w: "up",
          s: "down",
          a: "left",
          d: "right",
          W: "up",
          S: "down",
          A: "left",
          D: "right",
        };
        document.addEventListener("keydown", function (e) {
          var name = KEYMAP[e.key];
          if (name) {
            // arah hanya dipakai saat game berjalan, sisanya tetap scroll normal
            if (state === "running") {
              e.preventDefault();
              turn(name);
            }
            return;
          }
          var tag = e.target && e.target.tagName;
          if (
            tag === "BUTTON" ||
            tag === "SELECT" ||
            tag === "INPUT" ||
            tag === "A"
          )
            return;
          if (e.key === " " && state === "running") {
            e.preventDefault();
            togglePause();
          }
        });

        var tx = 0,
          ty = 0,
          touching = false;
        canvas.addEventListener(
          "touchstart",
          function (e) {
            var t = e.changedTouches[0];
            tx = t.clientX;
            ty = t.clientY;
            touching = true;
          },
          { passive: true },
        );
        canvas.addEventListener(
          "touchend",
          function (e) {
            if (!touching) return;
            touching = false;
            var t = e.changedTouches[0];
            var dx = t.clientX - tx,
              dy = t.clientY - ty;
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return;
            if (state === "running") {
              turn(
                Math.abs(dx) > Math.abs(dy)
                  ? dx > 0
                    ? "right"
                    : "left"
                  : dy > 0
                    ? "down"
                    : "up",
              );
            }
          },
          { passive: true },
        );

        document.querySelectorAll(".sg-dpad button").forEach(function (b) {
          b.addEventListener("click", function () {
            if (state === "running") turn(b.dataset.dir);
          });
        });

        ovBtn.addEventListener("click", function () {
          if (state === "paused") togglePause();
          else start();
        });
        pauseBtn.addEventListener("click", function () {
          if (state === "ready" || state === "over") start();
          else togglePause();
        });
        document.getElementById("sg-restart").addEventListener("click", start);
        levelSel.addEventListener("change", function () {
          levelSel.blur();
        });

        // jeda otomatis saat tab ditinggalkan atau game keluar dari layar
        document.addEventListener("visibilitychange", function () {
          if (document.hidden && state === "running") togglePause();
        });
        if ("IntersectionObserver" in window) {
          new IntersectionObserver(
            function (entries) {
              visible = entries[0].isIntersecting;
              if (!visible && state === "running") togglePause();
            },
            { threshold: 0.1 },
          ).observe(gameEl);
        }
        window.addEventListener("resize", resize);

        reset();
        resize();
})();
      
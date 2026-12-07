document.addEventListener("DOMContentLoaded", () => {
  initJankenGame();
  initZooGame();
});

function initJankenGame() {
  const container = document.getElementById("janken-play-box");
  if (!container) return;

  const hands = ["✊", "✌", "✋"];
  const themes = ["【勝って！】", "【負けて！】", "【あいこ！】"];

  let timerId = null;
  let timeLeft = 30;
  let score = 0;
  let isPlaying = false;
  let currentThemeIndex = 0;
  let currentPcHand = 0;

  function renderUI() {
    container.innerHTML = `
      <div class="mini-game-panel">
        <div class="mini-game-status-bar">
          <span>残り時間: <strong id="jk-time">${timeLeft}</strong>秒</span>
          <span>勝利回数: <strong id="jk-score">${score}</strong>回</span>
        </div>
        <div id="jk-stage" class="jk-stage">
          <p class="jk-prompt">${isPlaying ? themes[currentThemeIndex] : "30秒以内に何回勝てるかな？（5秒カウント後スタート）"}</p>
          <div id="jk-enemy" class="jk-enemy">${isPlaying ? hands[currentPcHand] : "❔"}</div>
          <p id="jk-message" class="jk-message">「スタート」を押すと始まります</p>
        </div>
        <div class="jk-controls">
          <button type="button" id="jk-start-btn" class="mini-btn mini-btn-primary">${isPlaying ? "プレイ中..." : "スタート"}</button>
          <div class="jk-hand-btns">
            <button type="button" class="jk-hand-btn" data-hand="0" ${!isPlaying ? "disabled" : ""}>✊ (0)</button>
            <button type="button" class="jk-hand-btn" data-hand="1" ${!isPlaying ? "disabled" : ""}>✌ (1)</button>
            <button type="button" class="jk-hand-btn" data-hand="2" ${!isPlaying ? "disabled" : ""}>✋ (2)</button>
          </div>
        </div>
      </div>
    `;

    const startBtn = document.getElementById("jk-start-btn");
    startBtn.addEventListener("click", startCountdown);

    container.querySelectorAll(".jk-hand-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (!isPlaying) return;
        judgeHand(Number(btn.dataset.hand));
      });
    });
  }

  function startCountdown() {
    if (isPlaying) return;
    clearInterval(timerId);
    score = 0;
    timeLeft = 30;
    document.getElementById("jk-score").textContent = score;
    document.getElementById("jk-time").textContent = timeLeft;

    let count = 5;
    const msgEl = document.getElementById("jk-message");
    const startBtn = document.getElementById("jk-start-btn");
    startBtn.disabled = true;

    msgEl.textContent = `${count}秒後に開始します...`;
    const countInterval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        msgEl.textContent = `${count}秒後に開始します...`;
      } else {
        clearInterval(countInterval);
        beginGame();
      }
    }, 1000);
  }

  function beginGame() {
    isPlaying = true;
    nextRound();
    updateButtons();

    timerId = setInterval(() => {
      timeLeft -= 1;
      const timeEl = document.getElementById("jk-time");
      if (timeEl) timeEl.textContent = timeLeft;

      if (timeLeft <= 0) {
        endGame();
      }
    }, 1000);
  }

  function nextRound() {
    currentThemeIndex = Math.floor(Math.random() * 3);
    currentPcHand = Math.floor(Math.random() * 3);
    const promptEl = document.querySelector(".jk-prompt");
    const enemyEl = document.getElementById("jk-enemy");
    if (promptEl) promptEl.textContent = themes[currentThemeIndex];
    if (enemyEl) enemyEl.textContent = hands[currentPcHand];
  }

  function judgeHand(userHand) {
    let won = false;
    let line = "";

    if (currentThemeIndex === 0) {
      won =
        (userHand === 0 && currentPcHand === 1) ||
        (userHand === 1 && currentPcHand === 2) ||
        (userHand === 2 && currentPcHand === 0);
      line = won ? "う〜ん！いい手だっ！！！" : "おっとぉ？";
    } else if (currentThemeIndex === 1) {
      won =
        (userHand === 0 && currentPcHand === 2) ||
        (userHand === 1 && currentPcHand === 0) ||
        (userHand === 2 && currentPcHand === 1);
      line = won ? "まぁだまだいけるよおおおおおおおおおおおお！？" : "そんな手も素敵ぃっ！！";
    } else {
      won = userHand === currentPcHand;
      line = won ? "いいよ2ぉ！もっとだ！！！" : "。。。";
    }

    const msgEl = document.getElementById("jk-message");
    if (won) {
      score += 1;
      document.getElementById("jk-score").textContent = score;
      msgEl.textContent = `${line}（勝利！）`;
    } else {
      msgEl.textContent = `${line}（負け）`;
    }

    nextRound();
  }

  function endGame() {
    clearInterval(timerId);
    isPlaying = false;
    updateButtons();
    const msgEl = document.getElementById("jk-message");
    const extra = score > 30 ? " ／ ほんとにちゃんとやった？" : "";
    msgEl.textContent = `タイムアップ！勝利回数 ${score} 回！！${extra}`;
  }

  function updateButtons() {
    const startBtn = document.getElementById("jk-start-btn");
    if (startBtn) {
      startBtn.disabled = isPlaying;
      startBtn.textContent = isPlaying ? "プレイ中..." : "もう一回遊ぶ";
    }
    container.querySelectorAll(".jk-hand-btn").forEach((btn) => {
      btn.disabled = !isPlaying;
    });
  }

  renderUI();
}

function initZooGame() {
  const container = document.getElementById("zoo-play-box");
  if (!container) return;

  const speciesConfig = {
    rabbit: { species: "ウサギ", length: 0.3, weight: 20.0, feedWeight: 5.0 },
    penguin: { species: "ペンギン", length: 1.0, weight: 50.0, feedWeight: 5.0 },
    ostrich: { species: "ダチョウ", length: 2.8, weight: 120.0, feedWeight: 0.5 }
  };

  let state = null;

  function renderSetup() {
    container.innerHTML = `
      <div class="mini-game-panel">
        <div class="zoo-form-grid">
          <label>飼育員の名前
            <input type="text" id="zoo-keeper-name" class="mini-input" value="すえりあ">
          </label>
          <label>動物を選ぶ
            <select id="zoo-species" class="mini-input">
              <option value="rabbit">1. ウサギ（難易度：高）</option>
              <option value="penguin" selected>2. ペンギン（難易度：中）</option>
              <option value="ostrich">3. ダチョウ（難易度：低）</option>
            </select>
          </label>
          <label>動物の名前
            <input type="text" id="zoo-animal-name" class="mini-input" value="ぽち">
          </label>
        </div>
        <button type="button" id="zoo-start-btn" class="mini-btn mini-btn-primary">30日間の飼育をスタート</button>
      </div>
    `;

    document.getElementById("zoo-start-btn").addEventListener("click", startZoo);
  }

  function startZoo() {
    const keeperName = (document.getElementById("zoo-keeper-name").value || "飼育員").trim();
    const animalName = (document.getElementById("zoo-animal-name").value || "どうぶつ").trim();
    const key = document.getElementById("zoo-species").value;
    const cfg = speciesConfig[key];

    state = {
      day: 0,
      maxDays: 30,
      keeperName,
      animalName,
      species: cfg.species,
      length: cfg.length,
      weight: Number(cfg.weight.toFixed(1)),
      feedWeight: cfg.feedWeight,
      health: 80,
      happiness: 80,
      sick: false,
      logs: [`飼育員 ${keeperName} が ${animalName}（${cfg.species}）のお世話を開始しました！`]
    };

    stepDay();
  }

  function stepDay() {
    if (!state) return;
    if (state.day >= state.maxDays) {
      renderResult();
      return;
    }

    state.day += 1;
    state.health -= 2;
    state.happiness -= 2;
    state.logs.unshift(`=== Day ${state.day} / ${state.maxDays} ===`);

    if (state.health < 50 && !state.sick) {
      state.sick = true;
      state.logs.unshift(`${state.animalName} は病気になってしまいました！`);
    }

    if (state.health < 0) state.health = 0;
    if (state.happiness < 0) state.happiness = 0;

    renderPlay();
  }

  function doAction(actionType) {
    if (!state) return;
    const a = state;

    if (actionType === "feed") {
      a.weight = Number((a.weight + a.feedWeight).toFixed(1));
      a.health = Math.min(100, a.health + 5);
      a.happiness = Math.min(100, a.happiness + 2);
      a.logs.unshift(`${a.animalName} は餌を食べて元気になった！`);
    } else if (actionType === "play") {
      a.weight = Number((a.weight - 5).toFixed(1));
      a.happiness = Math.min(100, a.happiness + 10);
      a.health = Math.max(0, a.health - 2);
      a.logs.unshift(`${a.animalName} は楽しそうに遊んでいる！`);
    } else if (actionType === "rest") {
      a.health = Math.min(100, a.health + 5);
      a.happiness = Math.max(0, a.happiness - 1);
      a.logs.unshift(`${a.animalName} は休んで体力を回復した！`);
    } else if (actionType === "vet") {
      if (a.sick) {
        a.sick = false;
        a.health = Math.min(100, a.health + 20);
        a.logs.unshift(`${a.animalName} は獣医に治療され、回復した！`);
      } else {
        a.logs.unshift(`${a.animalName} は病気ではないので治療の必要はありません。`);
      }
    }

    stepDay();
  }

  function renderPlay() {
    const a = state;
    container.innerHTML = `
      <div class="mini-game-panel">
        <div class="mini-game-status-bar">
          <span>Day ${a.day} / ${a.maxDays}</span>
          <span>【${escapeText(a.animalName)} (${a.species})】</span>
          <span>体重: <strong>${a.weight}</strong>kg</span>
          <span>健康: <strong>${a.health}</strong> / 幸福: <strong>${a.happiness}</strong></span>
          <span>${a.sick ? "⚠️ 病気" : "✨ 元気"}</span>
        </div>
        <div class="zoo-actions">
          <button type="button" class="mini-btn" data-act="feed">1. 餌を与える</button>
          <button type="button" class="mini-btn" data-act="play">2. 遊ぶ</button>
          <button type="button" class="mini-btn" data-act="rest">3. 休憩</button>
          <button type="button" class="mini-btn" data-act="vet">4. 獣医を呼ぶ</button>
          <button type="button" id="zoo-reset-btn" class="mini-btn mini-btn-sub">やり直す</button>
        </div>
        <div class="mini-log-box">${a.logs.slice(0, 8).map((l) => `<p>${escapeText(l)}</p>`).join("")}</div>
      </div>
    `;

    container.querySelectorAll("[data-act]").forEach((btn) => {
      btn.addEventListener("click", () => doAction(btn.dataset.act));
    });
    document.getElementById("zoo-reset-btn").addEventListener("click", renderSetup);
  }

  function renderResult() {
    const a = state;
    const score = a.health + a.happiness;
    let rankText = "ランク: C - もっと頑張りましょう。";
    if (a.sick) {
      rankText = "ランク: C - もっと頑張りましょう。";
    } else if (score > 160) {
      rankText = "ランク: S - 完璧なお世話でした！";
    } else if (score > 120) {
      rankText = "ランク: A - とても良いお世話！";
    } else if (score > 80) {
      rankText = "ランク: B - 普通のお世話。";
    }

    container.innerHTML = `
      <div class="mini-game-panel">
        <h4>=== 飼育終了！結果発表 ===</h4>
        <p class="zoo-result-rank">${rankText}（合計スコア: ${score} / 健康:${a.health}・幸福:${a.happiness}・体重:${a.weight}kg）</p>
        <div class="mini-log-box">${a.logs.slice(0, 10).map((l) => `<p>${escapeText(l)}</p>`).join("")}</div>
        <button type="button" id="zoo-again-btn" class="mini-btn mini-btn-primary" style="margin-top:12px;">もう一度遊ぶ</button>
      </div>
    `;

    document.getElementById("zoo-again-btn").addEventListener("click", renderSetup);
  }

  function escapeText(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[m]));
  }

  renderSetup();
}
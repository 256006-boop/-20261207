document.addEventListener("DOMContentLoaded", () => {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(targetId, shouldScrollTab = true) {
    let activeButton = null;

    // すべてのボタンとパネルをリセット
    tabButtons.forEach((btn) => {
      const isTarget = btn.dataset.tab === targetId;
      btn.classList.toggle("active", isTarget);
      btn.setAttribute("aria-selected", isTarget);
      if (isTarget) {
        activeButton = btn;
      }
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === targetId);
    });

    // スマホ等で横スクロール可能なタブバーの選択中タブを中央付近へ自動移動
    if (shouldScrollTab && activeButton && typeof activeButton.scrollIntoView === "function") {
      activeButton.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });
    }
  }

  // タブボタンのクリックイベント
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const targetId = button.dataset.tab;
      switchTab(targetId, true);
      // URLのハッシュを更新（履歴を残さず切り替え）
      history.replaceState(null, "", `#${targetId}`);
    });
  });

  // 初期表示時にURLハッシュ（#game, #dev, #skills, #profile など）があれば該当タブを開く
  const initialHash = window.location.hash.replace("#", "");
  if (initialHash && document.getElementById(initialHash)) {
    switchTab(initialHash, true);
  }
});
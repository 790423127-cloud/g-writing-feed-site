(function () {
  const { cards, lessonPacks, templateHref } = window.G_WRITING_FEED;
  const categories = ["全部", ...Array.from(new Set(cards.map((c) => c.category)))];
  const storeKey = "g-writing-feed-v3";
  const fallbackState = {
    saved: [],
    unclear: [],
    seen: [],
    category: "全部",
    lessonPack: "all",
    mode: "sequential",
    index: 0
  };

  let state;
  try {
    state = { ...fallbackState, ...JSON.parse(localStorage.getItem(storeKey) || "{}") };
  } catch {
    state = { ...fallbackState };
  }

  const $ = (id) => document.getElementById(id);
  const categoryFilter = $("categoryFilter");
  const lessonPackFilter = $("lessonPackFilter");
  const modeFilter = $("modeFilter");
  const toast = $("toast");
  const templateAvailable =
    window.location.protocol === "file:" ||
    /^https?:\/\//.test(templateHref) ||
    templateHref.startsWith("./");
  let toastTimer;

  function saveState() {
    localStorage.setItem(storeKey, JSON.stringify(state));
  }

  function notify(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 1750);
  }

  function setList(array, id, active) {
    const index = array.indexOf(id);
    if (active && index === -1) array.push(id);
    if (!active && index !== -1) array.splice(index, 1);
  }

  function sortPool(pool) {
    return [...pool].sort((a, b) => a.feedOrder - b.feedOrder);
  }

  function currentPool() {
    let pool = cards.slice();

    if (state.lessonPack === "corrections") {
      pool = pool.filter((c) => c.kind === "correction");
    } else if (state.lessonPack === "g-writing") {
      pool = pool.filter((c) => c.category === "G类写作知识点");
    } else if (state.lessonPack === "task2") {
      pool = pool.filter((c) => c.category === "Task 2知识点");
    }

    if (state.category !== "全部") {
      pool = pool.filter((c) => c.category === state.category);
    }

    if (state.mode === "unclear") pool = pool.filter((c) => state.unclear.includes(c.id));
    if (state.mode === "saved") pool = pool.filter((c) => state.saved.includes(c.id));

    return sortPool(pool);
  }

  function resolveCard() {
    const pool = currentPool();
    if (!pool.length) return null;
    state.index = ((state.index % pool.length) + pool.length) % pool.length;
    return pool[state.index];
  }

  function activeModeLabel() {
    const labels = {
      sequential: "连续投喂中",
      random: "随机投喂中",
      unclear: "不懂知识点投喂中",
      saved: "收藏知识点投喂中"
    };
    if (state.lessonPack !== "all") {
      const pack = lessonPacks.find((p) => p.id === state.lessonPack);
      return pack ? `${pack.label} · ${labels[state.mode]}` : labels[state.mode];
    }
    if (state.category !== "全部") return `${state.category}投喂中`;
    return labels[state.mode] || "连续投喂中";
  }

  function renderCard() {
    const card = resolveCard();
    const pool = currentPool();
    const empty = !card;

    $("indexLabel").textContent = empty
      ? "这个投喂池还没有内容"
      : `第 ${state.index + 1} / ${pool.length} 条`;
    $("cardCategory").textContent = empty ? "等待选择" : card.category;
    $("cardTitle").textContent = empty ? "这里暂时没有知识点" : card.title;
    $("cardNote").textContent = empty
      ? "收藏或标记“不懂”后，这里会形成你的专属投喂池。"
      : card.note;
    $("cardRule").textContent = empty
      ? "请切换到“连续投喂”，或先收藏一条内容。"
      : card.rule;
    $("badSentence").textContent = empty ? "—" : card.bad;
    $("goodSentence").textContent = empty ? "—" : card.good;
    $("examplesList").innerHTML = empty
      ? ""
      : card.examples
          .map(
            (e, i) =>
              `<div class="example"><span class="example-num">${i + 1}</span><div class="example-text">${e}</div></div>`
          )
          .join("");
    $("usageTags").innerHTML = empty
      ? ""
      : `<span>适用：</span>${card.tags.map((t) => `<span class="tag">${t}</span>`).join("")}`;

    const meta = $("cardMeta");
    if (meta) {
      meta.innerHTML = empty
        ? ""
        : `<span class="meta-chip">${card.lessonCode}</span><span class="meta-chip">${card.source}</span>${card.kind === "correction" ? '<span class="meta-chip correction">老师改错</span>' : ""}`;
    }

    const templateBtn = $("openTemplate");
    if (templateBtn) {
      const show = templateAvailable && !empty && card.templateScope;
      templateBtn.hidden = !show;
      templateBtn.dataset.scope = show ? card.templateScope : "";
    }

    $("saveBtn").classList.toggle("active", !empty && state.saved.includes(card.id));
    $("saveBtn").textContent = !empty && state.saved.includes(card.id) ? "★" : "☆";
    $("unclearBtn").classList.toggle("active", !empty && state.unclear.includes(card.id));
    $("unclearBtn").textContent = !empty && state.unclear.includes(card.id) ? "!" : "?";
    $("prevBtn").disabled = empty;
    $("nextBtn").disabled = empty;

    if (!empty) setList(state.seen, card.id, true);
    $("activeMode").textContent = activeModeLabel();
    renderStats();
    saveState();
  }

  function renderStats() {
    $("statSeen").textContent = state.seen.length;
    $("statSaved").textContent = state.saved.length;
    $("statUnclear").textContent = state.unclear.length;
    const total = $("statTotal");
    if (total) total.textContent = String(cards.length);
  }

  function buildFilters() {
    categoryFilter.innerHTML = categories
      .map((c) => `<option value="${c}">${c === "全部" ? "全部分类" : c}</option>`)
      .join("");
    categoryFilter.value = state.category;

    lessonPackFilter.innerHTML = lessonPacks
      .map((p) => `<option value="${p.id}">${p.label}</option>`)
      .join("");
    lessonPackFilter.value = state.lessonPack;

    modeFilter.value = state.mode;
  }

  function resetIndex() {
    state.index = 0;
  }

  function buildCollections() {
    const lessonList = $("lessonPackList");
    if (lessonList) {
      lessonList.innerHTML = lessonPacks
        .filter((p) => p.id !== "all")
        .map((pack) => {
          const count =
            pack.id === "corrections"
              ? cards.filter((c) => c.kind === "correction").length
              : pack.id === "g-writing"
                ? cards.filter((c) => c.category === "G类写作知识点").length
                : pack.id === "task2"
                  ? cards.filter((c) => c.category === "Task 2知识点").length
                  : cards.length;
          return `<button class="collection" data-lesson="${pack.id}"><span class="name">${pack.label}</span><span class="count">${count}</span></button>`;
        })
        .join("");
      lessonList.querySelectorAll("[data-lesson]").forEach((button) => {
        button.addEventListener("click", () => {
          state.lessonPack = button.dataset.lesson;
          state.category = "全部";
          state.mode = "sequential";
          resetIndex();
          lessonPackFilter.value = state.lessonPack;
          categoryFilter.value = "全部";
          modeFilter.value = "sequential";
          renderCard();
          notify(`开始课次路线：${button.querySelector(".name").textContent}`);
        });
      });
    }

    const list = $("collectionList");
    list.innerHTML = categories
      .slice(1)
      .map((category) => {
        const count = cards.filter((c) => c.category === category).length;
        return `<button class="collection" data-category="${category}"><span class="name">${category}</span><span class="count">${count}</span></button>`;
      })
      .join("");
    list.querySelectorAll("[data-category]").forEach((button) => {
      button.addEventListener("click", () => {
        state.category = button.dataset.category;
        state.mode = "sequential";
        resetIndex();
        categoryFilter.value = state.category;
        modeFilter.value = state.mode;
        renderCard();
        notify(`开始投喂：${state.category}`);
      });
    });
  }

  function nextCard(direction = 1) {
    const pool = currentPool();
    if (!pool.length) return notify("这个投喂池暂时没有内容。");
    if (state.mode === "random") {
      let next = Math.floor(Math.random() * pool.length);
      if (pool.length > 1 && next === state.index) next = (next + 1) % pool.length;
      state.index = next;
    } else {
      state.index += direction;
    }
    renderCard();
  }

  function showDialog(kind) {
    const dialog = $("savedDialog");
    const isUnclear = kind === "unclear";
    const ids = isUnclear ? state.unclear : state.saved;
    $("dialogTitle").textContent = isUnclear ? "我还不懂的知识点" : "我的收藏";
    $("dialogCopy").textContent = isUnclear
      ? "这些内容会优先进入你的重复投喂池。"
      : "这些是你想要长期保留、考前可以直接背的知识点。";
    const selected = sortPool(cards.filter((c) => ids.includes(c.id)));
    $("savedList").innerHTML = selected.length
      ? selected
          .map(
            (c) =>
              `<div class="saved-item"><div class="saved-meta">${c.lessonCode} · ${c.category}</div><h4>${c.title}</h4><p>${c.examples[0].replace(/<[^>]+>/g, "")}</p></div>`
          )
          .join("")
      : `<div class="empty">这里还是空的。刷到有用内容时，点右上角 ☆ 收藏；不懂就点 ?。</div>`;
    dialog.showModal();
  }

  categoryFilter.addEventListener("change", (e) => {
    state.category = e.target.value;
    resetIndex();
    renderCard();
  });

  lessonPackFilter.addEventListener("change", (e) => {
    state.lessonPack = e.target.value;
    resetIndex();
    renderCard();
  });

  modeFilter.addEventListener("change", (e) => {
    state.mode = e.target.value;
    resetIndex();
    renderCard();
  });

  $("nextBtn").addEventListener("click", () => nextCard(1));
  $("prevBtn").addEventListener("click", () => nextCard(-1));
  $("saveBtn").addEventListener("click", () => {
    const card = resolveCard();
    if (!card) return;
    const isSaved = state.saved.includes(card.id);
    setList(state.saved, card.id, !isSaved);
    renderCard();
    notify(isSaved ? "已取消收藏" : "已加入我的收藏");
  });
  $("unclearBtn").addEventListener("click", () => {
    const card = resolveCard();
    if (!card) return;
    const isUnclear = state.unclear.includes(card.id);
    setList(state.unclear, card.id, !isUnclear);
    renderCard();
    notify(isUnclear ? "已移出“不懂”池" : "已加入重复投喂池");
  });
  $("openSaved").addEventListener("click", () => showDialog("saved"));
  $("closeDialog").addEventListener("click", () => $("savedDialog").close());
  $("replayUnclear").addEventListener("click", () => {
    state.mode = "unclear";
    state.category = "全部";
    state.lessonPack = "all";
    resetIndex();
    categoryFilter.value = "全部";
    lessonPackFilter.value = "all";
    modeFilter.value = "unclear";
    renderCard();
  });
  $("openTemplate")?.addEventListener("click", () => {
    const scope = $("openTemplate").dataset.scope;
    const url = scope ? `${templateHref}?scope=${encodeURIComponent(scope)}` : templateHref;
    window.open(url, "_blank");
  });
  $("openTemplateMain")?.addEventListener("click", () => {
    if (!templateAvailable) return notify("网页版暂不包含桌面作文模版，请在电脑本地打开。");
    window.open(templateHref, "_blank");
  });

  if (!templateAvailable) {
    $("openTemplateMain")?.setAttribute("hidden", "hidden");
  }

  document.addEventListener("keydown", (e) => {
    if ($("savedDialog").open) return;
    if (e.key === "ArrowRight") nextCard(1);
    if (e.key === "ArrowLeft") nextCard(-1);
  });

  buildFilters();
  buildCollections();
  renderCard();
})();

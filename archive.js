const STORAGE_KEY = "akaryu-memory-archive-revealed";

const list = document.querySelector("#memory-list");
const progress = document.querySelector("#progress");
const emptyState = document.querySelector("#empty-state");
const revealButton = document.querySelector("#reveal-button");
const resetButton = document.querySelector("#reset-button");

let storageUnavailable = false;

function readRevealedIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? new Set(saved.filter((id) => typeof id === "string")) : new Set();
  } catch {
    storageUnavailable = true;
    return new Set();
  }
}

const revealedIds = readRevealedIds();

function saveRevealedIds() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...revealedIds]));
  } catch {
    storageUnavailable = true;
  }
}

function render(memories) {
  const revealed = memories.filter((memory) => revealedIds.has(memory.id));
  list.replaceChildren();

  for (const memory of revealed) {
    const item = document.createElement("li");
    item.className = "memory-card";

    const title = document.createElement("h3");
    title.textContent = memory.title;
    item.append(title);

    if (memory.clue) {
      const clue = document.createElement("p");
      clue.className = "memory-clue";
      clue.textContent = `İpucu: ${memory.clue}`;
      item.append(clue);
    }

    const body = document.createElement("p");
    body.className = "memory-body";
    body.textContent = memory.body;
    item.append(body);
    list.append(item);
  }

  const nextMemory = memories.find((memory) => !revealedIds.has(memory.id));
  progress.textContent = memories.length
    ? `${revealed.length} / ${memories.length} kayıt açıldı`
    : "Henüz kayıt eklenmedi";
  if (storageUnavailable) {
    progress.textContent += " · Bu tarayıcı ilerlemeyi saklayamıyor";
  }
  emptyState.hidden = memories.length > 0;
  revealButton.disabled = !nextMemory;
  resetButton.hidden = revealed.length === 0;
  revealButton.textContent = nextMemory
    ? "Sıradaki kaydı aç"
    : memories.length
      ? "Tüm kayıtlar açıldı"
      : "Kayıt bekleniyor";
}

async function loadArchive() {
  try {
    const response = await fetch("./memories.json");
    if (!response.ok) {
      throw new Error(`Arşiv dosyası yüklenemedi (${response.status}).`);
    }

    const memories = await response.json();
    if (
      !Array.isArray(memories) ||
      memories.some(
        (memory) =>
          !memory ||
          typeof memory.id !== "string" ||
          !memory.id.trim() ||
          typeof memory.title !== "string" ||
          !memory.title.trim() ||
          typeof memory.body !== "string" ||
          !memory.body.trim(),
      ) ||
      new Set(memories.map((memory) => memory.id)).size !== memories.length
    ) {
      throw new Error("memories.json kayıt biçimi geçersiz.");
    }

    render(memories);
    revealButton.addEventListener("click", () => {
      const nextMemory = memories.find((memory) => !revealedIds.has(memory.id));
      if (!nextMemory) return;
      revealedIds.add(nextMemory.id);
      saveRevealedIds();
      render(memories);
      list.lastElementChild?.scrollIntoView({ block: "nearest" });
    });
    resetButton.addEventListener("click", () => {
      revealedIds.clear();
      saveRevealedIds();
      render(memories);
      revealButton.focus();
    });
  } catch (error) {
    progress.textContent = "Arşiv yüklenemedi.";
    emptyState.hidden = false;
    emptyState.textContent = `${error.message} Sayfayı bir web sunucusu üzerinden açmayı ve memories.json dosyasını kontrol etmeyi dene.`;
    revealButton.disabled = true;
  }
}

loadArchive();

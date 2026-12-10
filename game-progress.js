(() => {
  const STORAGE_KEY = "fidan-about-world-progress-v1";
  const status = document.querySelector("#progress-status");

  const report = (message) => {
    if (status) {
      status.textContent = message;
    }
    window.dispatchEvent(new CustomEvent("gameprogressstatus", { detail: message }));
  };

  const readAll = () => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        return {};
      }
      const parsed = JSON.parse(stored);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new TypeError("Saved game progress has an invalid format.");
      }
      return parsed;
    } catch (error) {
      report("Saved progress could not be read. You can still play, but progress may not persist.");
      console.error("Unable to read About game progress:", error);
      return null;
    }
  };

  const get = (worldId) => {
    const data = readAll();
    return data ? data[worldId] || {} : {};
  };

  const save = (worldId, update) => {
    const data = readAll();
    if (!data) {
      return false;
    }
    try {
      data[worldId] = { ...(data[worldId] || {}), ...update, savedAt: new Date().toISOString() };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      report("Progress saved on this device.");
      return true;
    } catch (error) {
      report("Progress could not be saved in this browser. Your current play session can continue.");
      console.error("Unable to save About game progress:", error);
      return false;
    }
  };

  window.GameProgress = { get, save };
})();

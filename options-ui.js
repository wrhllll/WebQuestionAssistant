const focusApiSettingsButton = document.getElementById("focus-api-settings");
const settingsDirectoryLinks = [...document.querySelectorAll(".settings-link")];
const settingsSections = settingsDirectoryLinks
  .map((link) => document.getElementById(link.hash.slice(1)))
  .filter(Boolean);

function updateSettingsDirectory() {
  const section = settingsSections.find((item) => item.getBoundingClientRect().bottom > 120) ||
    settingsSections[settingsSections.length - 1];
  if (!section) {
    return;
  }
  settingsDirectoryLinks.forEach((link) => {
    link.setAttribute("aria-current", String(link.hash === `#${section.id}`));
  });
}

focusApiSettingsButton?.addEventListener("click", () => {
  document.getElementById("settings-api").scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
    block: "start"
  });
});

window.addEventListener("scroll", updateSettingsDirectory, { passive: true });
settingsDirectoryLinks.forEach((link) => {
  link.addEventListener("click", () => {
    settingsDirectoryLinks.forEach((item) => {
      item.setAttribute("aria-current", String(item === link));
    });
  });
});
updateSettingsDirectory();

async function applyChoices() {
    const choices = await browser.storage.local.get(DEFAULTS);
    const hidden = Object.keys(DEFAULTS).filter((item) => choices[item]);
    document.documentElement.setAttribute("data-hide-icons", hidden.join(" "));
}

browser.storage.onChanged.addListener(applyChoices);
applyChoices();

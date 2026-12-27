browser.storage.local.get(DEFAULTS).then((choices) => {
    for (const input of document.querySelectorAll("input")) {
        input.checked = choices[input.name];
        input.addEventListener("change", () => {
            browser.storage.local.set({ [input.name]: input.checked });
        });
    }
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
});

document.getElementById("report").addEventListener("click", (event) => {
    event.preventDefault();
    browser.tabs.create({ url: event.currentTarget.href });
    window.close();
});

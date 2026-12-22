browser.storage.local.get(DEFAULTS).then((choices) => {
    for (const input of document.querySelectorAll("input")) {
        input.checked = choices[input.name];
        input.addEventListener("change", () => {
            browser.storage.local.set({ [input.name]: input.checked });
        });
    }
});

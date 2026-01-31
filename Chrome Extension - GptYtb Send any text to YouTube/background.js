chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "searchOnYouTube",
        title: "Search '%s' on YouTube",
        contexts: ["selection"]
    });
});

chrome.contextMenus.onClicked.addListener((info) => {
    if (info.menuItemId === "searchOnYouTube" && info.selectionText) {
        const query = encodeURIComponent(info.selectionText);
        const url = `https://www.youtube.com/results?search_query=${query}`;
        chrome.tabs.create({ url: url });
    }
});

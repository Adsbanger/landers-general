document.addEventListener("DOMContentLoaded", () => {
    function updateLinks() {
        setTimeout(() => {  
            const aTags = document.querySelectorAll('.redirect_btn');
            aTags.forEach(aTag => {
                const domain = getURLParameter('domain');
                if (domain) {
                    aTag.href = `https://${domain}/click`;
                } else {
                    console.error("Domain parameter not found");
                }
            });
        }, 1000); 
    }

    const observer = new MutationObserver(updateLinks);
    observer.observe(document.body, { childList: true, subtree: true });

    updateLinks();
});

function getURLParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

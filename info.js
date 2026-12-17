const INFO = {
    links: [
        { label: "Xplore", icon: "ai ai-ieee", url: "https://doi.org/10.1109/TVCG.2026.3759264" },
        { label: "arXiv", icon: "ai ai-arxiv", url: "#" },
        { label: "Video", icon: "fa-brands fa-youtube", url: "#" },
    ],
    authors: [
        { name: "Ayaka Yasunaga", url: "https://ayaka-yasunaga.github.io/", photo: "figs/yasunaga.jpg", affil: "1" },
        { name: "Hideo Saito", url: "https://hs-keio.github.io/", photo: "figs/saito.jpg", affil: "1" },
        { name: "Dieter Schmalstieg", url: "https://dieterschmalstieg.me/", photo: "figs/schmalstieg.jpg", affil: "2, 3" },
        { name: "Shohei Mori", url: "https://mugichoko445.github.io", photo: "figs/mori.jpg", affil: "2, 1" },
    ],
    affiliations: ["Keio University", "University of Stuttgart", "Graz University of Technology"],
};

(() => {
    const resources = document.getElementById("resources");
    for (const l of INFO.links) {
        const a = document.createElement("a");
        a.className = "bg-gray-800 text-white rounded-full px-3 py-2 hover:opacity-90";
        a.href = l.url;
        a.target = "_blank";
        const i = document.createElement("i");
        i.className = l.icon;
        a.append(i, " " + l.label);
        resources.append(a);
    }

    const authors = document.getElementById("authors");
    for (const p of INFO.authors) {
        const fig = document.createElement("figure");
        fig.className = "flex flex-col group";
        fig.innerHTML = `
            <div class="relative flex flex-col items-center">
                <img class="w-20 h-20 sm:w-28 sm:h-28 rounded-full" alt="">
                <div class="relative pt-2 px-2">
                    <figcaption class="text-center">
                        <div class="text-base sm:text-lg"><a class="text-sky-400 hover:text-sky-400/75" target="_blank"></a><sup class="text-gray-400"></sup></div>
                    </figcaption>
                </div>
            </div>`;
        const img = fig.querySelector("img");
        img.src = p.photo;
        img.alt = p.name + " portrait";
        const a = fig.querySelector("a");
        a.href = p.url;
        a.textContent = p.name;
        fig.querySelector("sup").textContent = p.affil;
        authors.append(fig);
    }

    const aff = document.createElement("div");
    aff.className = "relative flex flex-col items-center col-span-4 pt-1";
    const h2 = document.createElement("h2");
    h2.className = "text-sm text-gray-400";
    INFO.affiliations.forEach((name, idx) => {
        const sup = document.createElement("sup");
        sup.textContent = idx + 1;
        h2.append(sup, name + (idx < INFO.affiliations.length - 1 ? ", " : ""));
    });
    aff.append(h2);
    authors.append(aff);
})();

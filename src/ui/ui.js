function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

export function showPokemon(pokemon) {
    if (!pokemon) return;

    document.getElementById("pokemon-img").src = pokemon.sprite;
    document.getElementById("pokemon-img").alt = pokemon.name;
    document.getElementById("pokemon-name").textContent = capitalize(pokemon.name);
    document.getElementById("pokemon-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

    const typesDiv = document.querySelector(".types");
    typesDiv.innerHTML = "";

    pokemon.types.forEach(t => {
        const span = document.createElement("span");
        span.classList.add("type", t);
        span.textContent = capitalize(t);
        typesDiv.appendChild(span);
    });
    const primaryType = pokemon.types[0];

    const typeColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-" + primaryType)
        .trim();

    document.body.style.background = "linear-gradient(135deg, " + typeColor + " 0%, " + typeColor + "99 50%, " + typeColor + "55 100%)";
    document.body.style.transition = "background 0.5s ease";

    document.getElementById("pokemon-img").onclick = () => showModal(pokemon);
}

export function showModal(pokemon) {
    document.getElementById("modal-name").textContent = capitalize(pokemon.name);
    document.getElementById("modal-img").src = pokemon.sprite;
    document.getElementById("modal-img").alt = pokemon.name;
    document.getElementById("modal-id").textContent = "#" + pokemon.id.toString().padStart(3, "0");

    document.getElementById("modal-height").textContent = (pokemon.height / 10) + " m";
    document.getElementById("modal-weight").textContent = (pokemon.weight / 10) + " kg";
    document.getElementById("modal-abilities").textContent =
        pokemon.abilities.map(a => capitalize(a.replace("-", " "))).join(", ");

    const statsDiv = document.getElementById("modal-stats");
    statsDiv.innerHTML = "<h3>Estadisticas</h3>";

    pokemon.stats.forEach(s => {
        const row = document.createElement("div");
        row.classList.add("stat-row");

        const label = document.createElement("span");
        label.classList.add("stat-label");
        label.textContent = capitalize(s.stat.replace("-", " "));

        const barContainer = document.createElement("div");
        barContainer.classList.add("stat-bar-container");

        const bar = document.createElement("div");
        bar.classList.add("stat-bar");
        const percent = Math.min((s.base / 255) * 100, 100);
        bar.style.width = percent + "%";

        if (s.base < 50) bar.style.background = "#e74c3c";
        else if (s.base < 90) bar.style.background = "#f39c12";
        else bar.style.background = "#2ecc71";

        barContainer.appendChild(bar);

        const value = document.createElement("span");
        value.classList.add("stat-value");
        value.textContent = s.base;

        row.appendChild(label);
        row.appendChild(barContainer);
        row.appendChild(value);
        statsDiv.appendChild(row);
    });

    document.getElementById("pokemon-modal").classList.remove("hidden");
}

export function closeModal() {
    document.getElementById("pokemon-modal").classList.add("hidden");
}
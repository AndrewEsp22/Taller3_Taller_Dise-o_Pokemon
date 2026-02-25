import { fetchPokemon } from "./services/api.js";
import { showPokemon, closeModal } from "./ui/ui.js";

let current = 25;

async function loadPokemon(id) {
    document.querySelector(".card").classList.add("loading");

    const pokemon = await fetchPokemon(id);

    showPokemon(pokemon);

    document.querySelector(".card").classList.remove("loading");
}

loadPokemon(current);

document.querySelector(".next").addEventListener("click", () => {
    current++;          
    loadPokemon(current);
});

document.querySelector(".prev").addEventListener("click", () => {
    if (current > 1) current--;
    loadPokemon(current);
});

document.getElementById("close-modal").addEventListener("click", closeModal);

document.getElementById("pokemon-modal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("pokemon-modal")) {
        closeModal();
    }
});
// recommendationController.js

import { getTopRecommendations } from "../services/recommendationEngine.js";

document.addEventListener("DOMContentLoaded", () => {

    const container = document.getElementById("results-container");
    const sortSelect = document.getElementById("sortSelect");

    if (!container) return;

    const storedPreferences = localStorage.getItem("moviePreferences");
    if (!storedPreferences) return;

    const preferences = JSON.parse(storedPreferences);

    const result = getTopRecommendations(preferences);

    let movies = result.movies;

    renderMovies(movies, result.fallbackUsed);

    // ===============================
    // SORT LOGIC
    // ===============================
    sortSelect.addEventListener("change", () => {

        let sortedMovies = [...movies];

        switch (sortSelect.value) {

            case "imdb":
                sortedMovies.sort((a, b) => b.rating - a.rating);
                break;

            case "duration":
                sortedMovies.sort((a, b) => a.duration - b.duration);
                break;

            case "year":
                sortedMovies.sort((a, b) => b.year - a.year);
                break;

            case "smart":
            default:
                sortedMovies.sort((a, b) => b.totalScore - a.totalScore);
        }

        renderMovies(sortedMovies, result.fallbackUsed);
    });
});


// ===============================
// RENDER FUNCTION
// ===============================
function renderMovies(movies, fallbackUsed) {

    const container = document.getElementById("results-container");
    container.innerHTML = "";

    if (fallbackUsed) {
        const message = document.createElement("div");
        message.className = "fallback-message";
        message.innerText = "No exact match found. Showing closest matches.";
        container.appendChild(message);
    }

    if (!movies || movies.length === 0) {
        container.innerHTML += "<p>No movies match your preferences.</p>";
        return;
    }

    movies.forEach((movie, index) => {

        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
            <div class="movie-title highlight-title">
                #${index + 1} ${movie.title}
            </div>

            <div class="movie-info genre-line">
                Genres: ${movie.genres.join(", ")}
            </div>

            <div class="movie-info">IMDb: ${movie.rating}</div>
            <div class="movie-info">Duration: ${movie.duration} mins</div>
            <div class="movie-info">Language: ${movie.language}</div>
            <div class="movie-info">Year: ${movie.year}</div>

            <div class="score-bar-container">
                <div class="score-bar" style="width:${Math.min(movie.totalScore,100)}%"></div>
            </div>
        `;

        container.appendChild(card);
    });
}
// preferenceController.js

const form = document.getElementById("preferenceForm");

if (form) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const genreCheckboxes = document.querySelectorAll('input[type="checkbox"]:checked');
        const genres = Array.from(genreCheckboxes).map(cb => cb.value);

        const mood = document.getElementById("mood").value;
        const minRating = parseFloat(document.getElementById("rating").value);
        const maxDuration = parseInt(document.getElementById("duration").value);
        const minYear = parseInt(document.getElementById("year").value);
        const language = document.getElementById("language").value;

        const preferences = {
            genres,
            mood,
            minRating,
            maxDuration,
            minYear,
            language
        };

        localStorage.setItem("moviePreferences", JSON.stringify(preferences));

        window.location.href = "recommendations.html";
    });
}
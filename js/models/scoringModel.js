// scoringModel.js

export function calculateScore(movie, preferences) {

    let score = 0;
    let explanation = [];

    // 1️⃣ Genre Priority Logic
const matchedGenres = movie.genres.filter(g =>
    preferences.genres.includes(g)
);

if (matchedGenres.length > 0) {

    // PURE genre match (only one genre & it matches)
    if (movie.genres.length === 1) {
        score += 40; // highest boost
    }

    // Multi-genre but includes selected genre
    else {
        score += 25; // lower boost
    }
}

    // 2️⃣ Mood Match (Weight: 25)
    if (movie.moods.includes(preferences.mood)) {
        score += 25;
        explanation.push("Matches your selected mood");
    }

    // 3️⃣ Rating Score (Weight: 20)
    if (movie.rating >= preferences.minRating) {
        const ratingScore = (movie.rating / 10) * 20;
        score += ratingScore;
        explanation.push("Meets rating preference");
    }

    // 4️⃣ Duration Fit (Weight: 15)
    if (movie.duration <= preferences.maxDuration) {
        score += 15;
        explanation.push("Fits your time constraint");
    } else {
        score -= 5; // small penalty
    }

    // 5️⃣ Language Match (Weight: 10)
    if (movie.language === preferences.language) {
        score += 10;
        explanation.push("Matches preferred language");
    }

    // 6️⃣ Release Year Check (Bonus logic)
    if (movie.year >= preferences.minYear) {
        score += 5;
        explanation.push("Recent release match");
    }

    return {
        totalScore: score,
        explanation: explanation
    };
}
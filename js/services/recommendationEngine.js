// recommendationEngine.js

import movies from "../data/movies.js";
import { calculateScore } from "../models/scoringModel.js";

export function getTopRecommendations(preferences) {

    const selectedGenres = preferences.genres || [];
    const selectedLanguage = preferences.language;

    let fallbackUsed = false;

    // ===============================
    // STEP 1: HARD LANGUAGE FILTER
    // ===============================
    let languageFiltered = movies.filter(movie =>
        movie.language === selectedLanguage
    );

    let finalMovies = [];

    // ===============================
    // CASE 1: ONE GENRE SELECTED
    // ===============================
    if (selectedGenres.length === 1) {

        const genre = selectedGenres[0];

        const pureGenre = languageFiltered.filter(movie =>
            movie.genres.length === 1 &&
            movie.genres.includes(genre)
        );

        const mixedGenre = languageFiltered.filter(movie =>
            movie.genres.length > 1 &&
            movie.genres.includes(genre)
        );

        const scoredPure = scoreAndSort(pureGenre, preferences);
        const scoredMixed = scoreAndSort(mixedGenre, preferences);

        finalMovies = [...scoredPure, ...scoredMixed];
    }

    // ===============================
    // CASE 2: MULTIPLE GENRES SELECTED
    // ===============================
    else if (selectedGenres.length > 1) {

        const exactMatch = languageFiltered.filter(movie =>
            selectedGenres.every(g => movie.genres.includes(g))
        );

        if (exactMatch.length > 0) {

            finalMovies = scoreAndSort(exactMatch, preferences);

        } else {

            fallbackUsed = true;

            const partialMatch = languageFiltered.filter(movie =>
                selectedGenres.some(g => movie.genres.includes(g))
            );

            finalMovies = scoreAndSort(partialMatch, preferences);
        }
    }

    // ===============================
    // CASE 3: NO GENRE SELECTED
    // ===============================
    else {
        finalMovies = scoreAndSort(languageFiltered, preferences);
    }

    return {
        movies: finalMovies,
        fallbackUsed
    };
}


// ==================================
// MULTI-FACTOR SCORING
// ==================================
function scoreAndSort(movieList, preferences) {

    const scored = movieList.map(movie => {
        const result = calculateScore(movie, preferences);
        return {
            ...movie,
            totalScore: result.totalScore
        };
    });

    scored.sort((a, b) => b.totalScore - a.totalScore);

    return scored;
}
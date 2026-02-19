const API_KEY = '257a0524';
const BASE_URL = 'https://www.omdbapi.com/';

// Helper function for fetching
async function fetchMovies(query) {
    try {
        const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${query}`);
        const data = await response.json();
        return data.Search || [];
    } catch (error) {
        console.error('Error fetching movies:', error);
        return [];
    }
}

async function fetchMovieDetails(imdbID) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching details:', error);
        return null;
    }
}

// Render a row of movies
async function renderRow(title, query, containerId) {
    const movies = await fetchMovies(query);
    const container = document.getElementById(containerId);

    if (!container) return; // Guard clause

    container.innerHTML = '';

    if (movies.length === 0) {
        container.innerHTML = '<p>No movies found.</p>';
        return;
    }

    movies.forEach(movie => {
        if (movie.Poster !== 'N/A') {
            const poster = document.createElement('img');
            poster.className = 'poster';
            poster.src = movie.Poster;
            poster.alt = movie.Title;
            poster.dataset.imdbid = movie.imdbID;
            poster.addEventListener('click', () => openModal(movie.imdbID));
            container.appendChild(poster);
        }
    });
}

// Hero Banner Logic (Random featured movie)
async function loadHeroBanner() {
    const movies = await fetchMovies('Avengers'); // Default logical choice for hero
    if (movies && movies.length > 0) {
        const randomMovie = movies[Math.floor(Math.random() * movies.length)];
        const details = await fetchMovieDetails(randomMovie.imdbID);

        document.getElementById('hero-title').innerText = details.Title;
        document.getElementById('hero-desc').innerText = details.Plot;
        document.getElementById('hero-bg').style.backgroundImage = `url(${details.Poster !== 'N/A' ? details.Poster : ''})`;
    }
}

// Modal Logic
async function openModal(imdbID) {
    const modal = document.getElementById('movie-modal');
    const content = document.getElementById('modal-content-body');

    // Show spinner or loading state if needed
    content.innerHTML = '<div class="spinner"></div>';
    modal.classList.add('active');

    const movie = await fetchMovieDetails(imdbID);

    if (movie) {
        content.innerHTML = `
            <div class="modal-info-container" style="display: flex; flex-direction: column; gap: 20px;">
                <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                    <img src="${movie.Poster}" alt="${movie.Title}" class="modal-poster" style="max-height: 400px; border-radius: 8px;">
                    <div style="flex: 1; color: white;">
                        <h2 class="modal-title">${movie.Title}</h2>
                        <div class="modal-meta">
                            <span>${movie.Year}</span>
                            <span>${movie.Rated}</span>
                            <span>${movie.Runtime}</span>
                        </div>
                        <div class="modal-rating">IMDB: ${movie.imdbRating}</div>
                        <p class="modal-plot">${movie.Plot}</p>
                        <p><strong>Genre:</strong> ${movie.Genre}</p>
                        <p><strong>Director:</strong> ${movie.Director}</p>
                        <p><strong>Actors:</strong> ${movie.Actors}</p>
                    </div>
                </div>
            </div>
        `;
    } else {
        content.innerHTML = '<p>Error loading movie details.</p>';
    }
}

function closeModal() {
    const modal = document.getElementById('movie-modal');
    modal.classList.remove('active');
}

// Search Logic
const searchInput = document.getElementById('search-input');
if (searchInput) {
    searchInput.addEventListener('keypress', async (e) => {
        if (e.key === 'Enter') {
            const query = e.target.value;
            if (query) {
                const searchResultsContainer = document.getElementById('search-results');
                searchResultsContainer.innerHTML = '<h2 class="row-title">Search Results</h2><div class="row-posters" id="search-results-row"></div>';
                await renderRow('Search Results', query, 'search-results-row');
                // Scroll to results
                searchResultsContainer.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
}

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the home page
    if (window.location.pathname.endsWith('home.html')) {
        Auth.checkSession(); // Ensure user is logged in

        loadHeroBanner();
        renderRow('Trending', 'marvel', 'trending-row');
        renderRow('Action', 'action', 'action-row');
        renderRow('Comedy', 'comedy', 'comedy-row');
        renderRow('Drama', 'drama', 'drama-row');

        // Logout listener
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                Auth.logout();
            });
        }
    }

    // Modal close listeners
    const closeBtn = document.querySelector('.close-modal');
    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    window.addEventListener('click', (e) => {
        const modal = document.getElementById('movie-modal');
        if (e.target === modal) {
            closeModal();
        }
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
});

// ==========================================================
// Level 3 - Task 5: API Integration JavaScript
// Cognifyz Front-End Development Internship Program
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {
    // DOM Elements
    const postsGrid = document.getElementById("posts-grid");
    const loadingSpinner = document.getElementById("loading-spinner");
    const errorBox = document.getElementById("error-box");
    const errorMessage = document.getElementById("error-message");
    const searchInput = document.getElementById("search-input");
    const limitSelect = document.getElementById("limit-select");
    const btnFetch = document.getElementById("btn-fetch");
    const btnRetry = document.getElementById("btn-retry");
    const resultsCount = document.getElementById("results-count");

    let allPosts = [];

    // Fallback data in case the device is offline during demonstration
    const fallbackPosts = [
        {
            id: 1,
            userId: 1,
            title: "sunt aut facere repellat provident occaecati excepturi optio",
            body: "quia et suscipit suscipit recusandae consequuntur expedita et cum reprehenderit molestiae ut ut quas totam nostrum rerum est autem sunt rem eveniet architecto"
        },
        {
            id: 2,
            userId: 1,
            title: "qui est esse dolores excepturi velit architecto",
            body: "est rerum tempore vitae sequi sint nihil reprehenderit dolor beatae ea dolores neque fugiat blanditiis voluptate porro vel nihil molestiae ut reiciendis"
        },
        {
            id: 3,
            userId: 2,
            title: "ea molestias quasi exercitationem repellat qui ipsa sit aut",
            body: "et iusto sed quo iure voluptatem occaecati omnis eligendi aut ad voluptatem doloribus vel accusantium quis pariatur molestiae porro eius odio et labore et velit aut"
        },
        {
            id: 4,
            userId: 2,
            title: "eum et est occaecati reiciendis dolores neque",
            body: "ullam et saepe reiciendis voluptatem adipisci sit amet autem assumenda provident rerum culpa quis hic commodi nesciunt rem tenetur doloremque ipsam iure"
        },
        {
            id: 5,
            userId: 3,
            title: "nesciunt quas odio praesentium vero",
            body: "repudiandae veniam quaerat sunt sed alias aut fugiat sit autem sed est voluptatem omnis possimus esse voluptatibus quis est aut tenetur dolor neque"
        },
        {
            id: 6,
            userId: 3,
            title: "dolorem eum magni eos aperiam quia",
            body: "ut aspernatur corporis harum nihil quis provident sequi mollitia nobis aliquid molestiae perspiciatis et ea nemo ab reprehenderit accusantium quas"
        }
    ];

    /**
     * Fetches post data from JSONPlaceholder API
     */
    async function fetchPosts() {
        showLoading(true);
        hideError();

        const limit = limitSelect.value;
        const endpoint = `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`;

        try {
            const response = await fetch(endpoint);

            if (!response.ok) {
                throw new Error(`HTTP Error! Status: ${response.status} (${response.statusText})`);
            }

            const data = await response.json();
            allPosts = data;
            renderPosts(allPosts);
        } catch (error) {
            console.warn("Live API fetch failed. Using fallback offline dataset.", error);
            // If offline, gracefully show fallback so demo is completely seamless
            allPosts = fallbackPosts.slice(0, parseInt(limit, 10));
            renderPosts(allPosts);
            showError("Notice: Unable to reach online API (network offline). Displaying local cached dataset.");
        } finally {
            showLoading(false);
        }
    }

    /**
     * Renders array of posts into the DOM
     * @param {Array} posts 
     */
    function renderPosts(posts) {
        postsGrid.innerHTML = "";

        if (posts.length === 0) {
            resultsCount.textContent = "No matching posts found.";
            postsGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No posts matched your search</h3>
                    <p>Try searching for different keywords or clear the search field.</p>
                </div>
            `;
            return;
        }

        resultsCount.textContent = `Showing ${posts.length} dynamic post${posts.length > 1 ? "s" : ""}`;

        posts.forEach(post => {
            const card = document.createElement("article");
            card.className = "post-card";

            // Post Metadata Header
            const meta = document.createElement("div");
            meta.className = "post-meta";

            const badge = document.createElement("span");
            badge.className = "post-badge";
            badge.textContent = `Post #${post.id}`;

            const user = document.createElement("span");
            user.className = "post-user";
            user.textContent = `Author: User ${post.userId}`;

            meta.appendChild(badge);
            meta.appendChild(user);

            // Post Title
            const title = document.createElement("h2");
            title.className = "post-title";
            title.textContent = post.title;

            // Post Body
            const body = document.createElement("p");
            body.className = "post-body";
            body.textContent = post.body;

            // Assemble Card
            card.appendChild(meta);
            card.appendChild(title);
            card.appendChild(body);

            postsGrid.appendChild(card);
        });
    }

    /**
     * Filters posts based on user search term
     */
    function filterPosts() {
        const query = searchInput.value.trim().toLowerCase();
        if (!query) {
            renderPosts(allPosts);
            return;
        }

        const filtered = allPosts.filter(post => 
            post.title.toLowerCase().includes(query) || 
            post.body.toLowerCase().includes(query)
        );

        renderPosts(filtered);
    }

    // Helper functions for UI state
    function showLoading(isLoading) {
        loadingSpinner.style.display = isLoading ? "block" : "none";
        if (isLoading) postsGrid.style.display = "none";
        else postsGrid.style.display = "grid";
    }

    function showError(msg) {
        errorBox.style.display = "flex";
        errorMessage.textContent = msg;
    }

    function hideError() {
        errorBox.style.display = "none";
    }

    // Event Listeners
    btnFetch.addEventListener("click", fetchPosts);
    btnRetry.addEventListener("click", fetchPosts);
    limitSelect.addEventListener("change", fetchPosts);
    searchInput.addEventListener("input", filterPosts);

    // Initial API Call on load
    fetchPosts();
});

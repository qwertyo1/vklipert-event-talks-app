document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('category-search');
    const searchBtn = document.getElementById('search-btn');

    let allTalks = [];

    // Fetch talks from our Node.js API
    async function fetchTalks() {
        try {
            const response = await fetch('/api/talks');
            allTalks = await response.json();
            renderTalks(allTalks);
        } catch (error) {
            scheduleContainer.innerHTML = '<div class="talk-card"><h2>ERROR: Page Not Found (404)</h2><p>Could not connect to the mainframe. Check your phone line connection.</p></div>';
            console.error('Error fetching talks:', error);
        }
    }

    function renderTalks(talks) {
        if (talks.length === 0) {
            scheduleContainer.innerHTML = '<div class="talk-card"><h2>NO RESULTS FOUND</h2><p>Try searching for "Flash" or "PHP".</p></div>';
            return;
        }

        scheduleContainer.innerHTML = '';
        talks.forEach(talk => {
            const card = document.createElement('div');
            card.className = `talk-card ${talk.id === 'lunch' ? 'lunch' : ''}`;
            
            const categoriesHtml = talk.categories.map(cat => `<span class="category-tag">${cat}</span>`).join('');
            
            card.innerHTML = `
                <div class="time">${talk.startTime} - ${talk.endTime}</div>
                <h2>${talk.title}</h2>
                ${talk.speakers.length > 0 ? `<div class="speakers">Presented by: ${talk.speakers.join(', ')}</div>` : ''}
                <div class="categories">${categoriesHtml}</div>
                <p>${talk.description}</p>
            `;
            scheduleContainer.appendChild(card);
        });
    }

    // Filter logic
    function filterTalks() {
        const query = searchInput.value.toLowerCase();
        const filtered = allTalks.filter(talk => {
            return talk.categories.some(cat => cat.toLowerCase().includes(query)) ||
                   talk.title.toLowerCase().includes(query);
        });
        renderTalks(filtered);
    }

    // Real-time search as user types
    searchInput.addEventListener('input', filterTalks);

    // Also support clicking the "GO!" button
    searchBtn.addEventListener('click', filterTalks);

    // Start the app
    fetchTalks();
});

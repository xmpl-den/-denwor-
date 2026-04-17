document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const cards = document.querySelectorAll('.q-card');

    searchInput.addEventListener('input', (e) => {
        const value = e.target.value.toLowerCase();

        cards.forEach(card => {
            // Get text from title and year badge
            const title = card.querySelector('.q-title').innerText.toLowerCase();
            const year = card.querySelector('.year-badge').innerText.toLowerCase();

            // Check if search value matches either
            if (title.includes(value) || year.includes(value)) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});
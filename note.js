document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('librarySearch');
    const noteCards = document.querySelectorAll('.note-card');

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        noteCards.forEach(card => {
            // Get searchable content from card data and headings
            const subject = card.getAttribute('data-subject').toLowerCase();
            const grade = card.getAttribute('data-grade').toLowerCase();
            const title = card.querySelector('h3').innerText.toLowerCase();
            const author = card.querySelector('.author').innerText.toLowerCase();

            // Check if query matches anything
            if (subject.includes(query) || 
                grade.includes(query) || 
                title.includes(query) || 
                author.includes(query)) {
                card.style.display = "flex";
            } else {
                card.style.display = "none";
            }
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const loadBtn = document.getElementById('loadMoreBtn');
    // Select all grade 12 cards
    const grade12Cards = document.querySelectorAll('.note-card[data-grade="12"]');

    // Initial state: Hide grade 12 cards
    grade12Cards.forEach(card => card.classList.add('hidden'));

    loadBtn.addEventListener('click', () => {
        // Check if the first card is currently hidden
        const isCurrentlyHidden = grade12Cards[0].classList.contains('hidden');

        if (isCurrentlyHidden) {
            // SHOW: Remove hidden class and update text
            grade12Cards.forEach(card => card.classList.remove('hidden'));
            loadBtn.textContent = 'Load Less';
        } else {
            // HIDE: Add hidden class and update text
            grade12Cards.forEach(card => card.classList.add('hidden'));
            loadBtn.textContent = 'Load More Notes';
            
            // Optional: Scroll back up to the top of the notes section
            window.scrollTo({ top: loadBtn.offsetTop - 500, behavior: 'smooth' });
        }
    });
});

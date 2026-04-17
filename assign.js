document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    const loadBtn = document.getElementById('loadMoreBtn');
    const allCards = document.querySelectorAll('.q-card');
    const grade12Cards = document.querySelectorAll('.grade-12');
    
    let isGrade12Visible = false;

    // --- 1. Load More / Load Less Feature ---
    loadBtn.addEventListener('click', () => {
        isGrade12Visible = !isGrade12Visible;

        grade12Cards.forEach(card => {
            if (isGrade12Visible) {
                card.classList.remove('hidden');
                // Change Button Text and Icon
                loadBtn.querySelector('span').textContent = "Show Less";
                loadBtn.querySelector('i').classList.replace('fa-chevron-down', 'fa-chevron-up');
            } else {
                card.classList.add('hidden');
                loadBtn.querySelector('span').textContent = "Show Grade 12 Assignments";
                loadBtn.querySelector('i').classList.replace('fa-chevron-up', 'fa-chevron-down');
                
                // Optional: Scroll back up when closing
                window.scrollTo({ top: searchInput.offsetTop - 100, behavior: 'smooth' });
            }
        });
    });

    // --- 2. Live Search Feature ---
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();

        allCards.forEach(card => {
            const subject = card.getAttribute('data-subject').toLowerCase();
            const textContent = card.innerText.toLowerCase();

            if (subject.includes(query) || textContent.includes(query)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });

        // Hide the toggle button if the user is actively searching
        if (query.length > 0) {
            loadBtn.parentElement.classList.add('hidden');
        } else {
            loadBtn.parentElement.classList.remove('hidden');
            // If search is cleared, reset Grade 12 visibility to current state
            grade12Cards.forEach(card => {
                if (!isGrade12Visible) card.classList.add('hidden');
            });
        }
    });
});
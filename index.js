// Function to open the filter modal
function openFilterModal() {
    const modal = document.getElementById('filterModal');
    if (modal) {
        modal.classList.add('active');
        // Optional: Disable scrolling on the body when the modal is open
        document.body.style.overflow = 'hidden';
    }
}

// Function to close the filter modal
function closeFilterModal() {
    const modal = document.getElementById('filterModal');
    if (modal) {
        modal.classList.remove('active');
        // Optional: Re-enable scrolling on the body
        document.body.style.overflow = 'auto';
    }
}


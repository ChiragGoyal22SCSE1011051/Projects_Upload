function openModal(element, title, artist, wikiUrl) {
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modal-img');
  const caption = document.getElementById('caption');

  modal.style.display = 'block';
  modalImg.src = element.querySelector('img').src;
  caption.innerHTML = `
    <strong>${title}</strong><br>
    ${artist}<br>
    <a href="${wikiUrl}" target="_blank">View on Wikipedia</a>
  `;
}

function closeModal() {
  document.getElementById('modal').style.display = 'none';
}

// ADDED: Search/Filter functionality
function filterArtworks() {
  const searchInput = document.getElementById('art-search').value.toLowerCase();
  const artworks = document.querySelectorAll('.artwork');

  artworks.forEach(artwork => {
    const title = artwork.querySelector('.info h3').innerText.toLowerCase();
    const artist = artwork.querySelector('.info p').innerText.toLowerCase();

    // Check if the search term is found in either the title or the artist name
    if (title.includes(searchInput) || artist.includes(searchInput)) {
      artwork.style.display = 'block'; // Show artwork
    } else {
      artwork.style.display = 'none'; // Hide artwork
    }
  });
}

// ADDED: Keyboard control (Escape key to close modal)
document.addEventListener('keydown', function(event) {
  const modal = document.getElementById('modal');
  
  if (modal.style.display === 'block') {
    // Escape key closes the modal
    if (event.key === 'Escape') {
      closeModal();
    }
  }
});
// static/js/track-menu.js

function toggleMenu(menuId) {
  const menu = document.getElementById(menuId);
  // Close all other menus first
  document.querySelectorAll('.track-dropdown').forEach(m => {
    if (m !== menu) m.style.display = 'none';
  });
  // Toggle current menu
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

document.addEventListener('click', function(e) {
  if (!e.target.closest('.track-menu')) {
    document.querySelectorAll('.track-dropdown').forEach(m => m.style.display = 'none');
  }
});

function queueTrack(trackId) {
  alert("Queued track #" + trackId + " (to be implemented)");
}

function showAddToPlaylist(trackId) {
  alert("Choose playlist for track #" + trackId + " (modal coming soon)");
}

function playSong(url, title, artist) {
  alert(`Playing: ${title} by ${artist}\nURL: ${url}\n\n(Global player coming soon)`);
  // Later: set src to global audio element, play it, update bottom player UI
}

// static/js/track-menu.js

function toggleMenu(menuId) {
  const menu = document.getElementById(menuId);
  // Close all other menus first
  document.querySelectorAll('.track-dropdown').forEach(m => {
    if (m !== menu) m.style.display = 'none';
  });
  // Toggle current menu
  menu.style.display = menu.style.display === 'block' ? 'none' : 'block';
}

// Close menus when clicking outside
document.addEventListener('click', function(e) {
  if (!e.target.closest('.track-menu')) {
    document.querySelectorAll('.track-dropdown').forEach(m => m.style.display = 'none');
  }
});

function queueTrack(trackId) {
  alert("Queued track #" + trackId + " (to be implemented)");
}

function showAddToPlaylist(trackId) {
  alert("Choose playlist for track #" + trackId + " (modal coming soon)");
}

function playSong(url, title, artist) {
  // Create or reuse a global audio element
  let audio = document.getElementById('global-audio-player');
  if (!audio) {
    audio = document.createElement('audio');
    audio.id = 'global-audio-player';
    audio.style.display = 'none';
    document.body.appendChild(audio);
  }

  // Stop any previous playback
  audio.pause();
  audio.currentTime = 0;

  // Set new source and play
  audio.src = url;
  audio.play().catch(error => {
    console.error("Playback error:", error);
    alert("Cannot play — browser blocked autoplay.\nClick anywhere on the page first, then try again.");
  });

  // Optional: show a nice message instead of alert
  console.log(`Now playing: ${title} by ${artist || 'Unknown'}`);
  // You can later update a bottom player UI here
}


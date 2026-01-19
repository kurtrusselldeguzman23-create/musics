// static/js/player-control.js - Global player + single playback

document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('global-audio');
  const playerBar = document.getElementById('global-player');
  const playPauseBtn = document.getElementById('btn-play-pause');
  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  const progress = document.getElementById('progress');
  const currentTimeEl = document.getElementById('current-time');
  const durationEl = document.getElementById('duration');
  const titleEl = document.getElementById('player-title');

  let playlist = [];
  let currentIndex = -1;

  // Format time mm:ss
  function formatTime(seconds) {
    if (!seconds) return '00:00';
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);
    return `${min.toString().padStart(2,'0')}:${sec.toString().padStart(2,'0')}`;
  }

  // Update progress bar and time
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.value = percent;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
  });

  // Play/Pause
  playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(e => console.log("Play blocked:", e));
      playPauseBtn.textContent = '❚❚';
    } else {
      audio.pause();
      playPauseBtn.textContent = '▶';
    }
  });

  // Next / Prev
  nextBtn.addEventListener('click', () => {
    if (playlist.length === 0) return;
    currentIndex = (currentIndex + 1) % playlist.length;
    playTrack(currentIndex);
  });

  prevBtn.addEventListener('click', () => {
    if (playlist.length === 0) return;
    currentIndex = (currentIndex - 1 + playlist.length) % playlist.length;
    playTrack(currentIndex);
  });

  // Seek
  progress.addEventListener('input', () => {
    if (audio.duration) {
      audio.currentTime = (progress.value / 100) * audio.duration;
    }
  });

  // Play a track
  function playTrack(index) {
    if (index < 0 || index >= playlist.length) return;
    currentIndex = index;
    const track = playlist[index];

    titleEl.textContent = track.title;
    audio.src = track.url;
    audio.play().catch(e => console.log("Autoplay blocked:", e));

    playPauseBtn.textContent = '❚❚';
    playerBar.style.display = 'flex';
  }

  // Build playlist & replace audio with play buttons
  document.querySelectorAll('.track').forEach((card, index) => {
    const source = card.querySelector('source');
    if (!source) return;

    const titleElem = card.querySelector('.track-title');
    const title = titleElem ? titleElem.textContent.trim() : 'Unknown Track';

    playlist.push({
      url: source.src,
      title: title
    });

    // Create play button
    const playBtn = document.createElement('button');
    playBtn.innerHTML = '▶';
    playBtn.style.cssText = `
      width: 48px;
      height: 48px;
      background: var(--accent-red);
      border: none;
      border-radius: 50%;
      color: white;
      font-size: 1.4rem;
      cursor: pointer;
      margin-right: 16px;
    `;

    playBtn.onclick = () => {
      currentIndex = index;
      playTrack(currentIndex);
    };

    // Replace old audio element with play button
    const oldAudio = card.querySelector('audio');
    if (oldAudio) {
      oldAudio.replaceWith(playBtn);
    }
  });

  console.log("Playlist ready:", playlist.length, "tracks");
});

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
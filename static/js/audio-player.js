// static/js/audio-player.js
// Controls: only one audio plays at a time

document.addEventListener('play', function(e) {
    if (e.target.tagName.toLowerCase() === 'audio') {
        // Pause every other <audio> element on the page
        document.querySelectorAll('audio').forEach(function(audio) {
            if (audio !== e.target) {
                audio.pause();
            }
        });
    }
}, true);
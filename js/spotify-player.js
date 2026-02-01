
(function ($) {
    "use strict";

    // Song data - Replace these with actual file paths
    const playlist = [
        {
            title: "Porcelain",
            artist: "Bertie Newman",
            src: "music/porcelain.mp3", // User needs to add files here
            cover: "img/title1.jpg"
        },
        {
            title: "Riptide",
            artist: "Vance Joy",
            src: "music/riptide.mp3",
            cover: "img/title2.jpg"
        },
        {
            title: "Thằng điên",
            artist: "Justatea",
            src: "music/thangdien.mp3",
            cover: "img/title3.jpg"
        }
    ];

    let currentSongIndex = 0;
    let isPlaying = false;
    let audio = new Audio();

    // DOM Elements
    const songTitle = document.getElementById('player-song-title');
    const artistName = document.getElementById('player-artist');
    const albumArt = document.getElementById('player-album-art');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressBar = document.getElementById('progress-bar');
    const progressContainer = document.getElementById('progress-container');
    const playIcon = playPauseBtn.querySelector('i');

    // Initialize Player
    function loadSong(song) {
        songTitle.innerText = song.title;
        artistName.innerText = song.artist;
        albumArt.src = song.cover;
        audio.src = song.src;
    }

    // Play Song
    function playSong() {
        isPlaying = true;
        playIcon.classList.remove('fa-play');
        playIcon.classList.add('fa-pause');
        audio.play().catch(error => {
            console.log("Audio play failed (maybe no file?): ", error);
            // Optional: fallback visual if file missing
        });
    }

    // Pause Song
    function pauseSong() {
        isPlaying = false;
        playIcon.classList.remove('fa-pause');
        playIcon.classList.add('fa-play');
        audio.pause();
    }

    // Play/Pause Toggle
    playPauseBtn.addEventListener('click', () => {
        if (isPlaying) {
            pauseSong();
        } else {
            playSong();
        }
    });

    // Previous Song
    prevBtn.addEventListener('click', () => {
        currentSongIndex--;
        if (currentSongIndex < 0) {
            currentSongIndex = playlist.length - 1;
        }
        loadSong(playlist[currentSongIndex]);
        if (isPlaying) playSong();
    });

    // Next Song
    nextBtn.addEventListener('click', () => {
        currentSongIndex++;
        if (currentSongIndex > playlist.length - 1) {
            currentSongIndex = 0;
        }
        loadSong(playlist[currentSongIndex]);
        if (isPlaying) playSong();
    });

    // Update Progress Bar
    audio.addEventListener('timeupdate', (e) => {
        const { duration, currentTime } = e.srcElement;
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
    });

    // Click on progress bar
    progressContainer.addEventListener('click', (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
    });

    // Auto next song
    audio.addEventListener('ended', () => {
        currentSongIndex++;
        if (currentSongIndex > playlist.length - 1) {
            currentSongIndex = 0;
        }
        loadSong(playlist[currentSongIndex]);
        playSong();
    });

    // Load initial song
    loadSong(playlist[currentSongIndex]);

})(jQuery);

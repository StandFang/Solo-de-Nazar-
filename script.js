/**
 * Solo de Nazaré - Controle de Repertório
 */

const tracks = [
    { title: "Falta um boi vaqueiro", file: "audios/faixa01.mp3" },
    { title: "Lamento Sertanejo", file: "audios/faixa02.mp3" },
    { title: "Bomba de São João", file: "audios/faixa03.mp3" },
    { title: "O cheiro da Carolina", file: "audios/faixa04.mp3" },
    { title: "Pedras que Cantam", file: "audios/faixa05.mp3" },
    { title: "Milharau do meu amor", file: "audios/faixa06.mp3" },
    { title: "Xeem", file: "audios/faixa07.mp3" },
    { title: "Raizes do Nordeste", file: "audios/faixa08.mp3" },
    { title: "Relâmpago e Trovão", file: "audios/faixa09.mp3" },
    { title: "Quadrilhão", file: "audios/faixa10.mp3" },
    { title: "Meu Vaqueiro", file: "audios/faixa11.mp3" },
    { title: "Aurora Boreal", file: "audios/faixa12.mp3" },
    { title: "Vamos Festejar", file: "audios/faixa13.mp3" },
    { title: "Pagode Russo", file: "audios/faixa14.mp3" },
    { title: "Asa Branca", file: "audios/faixa15.mp3" }
];

let currentTrackIndex = 0;
let isPlaying = false;
const audioPlayer = new Audio();

const btnPlay = document.getElementById('btn-play');
const btnPause = document.getElementById('btn-pause');
const btnReset = document.getElementById('btn-reset');
const playlistContainer = document.getElementById('playlist');
const displayTrackName = document.getElementById('current-track-name');
const displayStatus = document.getElementById('status-text');
const progressBar = document.getElementById('progress-bar');

function init() {
    renderPlaylist();
    loadTrack(0, false);
}

function renderPlaylist() {
    playlistContainer.innerHTML = '';
    tracks.forEach((track, index) => {
        const button = document.createElement('button');
        button.className = 'track-btn';
        // Aqui o número da faixa (index+1) fica separado do título da música
        button.innerHTML = `<span class="num">${String(index + 1).padStart(2, '0')}</span> ${track.title}`;
        button.onclick = () => selectAndPlay(index);
        playlistContainer.appendChild(button);
    });
}

function loadTrack(index, autoPlay = false) {
    currentTrackIndex = index;
    audioPlayer.src = tracks[index].file;
    displayTrackName.innerText = tracks[index].title;
    updateActiveUI();
    if (autoPlay) playAudio();
}

function playAudio() {
    audioPlayer.play().catch(e => console.warn("Interaja com a página primeiro."));
    isPlaying = true;
    displayStatus.innerText = "TOCANDO";
    displayStatus.style.color = "#4caf50";
}

function pauseAudio() {
    audioPlayer.pause();
    isPlaying = false;
    displayStatus.innerText = "PAUSADO";
    displayStatus.style.color = "#ff9800";
}

function selectAndPlay(index) {
    loadTrack(index, true);
}

function updateActiveUI() {
    const btns = document.querySelectorAll('.track-btn');
    btns.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === currentTrackIndex);
    });
}

btnPlay.onclick = () => { if (!isPlaying) playAudio(); };
btnPause.onclick = () => { if (isPlaying) pauseAudio(); };
btnReset.onclick = () => {
    pauseAudio();
    loadTrack(0, false);
    audioPlayer.currentTime = 0;
    progressBar.style.width = '0%';
    displayStatus.innerText = "REINICIADO";
};

audioPlayer.onended = () => {
    if (currentTrackIndex < tracks.length - 1) {
        loadTrack(currentTrackIndex + 1, true);
    } else {
        displayStatus.innerText = "FIM DO REPERTÓRIO";
        isPlaying = false;
    }
};

audioPlayer.ontimeupdate = () => {
    const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBar.style.width = `${progress}%`;
};

audioPlayer.preload = "auto";
window.onload = init;
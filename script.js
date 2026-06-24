const naats = [
{
    title: "Tajdar-e-Haram",
    artist: "Atif Aslam",
    src: "./Audio/tajdar-e-haram.mp3",
    img: "https://images.genius.com/4b9fc6c5a088e09fb1c9c1e027b614db.1000x1000x1.png"
},
{
    title: "Ishq Ke Rang Main Rang",
    artist: "Owais Raza Qadri",
    src: "./Audio/Ishq Ke Rang Main Rang- Owais Raza Qadri - Album Ishq Ke Rang.mp3",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS29Qg1Ez37hqeMQBFfCtPeZQzK-O6Xy2kWbVEOEHXImF35MLXFNk8OYuZX&s=10"
},
{
    title: "Ilahi Teri Chaukhat Per",
    artist: "Junaid Jamshed",
    src: "./Audio/Junaid Jamshed Heart Touching Naat - Ilahi Teri Chaukhat Per - Official Video - Tauheed Islamic.mp3",
    img: "https://i.ytimg.com/vi/Yh-VsonQ1mc/hqdefault.jpg"
}
];

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const playlist = document.getElementById("playlist");
const playerContainer = document.querySelector(".player");
const disc = document.getElementById("disc");

let currentIndex = 0;

// Update volume track gradient color dynamically based on its state
function updateVolumeStyle() {
    const val = volume.value * 100;
    // Low volume shows dynamic red/orange tones; high volume transforms into gold/emerald
    let activeColor = '#d4af37'; 
    if (val < 25) {
        activeColor = '#ef4444'; // Red for very low/muted alerts
    } else if (val < 60) {
        activeColor = '#f59e0b'; // Amber for mid-level comfort ranges
    }
    
    volume.style.background = `linear-gradient(to right, ${activeColor} 0%, ${activeColor} ${val}%, rgba(255,255,255,0.1) ${val}%, rgba(255,255,255,0.1) 100%)`;
}

// Load Naat and change image dynamically
function loadNaat(index){
    const naat = naats[index];
    audio.src = naat.src;
    title.textContent = naat.title;
    artist.textContent = naat.artist;
    
    disc.style.backgroundImage = `url('${naat.img}')`;

    document.querySelectorAll("#playlist li").forEach(li => li.classList.remove("active"));
    
    const items = document.querySelectorAll("#playlist li");
    if(items[index]) {
        items[index].classList.add("active");
    }
}

// Playlist UI Build
naats.forEach((naat, index)=>{
    const li = document.createElement("li");
    li.textContent = `${naat.title} - ${naat.artist}`;

    li.addEventListener("click",()=>{
        currentIndex = index;
        loadNaat(currentIndex);
        audio.play();
        playBtn.textContent = "⏸";
        playerContainer.classList.add("playing");
    });
    playlist.appendChild(li);
});

// Play/Pause Control Action
playBtn.addEventListener("click",()=>{
    if(audio.paused){
        audio.play();
        playBtn.textContent = "⏸";
        playerContainer.classList.add("playing");
    }else{
        audio.pause();
        playBtn.textContent = "▶";
        playerContainer.classList.remove("playing");
    }
});

// Next Control Action
nextBtn.addEventListener("click",()=>{
    currentIndex++;
    if(currentIndex >= naats.length){
        currentIndex = 0;
    }
    loadNaat(currentIndex);
    audio.play();
    playBtn.textContent = "⏸";
    playerContainer.classList.add("playing");
});

// Previous Control Action
prevBtn.addEventListener("click",()=>{
    currentIndex--;
    if(currentIndex < 0){
        currentIndex = naats.length - 1;
    }
    loadNaat(currentIndex);
    audio.play();
    playBtn.textContent = "⏸";
    playerContainer.classList.add("playing");
});

// Progress Tracking System
audio.addEventListener("timeupdate",()=>{
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.value = progressPercent || 0;
    
    // Updates main audio seeker timeline track gradient visually
    const progressVal = progress.value;
    progress.style.background = `linear-gradient(to right, #d4af37 0%, #d4af37 ${progressVal}%, rgba(255,255,255,0.1) ${progressVal}%, rgba(255,255,255,0.1) 100%)`;
    
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

// Duration Setup
audio.addEventListener("loadedmetadata",()=>{
    durationEl.textContent = formatTime(audio.duration);
});

// Position Scrub/Seeking System
progress.addEventListener("input",()=>{
    audio.currentTime = (progress.value / 100) * audio.duration;
});

// Volume Control Action with continuous color updates
volume.addEventListener("input",()=>{
    audio.volume = volume.value;
    updateVolumeStyle();
});

// Auto Loop Cycle
audio.addEventListener("ended",()=>{
    currentIndex++;
    if(currentIndex >= naats.length){
        currentIndex = 0;
    }
    loadNaat(currentIndex);
    audio.play();
});

// Helper Time Parser
function formatTime(time){
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? "0" + seconds : seconds}`;
}

// Initial Boot Initialization
loadNaat(currentIndex);
updateVolumeStyle();

// Mode switching with animations
const tabs = document.querySelectorAll('.tab');
const modes = document.querySelectorAll('.mode');
const panels = document.querySelectorAll('.panel');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        modes.forEach(m => m.classList.remove('active'));
        tab.classList.add('active');
        const mode = document.querySelector(`.${tab.dataset.mode}-mode`);
        mode.classList.add('active');
        // Particle effect on tab switch
        createParticles(tab);
    });
});

// Theme toggle with smooth transition
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    // Add transition effect
    document.body.style.transition = 'all 0.5s ease';
    setTimeout(() => document.body.style.transition = '', 500);
});

// Particle effect function
function createParticles(element) {
    for (let i = 0; i < 10; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = element.offsetLeft + element.offsetWidth / 2 + 'px';
        particle.style.top = element.offsetTop + element.offsetHeight / 2 + 'px';
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 1000);
    }
}

// Notes
const notesBtn = document.getElementById('notes');
const notesPanel = document.querySelector('.notes-panel');
notesBtn.addEventListener('click', () => {
    panels.forEach(p => p.classList.remove('active'));
    notesPanel.classList.add('active');
});

// Revision
const revisionBtn = document.getElementById('revision');
const revisionPanel = document.querySelector('.revision-panel');
revisionBtn.addEventListener('click', () => {
    panels.forEach(p => p.classList.remove('active'));
    revisionPanel.classList.add('active');
});

// Quiz answers
const answers = document.querySelectorAll('.answer');
answers.forEach(answer => {
    answer.addEventListener('click', () => {
        if (answer.dataset.correct === 'true') {
            alert('Correct!');
        } else {
            alert('Wrong!');
        }
    });
});

// Practice hints and solutions
const showHint = document.getElementById('show-hint');
const showSolution = document.getElementById('show-solution');
showHint.addEventListener('click', () => {
    alert('Hint: Subtract 3 from both sides.');
});
showSolution.addEventListener('click', () => {
    alert('Solution: x = 2');
});

// Text highlighting - removed duplicate

// Bookmark (simple alert for now)
const bookmarkBtn = document.getElementById('bookmark');
bookmarkBtn.addEventListener('click', () => {
    alert('Bookmarked!');
});

// Ask AI (simple alert) - removed duplicate

// Download (simple alert)
const downloadBtn = document.getElementById('download');
downloadBtn.addEventListener('click', () => {
    alert('Download started!');
});

// AI Explain (for video)
const aiExplain = document.getElementById('ai-explain');
aiExplain.addEventListener('click', () => {
    alert('AI Explanation: This video explains the concept.');
});

// Subtitles (toggle)
const subtitlesBtn = document.getElementById('subtitles');
subtitlesBtn.addEventListener('click', () => {
    alert('Subtitles toggled!');
});

// Download audio
const downloadAudio = document.getElementById('download-audio');
downloadAudio.addEventListener('click', () => {
    alert('Audio download started!');
});

// 3D Viewer with Three.js
let scene, camera, renderer, cube;
function init3D() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer();
    renderer.setSize(400, 300);
    document.getElementById('3d-viewer').appendChild(renderer.domElement);

    const geometry = new THREE.BoxGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x00ffff });
    cube = new THREE.Mesh(geometry, material);
    scene.add(cube);

    camera.position.z = 5;

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;
    renderer.render(scene, camera);
}

// Initialize 3D when 3D mode is active
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        if (tab.dataset.mode === '3d' && !scene) {
            init3D();
        }
    });
});

// Progress tracking with localStorage
function saveProgress(mode, data) {
    localStorage.setItem(`studybolt-${mode}`, JSON.stringify(data));
}

function loadProgress(mode) {
    return JSON.parse(localStorage.getItem(`studybolt-${mode}`)) || {};
}

// Example: Save notes
const notesEditor = document.getElementById('notes-editor');
notesEditor.addEventListener('input', () => {
    saveProgress('notes', { content: notesEditor.value });
});

// Load notes on page load
window.addEventListener('load', () => {
    const notes = loadProgress('notes');
    if (notes.content) notesEditor.value = notes.content;
});

// Voice AI for Ask AI
const askAiBtn = document.getElementById('ask-ai');
askAiBtn.addEventListener('click', () => {
    const question = prompt('Ask AI a question:');
    if (question) {
        // Simulate voice response
        const utterance = new SpeechSynthesisUtterance('AI Response: This is a placeholder response.');
        window.speechSynthesis.speak(utterance);
    }
});

// Drag and Drop Quiz
const quizContent = document.querySelector('.quiz-content');
let draggedElement = null;

answers.forEach(answer => {
    answer.draggable = true;
    answer.addEventListener('dragstart', (e) => {
        draggedElement = e.target;
    });
});

quizContent.addEventListener('dragover', (e) => {
    e.preventDefault();
});

quizContent.addEventListener('drop', (e) => {
    e.preventDefault();
    if (draggedElement) {
        // Simple drop logic
        alert(`Dropped: ${draggedElement.textContent}`);
    }
});

// AR Mode - Basic camera access
const arBtn = document.getElementById('start-ar');
arBtn.addEventListener('click', async () => {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        const video = document.createElement('video');
        video.srcObject = stream;
        video.play();
        document.getElementById('ar-canvas').appendChild(video);
    } catch (err) {
        alert('Camera access denied or not supported.');
    }
});

// AR Overlay Toggle
const arOverlayToggle = document.getElementById('ar-overlay-toggle');
arOverlayToggle.addEventListener('click', () => {
    const arInfo = document.getElementById('ar-info');
    arInfo.style.display = arInfo.style.display === 'none' ? 'block' : 'none';
});

// Video Controls
const videoPlayer = document.getElementById('video-player');
const speedControl = document.getElementById('speed-control');
speedControl.addEventListener('input', () => {
    videoPlayer.playbackRate = speedControl.value;
});

const fullscreenBtn = document.getElementById('fullscreen');
fullscreenBtn.addEventListener('click', () => {
    if (videoPlayer.requestFullscreen) {
        videoPlayer.requestFullscreen();
    }
});

const rewindBtn = document.getElementById('rewind');
rewindBtn.addEventListener('click', () => {
    videoPlayer.currentTime -= 10;
});

const forwardBtn = document.getElementById('forward');
forwardBtn.addEventListener('click', () => {
    videoPlayer.currentTime += 10;
});

// Progress Bar
const progressBar = document.getElementById('progress-bar');
const progress = document.getElementById('progress');
videoPlayer.addEventListener('timeupdate', () => {
    const percent = (videoPlayer.currentTime / videoPlayer.duration) * 100;
    progress.style.width = percent + '%';
});

// Text Mode Features
let highlightMode = false;
const highlightToggle = document.getElementById('highlight-toggle');
highlightToggle.addEventListener('click', () => {
    highlightMode = !highlightMode;
    highlightToggle.textContent = highlightMode ? 'Disable Highlight' : 'Enable Highlight';
});

const textParas = document.querySelectorAll('.text-content p');
textParas.forEach(p => {
    p.addEventListener('click', () => {
        if (highlightMode) {
            p.classList.toggle('highlighted');
        }
    });
});

const searchInput = document.getElementById('search-input');
const searchResults = document.getElementById('search-results');
searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    searchResults.innerHTML = '';
    textParas.forEach(p => {
        if (p.textContent.toLowerCase().includes(query)) {
            const result = document.createElement('p');
            result.textContent = p.textContent;
            searchResults.appendChild(result);
        }
    });
});

// Audio Controls
const speedAudioBtn = document.getElementById('speed-audio');
speedAudioBtn.addEventListener('click', () => {
    const audioPlayer = document.getElementById('audio-player');
    audioPlayer.playbackRate = audioPlayer.playbackRate === 1 ? 1.5 : 1;
    speedAudioBtn.textContent = audioPlayer.playbackRate === 1 ? 'Speed 1.5x' : 'Normal Speed';
});

const loopAudioBtn = document.getElementById('loop-audio');
loopAudioBtn.addEventListener('click', () => {
    const audioPlayer = document.getElementById('audio-player');
    audioPlayer.loop = !audioPlayer.loop;
    loopAudioBtn.textContent = audioPlayer.loop ? 'Disable Loop' : 'Enable Loop';
});

const transcriptToggle = document.getElementById('transcript-toggle');
transcriptToggle.addEventListener('click', () => {
    const transcript = document.getElementById('transcript');
    transcript.style.display = transcript.style.display === 'none' ? 'block' : 'none';
});

// Practice Mode
const stepByStepBtn = document.getElementById('step-by-step');
stepByStepBtn.addEventListener('click', () => {
    const steps = document.getElementById('steps');
    steps.style.display = 'block';
    steps.innerHTML = '<p>Step 1: Subtract 3 from both sides: 2x = 4</p><p>Step 2: Divide by 2: x = 2</p>';
});

const checkAnswerBtn = document.getElementById('check-answer');
checkAnswerBtn.addEventListener('click', () => {
    const userAnswer = document.getElementById('user-answer').value;
    const feedback = document.getElementById('feedback');
    feedback.textContent = userAnswer === '2' ? 'Correct!' : 'Incorrect. Try again.';
});

// Quiz Mode
let quizScore = 0;
let quizTotal = 1;
const nextQuizBtn = document.getElementById('next-quiz');
nextQuizBtn.addEventListener('click', () => {
    // Simple next question logic
    alert('Next question loaded!');
});

const resetQuizBtn = document.getElementById('reset-quiz');
resetQuizBtn.addEventListener('click', () => {
    quizScore = 0;
    quizTotal = 0;
    document.getElementById('quiz-score').textContent = 'Score: 0/0';
});

// 3D Controls
const rotateXBtn = document.getElementById('rotate-x');
rotateXBtn.addEventListener('click', () => {
    if (cube) cube.rotation.x += 0.1;
});

const rotateYBtn = document.getElementById('rotate-y');
rotateYBtn.addEventListener('click', () => {
    if (cube) cube.rotation.y += 0.1;
});

const zoomInBtn = document.getElementById('zoom-in');
zoomInBtn.addEventListener('click', () => {
    if (camera) camera.position.z -= 0.5;
});

const zoomOutBtn = document.getElementById('zoom-out');
zoomOutBtn.addEventListener('click', () => {
    if (camera) camera.position.z += 0.5;
});

const reset3DBtn = document.getElementById('reset-3d');
reset3DBtn.addEventListener('click', () => {
    if (cube) {
        cube.rotation.x = 0;
        cube.rotation.y = 0;
    }
    if (camera) camera.position.z = 5;
});

const toggleLabelsBtn = document.getElementById('toggle-labels');
toggleLabelsBtn.addEventListener('click', () => {
    const labels = document.getElementById('labels');
    labels.style.display = labels.style.display === 'none' ? 'block' : 'none';
});

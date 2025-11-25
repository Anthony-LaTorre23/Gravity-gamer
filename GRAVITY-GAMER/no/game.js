// Game State
const gameState = {
    players: [],
    impostorIndex: -1,
    secretWord: '',
    currentRevealIndex: 0,
    votes: {},
    votingRound: 1,
    customMode: false
};

const secretWords = [
    // Películas y series
    'Toy Story', 'Buzz Lightyear', 'Woody', 'Rex', 'Slinky',
    'Harry Potter',
    'Avengers', 'Iron Man', 'Capitán América', 'Thor', 'Hulk',
    'Squid Game',
    'Wednesday', 'Merlina',
    'Shrek', 'Fiona', 'Burro', 'Gato con Botas', 'Dragona',
    // Fútbol y deportes
    'Messi', 'Neymar Junior', 'Paolo Guerrero', 'Cueva', 'Gareca',
    'Cristiano Ronaldo', 'Mbappé', 'Zlatan', 'Beckham',
    // Celebridades
    'Pamela Franco', 'Christian Domínguez', ' Magaly', 'Ingeniero Palomino', 'Ingeniero Carrasco', ' Ingeniero Ramon',
    'Gian luca', 'Honorio', ' Sayo', 'Zavaleta', 'Ingeniero Vitaly', 'Luis Marin', 'Ingeniero Cossio',
    // Superhéroes Marvel y DC
    'Spider-Man', 'Batman', 'Superman', 'Wonder Woman',
    'Flash', 'Wolverine', 'Black Panther', 'Doctor Strange',
    'Deadpool', 'Aquaman', 'Linterna Verde',

    // Hora de Aventura
    'Finn', 'Jake', 'Princesa Chicle', 'Rey Helado', 'Marceline - hora de aventura',
    // Un Show Más
    'Mordecai', 'Rigby', 'Benson', 'Skips', 'Papaleta',
    // Clarence
    'Clarence', 'Jeff', 'Sumo',
    // Tío Grandpa
    'Tío Grandpa', 'Pizza Steve', 'Mr. Gus',
    // Increíble Mundo de Gumball
    'Gumball', 'Darwin', 'Anais', 'Nicole', 'Richard',
    // Gravity Falls
    'Dipper', 'Mabel', 'Tio Stan', 'Wendy - Gravity Falls', 'Bill Cipher',

    // Phineas y Ferb
    'Phineas', 'Ferb', 'Candace', 'Perry el Ornitorrinco', 'Dr. Doofenshmirtz',
    // Pecezuelos
    'Pecezuelos',
    // Kick Buttowski
    'Kick Buttowski', 'Gunther', 'Brad',
    // Los Simpson
    'Homero', 'Marge', 'Bart', 'Lisa', 'Maggie', 'Mr. Burns',
    // Dragon Ball
    'Goku', 'Vegeta', 'Bulma', 'Krilin', 'Freezer', 'Cell',
];

// DOM Elements
const setupPhase = document.getElementById('setup-phase');
const namesPhase = document.getElementById('names-phase');
const revealPhase = document.getElementById('reveal-phase');
const votingPhase = document.getElementById('voting-phase');
const resultsPhase = document.getElementById('results-phase');

const playerCountInput = document.getElementById('player-count');
const customWordGroup = document.getElementById('custom-word-group');
const customWordInput = document.getElementById('custom-word');
const customPlayerCountGroup = document.getElementById('custom-player-count-group');
const customPlayerCountInput = document.getElementById('custom-player-count');
const setPlayersBtn = document.getElementById('set-players-btn');
const playerNamesContainer = document.getElementById('player-names-container');
const startGameBtn = document.getElementById('start-game-btn');

const currentPlayerName = document.getElementById('current-player-name');
const revealRoleBtn = document.getElementById('reveal-role-btn');
const revealWaiting = document.getElementById('reveal-waiting');
const revealContent = document.getElementById('reveal-content');
const roleDisplay = document.getElementById('role-display');
const nextPlayerBtn = document.getElementById('next-player-btn');

const votingContainer = document.getElementById('voting-container');
const voteCount = document.getElementById('vote-count');
const totalVotes = document.getElementById('total-votes');
const finishVotingBtn = document.getElementById('finish-voting-btn');

const resultsContent = document.getElementById('results-content');
const newVoteBtn = document.getElementById('new-vote-btn');
const restartGameBtn = document.getElementById('restart-game-btn');

// Event Listeners
playerCountInput.addEventListener('input', checkSecretCode);
setPlayersBtn.addEventListener('click', setupPlayerNames);
startGameBtn.addEventListener('click', startGame);
revealRoleBtn.addEventListener('click', showRole);
nextPlayerBtn.addEventListener('click', nextPlayer);
finishVotingBtn.addEventListener('click', showResults);
newVoteBtn.addEventListener('click', startNewVoting);
restartGameBtn.addEventListener('click', restartGame);

// Secret Code Detection
function checkSecretCode() {
    const value = playerCountInput.value.trim();

    if (value === '2353') {
        gameState.customMode = true;
        customWordGroup.classList.remove('hidden');
        customPlayerCountGroup.classList.remove('hidden');
        customWordInput.focus();
    } else {
        gameState.customMode = false;
        customWordGroup.classList.add('hidden');
        customPlayerCountGroup.classList.add('hidden');
    }
}

// Phase Management
function showPhase(phase) {
    [setupPhase, namesPhase, revealPhase, votingPhase, resultsPhase].forEach(p => {
        p.classList.remove('active');
    });
    phase.classList.add('active');
}

// Setup Player Names
function setupPlayerNames() {
    let count;

    // Check if custom mode is active
    if (gameState.customMode) {
        const customWord = customWordInput.value.trim();

        if (!customWord) {
            alert('Por favor, ingresa una palabra o tema personalizado');
            return;
        }

        // Store custom word
        gameState.secretWord = customWord;

        // Get number of players from custom input
        count = parseInt(customPlayerCountInput.value);

        if (isNaN(count) || count < 3 || count > 10) {
            alert('Por favor, ingresa un número válido entre 3 y 10 jugadores');
            return;
        }
    } else {
        count = parseInt(playerCountInput.value);

        if (isNaN(count) || count < 3 || count > 10) {
            alert('Por favor, ingresa entre 3 y 10 jugadores');
            return;
        }
    }

    playerNamesContainer.innerHTML = '';

    for (let i = 0; i < count; i++) {
        const div = document.createElement('div');
        div.className = 'player-input-group';
        div.innerHTML = `
            <span class="player-number">Jugador ${i + 1}:</span>
            <input type="text" class="input-field player-name-input" placeholder="Nombre" required>
        `;
        playerNamesContainer.appendChild(div);
    }

    showPhase(namesPhase);
}

// Start Game
function startGame() {
    const nameInputs = document.querySelectorAll('.player-name-input');
    const names = Array.from(nameInputs).map(input => input.value.trim());

    // Validate names
    if (names.some(name => name === '')) {
        alert('Por favor, ingresa todos los nombres');
        return;
    }

    // Check for duplicate names
    const uniqueNames = new Set(names);
    if (uniqueNames.size !== names.length) {
        alert('Los nombres deben ser únicos');
        return;
    }

    // Initialize game state
    gameState.players = names;
    gameState.impostorIndex = Math.floor(Math.random() * names.length);

    // Use custom word if in custom mode, otherwise random
    if (!gameState.customMode) {
        gameState.secretWord = secretWords[Math.floor(Math.random() * secretWords.length)];
    }

    gameState.currentRevealIndex = 0;
    gameState.votes = {};
    gameState.votingRound = 1;

    // Start reveal phase
    showRevealPhase();
}

// Reveal Phase
function showRevealPhase() {
    currentPlayerName.textContent = gameState.players[gameState.currentRevealIndex];
    revealWaiting.classList.remove('hidden');
    revealContent.classList.add('hidden');
    showPhase(revealPhase);
}

function showRole() {
    const isImpostor = gameState.currentRevealIndex === gameState.impostorIndex;

    if (isImpostor) {
        roleDisplay.innerHTML = `
            <div class="role-impostor">
                <div class="role-title">🎭 ERES EL IMPOSTOR 🎭</div>
                <p class="role-description">
                    Los demás jugadores tienen una palabra secreta.<br>
                    Intenta descubrir cuál es sin que te descubran.<br>
                    ¡Actúa como si la conocieras!
                </p>
            </div>
        `;
    } else {
        roleDisplay.innerHTML = `
            <div class="role-innocent">
                <div class="role-title">✅ ERES INOCENTE ✅</div>
                <div class="secret-word">${gameState.secretWord}</div>
                <p class="role-description">
                    Esta es tu palabra secreta.<br>
                    El impostor NO la conoce.<br>
                    ¡Descubre quién es el impostor!
                </p>
            </div>
        `;
    }

    revealWaiting.classList.add('hidden');
    revealContent.classList.remove('hidden');
}

function nextPlayer() {
    gameState.currentRevealIndex++;

    if (gameState.currentRevealIndex < gameState.players.length) {
        showRevealPhase();
    } else {
        startVoting();
    }
}

// Voting Phase
function startVoting() {
    votingContainer.innerHTML = '';
    gameState.votes = {};

    gameState.players.forEach((player, index) => {
        const btn = document.createElement('button');
        btn.className = 'vote-btn';
        btn.textContent = player;
        btn.dataset.index = index;
        btn.addEventListener('click', () => voteForPlayer(index, btn));
        votingContainer.appendChild(btn);
    });

    totalVotes.textContent = gameState.players.length;
    voteCount.textContent = '0';
    finishVotingBtn.disabled = true;

    showPhase(votingPhase);
}

function voteForPlayer(index, btn) {
    // Remove previous vote styling
    document.querySelectorAll('.vote-btn').forEach(b => b.classList.remove('voted'));

    // Add vote
    btn.classList.add('voted');

    // Track votes
    if (!gameState.votes[index]) {
        gameState.votes[index] = 0;
    }
    gameState.votes[index]++;

    // Update vote count
    const currentVotes = Object.values(gameState.votes).reduce((a, b) => a + b, 0);
    voteCount.textContent = currentVotes;

    // Enable finish button when all voted
    if (currentVotes >= gameState.players.length) {
        finishVotingBtn.disabled = false;
    }
}

// Results Phase
function showResults() {
    const voteCounts = {};

    // Count votes
    gameState.players.forEach((_, index) => {
        voteCounts[index] = gameState.votes[index] || 0;
    });

    // Find player with most votes
    let maxVotes = 0;
    let suspectIndex = -1;

    Object.entries(voteCounts).forEach(([index, count]) => {
        if (count > maxVotes) {
            maxVotes = count;
            suspectIndex = parseInt(index);
        }
    });

    const isCorrect = suspectIndex === gameState.impostorIndex;
    const impostorName = gameState.players[gameState.impostorIndex];
    const suspectName = suspectIndex >= 0 ? gameState.players[suspectIndex] : 'Nadie';

    // Build results HTML
    let resultsHTML = '';

    if (isCorrect) {
        resultsHTML = `
            <div class="result-icon">🎉</div>
            <h2 class="result-title result-win">¡GANARON LOS INOCENTES!</h2>
            <p class="result-message">
                Encontraron al impostor correctamente.<br>
                <strong>${impostorName}</strong> era el impostor.
            </p>
        `;
    } else {
        resultsHTML = `
            <div class="result-icon">😈</div>
            <h2 class="result-title result-lose">¡EL IMPOSTOR SIGUE LIBRE!</h2>
            <p class="result-message">
                Votaron por <strong>${suspectName}</strong>, pero el impostor era <strong>${impostorName}</strong>.<br>
                Pueden votar de nuevo o iniciar un nuevo juego.
            </p>
        `;
    }

    // Add vote breakdown
    resultsHTML += '<div class="vote-results">';
    gameState.players.forEach((player, index) => {
        const votes = voteCounts[index] || 0;
        const isImpostor = index === gameState.impostorIndex;
        resultsHTML += `
            <div class="vote-result-item">
                <span class="vote-result-name">
                    ${player} ${isImpostor ? '🎭' : ''}
                </span>
                <span class="vote-result-count">${votes} voto${votes !== 1 ? 's' : ''}</span>
            </div>
        `;
    });
    resultsHTML += '</div>';

    resultsContent.innerHTML = resultsHTML;

    // Show/hide new vote button
    if (isCorrect) {
        newVoteBtn.style.display = 'none';
    } else {
        newVoteBtn.style.display = 'inline-block';
    }

    showPhase(resultsPhase);
}

function startNewVoting() {
    gameState.votingRound++;
    startVoting();
}

function restartGame() {
    gameState.players = [];
    gameState.impostorIndex = -1;
    gameState.secretWord = '';
    gameState.currentRevealIndex = 0;
    gameState.votes = {};
    gameState.votingRound = 1;
    gameState.customMode = false;

    playerCountInput.value = '5';
    customWordInput.value = '';
    customPlayerCountInput.value = '5';
    customWordGroup.classList.add('hidden');
    customPlayerCountGroup.classList.add('hidden');
    showPhase(setupPhase);
}

// Initialize
showPhase(setupPhase);

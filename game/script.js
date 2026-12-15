const boardElement = document.getElementById('board');
const movesElement = document.getElementById('moves');
const timerElement = document.getElementById('timer');
const messageElement = document.getElementById('message');

let tiles = [1, 2, 3, 4, 5, 6, 7, 8, ""];
let moves = 0;
let timer = 0;
let timerInterval = null;
let isPlaying = false;

function shuffle() {
    // Lakukan perpindahan acak yang valid agar puzzle pasti solvable
    for (let i = 0; i < 100; i++) {
        const emptyIdx = tiles.indexOf("");
        const validMoves = getValidMoves(emptyIdx);
        const randomMove = validMoves[Math.floor(Math.random() * validMoves.length)];
        
        // Swap
        tiles[emptyIdx] = tiles[randomMove];
        tiles[randomMove] = "";
    }
    // Pastikan tidak langsung menang di awal
    if (checkWin()) {
        shuffle();
    }
}

function getValidMoves(emptyIdx) {
    const row = Math.floor(emptyIdx / 3);
    const col = emptyIdx % 3;
    let valid = [];

    if (row > 0) valid.push(emptyIdx - 3); // Atas
    if (row < 2) valid.push(emptyIdx + 3); // Bawah
    if (col > 0) valid.push(emptyIdx - 1); // Kiri
    if (col < 2) valid.push(emptyIdx + 1); // Kanan

    return valid;
}

function render() {
    boardElement.innerHTML = "";
    tiles.forEach((tile, index) => {
        const tileDiv = document.createElement('div');
        tileDiv.classList.add('tile');
        if (tile === "") {
            tileDiv.classList.add('empty');
        } else {
            tileDiv.innerText = tile;
            tileDiv.addEventListener('click', () => handleTileClick(index));
        }
        boardElement.appendChild(tileDiv);
    });
    movesElement.innerText = moves;
}

function handleTileClick(index) {
    const emptyIdx = tiles.indexOf("");
    const validMoves = getValidMoves(emptyIdx);

    if (validMoves.includes(index)) {
        if (!isPlaying) {
            startTimer();
            isPlaying = true;
        }

        // Geser ubin
        tiles[emptyIdx] = tiles[index];
        tiles[index] = "";
        moves++;
        render();

        if (checkWin()) {
            stopTimer();
            messageElement.innerText = `🎉 Selamat! Kamu menang dalam ${moves} langkah & ${timer} detik!`;
            disableBoard();
        }
    }
}

function disableBoard() {
    const tileElements = document.querySelectorAll('.tile');
    tileElements.forEach(el => el.style.pointerEvents = 'none');
}

function checkWin() {
    const winningState = [1, 2, 3, 4, 5, 6, 7, 8, ""];
    return tiles.every((val, i) => val === winningState[i]);
}

function startTimer() {
    timer = 0;
    timerElement.innerText = timer;
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timer++;
        timerElement.innerText = timer;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    isPlaying = false;
}

function initGame() {
    stopTimer();
    moves = 0;
    messageElement.innerText = "";
    shuffle();
    render();
}

// Jalankan game pertama kali
initGame();
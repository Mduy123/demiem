const playersContainer = document.getElementById("playersContainer");
const playerCount = 5;
const scores = new Array(playerCount).fill(0);

// Tạo giao diện cho 5 người chơi
for (let i = 0; i < playerCount; i++) {
  const div = document.createElement("div");
  div.className = "player";
  div.innerHTML = `
    <input type="text" id="name${i}" placeholder="Tên người chơi ${i + 1}">
    <div id="score${i}" class="score">0</div>
    <input type="number" id="add${i}" placeholder="Nhập điểm cộng">
    <button onclick="addScore(${i})">OK</button>
  `;
  playersContainer.appendChild(div);
}

// Hàm cộng điểm cho người chơi
function addScore(index) {
  const input = document.getElementById(`add${index}`);
  const scoreDiv = document.getElementById(`score${index}`);
  const value = parseInt(input.value) || 0;
  scores[index] += value;
  scoreDiv.textContent = scores[index];
  input.value = "";

  checkWinner();
}

// Kiểm tra xem có ai đạt điểm mục tiêu chưa
function checkWinner() {
  const goal = parseInt(document.getElementById("finalInput").value);
  if (!goal || isNaN(goal)) return;

  const reached = scores.some(s => s >= goal);
  if (reached) {
    showResult();
  }
}

// Hiển thị kết quả khi có người thắng
function showResult() {
  const data = scores.map((s, i) => ({
    name: document.getElementById(`name${i}`).value || `Người chơi ${i + 1}`,
    score: s
  }));

  // Sắp xếp theo điểm giảm dần
  data.sort((a, b) => b.score - a.score);

  const winner = data[0];
  const second = data[1];

  const text = `
    🏁 <b>Trò chơi kết thúc!</b><br><br>
    🥇 Người đứng nhất: <b>${winner.name}</b> (${winner.score} điểm)<br>
    🥈 Người đứng nhì: <b>${second.name}</b> (${second.score} điểm)
  `;
  document.getElementById("winnerText").innerHTML = text;
  document.getElementById("resultBox").style.display = "block";
}

// Khởi động lại trò chơi
function resetGame() {
  for (let i = 0; i < playerCount; i++) {
    document.getElementById(`name${i}`).value = "";
    document.getElementById(`score${i}`).textContent = "0";
    document.getElementById(`add${i}`).value = "";
    scores[i] = 0;
  }
  document.getElementById("finalInput").value = "";
  document.getElementById("resultBox").style.display = "none";
}

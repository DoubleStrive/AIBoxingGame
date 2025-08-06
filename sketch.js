// 遊戲狀態變數
let gameState = 'start'; // 'start', 'playing', 'gameOver'

// 分數
let playerScore = 0;
let opponentScore = 0;
const winningScore = 10;

// 玩家狀態
let playerAction = 'idle'; // 'idle', 'punchLeft', 'punchRight', 'blocking'
let playerActionTimer = 0;
const PUNCH_DURATION = 30; // 拳擊動畫的幀數

// 對手狀態
let opponentAction = 'idle'; // 'idle', 'punching', 'blocking'
let opponentActionTimer = 0;
let opponentDecisionTimer = 120; // 對手決定下一個動作的計時器

function setup() {
  createCanvas(800, 600);
  textAlign(CENTER, CENTER);
  textFont('Arial');
}

function draw() {
  background(50); // 深灰色背景

  switch (gameState) {
    case 'start':
      drawStartScreen();
      break;
    case 'playing':
      runGame();
      break;
    case 'gameOver':
      drawGameOverScreen();
      break;
  }
}

// ---------------------------------
// 遊戲主循環
// ---------------------------------
function runGame() {
  drawRing(); // 繪製拳擊場
  handlePlayerInput();
  handleOpponentAI();
  updateActions();
  checkHits();
  
  drawOpponent();
  drawPlayerGloves();
  drawUI();

  checkWinCondition();
}

// ---------------------------------
// 繪圖函式
// ---------------------------------

function drawRing() {
  // 地板
  noStroke();
  fill(100, 80, 70); // 咖啡色地板
  rect(0, height / 2, width, height / 2);

  // 繩索
  stroke(255);
  strokeWeight(10);
  line(0, height / 2, width, height / 2);
  strokeWeight(5);
  line(0, height / 2 + 50, width, height / 2 + 50);
  line(0, height / 2 + 100, width, height / 2 + 100);

  // 遠處的觀眾 (簡化)
  fill(30, 30, 40);
  rect(0, 0, width, height/2);
}

function drawPlayerGloves() {
  let gloveY = height - 150;
  let gloveSize = 100;

  // 左拳套
  let leftGloveX = width / 4;
  if (playerAction === 'punchLeft') {
    // 拳擊動畫：向前移動
    let progress = (PUNCH_DURATION - playerActionTimer) / PUNCH_DURATION;
    leftGloveX += sin(progress * PI) * 100; // 使用sin來製造先快後慢的效果
  }
  
  // 右拳套
  let rightGloveX = width * 3 / 4;
  if (playerAction === 'punchRight') {
    let progress = (PUNCH_DURATION - playerActionTimer) / PUNCH_DURATION;
    rightGloveX -= sin(progress * PI) * 100;
  }
  
  // 防守時拳套上移
  if (playerAction === 'blocking') {
      gloveY -= 100;
      leftGloveX = width / 2 - 100;
      rightGloveX = width / 2 + 100;
  }

  // 繪製拳套
  stroke(255);
  strokeWeight(4);
  fill(0, 0, 200); // 藍色拳套
  ellipse(leftGloveX, gloveY, gloveSize, gloveSize * 1.2);
  ellipse(rightGloveX, gloveY, gloveSize, gloveSize * 1.2);
}

function drawOpponent() {
  let opponentX = width / 2;
  let opponentY = height / 2 - 80;
  let headSize = 80;
  let bodyW = 120;
  let bodyH = 150;

  // 身體
  fill(200, 0, 0); // 紅色
  noStroke();
  rectMode(CENTER);
  rect(opponentX, opponentY + bodyH/2, bodyW, bodyH);
  
  // 頭部
  fill(255, 220, 185); // 膚色
  ellipse(opponentX, opponentY, headSize, headSize);
  
  // 拳套
  fill(200, 0, 0); // 紅色拳套
  if (opponentAction === 'blocking') {
    // 防守姿勢
    ellipse(opponentX - 40, opponentY, 50, 50);
    ellipse(opponentX + 40, opponentY, 50, 50);
  } else if (opponentAction === 'punching') {
    // 攻擊姿勢 (簡化為向前伸)
    ellipse(opponentX, opponentY + 100, 60, 60);
  } else {
    // 待機姿勢
    ellipse(opponentX - 60, opponentY + 80, 50, 50);
    ellipse(opponentX + 60, opponentY + 80, 50, 50);
  }
  rectMode(CORNER); // 恢復預設繪圖模式
}

function drawUI() {
  // 分數板
  textSize(48);
  fill(255, 255, 0);
  stroke(0);
  strokeWeight(4);
  
  // 玩家分數
  textAlign(LEFT, TOP);
  text(`你: ${playerScore}`, 20, 20);
  
  // 對手分數
  textAlign(RIGHT, TOP);
  text(`對手: ${opponentScore}`, width - 20, 20);

  textAlign(CENTER, CENTER); // 恢復
}

// ---------------------------------
// 遊戲邏輯函式
// ---------------------------------

function handlePlayerInput() {
  // 優先處理「結束防守」的狀況
  // 如果玩家正在防守，但空白鍵已經沒有被按著了，就改回閒置狀態
  if (playerAction === 'blocking' && !keyIsDown(32)) {
    playerAction = 'idle';
  }

  // 只有在「閒置」狀態下，才能發動新動作 (揮拳或開始防守)
  if (playerAction === 'idle') {
    if (keyIsDown(65)) { // 'A' 鍵
      playerAction = 'punchLeft';
      playerActionTimer = PUNCH_DURATION;
    } else if (keyIsDown(68)) { // 'D' 鍵
      playerAction = 'punchRight';
      playerActionTimer = PUNCH_DURATION;
    } else if (keyIsDown(32)) { // 空白鍵
      playerAction = 'blocking';
    }
  }
}

function handleOpponentAI() {
  opponentDecisionTimer--;
  if (opponentDecisionTimer <= 0) {
    if (opponentAction === 'idle') {
      let choice = random();
      if (choice < 0.6) { // 60% 機率攻擊
        opponentAction = 'punching';
        opponentActionTimer = PUNCH_DURATION + 10; // 攻擊時間稍長
      } else { // 40% 機率防守
        opponentAction = 'blocking';
        opponentActionTimer = 60; // 防守持續一段時間
      }
    }
    // 重置決策計時器
    opponentDecisionTimer = random(60, 180); // 在1到3秒之間做下一個決定
  }
}

function updateActions() {
  // 更新玩家動作計時器
  if (playerActionTimer > 0) {
    playerActionTimer--;
    if (playerActionTimer === 0) {
      playerAction = 'idle';
    }
  }

  // 更新對手動作計時器
  if (opponentActionTimer > 0) {
    opponentActionTimer--;
    if (opponentActionTimer === 0) {
      opponentAction = 'idle';
    }
  }
}

function checkHits() {
    // 檢查玩家是否擊中 (只在拳擊動畫中途判定一次)
    if ((playerAction === 'punchLeft' || playerAction === 'punchRight') && playerActionTimer === PUNCH_DURATION / 2) {
        if (opponentAction !== 'blocking') {
            playerScore++;
            console.log("Player scores!");
        }
    }

    // 檢查對手是否擊中 (只在拳擊動畫中途判定一次)
    if (opponentAction === 'punching' && opponentActionTimer === PUNCH_DURATION / 2) {
        if (playerAction !== 'blocking') {
            opponentScore++;
            console.log("Opponent scores!");
        }
    }
}


function checkWinCondition() {
  if (playerScore >= winningScore || opponentScore >= winningScore) {
    gameState = 'gameOver';
  }
}

function resetGame() {
    playerScore = 0;
    opponentScore = 0;
    playerAction = 'idle';
    opponentAction = 'idle';
    playerActionTimer = 0;
    opponentActionTimer = 0;
    opponentDecisionTimer = 120;
}

// ---------------------------------
// 遊戲畫面狀態
// ---------------------------------

function drawStartScreen() {
  background(20, 40, 80);
  fill(255);
  textSize(64);
  text('第一人稱拳擊', width / 2, height / 2 - 100);
  
  textSize(32);
  text('A鍵: 左拳  |  D鍵: 右拳', width / 2, height / 2 + 20);
  text('按住 空白鍵: 防守', width / 2, height / 2 + 70);
  
  textSize(24);
  text('先得10分者獲勝', width / 2, height / 2 + 150);
  text('點擊滑鼠開始遊戲', width / 2, height / 2 + 200);
}

function drawGameOverScreen() {
  let winner = playerScore >= winningScore ? '你贏了！' : '你輸了...';
  
  background(0, 0, 0, 150); // 半透明黑色背景
  fill(255);
  textSize(80);
  text('遊戲結束', width / 2, height / 2 - 100);
  
  fill(255, 255, 0);
  textSize(60);
  text(winner, width / 2, height / 2);

  fill(255);
  textSize(24);
  text('點擊滑鼠重新開始', width / 2, height / 2 + 100);
}

function mousePressed() {
  if (gameState === 'start') {
    gameState = 'playing';
  } else if (gameState === 'gameOver') {
    resetGame();
    gameState = 'start';
  }
}

// 讓 A, D, 空白鍵只觸發遊戲邏輯，不捲動頁面
function keyPressed() {
    if (keyCode === 65 || keyCode === 68 || keyCode === 32) {
        return false;
    }
}
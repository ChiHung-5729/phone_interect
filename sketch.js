const BALL_DIAMETER = 60;
const BALL_RADIUS = BALL_DIAMETER / 2;

let permissionGranted = false; // 記錄是否已取得體感權限
let ballX;                     // 球的 X 座標
let ballY;                     // 球的 Y 座標
let ballColor;                 // 球的顏色

// HTML 介面元素參考
let startBtn;
let permissionPrompt;
let hintText;

function setup() {
  const canvas = createCanvas(windowWidth, windowHeight);
  canvas.parent("canvas-container");

  // 一開始把球放在畫布正中央，設定初始顏色
  ballX = width / 2;
  ballY = height / 2;
  ballColor = color(255, 180, 0);

  // 綁定 HTML 介面事件（元件結構與樣式交由 HTML / CSS 管理）
  initUI();
}

function initUI() {
  startBtn = document.getElementById("start-btn");
  permissionPrompt = document.getElementById("permission-prompt");
  hintText = document.getElementById("hint-text");

  startBtn.addEventListener("click", requestAccess);
}

// 取得權限後切換介面狀態
function enableSensors() {
  permissionGranted = true;
  startBtn.classList.add("hidden");
  permissionPrompt.classList.add("hidden");
  hintText.classList.remove("hidden");
}

// 處理 iOS Safari 權限詢問與 Android 直接放行的函式
function requestAccess() {
  if (
    typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function"
  ) {
    // 如果是 iPhone Safari，跳出系統權限詢問視窗
    DeviceOrientationEvent.requestPermission()
      .then((response) => {
        if (response === "granted") {
          enableSensors();
        }
      })
      .catch(console.error);
  } else {
    // 如果是 Android Chrome 或一般瀏覽器，直接開啟
    enableSensors();
  }
}

function draw() {
  background(30, 30, 40, 40); // 加上一點半透明背景，讓球移動時有漂亮的殘影！

  if (!permissionGranted) {
    return;
  }

  // 1. 讀取左右傾斜 (rotationY) 與前後傾斜 (rotationX)，轉換成移動速度
  const speedX = map(rotationY, -45, 45, -100, 100);
  const speedY = map(rotationX, -45, 45, -100, 100);

  // 2. 讓球跟著傾斜方向滾動，並用 constrain() 限制球不要跑出螢幕外
  ballX = constrain(ballX + speedX, BALL_RADIUS, width - BALL_RADIUS);
  ballY = constrain(ballY + speedY, BALL_RADIUS, height - BALL_RADIUS);

  // 3. 畫出體感滾動球
  noStroke();
  fill(ballColor);
  circle(ballX, ballY, BALL_DIAMETER);
}

// 當手機被「用力搖晃」時自動觸發（p5.js 內建函式）
function deviceShaken() {
  if (permissionGranted) {
    // 隨機換成一個亮麗的 RGB 顏色
    ballColor = color(random(100, 255), random(100, 255), random(100, 255));
  }
}

// 自動調整視窗大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  ballX = constrain(ballX, BALL_RADIUS, width - BALL_RADIUS);
  ballY = constrain(ballY, BALL_RADIUS, height - BALL_RADIUS);
}
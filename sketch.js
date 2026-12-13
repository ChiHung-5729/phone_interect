let permissionGranted = false; // 記錄是否已取得體感權限
let ballX, ballY;              // 球的位置
let ballColor;                 // 球的顏色

function setup() {
  createCanvas(windowWidth, windowHeight);

  // 一開始把球放在畫布正中央，設定初始顏色
  ballX = width / 2;
  ballY = height / 2;
  ballColor = color(255, 180, 0);

  // 建立一顆跨平台通用的啟動按鈕（iPhone 與 Android 都要按這顆開始）
  let btn = createButton("點擊啟動手機傾斜與搖晃感測");
  btn.position(20, 20);
  btn.style("font-size", "16px");
  btn.style("padding", "10px 15px");
  btn.mousePressed(requestAccess);
}

// 處理 iOS Safari 權限詢問與 Android 直接放行的函式（直接複製即可）
function requestAccess() {
  if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
    // 如果是 iPhone Safari，跳出系統權限詢問視窗
    DeviceOrientationEvent.requestPermission()
      .then(function (response) {
        if (response == "granted") {
          permissionGranted = true;
        }
      })
      .catch(console.error);
  } else {
    // 如果是 Android Chrome，直接開啟
    permissionGranted = true;
  }
}

function draw() {
  background(30, 30, 40, 40); // 加上一點半透明背景，讓球移動時有漂亮的殘影！

  if (permissionGranted == false) {
    fill(255);
    textAlign(CENTER, CENTER);
    textSize(18);
    text("請先點擊左上角按鈕允許感測器", width / 2, height / 2);
    return;
  }

  // 1. 讀取左右傾斜 (rotationY) 與前後傾斜 (rotationX)，轉換成移動速度
  let speedX = map(rotationY, -45, 45, -10, 10);
  let speedY = map(rotationX, -45, 45, -10, 10);

  // 2. 讓球跟著傾斜方向滾動，並用 constrain() 限制球不要跑出螢幕外
  ballX = constrain(ballX + speedX, 30, width - 30);
  ballY = constrain(ballY + speedY, 30, height - 30);

  // 3. 畫出體感滾動球
  noStroke();
  fill(ballColor);
  circle(ballX, ballY, 60);

  // 顯示操作提示與角度數值
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  text("傾斜手機控制方向｜用力搖一搖手機換顏色！", width / 2, height - 50);
}

// 當手機被「用力搖晃」時自動觸發（p5.js 內建函式）
function deviceShaken() {
  if (permissionGranted == true) {
    // 隨機換成一個亮麗的 RGB 顏色
    ballColor = color(random(100, 255), random(100, 255), random(100, 255));
  }
}

//自動調整視窗大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
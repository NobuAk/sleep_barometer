// タップ開始時間を保存する変数
let startTime;

// ゲーム1, ゲーム2の反応時間を保存
let reaction1 = null;
let reaction2 = null;

// 今どちらのゲームか管理(1 or 2)
let currentGame = 1;

// アプリ開始
function startApp() {
    // 初期化処理
    reaction1 = null;
    reaction2 = null;
    currentGame = 1;

    // 結果表示を消す
    document.getElementById("result").innerHTML = "";

    // スタートボタンを隠す
    document.getElementById("startBtn").style.display = "none";

    // ゲーム開始
    startGame();
}

// ゲーム開始関数
function startGame() {

    // ゲームエリアを取得
    const game = document.getElementById("game");

    // 最初は待機メッセージを表示
    game.innerHTML = "色が変わったらタップしてください...";

    // ランダムな待ち時間を作る
    const delay = Math.random() * 2000 + 1000;

    // 指定時間後に実行される処理
    setTimeout(() => {
        game.innerHTML = "<button onclick='tap()' style='background:green'>タップ！</button>";
        startTime = Date.now();
    }, delay);
}

// タップされた時の処理
function tap() {
    // 反応にかかった時間(ms) = 今の時間 - スタート時間
    const date_now = Date.now();
    const reaction = date_now - startTime;
    
    // 結果表示エリアに反応時間を表示
    const game = document.getElementById("game");
    const result = document.getElementById("result");

    // ゲーム1の場合
    if (currentGame === 1) {
        
        // 記録保存
        reaction1 = reaction;

        // 次へボタン表示
        game.innerHTML = "<button onclick='nextGame()'>次へ</button>";
        
        result.innerHTML = "ゲーム1 完了: " + reaction1 + "ms";
    }

    // ゲーム2の場合
    else if (currentGame === 2) {

        // 記録保存
        reaction2 = reaction;

        // 結果表示へ
        showResult();
    }
}

function nextGame() {
    // 今はゲーム2
    currentGame = 2;

    // 同じロジックで再スタート
    startGame();
}

// 最終結果表示
function showResult(r1, r2) {
    const game = document.getElementById("game");
    const result = document.getElementById("result");

    // ゲームエリアを空にする
    game.innerHTML = "";

    // 判定
    let state = "調整モード";

    if (reaction1 < 400 && reaction2 < 400) {
        state = "通常モード";
    }

    // 結果表示
    result.innerHTML = `
        ゲーム1: ${reaction1}ms<br>
        ゲーム2: ${reaction2}ms<br>
        今日の状態: ${state}
    `;

    // スタートボタン復活
    document.getElementById("startBtn").style.display = "inline-block";
}
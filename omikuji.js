// おみくじの結果を用意する
const results = ["大吉", "中吉", "小吉", "吉", "末吉", "凶"];

// ボタンと結果を表示する場所を取得する
const drawButton = document.getElementById("drawButton");
const result = document.getElementById("result");

// ボタンが押されたときに実行する
 drawButton.addEventListener("click", function () {
  // 配列からランダムに1つ選ぶ
  const randomIndex = Math.floor(Math.random() * results.length);
  result.textContent = "結果は「" + results[randomIndex] + "」です。";
});

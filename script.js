function showPage(page) {
    const content = document.getElementById("content");
    
    // 📚 Beginner Guide
    if (page === "learn") {
        content.innerHTML = `
        <div class="card">
        <h2>📚 NISAとは？</h2>
        <p>
        NISA（少額投資非課税制度）は、投資で得た利益（配当・売却益）が
        非課税になる日本の制度です。
        </p>
        </div>
        
        <div class="card">
        <h2>🆕 新NISA（2024〜）</h2>
        <ul>
        <li>非課税期間：無期限</li>
        <li>年間投資枠：最大360万円</li>
        <li>生涯投資枠：1800万円</li>
        </ul>
        </div>
        
        <div class="card">
        <h2>💡 つみたて投資枠</h2>
        <p>
        長期・分散・積立を目的とした投資枠。
        投資初心者に最適で、リスクを抑えながら資産形成できます。
        </p>
        </div>
        
        <div class="card">
        <h2>📈 成長投資枠</h2>
        <p>
        個別株やETFなど、より自由な投資が可能。
        リターンは大きいがリスクも高い。
        </p>
        </div>
        
        <div class="card">
        <h2>⚖️ メリット・デメリット</h2>
        <p><b>メリット</b></p>
        <ul>
        <li>税金がかからない</li>
        <li>長期投資に最適</li>
        </ul>
        <p><b>デメリット</b></p>
        <ul>
        <li>元本保証なし</li>
        <li>損益通算できない</li>
        </ul>
        </div>
        
        <div class="card">
        <h2>🧠 投資戦略（重要）</h2>
        <p>
        ・長期投資（20年以上）
        ・分散投資（全世界ETFなど）
        ・ドルコスト平均法（毎月一定額）
        </p>
        </div>

        `;
        }

    //紹介
    if (page === "guide") {
        content.innerHTML = `
        <div class="card">
        <h2>📘 おすすめ投資商品</h2>
        </div>
        
        <div class="card">
        <h3>🚀 FANG+（ハイテク株）</h3>
        <p>
        アメリカの主要テック企業（Apple、Amazon、Googleなど）に集中投資する商品です。
        </p>
        <p><strong>メリット：</strong></p>
        <ul>
        <li>成長性が非常に高い</li>
        <li>短期間でも大きく伸びる可能性</li>
        </ul>
        <p>
        👉 <a href="https://www.daiwa-am.co.jp/funds/detail/3360/detail_top.html" target="_blank">
        このサイトで見れます
        </a>
        </p>
        </div>
        
        <div class="card">
        <h3>🌍 オルカン（全世界株式）</h3>
        <p>
        世界中の株式に分散投資できる商品で、1つでグローバル投資が可能です。
        </p>
        <p><strong>メリット：</strong></p>
        <ul>
        <li>リスク分散が強い</li>
        <li>長期投資に向いている</li>
        </ul>
        <p>
        👉 <a href="https://www.am.mufg.jp/fund/253425.html" target="_blank">
        このサイトで見れます
        </a>
        </p>
        </div>
        
        <div class="card">
        <h3>🇺🇸 S&P500（米国500社）</h3>
        <p>
        アメリカの代表的な500社に投資する指数で、安定した成長が期待できます。
        </p>
        <p><strong>メリット：</strong></p>
        <ul>
        <li>過去の実績が強い</li>
        <li>初心者でも安心して始めやすい</li>
        </ul>
        <p>
        👉 <a href="https://www.am.mufg.jp/fund/253266.html" target="_blank">
        このサイトで見れます
        </a>
        </p>
        </div>
        
        <div class="card">
        <h3>⚠️ 注意点</h3>
        <p>
        投資にはリスクがあります。元本割れの可能性もあるため、
        自分の判断と責任で行いましょう。
        </p>
        </div>
        `;
        }
        
        
    
    // 📊 Dashboard
    if (page === "dashboard") {
        content.innerHTML = `
        <div class="card">
        <h2>📊 資産成長グラフ</h2>
        <canvas id="myChart"></canvas>
        </div>
        
        <div class="card">
        <h3>📘 このグラフについて</h3>
        <p>
        毎月一定額を投資した場合の資産の増え方をシミュレーションしています。
        時間が経つほど、複利の効果によって資産が大きく増えていくのが特徴です。
        </p>
        </div>
        
        <div class="card">
        <h3>👀 見方</h3>
        <ul>
        <li>横軸：投資期間（年数）</li>
        <li>縦軸：資産額（万円）</li>
        <li>右に行くほど将来</li>
        </ul>
        </div>
        
        <div class="card">
        <h3>💡 ポイント</h3>
        <p>
        投資は短期で見ると増減がありますが、
        長期で続けることで安定した成長が期待できます。
        </p>
        </div>
        `;
        
        setTimeout(() => {
        const ctx = document.getElementById('myChart');
        
        new Chart(ctx, {
        type: 'line',
        data: {
        labels: ["1年","5年","10年","20年"],
        datasets: [{
        label: "資産成長",
        data: [36, 200, 500, 1200],
        borderWidth: 2
        }]
        }
        });
        }, 100);
        }
        
    // 🧮 Simulator
    if (page === "simulator") {
        content.innerHTML = `
        <div class="card">
        <h2>💰 投資シミュレーター（複利＋グラフ）</h2>
        
        <p>毎月の投資額（円）</p>
        <input type="number" id="amount" placeholder="例：30000">
        
        <p>投資年数</p>
        <input type="number" id="years" placeholder="例：20">
        
        <p>年利（%）</p>
        <input type="number" id="rate" placeholder="例：5">
        
        <br><br>
        <button onclick="calculate()">計算</button>
        
        <h3 id="result"></h3>
        </div>
        
        <div class="card">
        <canvas id="simChart"></canvas>
        </div>
        
        <div class="card">
        <h3>📘 このシミュレーターについて</h3>
        <p>
        毎月一定額を投資し、年利に応じて複利で資産が増える場合の将来額を計算しています。
        実際の市場では価格の変動がありますが、長期投資のイメージとして参考になります。
        </p>
        </div>
        
        <div class="card">
        <h3>👀 ポイント</h3>
        <ul>
        <li>利回りが高いほど資産は大きく成長する</li>
        <li>投資期間が長いほど複利効果が強くなる</li>
        <li>早く始めることが重要</li>
        </ul>
        </div>
        
        <div class="card">
        <h3>💡 メッセージ</h3>
        <p>
        投資は一度に大きく増やすものではなく、
        継続することで少しずつ資産を増やしていくものです。
        無理のない範囲で、長期的に取り組むことが大切です。
        </p>
        </div>
        `;
        }
    // 📈 Future
    if (page === "future") {
        content.innerHTML = `
        <div class="card">
        <h2>📈 未来の資産シナリオ</h2>
        <canvas id="futureChart"></canvas>
        </div>
        
        <div class="card">
        <h2>💰 シナリオ比較</h2>
        <p>毎月3万円を投資した場合</p>
        <ul>
        <li>5年後：約200万円</li>
        <li>10年後：約500万円</li>
        <li>20年後：約1200万円</li>
        </ul>
        </div>
        
        <div class="card">
        <h2>⚠️ リスクと現実</h2>
        <p>
        投資は必ず増えるわけではなく、
        短期では下がることもあります。
        しかし長期では成長する可能性が高いです。
        </p>
        </div>
        
        <div class="card">
        <h2>🧠 投資の本質</h2>
        <p>
        重要なのは「タイミング」ではなく「継続」。
        感情に左右されず、コツコツ続けることが成功の鍵です。
        </p>
        </div>
        
        <div class="card">
        <h2> Message</h2>
        <p>
       NISAは将来の資産形成のために、多くの人にとって有効な制度です。
       早く始めて長く続けることで、複利の力を活かし資産を増やすことが期待できます。
        </p>
        </div>
        `;
        
        setTimeout(() => {
        const ctx = document.getElementById('futureChart');
        
        new Chart(ctx, {
        type: 'line',
        data: {
        labels: ["1年","5年","10年","20年"],
        datasets: [{
        label: "資産成長",
        data: [36, 200, 500, 1200],
        borderWidth: 2
        }]
        }
        });
        }, 100);
        }
        
    
    // ❤️ Secret
    if (page === "secret") {
        content.innerHTML = `
        <div class="card" style="text-align:center">
        <h2>Secret Message</h2>
        
        <p id="message" style="font-size:20px; margin-top:20px;"></p>
        
        <button onclick="playMessage()">▶ メッセージを見る</button>
        
        <br><br>
        <audio id="bgm" src="music.mp3"></audio>
        </div>
        `;
        }
    }
    
    // 複利っぽい計算
    let chart; // グローバル

    function calculate() {
    const amount = Number(document.getElementById("amount").value);
    const years = Number(document.getElementById("years").value);
    const rate = Number(document.getElementById("rate").value) / 100;
    
    const months = years * 12;
    let total = 0;
    
    let labels = [];
    let data = [];
    
    for (let i = 0; i < months; i++) {
    total = (total + amount) * (1 + rate / 12);
    
    // 1年ごとに記録
    if ((i + 1) % 12 === 0) {
    labels.push((i + 1) / 12 + "年");
    data.push(Math.round(total));
    }
    }
    
    // 結果表示
    document.getElementById("result").innerText =
    "将来の資産：約 " + total.toLocaleString() + " 円";
    
    // グラフ描画
    const ctx = document.getElementById("simChart");
    
    if (chart) {
    chart.destroy(); // 前のグラフ削除
    }
    
    chart = new Chart(ctx, {
    type: "line",
    data: {
    labels: labels,
    datasets: [{
    label: "資産推移",
    data: data,
    borderWidth: 2
    }]
    }
    });
    }
        
        
    // 最初に表示
    window.onload = function() {
    showPage("learn");
    };
    const text = "頑張れ Ko Si & グミちゃん、いつも応援してますからね！";
let i = 0;

function playMessage() {
const msg = document.getElementById("message");
const audio = document.getElementById("bgm");

// 初期化
msg.innerHTML = "";
i = 0;

// 音楽スタート
audio.currentTime = 0;
audio.play();

// 文字スタート（ここ超重要）
typeWriter();
}

function typeWriter() {
const msg = document.getElementById("message");

if (i < text.length) {
msg.innerHTML += text.charAt(i);
i++;
setTimeout(typeWriter, 350);
}
}

        
//"頑張れ Ko Si & グミちゃん、いつも応援してますからね！"
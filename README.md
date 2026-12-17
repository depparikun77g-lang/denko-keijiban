# 電光掲示板（オフライン版）

iPadのSafariで開いて「ホーム画面に追加」すると、アプリのように使える電光掲示板です。
一度開けば、そのあとはネットがなくても動きます。事業所名や個人の情報は入っていません（見本の文面だけ）。

## 公開のしかた（GitHub Pages）
1. GitHubに Public のリポジトリ `denko-keijiban` を作る
2. このフォルダの中身（index.html、sw.js、manifest.json、アイコン、fonts/）を、そのリポジトリのいちばん上に入れて main にプッシュする
3. リポジトリの Settings → Pages で、Branch を `main`、フォルダを `/ (root)` にして保存する
4. 数分後、https://depparikun77g-lang.github.io/denko-keijiban/ で開ける

## 中身
- index.html：電光掲示板の本体
- sw.js：ネットなしで動かすために、ファイルを端末にしまう仕組み（サービスワーカー）
- manifest.json：ホーム画面に追加したときの名前とアイコン
- fonts/：文字の形（DotGothic16、M PLUS 1p、Noto Sans JP。どれも自由に配ってよい OFL というライセンス。fonts/OFL.txt）

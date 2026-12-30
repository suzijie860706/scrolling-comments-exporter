# B站彈幕匯出（for Bilibili） / Scrolling Comments Exporter (for Bilibili)

一個輕量、重視隱私的 Chrome 擴充功能，可將目前 Bilibili 影片的彈幕下載為 `.txt` 文字檔，並可自由選擇是否包含時間點。

A lightweight, privacy-focused Chrome extension that exports scrolling comments (danmaku) from the current Bilibili video as a `.txt` file, with optional timestamps.

- **版本 / Version**：`1.3.2`
- **隱私權政策 / Privacy Policy**：[PRIVACY.md](PRIVACY.md)
- **聯絡方式 / Contact**：[suzijie860706@gmail.com](mailto:suzijie860706@gmail.com)

---

## 繁體中文

### 功能特色
- 一鍵將 Bilibili 影片彈幕匯出為 UTF-8 編碼的 `.txt` 文字檔。
- 可勾選是否包含時間點（例如 `[01:23] 彈幕內容`），並自動記住上次勾選狀態。
- 支援多 P 影片（檔名自動加上 `_P{頁數}` 後綴）。
- 自動移除檔名不允許的字元並限制長度。
- 內建三語介面：繁體中文（`zh_TW`）、簡體中文（`zh_CN`）、英文（`en`）。
- 支援深色與淺色系統主題。

### 隱私與權限
本擴充功能**不會**收集或上傳任何使用者資料至開發者或第三方伺服器，所有處理皆於本機瀏覽器完成。僅申請以下最小必要權限：
- `activeTab`：僅在點擊擴充功能圖示時存取目前分頁。
- `scripting`：僅在點擊「下載彈幕」時於目前 Bilibili 影片頁讀取彈幕資料。

詳情請參閱 [PRIVACY.md](PRIVACY.md)。

### 使用方式
1. 前往 Bilibili 影片頁面（網址需包含 `/video/BV...`）。
2. 點擊瀏覽器工具列上的「彈幕匯出」圖示。
3. 視需要勾選「包含時間點」。
4. 點擊「下載彈幕」，瀏覽器會自動下載 `.txt` 檔案。

### 本機安裝（開發者模式）
1. 下載或 clone 本儲存庫：
   ```powershell
   git clone https://github.com/suzijie860706/scrolling-comments-exporter.git
   ```
2. 在 Chrome 開啟 `chrome://extensions/`。
3. 開啟右上角的「**開發人員模式**」。
4. 點擊「**載入未封裝項目**」，選擇本專案資料夾。

---

## English

### Features
- Export Bilibili video scrolling comments (danmaku) as a UTF-8 `.txt` file in one click.
- Optional timestamps (e.g. `[01:23] comment text`), with the checkbox state remembered automatically.
- Supports multi-part videos (`_P{part}` suffix added to filename).
- Sanitizes invalid filename characters and caps filename length.
- Localized in English (`en`), Traditional Chinese (`zh_TW`), and Simplified Chinese (`zh_CN`).
- Supports system light and dark mode.

### Privacy & Permissions
This extension does **not** collect or send any user data to the developer or any third-party server. All processing happens locally in your browser. Only the minimum required permissions are requested:
- `activeTab`: Access the current tab only when you click the extension icon.
- `scripting`: Run the fetch script on the active Bilibili video page only when you click the download button.

See [PRIVACY.md](PRIVACY.md) for full details.

### Usage
1. Open a Bilibili video page (URL containing `/video/BV...`).
2. Click the extension icon in your browser toolbar.
3. Toggle **Include timestamps** as needed.
4. Click **Download comments** to save the `.txt` file locally.

### Local Installation (Developer Mode)
1. Clone or download this repository:
   ```powershell
   git clone https://github.com/suzijie860706/scrolling-comments-exporter.git
   ```
2. Open `chrome://extensions/` in Chrome.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select this folder.

---

## 檔案結構 / Project Structure
```text
scrolling-comments-exporter/
├── _locales/
│   ├── en/messages.json
│   ├── zh_CN/messages.json
│   └── zh_TW/messages.json
├── icon16.png
├── icon48.png
├── icon128.png
├── manifest.json
├── popup.html
├── popup.js
├── PRIVACY.md
└── README.md
```

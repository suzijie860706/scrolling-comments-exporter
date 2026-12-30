# 隱私權政策 / Privacy Policy

**擴充功能名稱 / Extension Name**：B站彈幕匯出（for Bilibili） / Scrolling Comments Exporter (for Bilibili)  
**版本 / Version**：1.3.3  
**最後更新 / Last Updated**：2026-12-30  
**聯絡方式 / Contact**：[suzijie860706@gmail.com](mailto:suzijie860706@gmail.com)

---

## 繁體中文

### 1. 資料收集
本擴充功能**不會**收集、儲存、追蹤或傳送任何個人識別資訊、瀏覽紀錄或使用者行為資料至開發者或任何第三方伺服器。

### 2. 權限說明
本擴充功能僅申請以下必要權限：
- **`activeTab`**：僅在您主動點擊擴充功能圖示時，暫時存取目前分頁，以判斷是否為 Bilibili 影片頁面（`/video/BV...`）。
- **`scripting`**：僅在您點擊「下載彈幕」按鈕時，於目前 Bilibili 影片頁面執行腳本，讀取該影片的彈幕資料。

### 3. 網路請求與資料處理
- 讀取彈幕時，腳本會直接在您目前的 Bilibili 頁面內，以您現有的登入狀態（`credentials: 'include'`）向 Bilibili 官方介面（`api.bilibili.com`）請求影片資訊與彈幕 XML。
- 所有彈幕解析與文字檔（`.txt`）產生作業皆在您的**本機瀏覽器**內完成，不會上傳至任何外部伺服器。

### 4. 本機儲存
- 擴充功能僅在瀏覽器的 `localStorage` 中儲存一項介面偏好設定（`withTime`：是否勾選「包含時間點」），不包含任何個人資料。

### 5. 聯絡我們
如對本隱私權政策有任何疑問，請來信至：[suzijie860706@gmail.com](mailto:suzijie860706@gmail.com)。

---

## English

### 1. Data Collection
This extension does **not** collect, store, track, or transmit any personally identifiable information, browsing history, or user analytics to the developer or any third-party servers.

### 2. Permissions
This extension requests only the minimum required permissions:
- **`activeTab`**: Used solely to access the currently active tab when you click the extension icon, in order to verify whether it is a Bilibili video page (`/video/BV...`).
- **`scripting`**: Used solely when you click the download button to run a script on the active Bilibili video page and fetch its scrolling comments data.

### 3. Network Requests & Data Processing
- When fetching scrolling comments, the script runs directly inside the active Bilibili tab and requests video metadata and scrolling comments XML from Bilibili's official API (`api.bilibili.com`) using your existing browser session (`credentials: 'include'`).
- All parsing and `.txt` file generation happen **locally in your browser**. No data is sent to any external server.

### 4. Local Storage
- The extension stores only a single UI preference in `localStorage` (`withTime`: whether to include timestamps in the exported file). No personal data is stored.

### 5. Contact
If you have any questions regarding this Privacy Policy, please contact: [suzijie860706@gmail.com](mailto:suzijie860706@gmail.com).

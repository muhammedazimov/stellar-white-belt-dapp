# 🚀 Stellar White Belt dApp

A modern, production-ready React application for interacting with the **Stellar Testnet**. Built with **Stellar SDK**, **Freighter Wallet**, and **Tailwind CSS**.

![Stellar White Belt](https://img.shields.io/badge/Stellar-Testnet-blue?style=for-the-badge&logo=stellar)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css)

## 🌟 Features

- **Connect Wallet**: Seamless integration with [Freighter](https://www.freighter.app/) browser extension.
- **Real-time Balance**: View your XLM balance directly from the Stellar Testnet.
- **Send Transactions**: Securely send XLM payments to any Stellar address.
- **Auto-Account Detection**: Automatically updates when you switch accounts in Freighter.
- **Modern UI**: Full-screen, responsive dark mode design with glassmorphism effects.
- **Error Handling**: User-friendly alerts for network mismatches and transaction failures.

## 📸 Screenshots

### 🔐 Wallet Connected
![Wallet Connected](./screenshots/wallet-connected.png)

### 💰 Balance Display
![Balance](./screenshots/balance.png)

### 📤 Send Transaction
![Send Form](./screenshots/send-form.png)

### ✅ Successful Transaction
![Transaction Success](./screenshots/success.png)

## �🛠️ Tech Stack

- **Frontend**: [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- **Blockchain**: [stellar-sdk](https://github.com/stellar/js-stellar-sdk)
- **Wallet**: [@stellar/freighter-api](https://github.com/stellar/freighter)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [Lucide Icons](https://lucide.dev/)

## 📦 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/yourusername/stellar-white-belt.git
    cd stellar-white-belt
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the development server:**
    ```bash
    npm run dev
    ```

4.  **Open the app:**
    Visit `http://localhost:5173` in your browser.

## 🧪 How to Use (Testnet)

Since this app runs on the **Stellar Testnet**, no real money is involved. Follow these steps to get started:

1.  **Install Freighter Wallet**:
    Download the extension from [freighter.app](https://www.freighter.app/).

2.  **Enable Testnet in Freighter**:
    - Open Freighter > Settings > Network.
    - Select **"Testnet"**.

3.  **Fund Your Account**:
    - Go to the [Stellar Laboratory Account Creator](https://laboratory.stellar.org/#account-creator?network=test).
    - Click "Generate Keypair" (or use your existing public key).
    - Click **"Fund with Friendbot"** to get 10,000 free Testnet XLM.

4.  **Connect & Transact**:
    - Click **"Connect Wallet"** in the app.
    - Verify your balance loads.
    - Send XLM to another test address (e.g., generate a second one in Laboratory).

## ⚠️ Common Issues & Fixes

- **"Wallet not connected"**: Ensure you approved the connection request in Freighter.
- **"Transaction Failed"**: 
  - Check if you have enough XLM (minimum balance + fees).
  - Ensure the destination address is valid (starts with `G`).
  - Verify you are on the **Testnet**.
- **Balance not updating**: Refresh the page or double-check your network settings.

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).

---

Currently developed as part of the **Stellar Journey to Mastery**.

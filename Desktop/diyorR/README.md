# Real-Time Chat Application (Telegram Clone)

Ushbu loyiha React, Node.js va Socket.io yordamida yaratilgan, real vaqt rejimida xabar almashish imkonini beruvchi chat ilovasi hisoblanadi. Loyiha xuddi Telegram kabi tezkor va xavfsiz muloqotni ta'minlashga qaratilgan.

---

## 🚀 Texnologiyalar Steki

Loyiha quyidagi zamonaviy texnologiyalar asosida qurilgan:

* **Frontend:** [React.js](https://reactjs.org/) (Vite bilan), [Tailwind CSS](https://tailwindcss.com/)
* **Backend:** [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/)
* **Ma'lumotlar bazasi:** [MongoDB](https://www.mongodb.com/) (Mongoose orqali)
* **Real-vaqt aloqasi:** [Socket.IO](https://socket.io/)
* **Xavfsizlik:** JWT (JSON Web Tokens), Bcrypt.js

---

## ✨ Asosiy Imkoniyatlar

* **Messenger xususiyatlari:**
    * Yakka tartibdagi (1:1) va guruh suhbatlari.
    * Xabarlarning statuslari (yuborildi, yetkazildi, o'qildi).
    * Xabarlarni tahrirlash va o'chirish.
    * "Yozayotgan..." (Typing indicator) holatini ko'rish.
* **Media:**
    * Rasm va fayllarni ulashish imkoniyati.
* **Foydalanuvchi tizimi:**
    * Xavfsiz login va ro'yxatdan o'tish.
    * Onlayn/Offlayn holatini kuzatish.

---

## 📁 Loyiha Strukturasi

Loyiha modulli arxitektura asosida tashkil etilgan:

```text
/client (React + Vite)
  ├── src/components  # Qayta ishlatiladigan UI komponentlar
  ├── src/pages       # Sahifalar (Chat, Login, Profile)
  └── src/hooks       # Custom React hooklar

/server (Node.js + Express)
  ├── controllers     # API mantiqiy qismi
  ├── models          # MongoDB sxemalari
  ├── routes          # API yo'llari (endpoints)
  └── services        # Socket.io va boshqa xizmatlar









<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->

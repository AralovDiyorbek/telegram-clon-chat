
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





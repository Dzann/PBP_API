# Student Activity Management System (REST API)

Backend REST API sederhana untuk manajemen kegiatan mahasiswa menggunakan **Node.js**, **Express**, dan **MySQL**. Project ini dibuat untuk memenuhi tugas mata kuliah **Pemrograman Berbasis Platform (PBP)**.

---

## Fitur

* Register & Login pengguna
* Autentikasi JWT
* Role Admin & Mahasiswa
* Admin: kelola kegiatan
* Mahasiswa: join kegiatan

---

## Teknologi

* Node.js
* Express.js
* MySQL
* JSON Web Token (JWT)

---

## Struktur Project

```
project/
├── app.js
├── config/database.js
├── controllers/
├── middleware/
├── routes/
├── .env.example
└── package.json
```

---

Server berjalan di:

```
http://localhost:3000
```

---

## Endpoint Utama

| Method | Endpoint             | Akses     |
| ------ | -------------------- | --------- |
| POST   | /register            | Public    |
| POST   | /login               | Public    |
| GET    | /activities          | Login     |
| POST   | /activities          | Admin     |
| POST   | /activities/:id/join | Mahasiswa |

---

## Pengujian

Gunakan **Postman** dan pastikan setiap endpoint yang dilindungi menggunakan **Bearer Token**.

---

## Author

Nama: Muhamad Gidzane Mustofa

NIM: 20240040132

---

Project ini dibuat untuk keperluan akademik.

# React Frontend - Laravel API Integration

Proyek ini adalah **Frontend React** yang terintegrasi dengan **Backend Laravel REST API** untuk manajemen user dengan sistem autentikasi dan role (Admin & User).

---

## Daftar Isi

- [Fitur](#fitur)
- [Persyaratan](#persyaratan)
- [Instalasi](#instalasi)
- [Struktur Folder](#struktur-folder)
- [Komponen & Halaman](#komponen--halaman)
- [API Integration](#api-integration)
- [Cara Menjalankan](#cara-menjalankan)
- [Catatan Penting](#catatan-penting)

---

## Fitur

- **Autentikasi** (Login/Logout) dengan token dari Laravel Sanctum
- **Role Management** (Admin & User) - menampilkan role dari backend
- **CRUD User** (Create, Read, Update, Delete) via API
- **State Management** menggunakan React Hooks (`useState`, `useEffect`, `useCallback`)
- **Modular Architecture** - Pemisahan API, Services, Components, dan Utilities
- **Styling Global** dengan CSS Variables untuk kemudahan kustomisasi
- **Font Awesome Icons** untuk tampilan yang lebih profesional
- **Interceptor Axios** untuk otomatis menambahkan token ke setiap request
- **Single Page Application (SPA)** - Tidak ada reload halaman saat CRUD

---

## Persyaratan

| Software | Versi | Cek Instalasi |
| :--- | :--- | :--- |
| **Node.js** | 16+ | `node -v` |
| **npm** | 8+ | `npm -v` |
| **Backend Laravel** | Berjalan di `http://127.0.0.1:8000` | `php artisan serve` |

---

## Instalasi

### 1. Clone Repository (atau buat project baru)

```bash
# Buat project React baru
npx create-react-app react-laravel-consumer
cd react-laravel-consumer
```

### 2. Install Dependencies

```bash
npm install axios
npm install @fortawesome/fontawesome-svg-core @fortawesome/free-solid-svg-icons @fortawesome/react-fontawesome
```

### 3. Struktur Folder

Buat folder-folder berikut di dalam `src/`:

```bash
cd src
mkdir api components services utils
```

---

## Struktur Folder

```
react-laravel-consumer/
├── public/
│   └── index.html
├── src/
│   ├── api/
│   │   ├── client.js          # Konfigurasi Axios + Interceptor Token
│   │   └── userApi.js         # Fungsi-fungsi API (login, CRUD users)
│   ├── components/
│   │   ├── Login.js           # Halaman Login
│   │   ├── UserForm.js        # Form Tambah User (CREATE)
│   │   ├── UserList.js        # Daftar User (READ)
│   │   ├── UserItem.js        # Satu Item User dalam daftar
│   │   └── EditForm.js        # Form Edit User (UPDATE)
│   ├── services/
│   │   └── userService.js     # Service Layer (state + logika CRUD)
│   ├── utils/
│   │   └── helpers.js         # Fungsi bantu (getRoleString)
│   ├── App.js                 # Komponen Utama
│   ├── index.js               # Entry Point
│   └── index.css              # CSS Global dengan Variabel
├── package.json
└── README.md
```

---

## Komponen & Halaman

### `App.js` - Komponen Utama
- Mengelola state `editingUser` untuk form edit.
- Menggunakan `useCallback` untuk menstabilkan fungsi.
- Menampilkan halaman `Login` jika `!isAuthenticated`.
- Menampilkan Dashboard (UserForm + UserList + EditForm) jika sudah login.

### `Login.js` - Halaman Login
- Form email dan password.
- Memanggil `onLoginSuccess` dari parent.
- Menampilkan error jika login gagal.

### `UserList.js` - Daftar User
- Menampilkan daftar user dengan loading, error, dan empty state.
- Menggunakan `key` kombinasi `id-email` untuk stabilitas render.
- Meneruskan `onDelete` dan `onEdit` ke `UserItem`.

### `UserItem.js` - Satu Item User
- Menampilkan `name`, `email`, dan `role` (dengan `getRoleString`).
- Tombol Edit (memanggil `onEdit`) dan Delete (memanggil `onDelete`).
- Dibungkus `React.memo` untuk optimasi performa.

### `UserForm.js` - Form Tambah User
- Form dengan field `name`, `email`, `password`.
- Validasi sederhana (semua field wajib).
- Memanggil `onAddUser` dari parent.

### `EditForm.js` - Form Edit User
- Muncul hanya saat `editingUser` tidak `null`.
- Field `name`, `email`, dan `password` (opsional).
- Memanggil `onUpdate` dari parent.

---

## API Integration

### `api/client.js` - Konfigurasi Axios
```javascript
const apiClient = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }
});

// Interceptor untuk menambahkan token ke setiap request
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

### `api/userApi.js` - Fungsi API
| Fungsi | Endpoint | Method | Deskripsi |
|--------|----------|--------|-----------|
| `login(email, password)` | `/login` | POST | Login, dapatkan token |
| `logout()` | `/logout` | POST | Logout, hapus token |
| `getMe()` | `/me` | GET | Ambil profil user yang login |
| `fetchUsers()` | `/users` | GET | Ambil semua user (dengan role) |
| `createUser(data)` | `/users` | POST | Tambah user baru |
| `updateUser(id, data)` | `/users/{id}` | PUT | Update user |
| `deleteUser(id)` | `/users/{id}` | DELETE | Hapus user |

---

## Service Layer - `userService.js`

**`useUserService()`** - Custom Hook yang mengelola:
- **State:** `user`, `isAuthenticated`, `users`, `loading`, `error`
- **Auth Functions:** `loginUser`, `logoutUser`, `loadProfile`
- **CRUD Functions:** `loadUsers`, `addUser`, `editUser`, `removeUser`
- **Lifecycle:** `useEffect` untuk load profile & users saat token tersedia

Semua fungsi dibungkus `useCallback` untuk stabilitas performa.

---

## Styling - `index.css`

Menggunakan **CSS Variables** untuk kemudahan kustomisasi:

```css
:root {
  --primary: #007bff;
  --secondary: #6c757d;
  --success: #28a745;
  --danger: #dc3545;
  --warning: #ffc107;
  /* ... */
}
```

**Class Utama:**
- `.container` - Layout utama
- `.header` - Header dengan logo dan user info
- `.btn`, `.btn-primary`, `.btn-success`, `.btn-danger`, dll.
- `.form-group`, `.form-control` - Styling form
- `.card`, `.card-warning` - Styling card
- `.user-list`, `.user-item` - Styling daftar user

---

## Cara Menjalankan

### 1. Pastikan Backend Laravel Berjalan

```bash
cd path/to/laravel-role-auth
php artisan serve
```

Server berjalan di `http://127.0.0.1:8000`

### 2. Jalankan Frontend React

```bash
cd path/to/react-laravel-consumer-example
npm start
```

Aplikasi berjalan di `http://localhost:3000`

### 3. Login

- **Admin:** `admin@example.com` / `password123`
- **User:** `user@example.com` / `password123`

---

## Catatan Penting

1. **Token Autentikasi** disimpan di `localStorage` dengan key `authToken`.
2. **Interceptor Axios** otomatis menambahkan token ke setiap request.
3. **Role** dari API berupa objek dengan `{ id, name, display_name }`. Fungsi `getRoleString()` mengolahnya menjadi string.
4. **Key di UserList** menggunakan kombinasi `${user.id}-${user.email}` untuk mencegah error `removeChild`.
5. **Semua fungsi CRUD** menggunakan `useCallback` untuk mencegah render ulang yang tidak perlu.
6. **React.memo** digunakan pada `UserItem` untuk optimasi performa.

---

## Testing API

Untuk menguji API, pastikan Anda sudah login dan menyertakan token di header:

```http
Authorization: Bearer [token]
```

Contoh request dengan cURL:

```bash
curl -X GET http://127.0.0.1:8000/api/users \
  -H "Authorization: Bearer 1|abc123..." \
  -H "Accept: application/json"
```

---

## Dependencies

```json
{
  "axios": "^1.6.0",
  "@fortawesome/fontawesome-svg-core": "^6.5.0",
  "@fortawesome/free-solid-svg-icons": "^6.5.0",
  "@fortawesome/react-fontawesome": "^0.2.0",
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-scripts": "5.0.1"
}
```

---

## Troubleshooting

### Error `removeChild`
- Pastikan `key` di `UserList` unik (gunakan `key={user.id}` atau `key={`${user.id}-${user.email}`}`).
- Nonaktifkan React StrictMode sementara (sudah dilakukan di `index.js`).

### Error CORS
- Tambahkan konfigurasi CORS di Laravel `bootstrap/app.php`.
- Pastikan baseURL di `client.js` sesuai dengan alamat server Laravel.

### Error `Objects are not valid as a React child`
- Gunakan `getRoleString()` untuk mengolah objek role menjadi string.
- Jangan render objek langsung di JSX.

---
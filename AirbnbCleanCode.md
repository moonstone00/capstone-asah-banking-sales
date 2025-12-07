<!-- # 🧭 Panduan Penulisan Kode React/JSX (Berdasarkan Airbnb Style Guide)

Panduan ini merupakan versi ringkas dan terjemahan dari _Airbnb React/JSX Style Guide_.  
Tujuannya untuk menjaga **konsistensi**, **keterbacaan**, dan **kualitas kode** dalam proyek React Anda.

📘 STRUKTUR FOLDER (AIRBNB)

## Helper (utils) → untuk fungsi murni yang tidak bergantung pada React.

## Config → untuk semua setup library (axios, nuts, logger, dll).

## API → untuk pemanggilan API yang menggunakan config axios.

## Hooks → untuk logic berbasis React (stateful).

## Services → untuk koneksi ke layanan eksternal (Midtrans, Firebase).

## Context → untuk global state berbasis React Context API.

## Route →  Tempatkan semua definisi rute

---

## 📘 Aturan Dasar

- Setiap file hanya berisi **satu komponen React**.
- Gunakan **JSX** untuk membuat elemen (hindari `React.createElement`).
- Gunakan `arrayOf`, `objectOf`, atau `shape` untuk mendeskripsikan isi prop bertipe `array` atau `object`.

---

## ⚙️ Komponen: Class, createClass, dan Stateless

Gunakan jenis komponen sesuai kebutuhan:

```jsx
// ❌ Buruk
const Listing = React.createClass({
  render() {
    return <div>{this.state.hello}</div>;
  },
});

// ✅ Baik (Class Component)
class Listing extends React.Component {
  render() {
    return <div>{this.state.hello}</div>;
  }
}

// ✅ Baik (Stateless Functional Component)
function Listing({ hello }) {
  return <div>{hello}</div>;
}
```

- Gunakan **class component** jika memakai `state` atau `ref`.
- Gunakan **fungsi biasa** (bukan arrow function) jika tanpa `state`.

---

## 🧩 Penamaan

- **Ekstensi file:** `.jsx`
- **Nama file:** PascalCase → `ReservationCard.jsx`
- **Import dan penggunaan:**
  - Komponen → PascalCase
  - Instansinya → camelCase

```jsx
// ❌ Buruk
import reservationCard from "./ReservationCard";
const ReservationItem = <ReservationCard />;

// ✅ Baik
import ReservationCard from "./ReservationCard";
const reservationItem = <ReservationCard />;
```

---

## 🧱 Penulisan & Penataan JSX

Gunakan baris baru bila properti terlalu panjang:

```jsx
// ✅ Baik
<Foo superLongParam="bar" anotherSuperLongParam="baz" />
```

Gunakan tanda kurung untuk JSX multi-baris:

```jsx
// ✅ Baik
return (
  <MyComponent>
    <MyChild />
  </MyComponent>
);
```

---

## ✨ Kutipan

Gunakan:

- **`"`** untuk atribut JSX
- **`'`** untuk JavaScript biasa

```jsx
<Foo bar="bar" />;
const text = "Hello";
```

---

## ⚖️ Spasi

Selalu beri **satu spasi** pada tag penutup sendiri:

```jsx
// ✅ Baik
<Foo />
```

Jangan beri spasi di dalam kurung kurawal JSX:

```jsx
// ✅ Baik
<Foo bar={baz} />
```

---

## 🧠 Props

- Gunakan **camelCase** untuk nama prop.
- Jika nilainya `true`, cukup tulis nama prop-nya saja.
- Gunakan `alt` untuk semua `<img>`.
- Jangan gunakan `accessKey` dan **index array** sebagai `key`.
- Selalu tentukan `defaultProps` untuk prop opsional.

```jsx
// ✅ Baik
<Foo hidden />

<img src="hello.jpg" alt="Me waving hello" />

{todos.map(todo => (
  <Todo key={todo.id} {...todo} />
))}
```

---

## 🔗 Refs

Gunakan **callback ref**, bukan string ref:

```jsx
// ✅ Baik
<Foo
  ref={(ref) => {
    this.myRef = ref;
  }}
/>
```

---

## 🔒 Tag

Gunakan **self-closing tag** bila tidak memiliki anak:

```jsx
// ✅ Baik
<Foo variant="stuff" />
```

---

## 🪄 Metode & Event Handler

- Lakukan **bind** event di dalam constructor, bukan di `render()`.
- Hindari nama metode dengan `_` di awal.
- Pastikan fungsi `render()` hanya bertanggung jawab pada tampilan.

```jsx
// ✅ Baik
class MyButton extends React.Component {
  constructor(props) {
    super(props);
    this.handleClick = this.handleClick.bind(this);
  }

  handleClick() {
    alert("Clicked!");
  }

  render() {
    return <button onClick={this.handleClick}>Click</button>;
  }
}
```

---

## 🧹 Ringkasan Singkat

| Kategori | Praktik Baik                      | Hindari                  |
| -------- | --------------------------------- | ------------------------ |
| Komponen | Class / Function sesuai kebutuhan | `React.createClass`      |
| Penamaan | PascalCase untuk Komponen         | lowercase                |
| Props    | camelCase, `defaultProps`         | index key                |
| Refs     | Callback ref                      | String ref               |
| Tag      | Self-closing jika tanpa anak      | Tag terbuka-tutup kosong |
| Event    | Bind di constructor               | Bind di render           |

---

## 📚 Referensi Asli

Panduan asli oleh [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript/tree/master/react).

---

**Lisensi:** MIT  
Diterjemahkan dan diringkas oleh **Muhamad Maulana**. -->

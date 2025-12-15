# SIDETS-A25-CS070
Documentation and supporting assets for project review and submission purposes.

![alt_text](https://github.com/moonstone00/SIDETS-A25-CS070/blob/main/assets/logo-sdts.png?raw=true)

# **SIDETS : Smart Deposit Targeting System** 

#### Use this website to avoid calling customers carelessly.

This repository is the Capstone Project in [Asah Dicoding](https://www.dicoding.com/asah) 2025. This application helps sales to avoid contacting random customers and contact customers whoe are likely to take desposits.  

## Our Team
| Name                            | Asah-ID       | Path                     |
| -------------                   | ------------- | ------------------------ |
| Andreas Rameladi                | M891D5Y0219   | Machine Learning         |
| Fauzi Hendrawan                 | M891D5Y0622   | Machine Learning         |
| Muhammad Helmi Arrizal          | R891D5Y1289   | React & Back-End with AI |
| Muhammad Ghifani Ikhsan         | R891D5Y1279   | React & Back-End with AI |
| Wahyu Hidayat                   | R891D5Y1949   | React & Back-End with AI |

## Run Project
- Ketikan npm run dev

## Page Dashboard
Berikut penjelasan dari component yang ada pada dashboard:
### Admin
- Card: Terdapat 3 card, total nasabah, nasabah yes (mengambil deposito), dan nasabah no (tidak mengambil deposito).
- Year Alerts: Pada graph ini adalah prediksi tahunan ketika data dibuat. Jadi pada tahun tersebut seberapa banyak nasabah yang mengambil deposito dan yang tidak.
- Weekly Alerts: Mirip seperti Year Alerts tetapi ini per minggu.
- Doughnut Status Contacted: Sebagai admin kita bisa memonitor kinerja dari sales, dengan doughnut kita bisa melihat apakah ada nasabah yang masih belum dihubungi.
### Sales
- Card: Terdapat 3 card, total nasabah, telephon dan chat.
- Year Alerts: Pada graph ini kita bisa melihat kinerja kita sebagai sales berdasarkan tahunan. Sudah berapa banyak nasabah yang mengambil deposito dan yg tidak.
- Annual Alerts: Mirip seperti Year Alerts tetapi ini per minggu.
- Doughnut Status Contacted: Kita bisa lihat sudah berapa banyak nasabah yang dihubungi dengan yang tidak.

## Page Nasabah
### Table Sales
- Kolom Contact Info: Sales bisa mengklik info contact agar bisa menghubungi nasabah melalui whatsapp.
- Kolom Action: Pada kolo action diperuntukan untuk edit setelah sales melakukan contact dengan nasabah.

## Page Predict Data
### Predict Data Admin
- Input Form Manual: Input ini digunakan agar admin bisa melakukan prediksi data nasabah, tetapi pada input ini admin harus memasukkan data satu per satu.
- Unggah File Excel: Pada form ini admin bisa langsung memasukkan file dengna ekstensi csv. Nantinya admin tidak perlu melakukan input data satu per satu secara berulang - ulang.
  
## 📸 Screenshots
|||||
|:----------------------------------------:|:-----------------------------------------:|:-----------------------------------------: | :-----------------------------------------: |
| ![](/assets/landing-page.png) | ![](/assets/ss-login.png) | ![](/assets/ss-dashboard.png) | ![](/assets/table-admin.png) 
| ![](/assets/table-sales.png) | ![](/assets/ss-predictdata.png) | ![](/assets/form-data.png) | ![](/assets/settings.png) |

## Built With 🛠

### Frontend
- [React](https://react.dev/) – Library JavaScript untuk membangun antarmuka pengguna berbasis komponen.
- [Material UI (MUI)](https://mui.com/) – Library komponen UI modern berbasis Material Design untuk React.
- [TanStack Query](https://tanstack.com/query/latest) – Library untuk menangani data fetching, caching, dan state server (GET, POST, PUT, DELETE).
- [Formik](https://formik.org/) – Library untuk pengelolaan dan handling form di React.
- [Yup](https://github.com/jquense/yup) – Library validasi skema untuk validasi data form.
- [Axios](https://axios-http.com/) – HTTP client untuk melakukan komunikasi dengan REST API.

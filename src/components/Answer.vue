<template>
    <div class="p-8 bg-gray-50 min-h-screen mt-16">
        <div class="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
            <h1 class="text-2xl font-bold mb-4 text-gray-800">Soal dan Jawaban</h1>
            <div v-for="(item, index) in questions" :key="index" class="mb-6">
                <p class="mb-2 text-gray-700">
                    <span class="font-semibold">{{ index + 1 }}. </span>
                    {{ item.question }}
                </p>
                <p class="font-bold text-gray-900">{{ item.answer }}</p>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
window.scrollTo(0, 0);
const questions = [
                {
                    question: "Asumsikan Anda sedang menguji sistem perbankan online. Anda menerima draf spesifikasi teknis yang menggambarkan arsitektur sistem pada tingkat antarmuka dengan aplikasi lain. Segera setelah Anda menerima dokumen tersebut, Anda merancang pengujian untuk mencakup semua pesan dan pertukaran antarmuka, untuk memproses secara bersamaan pengujian end-to-end dan komponen sistem-of-systems selama pengujian integrasi dan sistem. Jenis pengujian apa yang Anda lakukan?",
                    answer: "Pengujian struktural",
                },
                {
                    question: "Asumsikan empat jenis pengujian berikut untuk software e-commerce: I. Menguji semua permintaan yang mungkin pada basis data. II. Menguji respons sistem di bawah beban yang meningkat. III. Menguji fungsionalitas saat ditambahkan ke sistem. IV. Memverifikasi pemrosesan yang benar dari pesanan pelanggan normal.Manakah dari kalimat berikut yang benar?",
                    answer: "I adalah pengujian struktural, II adalah pengujian non-fungsional, III adalah pengujian terkait perubahan, IV adalah pengujian fungsional.",
                },
                {
                    question: "Pertimbangkan aktivitas berikut: I. Menganalisis spesifikasi untuk mendeteksi cacat. II. Menganalisis kode untuk mendeteksi cacat. III. Menganalisis eksekusi kode untuk mengidentifikasi kegagalan. IV. Menganalisis kode untuk mengidentifikasi penyebab utama.Manakah aktivitas debugging dan manakah aktivitas pengujian?",
                    answer: "I dan III adalah aktivitas pengujian, II dan IV adalah aktivitas debugging.",
                },
                {
                    question: "Ambil urutan peristiwa berikut: I. Seorang manajer memutuskan untuk menghapus tinjauan kode dari proses untuk memungkinkan waktu pengembangan yang lebih cepat. II. Sebuah operasi, yang diperlukan untuk bagian lain dari sistem, dihapus oleh seorang pengembang yang memelihara bagian lain dari kode yang dia tidak kenal. III. Seorang petugas bank di kantor depan tidak dapat mengubah alamat pelanggan setelah instalasi versi perangkat lunak baru. IV. Pelanggan, yang kesal dengan penggunaan perangkat lunak berkualitas buruk di sebuah lembaga yang mengelola uangnya, memutuskan untuk mengganti bank.Manakah dari berikut ini yang benar?",
                    answer: "I adalah penyebab utama, II adalah cacat, III dan IV adalah efek.",
                },
                {
                    question: "Manakah dari skenario berikut yang menggambarkan cara di mana cacat/defect software dapat menyebabkan kerusakan terutama dan langsung pada perusahaan?",
                    answer: "Sebuah bank yang melakukan 10% bisnisnya secara online mengalami pemadaman jaringan karena cacat software.",
                },
                {
                    question: "Pertimbangkan tujuan berikut: I. Menemukan cacat. II. Memperoleh kepercayaan pada tingkat kualitas. III. Memberikan informasi yang berguna untuk membantu proses pengambilan keputusan. IV. Memperbaiki cacat. V. Mencegah cacat.Manakah dari daftar berikut yang merupakan tujuan pengujian umum?",
                    answer: "I, II, III, V",
                },
                {
                    question: "Pertimbangkan skenario berikut: Anda menguji beberapa perangkat lunak dan mendeteksi 100 cacat, tersebar di enam modul dengan ukuran dan kompleksitas yang setara. Lima puluh persen dari cacat ini ada di antarmuka pengguna, sisanya tersebar merata di lima modul lainnya. Prinsip mana yang dapat diidentifikasi di sini?",
                    answer: "Cacat sering dikelompokkan.",
                },
                {
                    question: "Pertimbangkan skenario berikut: Anda menguji versi baru perangkat lunak yang telah dipelihara selama beberapa tahun. Pengujian regresi Anda tidak menunjukkan efek samping dan pengujian manual Anda tidak mengidentifikasi cacat apa pun. Prinsip apa yang dapat diidentifikasi di sini?",
                    answer: "Kekeliruan tidak adanya kesalahan.",
                },
                {
                    question: "Mengapa kode etik penting bagi penguji?",
                    answer: "Karena kualitas perangkat lunak yang disampaikan penting bagi publik, dan penguji mengidentifikasi kegagalan yang dapat mempengaruhi publik.",
                },
                {
                    question: "Mengapa penting untuk mendefinisikan tujuan pengujian dengan jelas?",
                    answer: "Karena tujuan cakupan membantu memastikan perangkat lunak berkualitas.",
                },
                {
                    question: "Asumsikan Anda bekerja sebagai satu-satunya penguji pada proyek kecil yang baru saja menerbitkan draf pertama spesifikasi persyaratan/requirements spesification. Pertimbangkan kemungkinan berikut:\nI. Anda harus berpartisipasi dalam tinjauan dokumen ini, meskipun itu hanya draf.\nII. Anda harus menggunakan dokumen ini sebagai dasar untuk perencanaan dan desain pengujian, serta untuk pengujian penerimaan.\nIII. Spesifikasi kebutuhan ini dapat dijadikan sebagai dasar pengujian yang tetap.\nIV. Spesifikasi persyaratan ini dapat bertindak sebagai dasar pengujian.\nManakah dari berikut ini yang benar?",
                    answer: "I, II, dan IV benar.",
                },
                {
                    question: "Menguji sub-program, baik untuk aspek fungsional maupun non-fungsional, adalah tujuan utama dari tingkat pengujian mana?",
                    answer: "Pengujian komponen.",
                },
                {
                    question: "Asumsikan situasi berikut:\nI. Selama pengembangan, permintaan pemeliharaan disetujui.\nII. Perangkat lunak dimodifikasi untuk mematuhi peraturan baru.\nIII. Sebuah aplikasi dipindahkan ke server yang memiliki sistem operasi berbeda dari server saat ini.\nIV. Data dari sistem yang usang diarsipkan untuk analisis selanjutnya.\nUrutan mana yang benar?",
                    answer: "II, III, dan IV benar, I salah.",
                },
                {
                    question: "Anda adalah penguji pada proyek besar. Anda diundang untuk berpartisipasi dalam tinjauan spesifikasi sistem, sebagai perwakilan dari tim pengujian. Manfaat utama apa yang dapat diperoleh tim pengujian dari tinjauan tersebut?",
                    answer: "Pengurangan jumlah cacat yang masuk ke fase pengujian.",
                },
                {
                    question: "Apa itu tinjauan sejawat (peer review)?",
                    answer: "Tinjauan teknis yang dilakukan oleh satu atau lebih rekan kerja untuk mengidentifikasi cacat dan memberikan perbaikan.",
                },
                {
                    question: "Pertimbangkan deliverable pengujian berikut dan tujuannya:\nI. Spesifikasi kondisi pengujian.\nII. Spesifikasi kasus uji.\nIII. Spesifikasi prosedur pengujian.\nIV. Menentukan urutan tindakan pengujian.\nV. Menentukan hasil yang diharapkan dari pengujian.\nVI. Menentukan urutan kasus uji.\nManakah dari berikut ini yang menghubungkan deliverable dengan tujuannya dengan benar?",
                    answer: "I terhubung dengan VI, II terhubung dengan V, III terhubung dengan IV.",
                },
                {
                    question: "Anda sedang menguji situs web komersial online:\nI. Salah satu masalah yang harus diperiksa adalah kemampuan untuk memproses kartu kredit untuk penyelesaian pembayaran.\nII. Anda mendapatkan daftar kartu kredit yang diterima.\nIII. Anda mendokumentasikan tindakan yang harus dilakukan untuk menguji penyelesaian pembayaran.\nManakah dari kalimat berikut yang benar?",
                    answer: "I terhubung dengan kondisi pengujian, II terhubung dengan kasus uji, III terkait dengan prosedur pengujian.",
                },
                {
                    question: "Pertimbangkan rincian berikut dari kasus uji:Nilai-nilai berikut adalah input yang tidak valid untuk field/isian \"jumlah item\":\n-Nilai negatif (misalnya \"-1\")\n-Nol (\"0\")\n-Nilai non-integer (misalnya \"1,5\")\n-Non-numerik (huruf, karakter khusus, spasi, dll.)\n-Nilai numerik di atas nilai maksimum yang diizinkan\n-Nilai numerik di atas 99.999\n-Nilai hilang (tidak ada data)\nDari manual pengguna dan bantuan online (untuk mengidentifikasi nilai maksimum pembelian dan pesan kesalahan yang sesuai tergantung pada kondisi yang berlaku), verifikasi bahwa pesan kesalahan yang sesuai ditampilkan, dan bahwa dimungkinkan untuk memperbaiki field/isian dan melanjutkan setelah nilai yang sesuai diinputkan.Elemen apa dari kasus uji yang didefinisikan dalam rincian kasus uji ini?",
                    answer: "Hasil yang diharapkan/Expected result.",
                },
                {
                    question: "Pertimbangkan rincian laporan cacat berikut:\n\"Meskipun telah dilakukan pengujian berulang dengan beberapa jenis kartu, sistem tidak mengenali nomor Visa dan MasterCard sebagai valid.\"\nTujuan atau informasi apa yang dipenuhi oleh rincian ini?",
                    answer: "Deskripsi insiden atau anomali.",
                },
                {
                    question: "Manajemen insiden atau anomali berguna untuk apa?",
                    answer: "Untuk mengidentifikasi, mengevaluasi, dan memproses insiden atau anomali.",
                },
                {
                    question: "Anda bekerja sebagai manajer pengujian pada proyek yang sangat besar. Anda mengidentifikasi kebutuhan akan alat yang mendukung keterlacakan pengujian dari persyaratan hingga eksekusi pengujian, pemantauan eksekusi pengujian, dasar pengujian, dan pemantauan hasil. Jenis alat apa yang Anda butuhkan?",
                    answer: "Alat manajemen pengujian.",
                },
                {
                    question: "Anda bekerja pada proyek pengujian pihak ketiga untuk aplikasi perbankan dengan sejumlah besar risiko yang teridentifikasi. Salah satu aspek penting adalah pelaksanaan ulang 8264 kasus uji yang akan diterapkan pada setiap deliverable pengujian (misalnya kandidat rilis). Di antara manfaat berikut, mana yang akan lebih meyakinkan bagi tim pengujian?",
                    answer: "Pengurangan aktivitas berulang.",
                },
                {
                    question: "Saat memperkenalkan alat/tool pengujian di organisasi Anda, apa yang harus benar-benar diperhitungkan?",
                    answer: "Bukti konsep untuk mengonfirmasi kesesuaian alat dengan konteks.",
                },
                {
                    question: "Pertimbangkan teknik-teknik berikut: I. Eksplorasi. II. Data driven. III. Keyword driven. IV. Portabilitas. V. Rekam/putar ulang. VI. TPI. Pernyataan mana yang benar untuk teknik otomatisasi?",
                    answer: "I, II, III, dan V diakui sebagai teknik yang efisien dan menguntungkan untuk manajemen pengujian otomatis.",
                },
                {
                    question: "Selama fase pengujian sebelumnya, sebuah cacat telah diidentifikasi, diselesaikan, dan dikonfirmasi sebagai diselesaikan melalui pengujian ulang, tetapi ditemukan lagi dalam fase pengujian berikutnya. Di antara aspek-aspek berikut, mana yang mungkin perlu ditingkatkan paling banyak?",
                    answer: "Manajemen konfigurasi.",
                },
                {
                    question: "Manajemen konfigurasi berguna untuk apa?",
                    answer: "Untuk mengevaluasi, mengoordinasikan, melacak, dan menerapkan modifikasi elemen proyek setelah identifikasinya.",
                },
                {
                    question: "Selama eksekusi pengujian, manajer pengujian menggambarkan situasi berikut kepada tim proyek: \"90% dari kasus uji telah dieksekusi. 20% dari kasus uji ini telah mengidentifikasi 127 cacat. 112 dari cacat tersebut telah diperbaiki dan dikonfirmasi sebagai diperbaiki. Manajemen telah memutuskan untuk tidak memperbaiki 15 cacat yang tersisa sebelum deliverable (hasil yang dapat diserahkan).\" Apa interpretasi yang paling masuk akal dari laporan pengujian ini?",
                    answer: "Manajemen menganggap bahwa sistem siap untuk diserahkan tanpa pengujian tambahan yang diperlukan.",
                },
                {
                    question: "Metrik mana yang sering digunakan untuk mengukur kemajuan eksekusi pengujian?",
                    answer: "Jumlah kasus uji yang dieksekusi.",
                },
                {
                    question: "Pertimbangkan daftar kasus uji berikut, prioritas (dari prioritas terendah hingga tertinggi) dan dependency/ketergantungan. T.001 Visualisasi elemen (Prioritas: 3, Ketergantungan: Tidak ada) T.002 Memasukkan elemen ke dalam keranjang (Prioritas: 3, Ketergantungan: T.001) T.003 Membayar pembelian (Prioritas: 1, Ketergantungan: T.002) T.004 Menyimpan keranjang tanpa membayar (Prioritas: 4, Ketergantungan: T.002) T.005 Kembali ke toko, mengambil keranjang yang disimpan, membayar (Prioritas: 4, Ketergantungan: T.004) Di antara urutan eksekusi berikut, mana yang mempertimbangkan prioritas dan ketergantungan secara bersamaan?",
                    answer: "T.001, T.002, T.003, T.001, T.002, T.004, T.005.",
                },
                {
                    question: "Pertimbangkan aktivitas berikut: I. Mendefinisikan risiko proyek. II. Memperkenalkan alat manajemen konfigurasi. III. Menginstal alat manajemen cacat. IV. Mengisi laporan cacat atau insiden. V. Menjadwalkan tugas pengujian. VI. Memilih metrik untuk kontrol dan pemantauan pengujian. Pernyataan mana yang benar?",
                    answer: "Hanya I, V, dan VI yang merupakan aktivitas perencanaan pengujian.",
                },
                {
                    question: "Anda baru saja diangkat sebagai manajer proyek untuk proyek mendatang. Jenis orang seperti apa yang paling memenuhi syarat untuk bekerja pada tingkat pengujian komponen?",
                    answer: "Pengembang.",
                },
                {
                    question: "Misalkan Anda menemukan ekstrak berikut dalam rencana pengujian sebagai kriteria masuk pengujian penerimaan/acceptance testing: \"Sistem akan mengandung semua karakteristik yang diperlukan, semua cacat yang memerlukan perbaikan akan diperbaiki oleh tim pengembangan dan diperiksa oleh tim pengujian sebagai telah diperbaiki dan semua pengujian regresi akan berhasil dilalui sebelum penyerahan produk untuk fase penerimaan/acceptance.\"Apa alasan untuk kriteria masuk seperti itu?",
                    answer: "Pengujian penerimaan akan dilakukan oleh pakar bisnis, yang waktunya berharga dan tidak boleh mengalami kegagalan atau menguji sistem yang tidak lengkap.",
                },
                {
                    question: "Sebuah field menerima nilai integer dari 1 hingga 99 yang mewakili jumlah buku yang akan dibeli. Pertimbangkan angka-angka berikut: I. 0 II. -5 III. 1 IV. 64 V. 99 VI. 100 VII. 256 Manakah dari proposisi berikut yang benar?",
                    answer: "I, III, V, dan VI adalah nilai batas, sedangkan II, IV, VII masing-masing adalah perwakilan dari partisi ekuivalen yang tidak valid terlalu rendah, valid, dan tidak valid terlalu tinggi.",
                },
                {
                    question: "Anda sedang menguji sistem komersial online yang menerima empat jenis kartu kredit (Visa, Amex, MasterCard, dan Diners), masing-masing dengan aturannya sendiri untuk mendefinisikan nomor yang valid dan tidak valid, sebagai metode pembayaran. Bagian dari tabel keputusan untuk penyelesaian pembelian adalah sebagai gambar berikut. Kombinasi kartu tidak valid dan pemrosesan pembayaran tidak dapat terjadi. Berapa banyak pengujian yang harus dilakukan untuk sepenuhnya mencakup kombinasi partisi ekuivalen dari bagian tabel ini dan jenis kartu?",
                    answer: "12",
                },
                {
                    question: "Pertimbangkan diagram keadaan berikut. Berapa jumlah minimum kasus uji untuk menguji semua jalur dari diagram keadaan ini, mengetahui bahwa semua pengujian harus dimulai dan berakhir pada keadaan awal 'Mesin berhenti/Engine at stop'?",
                    answer: "2",
                },
                {
                    question: "Apa keuntungan khas dari pengujian berbasis use case?",
                    answer: "Mengidentifikasi cacat dalam tindakan berbasis bisnis.",
                },
                {
                    question: "Pertimbangkan fungsi berikut. Asumsikan Anda memiliki lingkungan pengujian yang memungkinkan Anda memberikan nilai ke fungsi 'factorial' (input) dan memeriksa nilai yang dikembalikan (output). Urutan pengujian mana yang akan memberi Anda cakupan keputusan 100% dengan jumlah pengujian terkecil? Pertimbangkan bahwa input adalah nilai pertama dan output adalah nilai kedua.",
                    answer: "-1, -1; 0, 1; 1, 1; 3, 6.",
                },
                {
                    question: "Pernyataan manakah yang merupakan tujuan PALING valid untuk tim penguji?",
                    answer: "Menyebabkan sebanyak mungkin kegagalan sehingga kesalahan dapat diidentifikasi dan diperbaiki.",
                },
                {
                    question: "Di bawah ini adalah daftar masalah yang dapat diamati selama pengujian atau operasi. Manakah yang PALING mungkin merupakan kegagalan?",
                    answer: "Produk mengalami crash ketika pengguna memilih opsi dalam kotak dialog.",
                },
                {
                    question: "Manakah dari berikut ini, jika diamati dalam tinjauan dan pengujian, yang akan menyebabkan masalah (atau konflik) dalam tim?",
                    answer: "Penguji dan peninjau mengkomunikasikan cacat sebagai kritik terhadap orang dan bukan terhadap produk perangkat lunak.",
                },
                {
                    question: "Pernyataan manakah yang PALING menggambarkan perbedaan antara pengujian dan debugging?",
                    answer: "Pengujian dinamis menunjukkan kegagalan yang disebabkan oleh cacat. Debugging menemukan, menganalisis, dan menghilangkan penyebab kegagalan dalam perangkat lunak.",
                },
                {
                    question: "Pernyataan manakah tentang manfaat menurunkan kasus uji dari use case yang paling mungkin benar? A. Menurunkan kasus uji dari use case bermanfaat untuk pengujian sistem dan penerimaan. B. Menurunkan kasus uji dari use case hanya bermanfaat untuk pengujian otomatis. C. Menurunkan kasus uji dari use case bermanfaat untuk pengujian komponen. D. Menurunkan kasus uji dari use case bermanfaat untuk menguji interaksi antara berbagai komponen sistem.",
                    answer: "A dan D benar; B dan C salah.",
                },
                {
                    question: "Dari daftar di bawah ini, pilih prinsip yang direkomendasikan untuk memperkenalkan alat uji yang dipilih dalam sebuah organisasi?\n1. Meluncurkan alat ke seluruh organisasi secara bersamaan.\n2. Mulai dengan proyek percontohan.\n3. Sesuaikan dan tingkatkan proses untuk menyesuaikan penggunaan alat.\n4. Berikan pelatihan dan pembinaan untuk pengguna baru.\n5. Biarkan setiap tim memutuskan cara standar mereka sendiri dalam menggunakan alat.\n6. Pantau agar biaya tidak melebihi biaya akuisisi awal.\n7. Kumpulkan pelajaran yang dipetik dari semua tim.",
                    answer: "2, 3, 4, 7",
                },
                {
                    question: "Manakah dari berikut ini yang BUKAN merupakan tujuan dari proyek percontohan untuk evaluasi alat?",
                    answer: "Mengurangi tingkat cacat dalam proyek percontohan.",
                },
                {
                    question: "Di bawah ini adalah daftar tujuan peningkatan efisiensi pengujian yang ingin dicapai oleh organisasi pengembangan dan pengujian perangkat lunak. Manakah dari tujuan ini yang paling baik didukung oleh alat manajemen pengujian?",
                    answer: "Membangun keterlacakan antara persyaratan, pengujian, dan bug.",
                },
            ]
</script>

<style scoped>
/* Tambahan styling jika diperlukan */
</style>
import { ExamAnswers, ExamQuestion } from '../types';

export const KKM_SCORE = 80;
export const POINTS_PER_QUESTION = 2.5;
export const EXAM_DURATION_MINUTES = 90;

export const RAW_QUESTIONS: ExamQuestion[] = [
  {
    number: 1,
    type: 'pg',
    prompt:
      'Dalam kehidupan sehari-hari kita sering dihadapkan dalam suatu masalah. Kadang besar tapi kadang juga kecil hingga dianggap bukan suatu masalah karena kemudahan dalam menyelesaikannya. Kegiatan yang dilakukan seseorang untuk menemukan solusi dari suatu masalah tersebut dinamakan....',
    options: [
      { id: 'a', text: 'Berkomunikasi' },
      { id: 'b', text: 'Berpikir' },
      { id: 'c', text: 'Mengamati' },
      { id: 'd', text: 'Mengeksplorasi' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 2,
    type: 'pg',
    prompt:
      'Salah satu teknik dalam menyelesaikan masalah adalah dengan berpikir secara komputasi atau berpikir komputasional. Berpikir komputasional merupakan kemampuan untuk menyelesaikan masalah secara ....',
    options: [
      { id: 'a', text: 'Cepat dan sistematis' },
      { id: 'b', text: 'Logis, sistematis, dan efisien' },
      { id: 'c', text: 'Bebas berdasarkan logika' },
      { id: 'd', text: 'Acak berdasarkan pengalaman' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 3,
    type: 'pg',
    prompt:
      'Rina memiliki banyak tugas sekolah yang harus diselesaikan dalam waktu dua hari. Ia membuat daftar tugas, menentukan prioritas, dan mengatur waktu pengerjaan agar semua tugas selesai tepat waktu. Apa yang dilakukan oleh Rina tersebut menyelesaikan masalah dengan berpikir komputasional. Keuntungan berpikir komputasional yang diperoleh Rina adalah ....',
    options: [
      { id: 'a', text: 'Mempermudah pekerjaan dengan memilih langkah penyelesaian yang tepat' },
      { id: 'b', text: 'Membuat semua pekerjaan dapat diselesaikan dengan waktu yang panjang' },
      { id: 'c', text: 'Menghindari semua masalah yang mungkin muncul' },
      { id: 'd', text: 'Menyelesaikan pekerjaan dengan mengikuti cara orang lain yang bagus' },
    ],
    correctOptionId: 'a',
  },
  {
    number: 4,
    type: 'pg',
    prompt:
      'Perhatikan pola bilangan berikut:\n2, 4, 6, 8, 10, ...\nJika pola tersebut berlanjut dengan aturan yang sama, tiga bilangan berikutnya adalah ...',
    options: [
      { id: 'a', text: '11, 12, 13' },
      { id: 'b', text: '12, 14, 16' },
      { id: 'c', text: '13, 15, 17' },
      { id: 'd', text: '14, 16, 18' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 5,
    type: 'pg',
    prompt:
      'Pak Sidiq menjual nasi bungkus di angkringan. Pada hari Senin masih tersisa 20 bungkus. Hari Selasa ia menambah 10 bungkus. Hari Rabu nasi habis. Hari Kamis tersisa 10 bungkus, sedangkan hari Jumat ia menambah 15 bungkus.\n\nAgar tidak mengalami kerugian pada minggu berikutnya, informasi paling penting yang perlu diperhatikan Pak Sidiq adalah ....',
    options: [
      { id: 'a', text: 'Warna bungkus nasi dan lokasi tempat berjualan' },
      { id: 'b', text: 'Jumlah pembeli yang datang untuk membeli nasi bungkusnya' },
      { id: 'c', text: 'Harga makanan yang dijual oleh seluruh pedagang di sekitar angkringan' },
      { id: 'd', text: 'Jumlah nasi yang dibawa, jumlah yang terjual, dan sisa nasi setiap hari' },
    ],
    correctOptionId: 'd',
  },
  {
    number: 6,
    type: 'pgk',
    prompt:
      'Dalam berpikir komputasional, terdapat teknik yang digunakan untuk menemukan pola dari beberapa objek maupun permasalahan yang disebut dengan mengenali pola. Manakah pernyataan berikut yang menunjukkan penerapan teknik mengenali pola tersebut?',
    subPrompt: 'Pilihlah lebih dari satu jawaban yang benar!',
    options: [
      { id: '1', text: 'Mengelompokkan benda berdasarkan bentuk dan warnanya.' },
      { id: '2', text: 'Menemukan kesamaan cara penyelesaian dari beberapa soal matematika.' },
      { id: '3', text: 'Mengurutkan langkah-langkah untuk menyelesaikan suatu masalah.' },
      { id: '4', text: 'Mengidentifikasi kesamaan pola dari beberapa bilangan.' },
    ],
    correctOptionIds: ['1', '2', '4'],
  },
  {
    number: 7,
    type: 'pgk',
    prompt:
      'Perhatikan pola bilangan berikut:\n3, 6, 9, 12, 15, …\nBerdasarkan pola tersebut, pilihlah semua pernyataan yang benar!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '1', text: 'Setiap bilangan bertambah 3 dari bilangan sebelumnya.' },
      { id: '2', text: 'Tiga bilangan berikutnya adalah 18, 21, dan 24.' },
      { id: '3', text: 'Bilangan ke-10 dalam pola tersebut adalah 30.' },
      { id: '4', text: 'Pola tersebut merupakan pola bilangan genap.' },
    ],
    correctOptionIds: ['1', '2', '3'],
  },
  {
    number: 8,
    type: 'bs',
    prompt:
      'Budi mendapat tugas membuat jadwal piket kelas. Ia membagi pekerjaan menjadi beberapa bagian, mencari kesamaan tugas setiap kelompok, menentukan informasi yang penting, kemudian menyusun urutan pelaksanaan piket.',
    subPrompt: 'Tentukan benar atau salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: 's1',
        text: 'Menemukan kesamaan jenis pekerjaan dari beberapa kelompok piket merupakan teknik pengenalan pola.',
        correct: true,
      },
      {
        id: 's2',
        text: 'Mengelompokkan kegiatan menyapu, mengepel, dan membersihkan papan tulis berdasarkan kesamaan jenis pekerjaannya merupakan contoh pengenalan pola.',
        correct: true,
      },
      {
        id: 's3',
        text: 'Menemukan kesamaan kegiatan piket termasuk teknik dekomposisi karena kegiatan dibagi menjadi beberapa bagian kecil.',
        correct: false,
      },
    ],
  },
  {
    number: 9,
    type: 'pg',
    prompt:
      'Seorang guru mencatat nama, kelas, dan nomor induk seluruh siswa. Informasi tersebut dapat digunakan untuk mencari identitas siswa dan mengelola administrasi sekolah.\n\nKegiatan tersebut merupakan kegiatan mengumpulkan fakta, angka, atau informasi untuk dipelajari dan dianalisis. Kumpulan fakta, angka atau informasi yang digunakan untuk dipelajari dan dianalisis dinamakan ....',
    options: [
      { id: 'a', text: 'Program' },
      { id: 'b', text: 'Data' },
      { id: 'c', text: 'Algoritma' },
      { id: 'd', text: 'Komputasi' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 10,
    type: 'pg',
    prompt:
      'Petugas perpustakaan mencatat daftar buku berdasarkan judul, nama pengarang, dan tahun terbit. Semua informasi disusun dalam sebuah tabel. Hasil pencatatan tersebut dinamakan dengan …',
    options: [
      { id: 'a', text: 'Data Acak' },
      { id: 'b', text: 'Data Valid' },
      { id: 'c', text: 'Data Permanen' },
      { id: 'd', text: 'Data Terstruktur' },
    ],
    correctOptionId: 'd',
  },
  {
    number: 11,
    type: 'pg',
    prompt: 'Perhatikan daftar nilai berikut!\n\nData tersebut mudah dibaca dan dipahami karena …',
    visual: {
      kind: 'table',
      headers: ['Nama', 'Nilai IPA', 'Nilai Matematika'],
      rows: [
        ['Ani', '85', '90'],
        ['Budi', '80', '85'],
        ['Citra', '90', '95'],
      ],
    },
    options: [
      { id: 'a', text: 'Semua informasi ditulis dalam satu paragraf' },
      { id: 'b', text: 'Data tersebut berupa angka yang jelas' },
      { id: 'c', text: 'Data disusun berdasarkan kategori tertentu' },
      { id: 'd', text: 'Data memiliki aturan tersendiri jika sedikit' },
    ],
    correctOptionId: 'c',
  },
  {
    number: 12,
    type: 'pg',
    prompt:
      'Seorang siswa menuliskan informasi berikut dalam sebuah catatan:\n"Rudi meminjam buku. Ani meminjam pensil. Budi membeli penghapus. Citra meminjam buku. Rani meminjam pensil"\n\nJika informasi tersebut ingin digunakan untuk mengetahui siapa yang meminjam buku dengan mudah, cara terbaik untuk menyusunnya adalah ....',
    options: [
      { id: 'a', text: 'Menulis ulang semua informasi dengan ukuran huruf lebih besar.' },
      { id: 'b', text: 'Menghapus nama siswa yang tidak membeli buku.' },
      { id: 'c', text: 'Menggabungkan semua nama menjadi satu kalimat.' },
      { id: 'd', text: 'Menyusun ulang ke dalam tabel dengan kolom nama, kegiatan, dan barang.' },
    ],
    correctOptionId: 'd',
  },
  {
    number: 13,
    type: 'pg',
    prompt:
      'Petugas sekolah memiliki data kehadiran siswa selama satu bulan. Data tersebut masih berupa kumpulan catatan yang tidak berurutan sehingga sulit mengetahui siswa yang sering tidak hadir.\n\nLangkah terbaik untuk mengatasi masalah tersebut adalah ....',
    options: [
      { id: 'a', text: 'Menyusun data berdasarkan nama, tanggal, dan keterangan kehadiran dalam tabel.' },
      { id: 'b', text: 'Menyimpan data dalam beberapa catatan tanpa aturan.' },
      { id: 'c', text: 'Menghapus data kehadiran yang lama yang tidak terpakai' },
      { id: 'd', text: 'Mengurutkan data berdasarkan panjang nama siswa dan abjadnya' },
    ],
    correctOptionId: 'a',
  },
  {
    number: 14,
    type: 'pgk',
    prompt:
      'Pada awal semester, petugas tata usaha SMP Harapan Bangsa melakukan pendataan untuk mendukung kegiatan administrasi sekolah. Data nilai siswa disusun berdasarkan nama dan mata pelajaran. Data inventaris dikelompokkan berdasarkan nama barang, kode barang, dan jumlah. Data kehadiran dicatat berdasarkan nama siswa dan tanggal kehadiran.\n\nSementara itu, beberapa informasi kegiatan sekolah masih tersimpan dalam percakapan WhatsApp yang berisi berbagai pesan dan belum dikelompokkan berdasarkan kategori tertentu.\n\nBerdasarkan ilustrasi tersebut, pilihlah semua data yang termasuk data terstruktur!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    options: [
      {
        id: '1',
        text: 'Percakapan WhatsApp yang berisi berbagai pesan tanpa pengelompokan atau format tertentu.',
      },
      {
        id: '2',
        text: 'Data kehadiran siswa yang disusun berdasarkan nama siswa dan tanggal kehadiran.',
      },
      {
        id: '3',
        text: 'Data nilai siswa yang disusun berdasarkan nama siswa dan mata pelajaran.',
      },
      {
        id: '4',
        text: 'Data inventaris sekolah yang disusun berdasarkan kode barang, nama barang, dan jumlah.',
      },
    ],
    correctOptionIds: ['2', '3', '4'],
  },
  {
    number: 15,
    type: 'pgk',
    prompt:
      'Pengelola kantin SMP Harapan Bangsa berencana membuat daftar menu makanan dan minuman beserta harganya. Daftar tersebut akan digunakan oleh pembeli untuk mengetahui pilihan menu dan harga dengan mudah. Agar informasi mudah dibaca dan diperbarui, pengelola kantin perlu menyusun data menggunakan tabel dengan format yang teratur.\n\nBerdasarkan ilustrasi tersebut, pilihlah semua pernyataan yang tepat dalam menyusun data menu kantin!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '1', text: 'Setiap jenis makanan dan minuman harus memiliki nama yang jelas sebagai identitas data.' },
      { id: '2', text: 'Informasi harga sebaiknya ditempatkan pada kolom tersendiri agar mudah dibaca dan dibandingkan.' },
      { id: '3', text: 'Nama makanan dan harga dapat ditulis secara acak agar terlihat estetik' },
      { id: '4', text: 'Setiap baris tabel sebaiknya memuat informasi satu jenis makanan atau minuman.' },
    ],
    correctOptionIds: ['1', '2', '4'],
  },
  {
    number: 16,
    type: 'bs',
    prompt:
      'Wali kelas VII A sedang menyiapkan data siswa untuk keperluan administrasi kelas. Data yang dikumpulkan meliputi nama siswa, nomor absen, jenis kelamin, dan alamat. Pada awalnya, data tersebut dicatat dalam beberapa dokumen dengan susunan yang berbeda-beda. Ada nama siswa yang ditulis pada kolom yang tidak sesuai, beberapa nomor absen tercatat lebih dari satu kali, dan format penulisan alamat tidak seragam.\n\nUntuk mengatasi masalah tersebut, wali kelas menyusun kembali data siswa dalam bentuk tabel dengan judul kolom yang jelas dan format penulisan yang konsisten. Data tersebut kemudian dapat digunakan untuk mencari identitas siswa, membuat laporan, dan memeriksa kelengkapan administrasi.',
    subPrompt: 'Berdasarkan ilustrasi tersebut, tentukan Benar atau Salah pada setiap pernyataan berikut!',
    statements: [
      {
        id: 's1',
        text: 'Penyusunan data siswa berdasarkan kolom nama, nomor absen, jenis kelamin, dan alamat merupakan salah satu bentuk penerapan data terstruktur.',
        correct: true,
      },
      {
        id: 's2',
        text: 'Penyusunan data dalam tabel dengan format yang konsisten dapat membantu wali kelas menemukan data siswa dan mengurangi kesalahan dalam pengelolaan data.',
        correct: true,
      },
      {
        id: 's3',
        text: 'Penggunaan format penulisan yang berbeda-beda pada setiap baris tidak menjadi masalah selama semua informasi siswa sudah dicatat.',
        correct: false,
      },
    ],
  },
  {
    number: 17,
    type: 'pg',
    prompt:
      'Pak Guru ingin mengolah nilai siswa, menghitung rata-rata, serta mencari nilai tertinggi dan terendah. Aplikasi yang dapat digunakan sesuai dengan kebutuhan dari Pak Guru tersebut?',
    options: [
      { id: 'a', text: 'Microsoft Excel' },
      { id: 'b', text: 'Microsoft Word' },
      { id: 'c', text: 'Microsoft Powerpoint' },
      { id: 'd', text: 'Microsoft Paint' },
    ],
    correctOptionId: 'a',
  },
  {
    number: 18,
    type: 'pg',
    prompt:
      'Ketika membuka aplikasi pengolah data, siswa melihat lembar kerja yang terdiri atas baris dan kolom. Kolom ditandai dengan menggunakan huruf, sedangkan baris ditandi dengan menggunakan angka.\n\nPertemuan antara baris dan kolom tersebut dinamakan …',
    options: [
      { id: 'a', text: 'Workbook' },
      { id: 'b', text: 'Worksheet' },
      { id: 'c', text: 'Cell' },
      { id: 'd', text: 'Formula' },
    ],
    correctOptionId: 'c',
  },
  {
    number: 19,
    type: 'pg',
    prompt: 'Perhatikan gambar berikut!\n\nKegunaan dari tool merge & center adalah untuk …',
    visual: {
      kind: 'excel_alignment_ribbon',
    },
    options: [
      { id: 'a', text: 'Menggabukan dua cell atau lebih menjadi satu' },
      { id: 'b', text: 'Mengurutkan data dari kecil ke besar' },
      { id: 'c', text: 'Membuat garis pada tabel yang diinginkan' },
      { id: 'd', text: 'Mengganti jenis huruf yang akan digunakan' },
    ],
    correctOptionId: 'a',
  },
  {
    number: 20,
    type: 'pg',
    prompt:
      'Perhatikan tabel berikut ini!\n\nBu Guru ingin mengetahui nilai tertinggi dari data tersebut. Rumus yang paling tepat yang dapat digunakan adalah …',
    visual: {
      kind: 'excel_grid',
      activeCell: 'D2',
      formulaValue: '90',
      columns: ['A', 'B', 'C', 'D'],
      rows: [
        { rowNumber: 1, cells: ['Nama', 'Matematika', '', ''], headerRow: true },
        { rowNumber: 2, cells: ['Andi', '80', '', '90'] },
        { rowNumber: 3, cells: ['Budi', '75', '', ''] },
        { rowNumber: 4, cells: ['Citra', '90', '', ''] },
        { rowNumber: 5, cells: ['Dinda', '85', '', ''] },
      ],
    },
    options: [
      { id: 'a', text: '=MIN(B2:B5)' },
      { id: 'b', text: '=MAX(B2:B5)' },
      { id: 'c', text: '=SUM(B2:B5)' },
      { id: 'd', text: '=AVERAGE(B2:B5)' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 21,
    type: 'pg',
    prompt:
      'Seorang guru memasukkan nilai lima siswa ke dalam aplikasi pengolah data sebagai berikut!\n\nGuru menetapkan nilai 80 sebagai batas rata-rata minimal keberhasilan pembelajaran. Sebelum menentukan program remedial, guru harus mengolah seluruh nilai siswa dan membandingkan hasilnya dengan batas tersebut.\n\nSeorang siswa mengusulkan beberapa rumus berikut. Manakah rumus beserta kesimpulan yang paling tepat untuk membantu guru mengambil keputusan?',
    visual: {
      kind: 'excel_grid',
      columns: ['A', 'B', 'C'],
      rows: [
        { rowNumber: 1, cells: ['No', 'Nama Siswa', 'Nilai'], headerRow: true },
        { rowNumber: 2, cells: ['1', 'Andi', '78'] },
        { rowNumber: 3, cells: ['2', 'Budi', '82'] },
        { rowNumber: 4, cells: ['3', 'Citra', '85'] },
        { rowNumber: 5, cells: ['4', 'Dinda', '76'] },
        { rowNumber: 6, cells: ['5', 'Eko', '79'] },
      ],
    },
    options: [
      {
        id: 'a',
        text: '=AVERAGE(C2:C6) menghasilkan 79, sehingga rata-rata kelas belum mencapai target.',
      },
      {
        id: 'b',
        text: '=SUM(C2:C6) menghasilkan 395, sehingga rata-rata kelas telah mencapai target.',
      },
      {
        id: 'c',
        text: '=MAX(C2:C6) menghasilkan 85, sehingga pembelajaran telah mencapai target.',
      },
      {
        id: 'd',
        text: '=AVERAGE(C2:C6) menghasilkan 80, sehingga rata-rata kelas telah mencapai target.',
      },
    ],
    correctOptionId: 'd',
  },
  {
    number: 22,
    type: 'pgk',
    prompt:
      'Dalam pembelajaran Informatika, siswa mempelajari beberapa bagian-bagian dari aplikasi pengolah data. Mereka harus memahami fungsi setiap bagian agar dapat menggunakan aplikasi dengan benar.\n\nPilih semua pernyataan yang benar berdasar ilustrasi di atas!',
    subPrompt: 'Pilih lebih dari satu jawaban tepat!',
    options: [
      { id: '1', text: 'Workbook merupakan file Excel yang dapat berisi beberapa worksheet.' },
      { id: '2', text: 'Worksheet merupakan halaman kerja di dalam workbook.' },
      { id: '3', text: 'Row merupakan bagian yang ditandai menggunakan huruf A, B, C, dan seterusnya.' },
      { id: '4', text: 'Sort digunakan untuk mengurutkan data' },
    ],
    correctOptionIds: ['1', '2', '4'],
  },
  {
    number: 23,
    type: 'pgk',
    prompt:
      'Perhatikan tabel berikut ini!\n\nPerhatikan gambar tabel di atas dan pilihlah semua pernyataan yang benar dari beberapa pernyataan berikut ini!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    visual: {
      kind: 'excel_grid',
      columns: ['A', 'B', 'C', 'D'],
      rows: [
        { rowNumber: 1, cells: ['Nama', 'Matematika', 'IPA', 'Informatika'], headerRow: true },
        { rowNumber: 2, cells: ['Andi', '80', '85', '90'] },
        { rowNumber: 3, cells: ['Budi', '75', '80', '85'] },
        { rowNumber: 4, cells: ['Citra', '90', '95', '85'] },
        { rowNumber: 5, cells: ['', '', '', ''] },
      ],
    },
    options: [
      { id: '1', text: '=SUM(C2:E2) untuk menjumlahkan seluruh nilai Andi.' },
      { id: '2', text: '=AVERAGE(B4:D4) untuk mencari rata-rata nilai Citra.' },
      { id: '3', text: '=MAX(B2:B4) untuk mencari nilai tertinggi Matematika.' },
      { id: '4', text: '=MIN(D2:D4) untuk mencari nilai tertinggi milik Budi.' },
    ],
    correctOptionIds: ['2', '3'],
  },
  {
    number: 24,
    type: 'bs',
    prompt:
      'Rani sedang mengerjakan tugas pengolahan data nilai siswa menggunakan Microsoft Excel. Sebelum mulai mengolah data, ia mempelajari beberapa ikon dan fitur pada Excel agar dapat bekerja lebih mudah dan efisien. Ia menemukan ikon Save, Open, serta fitur AutoSum yang memiliki fungsi berbeda-beda.',
    subPrompt: 'Berdasarkan ilustrasi tersebut, Tentukan benar atau salah pada setiap pernyataan berikut!',
    statements: [
      { id: 's1', text: 'Ikon Save digunakan untuk menyimpan file pekerjaan.', correct: true },
      { id: 's2', text: 'Ikon Open digunakan untuk membuat data lebih menarik', correct: false },
      { id: 's3', text: 'Fitur AutoSum dapat membantu menjumlahkan angka secara otomatis.', correct: true },
    ],
  },
  {
    number: 25,
    type: 'pg',
    prompt:
      'Perhatikan struk belanja dari toko Ceria berikut ini!\n\nBerdasarkan tabel tersebut, berapa jumlah harga dari pembelian buku tulis?',
    visual: {
      kind: 'table',
      headers: ['Nama Barang', 'Jumlah', 'Harga satuan'],
      rows: [
        ['Buku tulis', '2', 'Rp 5.000,-'],
        ['Pensil', '3', 'Rp 3.000,-'],
        ['Penghapus', '2', 'Rp 2.000,-'],
        ['Penggaris', '1', 'Rp 4.000,-'],
      ],
    },
    options: [
      { id: 'a', text: 'Rp 5000, -' },
      { id: 'b', text: 'Rp 7000, -' },
      { id: 'c', text: 'Rp 10.000, -' },
      { id: 'd', text: 'Rp 12.000, -' },
    ],
    correctOptionId: 'c',
  },
  {
    number: 26,
    type: 'pg',
    prompt:
      'Perhatikan rincian pembelian alat tulis berikut ini!\n\nDari rincian tersebut, berapakah subtotal dari seluruh pembelian tersebut?',
    visual: {
      kind: 'table',
      headers: ['Nama Barang', 'Jumlah', 'Harga satuan'],
      rows: [
        ['Buku tulis', '2', 'Rp 5.000,-'],
        ['Pensil', '3', 'Rp 3.000,-'],
        ['Penghapus', '2', 'Rp 2.000,-'],
        ['Penggaris', '1', 'Rp 4.000,-'],
        ['', 'Subtotal', ''],
        ['', 'Pajak (10%)', ''],
        ['', 'Total Bayar', ''],
      ],
    },
    options: [
      { id: 'a', text: '25.000' },
      { id: 'b', text: '27.000' },
      { id: 'c', text: '29.000' },
      { id: 'd', text: '30.000' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 27,
    type: 'pg',
    prompt:
      'Saat berbelanja di Toko Ceria, Rina membeli beberapa perlengkapan sekolah dengan total harga Rp27.000 sebelum pajak. Ketika melakukan pembayaran, kasir menginformasikan bahwa setiap transaksi dikenakan pajak sebesar 10% dari total belanja.\n\nBerdasarkan informasi tersebut, berapakah tambahan biaya pajak yang harus dibayar Rina?',
    options: [
      { id: 'a', text: 'Rp 270, -' },
      { id: 'b', text: 'Rp 1.700,-' },
      { id: 'c', text: 'Rp 2.700,-' },
      { id: 'd', text: 'Rp 3.700,-' },
    ],
    correctOptionId: 'c',
  },
  {
    number: 28,
    type: 'pg',
    prompt:
      'Andrew membeli beberapa alat tulis di sebuah toko. Total harga barang yang dibeli sebelum pajak adalah Rp36.000. Saat pembayaran, kasir menambahkan pajak sebesar 10% dari total harga barang. Andi membayar dengan uang Rp50.000.\n\nBerdasarkan transaksi tersebut, berapakah uang kembalian yang diterima Andrew?',
    options: [
      { id: 'a', text: 'Rp 12.400,-' },
      { id: 'b', text: 'Rp 11.200,-' },
      { id: 'c', text: 'Rp 10.000,-' },
      { id: 'd', text: 'Rp. 10.400,-' },
    ],
    correctOptionId: 'd',
  },
  {
    number: 29,
    type: 'pg',
    prompt:
      'Dua siswa membeli perlengkapan sekolah di Toko Ceria. Barang yang dibeli masing-masing siswa berbeda jumlah dan jenisnya.\n• Siswa A membeli 2 buku tulis dan 1 pensil.\n• Siswa B membeli 1 buku tulis, 2 pensil, dan 1 penghapus.\n\nBerdasarkan daftar harga dan barang yang dibeli, pernyataan yang tepat mengenai total belanja kedua siswa adalah ....',
    visual: {
      kind: 'table',
      title: 'Daftar harga perlengkapan sekolah di Toko Ceria',
      headers: ['Jenis Barang', 'Harga'],
      rows: [
        ['Buku tulis', 'Rp6.000'],
        ['Pensil', 'Rp2.500'],
        ['Penghapus', 'Rp2.000'],
      ],
    },
    options: [
      {
        id: 'a',
        text: 'Siswa A membayar Rp15.500, sedangkan siswa B membayar Rp13.000, Sehingga siswa A membayar lebih mahal.',
      },
      {
        id: 'b',
        text: 'Siswa A membayar Rp14.500, sedangkan siswa B membayar Rp13.000, sehingga siswa A membayar lebih mahal.',
      },
      {
        id: 'c',
        text: 'Siswa A membayar Rp15.000, sedangkan siswa B membayar Rp14.500, sehingga siswa A membayar lebih mahal.',
      },
      {
        id: 'd',
        text: 'Siswa A membayar Rp13.000, sedangkan siswa B membayar Rp14.500, sehingga siswa B membayar lebih mahal.',
      },
    ],
    correctOptionId: 'b',
  },
  {
    number: 30,
    type: 'pgk',
    prompt:
      'Bendahara kelas sedang merekap pembelian perlengkapan untuk kegiatan kebersihan kelas. Berikut data barang yang dibeli dari toko perlengkapan.\n\nBendahara kelas perlu menghitung total harga setiap jenis barang untuk memastikan kesesuaian pengeluaran dengan anggaran.\n\nPilihlah semua pernyataan yang benar berdasarkan data transaksi tersebut!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    visual: {
      kind: 'table',
      headers: ['Nama Barang', 'Jumlah', 'Harga Satuan'],
      rows: [
        ['Sapu', '3 buah', 'Rp12.000'],
        ['Kain pel', '2 buah', 'Rp15.000'],
        ['Tempat sampah', '2 buah', 'Rp18.000'],
        ['Kemoceng', '4 buah', 'Rp7.500'],
      ],
    },
    options: [
      { id: '1', text: 'Total pembelian sapu dan kain pel adalah Rp66.000.' },
      { id: '2', text: 'Selisih total harga tempat sampah dan kemoceng adalah Rp6.000.' },
      { id: '3', text: 'Jika membeli seluruh barang tersebut, total pengeluaran adalah Rp120.000.' },
      { id: '4', text: 'Total harga kemoceng lebih besar daripada total harga kain pel.' },
    ],
    correctOptionIds: ['1', '2'],
  },
  {
    number: 31,
    type: 'pgk',
    prompt:
      'Dalam rangka menyambut tahun ajaran baru, sebuah toko perlengkapan sekolah memberikan potongan harga sebesar 15% untuk pembelian tas sekolah. Harga awal sebuah tas adalah Rp160.000. Setelah mendapatkan potongan harga, pembeli masih harus membayar biaya tambahan sebesar Rp4.000 untuk pengemasan.\n\nPilihlah semua pernyataan yang benar berdasarkan informasi tersebut!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '1', text: 'Potongan harga tas adalah Rp24.000.' },
      { id: '2', text: 'Harga tas setelah mendapatkan potongan harga adalah Rp136.000.' },
      { id: '3', text: 'Total pembayaran setelah ditambah biaya pengemasan adalah Rp140.000.' },
      {
        id: '4',
        text: 'Pembeli menghemat Rp20.000 setelah mendapatkan potongan harga dan membayar biaya pengemasan.',
      },
    ],
    correctOptionIds: ['1', '2', '3', '4'],
  },
  {
    number: 32,
    type: 'bs',
    prompt:
      'Petugas kasir Toko Sejahtera sedang memeriksa transaksi pembelian perlengkapan sekolah. Seorang pelanggan membeli 2 buku tulis seharga Rp6.000 per buah, 3 pensil seharga Rp2.000 per buah, dan 1 penggaris seharga Rp4.000. Toko tersebut mengenakan pajak sebesar 10% dari subtotal pembelian. Pelanggan membayar menggunakan uang Rp30.000.',
    subPrompt: 'Berdasarkan ilustrasi tersebut, tentukan benar atau salah pada setiap pernyataan berikut!',
    statements: [
      { id: 's1', text: 'Subtotal pembelian sebelum pajak adalah Rp22.000.', correct: true },
      { id: 's2', text: 'Pajak yang dikenakan toko sebesar Rp2.200.', correct: true },
      { id: 's3', text: 'Uang kembalian yang diterima pelanggan adalah Rp6.000.', correct: false },
    ],
  },
  {
    number: 33,
    type: 'pg',
    prompt:
      'Ketika belajar di laboratorium komputer, siswa membuka sebuah aplikasi untuk mengakses halaman website di internet. Mereka menggunakan aplikasi tersebut untuk membuka berbagai situs.\n\nPerangkat lunak yang digunakan untuk mengakses halaman web disebut ....',
    options: [
      { id: 'a', text: 'Search Engine' },
      { id: 'b', text: 'Browser' },
      { id: 'c', text: 'Internet' },
      { id: 'd', text: 'Drive' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 34,
    type: 'pg',
    prompt:
      'Pak Doni menggunakan Google Chrome untuk membuka internet. Ia ingin mencari informasi tentang sejarah komputer dengan mengetikkan kata kunci pada halaman Google.\n\nGoogle yang digunakan Pak Doni untuk menemukan informasi merupakan contoh dari ....',
    options: [
      { id: 'a', text: 'Sistem Operasi' },
      { id: 'b', text: 'Browser' },
      { id: 'c', text: 'Search Engine' },
      { id: 'd', text: 'Website Informasi' },
    ],
    correctOptionId: 'c',
  },
  {
    number: 35,
    type: 'pg',
    prompt:
      'Siti sedang membuka sebuah website. Ia kemudian berpindah ke halaman lain. Karena ingin kembali ke halaman sebelumnya, ia menggunakan tombol yang tersedia pada browser.\n\nTombol yang harus digunakan oleh Siti adalah …',
    options: [
      { id: 'a', text: 'Back' },
      { id: 'b', text: 'Forward' },
      { id: 'c', text: 'Refresh' },
      { id: 'd', text: 'Bookmark' },
    ],
    correctOptionId: 'a',
  },
  {
    number: 36,
    type: 'pg',
    prompt:
      'Budi menemukan sebuah website pembelajaran yang sangat menarik. Dia pun sangat suka berlama-lama dalam website tersebut. Suatu ketika, saat dia sedang membaca website itu tiba-tiba terjadi galat atau error. Ia ingin memuat ulang halaman website tersebut agar pulih seperti semula.\n\nFitur browser yang sebaiknya digunakan adalah …',
    options: [
      { id: 'a', text: 'Forward' },
      { id: 'b', text: 'Refresh' },
      { id: 'c', text: 'Back' },
      { id: 'd', text: 'Bookmark' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 37,
    type: 'pg',
    prompt:
      'Seorang siswa mendapatkan tugas mencari informasi tentang dampak sampah plastik. Ia membuka Google Chrome, kemudian mengetikkan kata kunci "dampak sampah plastik" pada kolom pencarian Google. Setelah itu, muncul beberapa hasil pencarian berupa tautan website yang dapat dibuka.\n\nBerdasarkan kegiatan tersebut, pernyataan yang tepat adalah …',
    options: [
      { id: 'a', text: 'Google Chrome merupakan search engine, sedangkan Google merupakan browser.' },
      { id: 'b', text: 'Google Chrome merupakan browser, sedangkan Google merupakan search engine.' },
      { id: 'c', text: 'Google Chrome dan Google sama-sama aplikasi mesin pencari' },
      { id: 'd', text: 'Google Chrome merupakan website, sedangkan Google merupakan sistem operasi.' },
    ],
    correctOptionId: 'b',
  },
  {
    number: 38,
    type: 'pgk',
    prompt:
      'Dalam pembelajaran Informatika, siswa mempelajari berbagai aplikasi dan layanan yang digunakan untuk mengakses internet serta mencari informasi. Beberapa di antaranya adalah browser dan search engine.\n\nPilihlah semua pernyataan yang benar berdasarkan informasi di atas!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '1', text: 'Safari merupakan salah satu contoh browser' },
      { id: '2', text: 'Mozilla Firefox merupakan salah satu contoh browser.' },
      { id: '3', text: 'Bing merupakan salah satu contoh browser.' },
      { id: '4', text: 'Google merupakan salah satu contoh search engine.' },
    ],
    correctOptionIds: ['1', '2', '4'],
  },
  {
    number: 39,
    type: 'pgk',
    prompt:
      'Nina mendapatkan tugas mencari informasi tentang cara menjaga kesehatan tubuh. Ia membuka Google Chrome dan menggunakan Google untuk mencari informasi. Namun, hasil pencarian yang muncul terlalu banyak dan sebagian tidak sesuai dengan tugasnya.\n\nAgar mendapatkan informasi yang lebih relevan, Nina perlu memahami fungsi browser, search engine, website, URL, dan cara menggunakan kata kunci yang efektif.\n\nPilihlah semua pernyataan yang benar berdasarkan ilustrasi di atas!',
    subPrompt: 'Pilih lebih dari satu jawaban benar!',
    options: [
      { id: '1', text: 'Browser digunakan untuk membuka dan mengakses halaman website.' },
      { id: '2', text: 'Search engine membantu pengguna menemukan informasi berdasarkan kata kunci.' },
      { id: '3', text: 'URL merupakan alamat untuk mengakses suatu halaman atau sumber di internet.' },
      {
        id: '4',
        text: 'Kata kunci "kesehatan" selalu lebih efektif daripada "cara menjaga kesehatan tubuh" untuk semua jenis pencarian.',
      },
    ],
    correctOptionIds: ['1', '2', '3'],
  },
  {
    number: 40,
    type: 'bs',
    prompt:
      'Andi sedang mencari bahan tugas tentang dampak penggunaan plastik terhadap lingkungan. Ia membuka Google Chrome, kemudian menggunakan Google untuk mencari informasi. Awalnya, Andi hanya mengetikkan kata kunci "sampah plastik". Karena hasil pencariannya terlalu luas, ia mengganti kata kunci menjadi "dampak sampah plastik terhadap lingkungan".',
    subPrompt: 'Berdasarkan hal tersebut, tentukan benar atau salah pada setiap pernyataan berikut berdasarkan informasi di atas!',
    statements: [
      {
        id: 's1',
        text: 'Google Chrome merupakan browser yang digunakan untuk membuka dan mengakses website.',
        correct: true,
      },
      {
        id: 's2',
        text: 'Google merupakan salah satu contoh search engine yang membantu menemukan informasi berdasarkan kata kunci.',
        correct: true,
      },
      {
        id: 's3',
        text: 'Kata kunci "dampak sampah plastik terhadap lingkungan" lebih spesifik dan sesuai dengan kebutuhan pencarian Andi dibandingkan kata kunci "sampah plastik".',
        correct: true,
      },
    ],
  },
];

function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * Keeps the 40 exam questions in canonical order 1..40 while randomizing
 * option order (PG & PGK) and statement order (Benar/Salah) on every attempt.
 */
export function buildShuffledAttempt(): ExamQuestion[] {
  return RAW_QUESTIONS.map((q) => {
    if (q.type === 'pg') {
      return { ...q, options: shuffleArray(q.options) };
    }
    if (q.type === 'pgk') {
      return { ...q, options: shuffleArray(q.options) };
    }
    return { ...q, statements: shuffleArray(q.statements) };
  });
}

export interface GradeSummary {
  score: number;
  correctCount: number;
  pgCorrect: number;
  pgkCorrect: number;
  bsCorrect: number;
  totalQuestions: number;
  passed: boolean;
}

export function gradeExam(answers: ExamAnswers): GradeSummary {
  let pgCorrect = 0;
  let pgkCorrect = 0;
  let bsCorrect = 0;

  for (const q of RAW_QUESTIONS) {
    const ans = answers[q.number];
    if (q.type === 'pg') {
      if (typeof ans === 'string' && ans === q.correctOptionId) {
        pgCorrect += 1;
      }
    } else if (q.type === 'pgk') {
      if (Array.isArray(ans)) {
        const selected = new Set(ans);
        const expected = new Set(q.correctOptionIds);
        if (
          selected.size === expected.size &&
          [...expected].every((id) => selected.has(id))
        ) {
          pgkCorrect += 1;
        }
      }
    } else if (q.type === 'bs') {
      if (ans && typeof ans === 'object' && !Array.isArray(ans)) {
        const allMatch = q.statements.every((st) => ans[st.id] === st.correct);
        if (allMatch) {
          bsCorrect += 1;
        }
      }
    }
  }

  const correctCount = pgCorrect + pgkCorrect + bsCorrect;
  const score = correctCount * POINTS_PER_QUESTION;
  return {
    score,
    correctCount,
    pgCorrect,
    pgkCorrect,
    bsCorrect,
    totalQuestions: RAW_QUESTIONS.length,
    passed: score >= KKM_SCORE,
  };
}

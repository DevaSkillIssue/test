const C = String.raw;

/* Modul & pelajaran, urut mengikuti bab di buku "Modern C++ for Absolute Beginners" (2nd ed.) */
const MODUL = [
  { id: "dasar", nama: "Fondasi" },
  { id: "data", nama: "Data & Memori" },
  { id: "alur", nama: "Alur Program & Fungsi" },
  { id: "oop", nama: "Class & OOP" },
  { id: "lanjut", nama: "Modern C++" }
];

const PELAJARAN = [
/* ================= FONDASI ================= */
{
  id: "pengenalan", mod: "dasar", judul: "Apa Itu C++?", bab: "Bab 1–3",
  ringkas: "C++ adalah bahasa yang dikompilasi: kode kamu diterjemahkan dulu jadi program yang bisa dijalankan komputer.",
  isi: [
    `<p>C++ adalah bahasa pemrograman <b>serbaguna</b> yang dipakai untuk game, browser, sistem operasi, mesin trading, sampai firmware. Kelebihannya: <b>cepat</b> dan memberi kamu kendali penuh atas memori.</p>`,
    `<h3>Bahasa vs. Standard Library</h3><p>Buku ini membagi C++ jadi dua bagian. <b>Bahasa</b> = aturan tulisannya (variabel, if, class). <b>Standard Library</b> = kumpulan alat siap pakai (<code>std::string</code>, <code>std::vector</code>, <code>std::cout</code>). Keduanya diatur oleh <b>standar ISO</b>: C++11, C++14, C++17, C++20, C++23. Semua yang setelah C++11 disebut <i>Modern C++</i>.</p>`,
    `<h3>Compiler: penerjemah kodemu</h3><p>Komputer tidak paham teks C++. <b>Compiler</b> (misalnya GCC, Clang, atau MSVC) mengubah file <code>.cpp</code> menjadi program yang bisa dijalankan. Alurnya:</p>
    <div class="flow"><span>source.cpp</span><i>→ compile →</i><span>object file</span><i>→ link →</i><span>program (.exe)</span></div>
    <p>Di terminal, dengan GCC:</p>`,
    { c: C`g++ -std=c++23 -Wall source.cpp -o program
./program`, lang: "sh" },
    `<div class="tip"><b>Belum punya compiler?</b> Setiap contoh kode di situs ini punya tombol <b>Jalankan</b> yang membuka Compiler Explorer di browser. Jadi kamu bisa langsung mencoba tanpa install apa-apa.</div>`
  ],
  kuis: [
    { q: "Apa tugas compiler?", o: ["Menjalankan kode baris per baris", "Menerjemahkan kode C++ menjadi program yang bisa dijalankan", "Mengecek ejaan komentar", "Menyimpan file .cpp"], a: 1, e: "Compiler menerjemahkan source code menjadi kode mesin. Setelah itu linker menggabungkannya menjadi program." },
    { q: "Mana yang termasuk Standard Library, bukan bagian bahasa?", o: ["if", "class", "std::vector", "int"], a: 2, e: "std::vector adalah alat dari Standard Library. if, class, int adalah kata kunci bahasa." },
    { q: "Istilah 'Modern C++' biasanya mengacu pada…", o: ["C++98", "C++11 dan sesudahnya", "Hanya C++23", "Bahasa C"], a: 1, e: "C++11 membawa perubahan besar (auto, lambda, smart pointer), jadi standar sejak itu disebut Modern C++." }
  ],
  tantangan: [
    { t: "Siapkan alat", lvl: 1, d: "Install compiler (GCC/Clang, atau Visual Studio di Windows), atau buka godbolt.org. Pastikan kamu bisa meng-compile file kosong berisi <code>int main(){}</code>.", hint: "Di Windows, cara termudah: install Visual Studio Community dan pilih workload 'Desktop development with C++'. Di Linux: <code>sudo apt install g++</code>.", sol: C`int main() {}` }
  ]
},
{
  id: "program-pertama", mod: "dasar", judul: "Program Pertama", bab: "Bab 4",
  ringkas: "Setiap program C++ mulai berjalan dari fungsi main(). Untuk mencetak teks, pakai std::cout.",
  isi: [
    `<p>Ini program C++ paling klasik. Baca baris per baris di bawahnya.</p>`,
    { c: C`#include <iostream>   // ambil alat untuk input/output

int main()            // titik awal program
{
    std::cout << "Halo, Deva!" << '\n';
    return 0;         // 0 = program selesai dengan sukses
}`, out: "Halo, Deva!" },
    `<ul class="steps">
      <li><code>#include &lt;iostream&gt;</code> menyalin isi header iostream supaya kita bisa memakai <code>std::cout</code>.</li>
      <li><code>int main()</code> adalah <b>fungsi utama</b>. Program dimulai dari sini.</li>
      <li><code>std::cout &lt;&lt;</code> artinya "kirim ini ke layar". Kamu bisa merangkai banyak <code>&lt;&lt;</code>.</li>
      <li><code>'\\n'</code> adalah karakter baris baru.</li>
      <li>Setiap pernyataan diakhiri titik koma <code>;</code></li>
    </ul>`,
    `<h3>Komentar</h3><p>Komentar diabaikan compiler, gunanya untuk manusia. <code>// satu baris</code> atau <code>/* banyak baris */</code>.</p>`,
    { c: C`#include <iostream>

int main()
{
    /* Mencetak beberapa hal
       dalam satu pernyataan */
    std::cout << "Umur: " << 17 << ", tinggi: " << 1.68 << '\n';
}`, out: "Umur: 17, tinggi: 1.68" },
    `<div class="tip"><b>std::</b> artinya "ambil dari namespace standar". Kamu akan sering melihatnya. Hindari <code>using namespace std;</code> di proyek besar karena bisa bikin nama bentrok.</div>`
  ],
  kuis: [
    { q: "Program C++ mulai dijalankan dari…", o: ["Baris pertama file", "#include", "Fungsi main()", "std::cout"], a: 2, e: "main() adalah entry point. Compiler mencari fungsi ini untuk memulai." },
    { q: "Apa output dari: std::cout << 2 << 3;", o: ["5", "23", "2 3", "Error"], a: 1, e: "<< mencetak berurutan tanpa spasi: '2' lalu '3' → 23." },
    { q: "Karakter apa yang mengakhiri setiap pernyataan?", o: [":", ".", ";", ","], a: 2, e: "Titik koma (;) menandai akhir sebuah pernyataan." }
  ],
  tantangan: [
    { t: "Kartu nama", lvl: 1, d: "Cetak nama, kota, dan hobi kamu, masing-masing di baris berbeda, memakai satu <code>std::cout</code> saja.", hint: "Rangkai dengan << dan sisipkan '\\n' di antaranya.", sol: C`#include <iostream>

int main()
{
    std::cout << "Nama: Deva\n" << "Kota: Bandung\n" << "Hobi: Ngoding\n";
}` },
    { t: "Gambar kotak ASCII", lvl: 1, d: "Cetak kotak 5×3 dari karakter <code>*</code>.", hint: "Tiga baris, tiap baris lima bintang.", sol: C`#include <iostream>

int main()
{
    std::cout << "*****\n*****\n*****\n";
}` }
  ]
},
{
  id: "tipe-data", mod: "dasar", judul: "Tipe Data & Variabel", bab: "Bab 5–6",
  ringkas: "Variabel adalah kotak bernama untuk menyimpan nilai. Setiap kotak punya tipe: int, double, char, bool, dll.",
  isi: [
    `<p>Bayangkan variabel sebagai <b>kotak berlabel</b>. Tipe menentukan isi apa yang boleh masuk dan berapa besar kotaknya.</p>
    <table class="tbl"><tr><th>Tipe</th><th>Isi</th><th>Contoh</th></tr>
    <tr><td><code>int</code></td><td>bilangan bulat</td><td><code>42</code></td></tr>
    <tr><td><code>double</code></td><td>bilangan desimal</td><td><code>3.14</code></td></tr>
    <tr><td><code>char</code></td><td>satu karakter</td><td><code>'A'</code></td></tr>
    <tr><td><code>bool</code></td><td>benar/salah</td><td><code>true</code></td></tr>
    <tr><td><code>void</code></td><td>"tidak ada tipe"</td><td>fungsi tanpa hasil</td></tr></table>`,
    `<h3>Deklarasi & inisialisasi</h3><p>Selalu beri nilai awal. Cara modern adalah <b>brace initialization</b> <code>{}</code>, karena cara ini menolak konversi yang menghilangkan data.</p>`,
    { c: C`#include <iostream>

int main()
{
    int umur{17};          // brace init (disarankan)
    double tinggi = 1.68;  // copy init
    char huruf{'D'};
    bool lulus{true};
    int kosong{};          // {} kosong = 0

    std::cout << umur << ' ' << tinggi << ' ' << huruf << ' '
              << lulus << ' ' << kosong << '\n';

    // int x{3.7};  // ERROR: brace init menolak narrowing
}`, out: "17 1.68 D 1 0" },
    `<h3>Ukuran tipe</h3><p><code>sizeof</code> memberi tahu berapa byte sebuah tipe. Ada juga variasi seperti <code>short</code>, <code>long long</code>, <code>unsigned</code>, dan <code>float</code>.</p>`,
    { c: C`#include <iostream>

int main()
{
    std::cout << "char: " << sizeof(char) << '\n';
    std::cout << "int: " << sizeof(int) << '\n';
    std::cout << "double: " << sizeof(double) << '\n';
}`, out: "char: 1\nint: 4\ndouble: 8" },
    `<div class="tip"><b>Ingat:</b> <code>bool</code> dicetak sebagai <code>1</code>/<code>0</code>. Pakai <code>std::boolalpha</code> supaya tampil <code>true</code>/<code>false</code>.</div>`
  ],
  kuis: [
    { q: "Tipe apa yang cocok untuk menyimpan 9.75?", o: ["int", "char", "double", "bool"], a: 2, e: "Bilangan desimal disimpan di double (atau float)." },
    { q: "Apa nilai x setelah: int x{};", o: ["Acak", "0", "1", "Error"], a: 1, e: "Brace kosong melakukan value-initialization → 0." },
    { q: "Mengapa int x{3.7}; gagal di-compile?", o: ["Karena 3.7 terlalu besar", "Brace init melarang narrowing conversion", "int tidak boleh pakai {}", "Kurang titik koma"], a: 1, e: "Mengubah 3.7 ke int membuang .7 (narrowing). {} menolaknya supaya kamu sadar." }
  ],
  tantangan: [
    { t: "Profil variabel", lvl: 1, d: "Buat variabel untuk nama inisial (char), umur (int), IPK (double), dan status aktif (bool). Cetak semuanya, dan tampilkan bool sebagai <code>true</code>/<code>false</code>.", hint: "std::cout << std::boolalpha << aktif;", sol: C`#include <iostream>

int main()
{
    char inisial{'D'};
    int umur{20};
    double ipk{3.75};
    bool aktif{true};
    std::cout << std::boolalpha
              << inisial << ' ' << umur << ' ' << ipk << ' ' << aktif << '\n';
}` },
    { t: "Tabel sizeof", lvl: 2, d: "Cetak ukuran <code>short</code>, <code>int</code>, <code>long</code>, <code>long long</code>, <code>float</code>, <code>double</code>, dan <code>long double</code> di mesinmu.", hint: "Ukuran bisa berbeda antar sistem; itulah gunanya sizeof.", sol: C`#include <iostream>

int main()
{
    std::cout << "short " << sizeof(short) << '\n'
              << "int " << sizeof(int) << '\n'
              << "long " << sizeof(long) << '\n'
              << "long long " << sizeof(long long) << '\n'
              << "float " << sizeof(float) << '\n'
              << "double " << sizeof(double) << '\n'
              << "long double " << sizeof(long double) << '\n';
}` }
  ]
},
{
  id: "operator", mod: "dasar", judul: "Operator", bab: "Bab 7",
  ringkas: "Operator melakukan perhitungan dan perbandingan: + - * / %, ==, <, &&, ||, ++ dan sebagainya.",
  isi: [
    `<h3>Aritmatika</h3><p><code>+ - * /</code> dan <code>%</code> (sisa bagi). <b>Awas:</b> pembagian dua <code>int</code> membuang desimal.</p>`,
    { c: C`#include <iostream>

int main()
{
    int a{7}, b{2};
    std::cout << a + b << ' ' << a - b << ' ' << a * b << '\n';
    std::cout << a / b << '\n';        // 3, bukan 3.5!
    std::cout << a % b << '\n';        // sisa bagi: 1
    std::cout << 7.0 / 2 << '\n';      // 3.5 karena salah satunya double
}`, out: "9 5 14\n3\n1\n3.5" },
    `<h3>Penugasan majemuk & increment</h3><p><code>x += 5</code> sama dengan <code>x = x + 5</code>. <code>++x</code> menambah 1 lalu memakai nilainya, sedangkan <code>x++</code> memakai nilai lama dulu baru menambah 1.</p>`,
    { c: C`#include <iostream>

int main()
{
    int x{10};
    x += 5;     // 15
    x *= 2;     // 30
    int y = x++; // y = 30, x jadi 31
    int z = ++x; // x jadi 32, z = 32
    std::cout << x << ' ' << y << ' ' << z << '\n';
}`, out: "32 30 32" },
    `<h3>Perbandingan & logika</h3><p>Hasilnya selalu <code>bool</code>. <code>==</code> (sama), <code>!=</code>, <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, <code>&gt;=</code>. Logika: <code>&&</code> (dan), <code>||</code> (atau), <code>!</code> (bukan).</p>`,
    { c: C`#include <iostream>

int main()
{
    int nilai{80};
    bool lulus = nilai >= 75 && nilai <= 100;
    std::cout << std::boolalpha << lulus << ' ' << !lulus << '\n';
}`, out: "true false" },
    `<div class="warn"><b>Jebakan klasik:</b> <code>=</code> itu memberi nilai, <code>==</code> itu membandingkan. <code>if (x = 5)</code> hampir selalu bug.</div>`
  ],
  kuis: [
    { q: "Berapa hasil 17 / 5 jika keduanya int?", o: ["3.4", "3", "4", "2"], a: 1, e: "Pembagian integer membuang bagian desimal → 3." },
    { q: "Berapa hasil 17 % 5?", o: ["3", "2", "3.4", "0"], a: 1, e: "17 = 5×3 + 2, sisanya 2." },
    { q: "int x{5}; int y = x++; Berapa y?", o: ["5", "6", "4", "0"], a: 0, e: "Postfix: y mendapat nilai lama (5), lalu x menjadi 6." }
  ],
  tantangan: [
    { t: "Ganjil atau genap", lvl: 1, d: "Untuk <code>int n{27}</code>, cetak <code>true</code> jika n genap memakai operator <code>%</code>.", hint: "Genap berarti n % 2 == 0.", sol: C`#include <iostream>

int main()
{
    int n{27};
    std::cout << std::boolalpha << (n % 2 == 0) << '\n';
}` },
    { t: "Konversi waktu", lvl: 2, d: "Diberikan <code>int detik{3725}</code>, cetak dalam format jam, menit, detik: <code>1 jam 2 menit 5 detik</code>.", hint: "Jam = detik / 3600. Sisa = detik % 3600, lalu bagi 60.", sol: C`#include <iostream>

int main()
{
    int detik{3725};
    int jam = detik / 3600;
    int menit = (detik % 3600) / 60;
    int sisa = detik % 60;
    std::cout << jam << " jam " << menit << " menit " << sisa << " detik\n";
}` },
    { t: "Rata-rata yang benar", lvl: 2, d: "Hitung rata-rata dari <code>int a{7}, b{8}</code> agar hasilnya <code>7.5</code>, bukan 7.", hint: "Jadikan salah satu operand double, misalnya bagi dengan 2.0.", sol: C`#include <iostream>

int main()
{
    int a{7}, b{8};
    double rata = (a + b) / 2.0;
    std::cout << rata << '\n';
}` }
  ]
},
{
  id: "input", mod: "dasar", judul: "Input dari Keyboard", bab: "Bab 8–9",
  ringkas: "std::cin >> variabel membaca input dari pengguna. Untuk satu baris teks lengkap, pakai std::getline.",
  isi: [
    `<p>Kalau <code>std::cout &lt;&lt;</code> itu "keluar ke layar", maka <code>std::cin &gt;&gt;</code> itu "masuk dari keyboard". Panahnya menunjuk ke arah data mengalir.</p>`,
    { c: C`#include <iostream>

int main()
{
    std::cout << "Masukkan dua angka: ";
    int a{}, b{};
    std::cin >> a >> b;        // pisahkan dengan spasi atau Enter
    std::cout << "Jumlah: " << a + b << '\n';
}`, out: "Masukkan dua angka: 4 6\nJumlah: 10" },
    `<h3>Membaca teks dengan spasi</h3><p><code>std::cin &gt;&gt;</code> berhenti di spasi. Untuk membaca satu baris penuh seperti nama lengkap, pakai <code>std::getline</code>.</p>`,
    { c: C`#include <iostream>
#include <string>

int main()
{
    std::cout << "Nama lengkap: ";
    std::string nama;
    std::getline(std::cin, nama);
    std::cout << "Halo, " << nama << "!\n";
}`, out: "Nama lengkap: Raka Putra Wijaya\nHalo, Raka Putra Wijaya!" },
    `<div class="tip"><b>Mencoba input di Compiler Explorer:</b> isi kotak <b>stdin</b> di panel eksekusi, karena di sana tidak ada keyboard interaktif.</div>`
  ],
  kuis: [
    { q: "Jika input 'Deva Putra' dibaca dengan std::cin >> s;, isi s adalah…", o: ["Deva Putra", "Deva", "Putra", "Kosong"], a: 1, e: "Operator >> berhenti di spasi pertama." },
    { q: "Fungsi untuk membaca satu baris penuh?", o: ["std::cin.line", "std::readline", "std::getline", "std::scan"], a: 2, e: "std::getline(std::cin, s) membaca sampai Enter." }
  ],
  tantangan: [
    { t: "Kalkulator luas", lvl: 1, d: "Minta panjang dan lebar (double), lalu cetak luas persegi panjang.", hint: "double p{}, l{}; std::cin >> p >> l;", sol: C`#include <iostream>

int main()
{
    std::cout << "Panjang dan lebar: ";
    double p{}, l{};
    std::cin >> p >> l;
    std::cout << "Luas = " << p * l << '\n';
}` },
    { t: "Celsius ke Fahrenheit", lvl: 1, d: "Baca suhu Celsius, cetak Fahrenheit. Rumus: F = C × 9/5 + 32.", hint: "Tulis 9.0 / 5 agar tidak terjadi pembagian integer.", sol: C`#include <iostream>

int main()
{
    double c{};
    std::cin >> c;
    std::cout << c * 9.0 / 5 + 32 << " F\n";
}` }
  ]
},

/* ================= DATA & MEMORI ================= */
{
  id: "array", mod: "data", judul: "Array", bab: "Bab 10",
  ringkas: "Array adalah deretan elemen bertipe sama yang disimpan berurutan. Indeks dimulai dari 0.",
  isi: [
    `<p>Bayangkan loker berderet bernomor <b>0, 1, 2, …</b>. Itulah array. Ukurannya tetap setelah dibuat.</p>`,
    { c: C`#include <iostream>

int main()
{
    int nilai[5] = {80, 90, 75, 60, 95};
    std::cout << nilai[0] << '\n';   // elemen pertama
    std::cout << nilai[4] << '\n';   // elemen terakhir
    nilai[2] = 100;                  // ubah elemen ke-3
    std::cout << nilai[2] << '\n';
}`, out: "80\n95\n100" },
    `<div class="mem"><div><b>80</b><small>[0]</small></div><div><b>90</b><small>[1]</small></div><div><b>100</b><small>[2]</small></div><div><b>60</b><small>[3]</small></div><div><b>95</b><small>[4]</small></div></div>`,
    `<div class="warn"><b>Bahaya:</b> <code>nilai[5]</code> pada array berisi 5 elemen keluar batas (indeks terakhir 4). C++ tidak akan menghentikanmu; hasilnya <i>undefined behavior</i>. Di Modern C++, lebih aman memakai <code>std::array</code> atau <code>std::vector</code> (lihat pelajaran Standard Library).</div>`,
    `<h3>Menelusuri array</h3>`,
    { c: C`#include <iostream>

int main()
{
    int data[] = {3, 1, 4, 1, 5};   // ukuran ditebak compiler: 5
    int total{0};
    for (int x : data)              // range-based for
        total += x;
    std::cout << "Total: " << total << '\n';
}`, out: "Total: 14" }
  ],
  kuis: [
    { q: "Indeks elemen pertama array adalah…", o: ["1", "0", "-1", "Tergantung ukuran"], a: 1, e: "Array C++ dimulai dari indeks 0." },
    { q: "int a[4]; Indeks valid terbesar adalah…", o: ["4", "3", "5", "0"], a: 1, e: "Ukuran 4 → indeks 0 sampai 3." },
    { q: "Apa yang terjadi jika mengakses a[10] pada array berukuran 4?", o: ["Compiler error", "Exception otomatis", "Undefined behavior", "Mengembalikan 0"], a: 2, e: "C++ tidak mengecek batas array mentah; hasilnya tidak terdefinisi." }
  ],
  tantangan: [
    { t: "Nilai tertinggi", lvl: 1, d: "Cari nilai terbesar dari <code>int a[] = {12, 45, 7, 89, 23};</code>.", hint: "Simpan max = a[0], lalu bandingkan dengan setiap elemen.", sol: C`#include <iostream>

int main()
{
    int a[] = {12, 45, 7, 89, 23};
    int mx = a[0];
    for (int x : a)
        if (x > mx) mx = x;
    std::cout << mx << '\n';
}` },
    { t: "Balik urutan", lvl: 2, d: "Cetak isi array <code>{1,2,3,4,5}</code> dari belakang ke depan.", hint: "Loop dengan indeks i dari 4 turun ke 0.", sol: C`#include <iostream>

int main()
{
    int a[] = {1, 2, 3, 4, 5};
    for (int i = 4; i >= 0; --i)
        std::cout << a[i] << ' ';
    std::cout << '\n';
}` }
  ]
},
{
  id: "pointer", mod: "data", judul: "Pointer", bab: "Bab 11",
  ringkas: "Pointer adalah variabel yang menyimpan alamat memori variabel lain. & mengambil alamat, * mengambil isinya.",
  isi: [
    `<p>Setiap variabel tinggal di "rumah" dengan <b>alamat</b>. Pointer itu seperti <b>kertas berisi alamat rumah</b>: ia bukan rumahnya, tapi bisa membawamu ke sana.</p>
    <div class="ptr"><div class="box"><small>x</small><b>42</b><em>alamat 0x7ff…10</em></div><span>⟵</span><div class="box"><small>p</small><b>0x7ff…10</b><em>pointer ke int</em></div></div>`,
    { c: C`#include <iostream>

int main()
{
    int x{42};
    int* p = &x;          // p menyimpan alamat x

    std::cout << *p << '\n';  // dereference: isi di alamat itu → 42
    *p = 100;                 // ubah x lewat pointer
    std::cout << x << '\n';   // 100
}`, out: "42\n100" },
    `<ul class="steps"><li><code>int*</code> berarti "pointer ke int".</li><li><code>&amp;x</code> berarti "alamat dari x".</li><li><code>*p</code> berarti "isi yang ditunjuk p".</li></ul>`,
    `<h3>nullptr</h3><p>Pointer yang belum menunjuk apa pun sebaiknya diisi <code>nullptr</code>. Jangan pernah dereference pointer null.</p>`,
    { c: C`#include <iostream>

int main()
{
    int* p = nullptr;
    if (p == nullptr)
        std::cout << "p belum menunjuk apa-apa\n";
}`, out: "p belum menunjuk apa-apa" },
    `<div class="tip">Di Modern C++ kamu jarang memakai pointer mentah untuk mengelola memori. Untuk itu ada <b>smart pointer</b>, yang akan kamu pelajari nanti. Tapi memahami pointer tetap penting.</div>`
  ],
  kuis: [
    { q: "Operator untuk mengambil alamat variabel x?", o: ["*x", "&x", "x&", "#x"], a: 1, e: "&x menghasilkan alamat x." },
    { q: "int x{5}; int* p=&x; *p = 9; Berapa x sekarang?", o: ["5", "9", "Alamat", "Error"], a: 1, e: "*p menunjuk ke x, jadi menulis *p sama dengan menulis x." },
    { q: "Nilai yang dipakai untuk pointer yang 'tidak menunjuk apa-apa'?", o: ["0x0", "NULL saja", "nullptr", "void"], a: 2, e: "nullptr adalah literal pointer null di Modern C++." }
  ],
  tantangan: [
    { t: "Tukar lewat pointer", lvl: 2, d: "Punya <code>int a{3}, b{8}</code>. Buat dua pointer <code>pa</code> dan <code>pb</code>, lalu tukar nilai a dan b <b>hanya lewat pointer</b>.", hint: "int tmp = *pa; *pa = *pb; *pb = tmp;", sol: C`#include <iostream>

int main()
{
    int a{3}, b{8};
    int* pa = &a;
    int* pb = &b;
    int tmp = *pa;
    *pa = *pb;
    *pb = tmp;
    std::cout << a << ' ' << b << '\n';  // 8 3
}` },
    { t: "Pointer & array", lvl: 3, d: "Nama array bisa berperan sebagai pointer ke elemen pertama. Cetak semua elemen <code>int a[]={10,20,30}</code> memakai pointer dan <code>*(p + i)</code>.", hint: "int* p = a; lalu loop i = 0..2.", sol: C`#include <iostream>

int main()
{
    int a[] = {10, 20, 30};
    int* p = a;
    for (int i = 0; i < 3; ++i)
        std::cout << *(p + i) << ' ';
    std::cout << '\n';
}` }
  ]
},
{
  id: "reference", mod: "data", judul: "Reference", bab: "Bab 12",
  ringkas: "Reference adalah nama lain (alias) untuk variabel yang sudah ada. Lebih sederhana dan aman daripada pointer.",
  isi: [
    `<p>Kalau pointer adalah alamat rumah, <b>reference</b> adalah <b>nama panggilan</b>. "Raka" dan "Raka Putra" orangnya sama. Mengubah lewat reference berarti mengubah aslinya.</p>`,
    { c: C`#include <iostream>

int main()
{
    int skor{10};
    int& r = skor;   // r adalah alias untuk skor
    r += 5;
    std::cout << skor << '\n';  // 15
}`, out: "15" },
    `<h3>Aturan reference</h3><ul class="steps"><li>Wajib diinisialisasi saat dibuat.</li><li>Tidak bisa dipindah ke variabel lain.</li><li>Tidak ada "reference null".</li></ul>`,
    `<h3>const reference</h3><p><code>const int&amp;</code> memberi akses <b>baca saja</b>. Ini sangat sering dipakai untuk parameter fungsi supaya data besar tidak perlu disalin.</p>`,
    { c: C`#include <iostream>
#include <string>

int main()
{
    std::string kalimat{"Belajar C++ itu seru"};
    const std::string& lihat = kalimat;
    std::cout << lihat << '\n';
    // lihat += "!";  // ERROR: const reference tidak bisa mengubah
}`, out: "Belajar C++ itu seru" }
  ],
  kuis: [
    { q: "int a{1}; int& r = a; r = 7; Berapa a?", o: ["1", "7", "8", "Error"], a: 1, e: "r adalah alias a, jadi a menjadi 7." },
    { q: "Mana yang BENAR tentang reference?", o: ["Boleh tidak diinisialisasi", "Bisa menunjuk ke variabel lain kapan saja", "Harus diinisialisasi saat dibuat", "Bisa bernilai null"], a: 2, e: "Reference harus terikat ke objek sejak awal dan tidak bisa dipindah." }
  ],
  tantangan: [
    { t: "Gandakan lewat alias", lvl: 1, d: "Buat <code>double harga{25000}</code>, buat reference ke variabel itu, lalu naikkan harga 10% lewat reference.", hint: "ref *= 1.1;", sol: C`#include <iostream>

int main()
{
    double harga{25000};
    double& ref = harga;
    ref *= 1.1;
    std::cout << harga << '\n';
}` }
  ]
},
{
  id: "string", mod: "data", judul: "String", bab: "Bab 13",
  ringkas: "std::string menyimpan teks dan bisa disambung, dibandingkan, dicari, serta diambil potongannya.",
  isi: [
    `<p><code>std::string</code> (dari header <code>&lt;string&gt;</code>) adalah cara modern menyimpan teks. Ukurannya bisa tumbuh sendiri.</p>`,
    { c: C`#include <iostream>
#include <string>

int main()
{
    std::string depan{"Deva"};
    std::string belakang = "Putra";
    std::string lengkap = depan + " " + belakang;  // sambung

    std::cout << lengkap << '\n';
    std::cout << "Panjang: " << lengkap.size() << '\n';
    std::cout << "Huruf pertama: " << lengkap[0] << '\n';
}`, out: "Deva Putra\nPanjang: 10\nHuruf pertama: D" },
    `<h3>Fungsi yang sering dipakai</h3>
    <table class="tbl"><tr><th>Fungsi</th><th>Kegunaan</th></tr>
    <tr><td><code>s.size()</code></td><td>jumlah karakter</td></tr>
    <tr><td><code>s.substr(pos, n)</code></td><td>ambil potongan</td></tr>
    <tr><td><code>s.find("x")</code></td><td>cari posisi; <code>std::string::npos</code> jika tidak ada</td></tr>
    <tr><td><code>s += "x"</code></td><td>tambah di belakang</td></tr>
    <tr><td><code>s.contains("x")</code></td><td>C++23: apakah mengandung teks</td></tr></table>`,
    { c: C`#include <iostream>
#include <string>

int main()
{
    std::string url{"https://belajar.cpp/modul"};
    auto pos = url.find("://");
    if (pos != std::string::npos)
        std::cout << "Protokol: " << url.substr(0, pos) << '\n';
}`, out: "Protokol: https" }
  ],
  kuis: [
    { q: "Apa hasil std::string{\"halo\"}.size()?", o: ["3", "4", "5", "Error"], a: 1, e: "h-a-l-o = 4 karakter." },
    { q: "Nilai find() jika teks tidak ditemukan?", o: ["-1 selalu", "0", "std::string::npos", "nullptr"], a: 2, e: "find mengembalikan std::string::npos jika tidak ketemu." },
    { q: "\"abcdef\".substr(2, 3) menghasilkan…", o: ["bcd", "cde", "cdef", "abc"], a: 1, e: "Mulai indeks 2 ('c'), ambil 3 karakter → cde." }
  ],
  tantangan: [
    { t: "Inisial nama", lvl: 1, d: "Dari <code>\"Raka Putra Wijaya\"</code>, cetak inisialnya: <code>RPW</code>.", hint: "Ambil karakter pertama, lalu setiap karakter setelah spasi.", sol: C`#include <iostream>
#include <string>

int main()
{
    std::string nama{"Raka Putra Wijaya"};
    std::string ini;
    ini += nama[0];
    for (std::size_t i = 1; i < nama.size(); ++i)
        if (nama[i - 1] == ' ') ini += nama[i];
    std::cout << ini << '\n';
}` },
    { t: "Palindrom", lvl: 2, d: "Cek apakah sebuah kata (misal <code>katak</code>) sama jika dibaca terbalik.", hint: "std::string balik(s.rbegin(), s.rend());", sol: C`#include <iostream>
#include <string>

int main()
{
    std::string s{"katak"};
    std::string balik(s.rbegin(), s.rend());
    std::cout << (s == balik ? "Palindrom" : "Bukan") << '\n';
}` },
    { t: "Hitung huruf vokal", lvl: 2, d: "Hitung jumlah huruf vokal (a, i, u, e, o) dalam sebuah kalimat.", hint: "Untuk tiap char c, cek apakah std::string{\"aiueo\"}.find(c) != npos.", sol: C`#include <iostream>
#include <string>

int main()
{
    std::string s{"belajar cpp itu menyenangkan"};
    int n{0};
    for (char c : s)
        if (std::string{"aiueoAIUEO"}.find(c) != std::string::npos) ++n;
    std::cout << n << '\n';
}` }
  ]
},
{
  id: "auto", mod: "data", judul: "auto: Tebak Tipe Otomatis", bab: "Bab 14–15",
  ringkas: "auto meminta compiler menyimpulkan tipe dari nilai awalnya. Kodenya jadi lebih ringkas.",
  isi: [
    `<p>Dengan <code>auto</code>, compiler melihat nilai di sebelah kanan lalu memilih tipe yang cocok. Variabelnya <b>tetap bertipe tetap</b>; kamu hanya tidak perlu menuliskannya.</p>`,
    { c: C`#include <iostream>
#include <string>

int main()
{
    auto a = 10;        // int
    auto b = 3.14;      // double
    auto c = 'x';       // char
    auto d = true;      // bool
    auto e = std::string{"teks"};  // std::string

    std::cout << a << ' ' << b << ' ' << c << ' ' << d << ' ' << e << '\n';
}`, out: "10 3.14 x 1 teks" },
    `<div class="warn"><code>auto s = "teks";</code> menghasilkan <code>const char*</code>, bukan <code>std::string</code>. Pakai <code>std::string{"..."}</code> atau literal <code>"teks"s</code> jika ingin string.</div>`,
    `<p><code>auto&amp;</code> dan <code>const auto&amp;</code> membuat reference dengan tipe yang ditebak otomatis. Bentuk ini sangat sering dipakai di loop.</p>`
  ],
  kuis: [
    { q: "auto x = 5.0f; Tipe x adalah…", o: ["double", "float", "int", "auto"], a: 1, e: "Akhiran f menandakan literal float." },
    { q: "auto bisa dipakai tanpa nilai awal (auto x;)?", o: ["Bisa", "Tidak, compiler butuh nilai untuk menebak tipe", "Bisa, jadi int", "Hanya di C++23"], a: 1, e: "Tanpa initializer, compiler tidak punya petunjuk tipe." }
  ],
  tantangan: [
    { t: "Ganti ke auto", lvl: 1, d: "Tulis ulang deklarasi <code>int a=1; double b=2.5; char c='z';</code> memakai auto, lalu cetak <code>sizeof</code> masing-masing untuk membuktikan tipenya.", hint: "sizeof(a), sizeof(b), sizeof(c).", sol: C`#include <iostream>

int main()
{
    auto a = 1;
    auto b = 2.5;
    auto c = 'z';
    std::cout << sizeof(a) << ' ' << sizeof(b) << ' ' << sizeof(c) << '\n'; // 4 8 1
}` }
  ]
},

/* ================= ALUR PROGRAM & FUNGSI ================= */
{
  id: "percabangan", mod: "alur", judul: "if, else, switch", bab: "Bab 16",
  ringkas: "Percabangan membuat program memilih jalan berdasarkan kondisi.",
  isi: [
    `<p>Program seperti orang di persimpangan: <b>jika</b> lampu hijau, jalan; <b>jika tidak</b>, berhenti.</p>`,
    { c: C`#include <iostream>

int main()
{
    int nilai{82};
    if (nilai >= 90)
        std::cout << "A\n";
    else if (nilai >= 80)
        std::cout << "B\n";
    else if (nilai >= 70)
        std::cout << "C\n";
    else
        std::cout << "D\n";
}`, out: "B" },
    `<h3>switch</h3><p>Cocok jika satu nilai dibandingkan dengan banyak kemungkinan tetap. Jangan lupa <code>break</code>, karena tanpa itu eksekusi "jatuh" ke case berikutnya.</p>`,
    { c: C`#include <iostream>

int main()
{
    char op{'*'};
    int a{6}, b{3};
    switch (op)
    {
    case '+': std::cout << a + b << '\n'; break;
    case '-': std::cout << a - b << '\n'; break;
    case '*': std::cout << a * b << '\n'; break;
    case '/': std::cout << a / b << '\n'; break;
    default:  std::cout << "Operator tidak dikenal\n";
    }
}`, out: "18" },
    `<h3>Operator ternary</h3><p><code>kondisi ? nilaiJikaBenar : nilaiJikaSalah</code> berguna untuk pilihan singkat.</p>`,
    { c: C`#include <iostream>

int main()
{
    int umur{16};
    std::cout << (umur >= 17 ? "Boleh bikin KTP" : "Belum cukup umur") << '\n';
}`, out: "Belum cukup umur" }
  ],
  kuis: [
    { q: "Apa yang terjadi jika break dilupakan di switch?", o: ["Compiler error", "Eksekusi lanjut ke case berikutnya (fallthrough)", "Program berhenti", "Tidak ada bedanya"], a: 1, e: "Tanpa break, case-case di bawahnya ikut dijalankan." },
    { q: "Hasil dari (5 > 3 ? 10 : 20)?", o: ["5", "3", "10", "20"], a: 2, e: "Kondisi benar, jadi hasilnya nilai pertama: 10." }
  ],
  tantangan: [
    { t: "Tahun kabisat", lvl: 2, d: "Baca sebuah tahun. Tahun kabisat jika habis dibagi 4 tapi tidak habis dibagi 100, <b>atau</b> habis dibagi 400.", hint: "(t % 4 == 0 && t % 100 != 0) || t % 400 == 0", sol: C`#include <iostream>

int main()
{
    int t{};
    std::cin >> t;
    bool kabisat = (t % 4 == 0 && t % 100 != 0) || t % 400 == 0;
    std::cout << (kabisat ? "Kabisat" : "Bukan kabisat") << '\n';
}` },
    { t: "Nama hari", lvl: 1, d: "Baca angka 1–7 dan cetak nama harinya (1 = Senin) memakai switch.", hint: "case 1: ... break; dan default untuk angka di luar 1–7.", sol: C`#include <iostream>

int main()
{
    int h{};
    std::cin >> h;
    switch (h)
    {
    case 1: std::cout << "Senin"; break;
    case 2: std::cout << "Selasa"; break;
    case 3: std::cout << "Rabu"; break;
    case 4: std::cout << "Kamis"; break;
    case 5: std::cout << "Jumat"; break;
    case 6: std::cout << "Sabtu"; break;
    case 7: std::cout << "Minggu"; break;
    default: std::cout << "Tidak valid";
    }
    std::cout << '\n';
}` }
  ]
},
{
  id: "perulangan", mod: "alur", judul: "Perulangan", bab: "Bab 16",
  ringkas: "for, while, dan do-while mengulang kode selama kondisi terpenuhi.",
  isi: [
    `<table class="tbl"><tr><th>Loop</th><th>Kapan dipakai</th></tr>
    <tr><td><code>for</code></td><td>jumlah ulangan sudah diketahui</td></tr>
    <tr><td><code>while</code></td><td>ulang selama kondisi benar, dicek di awal</td></tr>
    <tr><td><code>do…while</code></td><td>jalan minimal sekali, dicek di akhir</td></tr>
    <tr><td><code>for (x : wadah)</code></td><td>menelusuri setiap elemen</td></tr></table>`,
    { c: C`#include <iostream>

int main()
{
    for (int i = 1; i <= 5; ++i)      // awal; kondisi; langkah
        std::cout << i << ' ';
    std::cout << '\n';

    int n{3};
    while (n > 0)
    {
        std::cout << "Hitung mundur " << n << '\n';
        --n;
    }
}`, out: "1 2 3 4 5\nHitung mundur 3\nHitung mundur 2\nHitung mundur 1" },
    `<h3>break & continue</h3><p><code>break</code> keluar dari loop. <code>continue</code> lompat ke putaran berikutnya.</p>`,
    { c: C`#include <iostream>

int main()
{
    for (int i = 1; i <= 10; ++i)
    {
        if (i % 2 == 0) continue;   // lewati genap
        if (i > 7) break;           // berhenti setelah 7
        std::cout << i << ' ';
    }
    std::cout << '\n';
}`, out: "1 3 5 7" },
    `<div class="warn"><b>Infinite loop:</b> jika kondisi tidak pernah salah (misalnya lupa <code>--n</code>), program berputar selamanya.</div>`
  ],
  kuis: [
    { q: "Berapa kali for (int i = 0; i < 4; ++i) berulang?", o: ["3", "4", "5", "Tak hingga"], a: 1, e: "i = 0,1,2,3 → 4 kali." },
    { q: "Loop yang pasti berjalan minimal sekali?", o: ["for", "while", "do-while", "range-for"], a: 2, e: "do-while mengecek kondisi di akhir." },
    { q: "Apa fungsi continue?", o: ["Keluar loop", "Mengulang dari awal program", "Melewati sisa putaran ini dan lanjut ke putaran berikutnya", "Menghentikan program"], a: 2, e: "continue melompati sisa badan loop untuk putaran itu saja." }
  ],
  tantangan: [
    { t: "Tabel perkalian", lvl: 1, d: "Cetak tabel perkalian 1–10 untuk angka 7 (<code>7 x 1 = 7</code>, …).", hint: "for i dari 1 sampai 10.", sol: C`#include <iostream>

int main()
{
    for (int i = 1; i <= 10; ++i)
        std::cout << "7 x " << i << " = " << 7 * i << '\n';
}` },
    { t: "Segitiga bintang", lvl: 2, d: "Cetak segitiga setinggi 5 baris: baris ke-i berisi i bintang.", hint: "Loop bersarang: luar untuk baris, dalam untuk bintang.", sol: C`#include <iostream>

int main()
{
    for (int i = 1; i <= 5; ++i)
    {
        for (int j = 0; j < i; ++j) std::cout << '*';
        std::cout << '\n';
    }
}` },
    { t: "FizzBuzz", lvl: 2, d: "Untuk 1–30: cetak <code>Fizz</code> jika habis dibagi 3, <code>Buzz</code> jika habis dibagi 5, <code>FizzBuzz</code> jika keduanya, selain itu cetak angkanya.", hint: "Cek kondisi '15' lebih dulu.", sol: C`#include <iostream>

int main()
{
    for (int i = 1; i <= 30; ++i)
    {
        if (i % 15 == 0) std::cout << "FizzBuzz";
        else if (i % 3 == 0) std::cout << "Fizz";
        else if (i % 5 == 0) std::cout << "Buzz";
        else std::cout << i;
        std::cout << '\n';
    }
}` },
    { t: "Bilangan prima", lvl: 3, d: "Cetak semua bilangan prima di bawah 50.", hint: "n prima jika tidak ada pembagi d dengan 2 ≤ d·d ≤ n.", sol: C`#include <iostream>

int main()
{
    for (int n = 2; n < 50; ++n)
    {
        bool prima{true};
        for (int d = 2; d * d <= n; ++d)
            if (n % d == 0) { prima = false; break; }
        if (prima) std::cout << n << ' ';
    }
    std::cout << '\n';
}` }
  ]
},
{
  id: "konstanta", mod: "alur", judul: "const & constexpr", bab: "Bab 17–18",
  ringkas: "const membuat nilai tidak bisa diubah. constexpr membuat nilainya bisa dihitung saat kompilasi.",
  isi: [
    `<p>Gunakan <code>const</code> untuk nilai yang <b>tidak boleh berubah</b>, misalnya pajak atau batas maksimum. Compiler akan menolak kalau ada kode yang mencoba mengubahnya, jadi kamu terhindar dari bug.</p>`,
    { c: C`#include <iostream>

int main()
{
    const double PPN{0.11};
    constexpr int MAKS_PEMAIN{4};   // diketahui saat compile

    int skor[MAKS_PEMAIN]{};         // boleh: ukuran array harus konstan
    std::cout << "Harga + PPN: " << 100000 * (1 + PPN) << '\n';
    // PPN = 0.12;   // ERROR
}`, out: "Harga + PPN: 111000" },
    `<div class="tip"><b>Aturan praktis:</b> jadikan sesuatu <code>const</code> secara default. Hapus <code>const</code> hanya jika memang perlu diubah.</div>`
  ],
  kuis: [
    { q: "Apa beda utama constexpr dengan const?", o: ["Tidak ada", "constexpr dijamin bisa dihitung saat kompilasi", "const lebih cepat", "constexpr hanya untuk string"], a: 1, e: "constexpr berarti nilai tersedia saat compile-time; const hanya berarti tidak bisa diubah." }
  ],
  tantangan: [
    { t: "Konversi kurs", lvl: 1, d: "Buat <code>constexpr double KURS_USD{15500}</code>, baca jumlah dolar, lalu cetak dalam rupiah.", hint: "rupiah = dolar * KURS_USD", sol: C`#include <iostream>

int main()
{
    constexpr double KURS_USD{15500};
    double usd{};
    std::cin >> usd;
    std::cout << "Rp " << usd * KURS_USD << '\n';
}` }
  ]
},
{
  id: "fungsi", mod: "alur", judul: "Fungsi", bab: "Bab 19–20",
  ringkas: "Fungsi adalah blok kode bernama yang bisa dipanggil berulang. Ia menerima parameter dan bisa mengembalikan nilai.",
  isi: [
    `<p>Fungsi seperti <b>resep</b>: punya nama, bahan (parameter), langkah (badan), dan hasil (return).</p>`,
    { c: C`#include <iostream>
#include <string>

// tipe_hasil nama(parameter)
int kuadrat(int x)
{
    return x * x;
}

void sapa(const std::string& nama)   // void = tidak mengembalikan nilai
{
    std::cout << "Halo " << nama << '\n';
}

int main()
{
    std::cout << kuadrat(7) << '\n';
    sapa("Deva");
}`, out: "49\nHalo Deva" },
    `<h3>Pass by value vs. by reference</h3><p><b>By value</b> menyalin argumen, jadi perubahan di dalam fungsi tidak berpengaruh ke luar. <b>By reference</b> (<code>&amp;</code>) bekerja langsung pada aslinya.</p>`,
    { c: C`#include <iostream>

void tambahSalinan(int x) { x += 10; }
void tambahAsli(int& x)   { x += 10; }

int main()
{
    int n{5};
    tambahSalinan(n);
    std::cout << n << '\n';   // 5
    tambahAsli(n);
    std::cout << n << '\n';   // 15
}`, out: "5\n15" },
    `<h3>Overloading & parameter default</h3><p>Beberapa fungsi boleh bernama sama asalkan parameternya berbeda. Parameter juga bisa punya nilai bawaan.</p>`,
    { c: C`#include <iostream>

int luas(int s) { return s * s; }               // persegi
int luas(int p, int l) { return p * l; }        // persegi panjang
double diskon(double harga, double persen = 10) { return harga * (1 - persen / 100); }

int main()
{
    std::cout << luas(4) << ' ' << luas(3, 5) << '\n';
    std::cout << diskon(200000) << ' ' << diskon(200000, 25) << '\n';
}`, out: "16 15\n180000 150000" },
    `<div class="tip"><b>Deklarasi vs. definisi:</b> kamu bisa menulis <i>prototype</i> <code>int kuadrat(int);</code> di atas <code>main</code>, lalu definisinya di bawah. Ini nanti penting ketika kode dipecah ke file header.</div>`
  ],
  kuis: [
    { q: "Fungsi yang tidak mengembalikan nilai bertipe…", o: ["int", "null", "void", "empty"], a: 2, e: "void berarti tidak ada nilai kembali." },
    { q: "void f(int x){x=0;} int a{9}; f(a); Berapa a?", o: ["0", "9", "Error", "Acak"], a: 1, e: "Pass by value: yang diubah salinannya, a tetap 9." },
    { q: "Function overloading artinya…", o: ["Fungsi dipanggil terlalu sering", "Beberapa fungsi bernama sama dengan parameter berbeda", "Fungsi di dalam fungsi", "Fungsi tanpa nama"], a: 1, e: "Compiler memilih versi yang cocok berdasarkan argumen." }
  ],
  tantangan: [
    { t: "Faktorial", lvl: 1, d: "Tulis fungsi <code>long long faktorial(int n)</code>, lalu cetak 10!.", hint: "Loop dari 2 sampai n, kalikan.", sol: C`#include <iostream>

long long faktorial(int n)
{
    long long h{1};
    for (int i = 2; i <= n; ++i) h *= i;
    return h;
}

int main()
{
    std::cout << faktorial(10) << '\n';  // 3628800
}` },
    { t: "swap buatanmu", lvl: 2, d: "Tulis <code>void tukar(int&amp; a, int&amp; b)</code> yang menukar dua nilai.", hint: "Pakai variabel sementara.", sol: C`#include <iostream>

void tukar(int& a, int& b)
{
    int t = a;
    a = b;
    b = t;
}

int main()
{
    int x{1}, y{2};
    tukar(x, y);
    std::cout << x << ' ' << y << '\n';
}` },
    { t: "Rekursi Fibonacci", lvl: 3, d: "Tulis fungsi rekursif <code>int fib(int n)</code> (fib(0)=0, fib(1)=1). Cetak 10 suku pertama.", hint: "fib(n) = fib(n-1) + fib(n-2), dengan basis n < 2.", sol: C`#include <iostream>

int fib(int n)
{
    return n < 2 ? n : fib(n - 1) + fib(n - 2);
}

int main()
{
    for (int i = 0; i < 10; ++i) std::cout << fib(i) << ' ';
    std::cout << '\n';
}` }
  ]
},
{
  id: "scope", mod: "alur", judul: "Scope & Lifetime", bab: "Bab 21–22",
  ringkas: "Scope menentukan di mana sebuah nama terlihat. Lifetime menentukan berapa lama objeknya hidup di memori.",
  isi: [
    `<p>Variabel yang dibuat di dalam <code>{ }</code> hanya hidup di dalam kurung kurawal itu. Ketika blok selesai, variabel otomatis dihancurkan. Ini disebut <b>automatic storage</b>.</p>`,
    { c: C`#include <iostream>

int global{1};           // global scope: terlihat di mana saja (hindari berlebihan)

int main()
{
    int a{2};            // local scope
    {
        int b{3};        // block scope
        std::cout << global + a + b << '\n';
    }                    // b mati di sini
    // std::cout << b;   // ERROR: b tidak dikenal
}`, out: "6" },
    `<h3>Tiga jenis umur objek</h3>
    <table class="tbl"><tr><th>Jenis</th><th>Kapan mati</th><th>Contoh</th></tr>
    <tr><td>Automatic</td><td>saat keluar blok</td><td><code>int x{};</code></td></tr>
    <tr><td>Static</td><td>saat program selesai</td><td><code>static int n{};</code>, variabel global</td></tr>
    <tr><td>Dynamic</td><td>saat kamu <code>delete</code></td><td><code>new int{5}</code></td></tr></table>`,
    { c: C`#include <iostream>

int main()
{
    int* p = new int{42};   // dibuat di heap
    std::cout << *p << '\n';
    delete p;               // WAJIB dibebaskan, kalau tidak terjadi memory leak

    int* arr = new int[3]{1, 2, 3};
    std::cout << arr[2] << '\n';
    delete[] arr;           // array pakai delete[]
}`, out: "42\n3" },
    `<div class="warn">Mengelola <code>new</code>/<code>delete</code> manual itu rawan lupa. Modern C++ menyelesaikannya dengan <b>smart pointer</b> (<code>std::unique_ptr</code>), yang ada di modul berikutnya.</div>`
  ],
  kuis: [
    { q: "Variabel lokal di dalam blok { } dihancurkan kapan?", o: ["Saat program selesai", "Saat blok selesai", "Tidak pernah", "Saat delete"], a: 1, e: "Automatic storage duration berakhir di akhir scope." },
    { q: "Pasangan yang benar untuk new int[10]?", o: ["delete", "delete[]", "free", "Tidak perlu"], a: 1, e: "Array yang dialokasikan dengan new[] harus dibebaskan dengan delete[]." }
  ],
  tantangan: [
    { t: "Array dinamis", lvl: 2, d: "Baca n dari pengguna, alokasikan <code>new int[n]</code>, isi dengan kuadrat 1..n, cetak, lalu bebaskan memorinya.", hint: "Jangan lupa delete[] di akhir.", sol: C`#include <iostream>

int main()
{
    int n{};
    std::cin >> n;
    int* a = new int[n];
    for (int i = 0; i < n; ++i) a[i] = (i + 1) * (i + 1);
    for (int i = 0; i < n; ++i) std::cout << a[i] << ' ';
    std::cout << '\n';
    delete[] a;
}` }
  ]
},

/* ================= CLASS & OOP ================= */
{
  id: "class", mod: "oop", judul: "Class: Pengenalan", bab: "Bab 23–24",
  ringkas: "Class adalah cetak biru yang menggabungkan data (member field) dan perilaku (member function). Objek adalah barang jadinya.",
  isi: [
    `<p><b>Class</b> = cetakan kue. <b>Objek</b> = kuenya. Satu cetakan bisa menghasilkan banyak kue dengan isi berbeda.</p>`,
    { c: C`#include <iostream>
#include <string>

class Mobil
{
private:                       // hanya bisa diakses dari dalam class
    std::string merek;
    int kecepatan{0};

public:                        // bisa diakses dari luar
    Mobil(const std::string& m) : merek{m} {}   // constructor + initializer list

    void gas(int tambah) { kecepatan += tambah; }
    void info() const          // const: tidak mengubah objek
    {
        std::cout << merek << " melaju " << kecepatan << " km/jam\n";
    }
};

int main()
{
    Mobil a{"Avanza"};
    a.gas(40);
    a.gas(20);
    a.info();
}`, out: "Avanza melaju 60 km/jam" },
    `<h3>Access specifier</h3><ul class="steps"><li><code>public</code>: bisa dipakai siapa saja.</li><li><code>private</code>: hanya dari dalam class. Ini default untuk <code>class</code>.</li><li><code>protected</code>: dari class sendiri dan turunannya.</li></ul>
    <p>Menyembunyikan data di <code>private</code> lalu menyediakan fungsi <code>public</code> disebut <b>enkapsulasi</b>. Dengan begitu objek mengontrol sendiri datanya agar tetap valid.</p>`,
    `<h3>Constructor & destructor</h3><p><b>Constructor</b> dipanggil saat objek lahir, <b>destructor</b> (<code>~Nama()</code>) saat objek mati.</p>`,
    { c: C`#include <iostream>

class Lampu
{
public:
    Lampu()  { std::cout << "Lampu menyala\n"; }
    ~Lampu() { std::cout << "Lampu padam\n"; }
};

int main()
{
    std::cout << "Masuk ruangan\n";
    {
        Lampu l;
    }   // destructor otomatis dipanggil di sini
    std::cout << "Keluar ruangan\n";
}`, out: "Masuk ruangan\nLampu menyala\nLampu padam\nKeluar ruangan" },
    `<h3>Copy, move, dan operator overloading</h3><p>Buku ini juga membahas <b>copy constructor</b> (membuat objek dari salinan objek lain), <b>move constructor</b> (memindahkan isi objek tanpa menyalin), dan <b>operator overloading</b> supaya objek bisa dipakai dengan <code>+</code>, <code>==</code>, <code>&lt;&lt;</code>.</p>`,
    { c: C`#include <iostream>

class Vektor
{
public:
    double x{}, y{};
    Vektor(double x, double y) : x{x}, y{y} {}

    Vektor operator+(const Vektor& o) const { return {x + o.x, y + o.y}; }
};

std::ostream& operator<<(std::ostream& os, const Vektor& v)
{
    return os << '(' << v.x << ", " << v.y << ')';
}

int main()
{
    Vektor a{1, 2}, b{3, 4};
    Vektor c = a + b;           // memakai operator+
    Vektor d = c;               // copy constructor (otomatis)
    std::cout << c << ' ' << d << '\n';
}`, out: "(4, 6) (4, 6)" }
  ],
  kuis: [
    { q: "Akses default anggota di dalam class adalah…", o: ["public", "private", "protected", "global"], a: 1, e: "Untuk class default-nya private; untuk struct default-nya public." },
    { q: "Fungsi yang dipanggil otomatis saat objek dihancurkan?", o: ["Constructor", "Destructor", "main", "delete"], a: 1, e: "Destructor ~NamaClass() berjalan di akhir umur objek." },
    { q: "Mengapa member function info() diberi const?", o: ["Agar lebih cepat", "Menjanjikan fungsi itu tidak mengubah data objek", "Agar private", "Wajib untuk semua fungsi"], a: 1, e: "const member function hanya membaca, sehingga bisa dipanggil pada objek const." }
  ],
  tantangan: [
    { t: "Rekening bank", lvl: 2, d: "Buat class <code>Rekening</code> dengan saldo private, fungsi <code>setor</code>, <code>tarik</code> (tolak jika saldo kurang), dan <code>saldo()</code>.", hint: "tarik mengembalikan bool: true jika berhasil.", sol: C`#include <iostream>

class Rekening
{
    double saldo_{0};
public:
    void setor(double n) { if (n > 0) saldo_ += n; }
    bool tarik(double n)
    {
        if (n > saldo_) return false;
        saldo_ -= n;
        return true;
    }
    double saldo() const { return saldo_; }
};

int main()
{
    Rekening r;
    r.setor(100000);
    std::cout << std::boolalpha << r.tarik(30000) << ' ' << r.tarik(90000) << '\n';
    std::cout << r.saldo() << '\n';
}` },
    { t: "Pecahan", lvl: 3, d: "Buat class <code>Pecahan</code> (pembilang, penyebut) dengan <code>operator+</code>, <code>operator==</code>, dan <code>operator&lt;&lt;</code>. Contoh: 1/2 + 1/3 = 5/6.", hint: "a/b + c/d = (a·d + c·b)/(b·d). Sederhanakan dengan std::gcd dari &lt;numeric&gt;.", sol: C`#include <iostream>
#include <numeric>

class Pecahan
{
    int a, b;
public:
    Pecahan(int p, int q) : a{p}, b{q}
    {
        int g = std::gcd(a, b);
        a /= g; b /= g;
    }
    Pecahan operator+(const Pecahan& o) const { return {a * o.b + o.a * b, b * o.b}; }
    bool operator==(const Pecahan& o) const { return a == o.a && b == o.b; }
    friend std::ostream& operator<<(std::ostream& os, const Pecahan& p)
    {
        return os << p.a << '/' << p.b;
    }
};

int main()
{
    Pecahan x{1, 2}, y{1, 3};
    std::cout << x + y << '\n';
    std::cout << std::boolalpha << (Pecahan{2, 4} == x) << '\n';
}` }
  ]
},
{
  id: "inheritance", mod: "oop", judul: "Inheritance & Polymorphism", bab: "Bab 25–26",
  ringkas: "Inheritance: class turunan mewarisi class dasar. Polymorphism: satu pointer bertipe dasar bisa memanggil perilaku spesifik turunannya lewat fungsi virtual.",
  isi: [
    `<p><b>Kucing</b> dan <b>Anjing</b> sama-sama <b>Hewan</b>. Mereka mewarisi sifat umum (punya nama) tapi bersuara berbeda.</p>`,
    { c: C`#include <iostream>
#include <string>
#include <vector>
#include <memory>

class Hewan
{
protected:
    std::string nama;
public:
    Hewan(const std::string& n) : nama{n} {}
    virtual void suara() const { std::cout << nama << ": ...\n"; }
    virtual ~Hewan() = default;     // destructor virtual untuk base class!
};

class Kucing : public Hewan
{
public:
    using Hewan::Hewan;             // pakai constructor milik Hewan
    void suara() const override { std::cout << nama << ": Meong\n"; }
};

class Anjing : public Hewan
{
public:
    using Hewan::Hewan;
    void suara() const override { std::cout << nama << ": Guk!\n"; }
};

int main()
{
    std::vector<std::unique_ptr<Hewan>> kebun;
    kebun.push_back(std::make_unique<Kucing>("Oyen"));
    kebun.push_back(std::make_unique<Anjing>("Bruno"));

    for (const auto& h : kebun)
        h->suara();                 // memanggil versi yang tepat
}`, out: "Oyen: Meong\nBruno: Guk!" },
    `<ul class="steps">
      <li><code>class Kucing : public Hewan</code> artinya Kucing <b>adalah</b> Hewan.</li>
      <li><code>virtual</code> mengizinkan turunan menimpa perilaku.</li>
      <li><code>override</code> meminta compiler memastikan kamu benar-benar menimpa fungsi virtual.</li>
      <li>Base class yang punya fungsi virtual <b>wajib</b> punya destructor virtual.</li>
    </ul>`,
    `<h3>Abstract class</h3><p>Fungsi <code>virtual void f() = 0;</code> disebut <i>pure virtual</i>. Class yang memilikinya tidak bisa dibuat objeknya. Class seperti ini berfungsi sebagai "kontrak" bagi turunannya.</p>`
  ],
  kuis: [
    { q: "Kata kunci agar fungsi bisa ditimpa secara polimorfik?", o: ["static", "virtual", "inline", "friend"], a: 1, e: "virtual mengaktifkan dynamic dispatch." },
    { q: "Fungsi override dipanggil lewat Hewan* yang menunjuk Kucing. Versi mana yang berjalan?", o: ["Hewan", "Kucing", "Keduanya", "Error"], a: 1, e: "Karena virtual, versi milik tipe asli objek (Kucing) yang dijalankan." },
    { q: "Class dengan pure virtual function (= 0) disebut…", o: ["Final class", "Abstract class", "Static class", "Template class"], a: 1, e: "Abstract class tidak bisa diinstansiasi langsung." }
  ],
  tantangan: [
    { t: "Bentuk geometri", lvl: 2, d: "Buat abstract class <code>Bentuk</code> dengan <code>virtual double luas() const = 0</code>. Turunkan <code>Lingkaran</code> dan <code>Persegi</code>. Simpan di vector dan cetak total luas.", hint: "std::vector<std::unique_ptr<Bentuk>>.", sol: C`#include <iostream>
#include <memory>
#include <vector>

class Bentuk
{
public:
    virtual double luas() const = 0;
    virtual ~Bentuk() = default;
};

class Lingkaran : public Bentuk
{
    double r;
public:
    Lingkaran(double r) : r{r} {}
    double luas() const override { return 3.14159 * r * r; }
};

class Persegi : public Bentuk
{
    double s;
public:
    Persegi(double s) : s{s} {}
    double luas() const override { return s * s; }
};

int main()
{
    std::vector<std::unique_ptr<Bentuk>> v;
    v.push_back(std::make_unique<Lingkaran>(1.0));
    v.push_back(std::make_unique<Persegi>(2.0));
    double total{0};
    for (const auto& b : v) total += b->luas();
    std::cout << total << '\n';
}` }
  ]
},
{
  id: "static", mod: "oop", judul: "static", bab: "Bab 27",
  ringkas: "static punya dua arti: variabel lokal yang nilainya bertahan antar pemanggilan, dan anggota class yang dimiliki bersama oleh semua objek.",
  isi: [
    { c: C`#include <iostream>

void hitung()
{
    static int n{0};   // diinisialisasi sekali, nilainya bertahan
    ++n;
    std::cout << "Dipanggil " << n << " kali\n";
}

class Pemain
{
public:
    static int jumlah;                 // milik class, bukan objek
    Pemain() { ++jumlah; }
    static int total() { return jumlah; }
};
int Pemain::jumlah = 0;

int main()
{
    hitung(); hitung(); hitung();
    Pemain a, b, c;
    std::cout << "Pemain: " << Pemain::total() << '\n';
}`, out: "Dipanggil 1 kali\nDipanggil 2 kali\nDipanggil 3 kali\nPemain: 3" },
    `<div class="tip">Fungsi <code>static</code> di class tidak punya <code>this</code>, jadi ia hanya bisa mengakses anggota static lainnya. Sejak C++17 kamu juga bisa menulis <code>static inline int jumlah{0};</code> langsung di dalam class.</div>`
  ],
  kuis: [
    { q: "Variabel static di dalam fungsi diinisialisasi…", o: ["Setiap pemanggilan", "Sekali saja", "Tidak pernah", "Saat return"], a: 1, e: "Inisialisasi hanya terjadi pertama kali; nilainya bertahan sampai program selesai." }
  ],
  tantangan: [
    { t: "ID otomatis", lvl: 2, d: "Buat class <code>Tiket</code> yang setiap objeknya mendapat nomor ID unik berurutan (1, 2, 3, …) memakai anggota static.", hint: "static int berikut; lalu id = ++berikut; di constructor.", sol: C`#include <iostream>

class Tiket
{
    static inline int berikut{0};
    int id;
public:
    Tiket() : id{++berikut} {}
    int nomor() const { return id; }
};

int main()
{
    Tiket a, b, c;
    std::cout << a.nomor() << ' ' << b.nomor() << ' ' << c.nomor() << '\n';
}` }
  ]
},
{
  id: "template", mod: "oop", judul: "Templates", bab: "Bab 28",
  ringkas: "Template memungkinkan satu fungsi atau class bekerja untuk banyak tipe. Compiler membuat versi spesifiknya sendiri.",
  isi: [
    `<p>Daripada menulis <code>maksInt</code>, <code>maksDouble</code>, <code>maksString</code>… cukup tulis satu <b>template</b>.</p>`,
    { c: C`#include <iostream>
#include <string>

template <typename T>
T maks(T a, T b)
{
    return a > b ? a : b;
}

template <typename T>
class Kotak
{
    T isi;
public:
    Kotak(T x) : isi{x} {}
    T ambil() const { return isi; }
};

int main()
{
    std::cout << maks(3, 9) << ' ' << maks(2.5, 1.5) << ' '
              << maks<std::string>("apel", "jeruk") << '\n';

    Kotak<int> k1{42};
    Kotak<std::string> k2{"hadiah"};
    std::cout << k1.ambil() << ' ' << k2.ambil() << '\n';
}`, out: "9 2.5 jeruk\n42 hadiah" },
    `<h3>Spesialisasi</h3><p>Kamu bisa memberi perilaku khusus untuk tipe tertentu.</p>`,
    { c: C`#include <iostream>

template <typename T>
void jelaskan(T) { std::cout << "nilai biasa\n"; }

template <>
void jelaskan<bool>(bool b) { std::cout << (b ? "ya" : "tidak") << '\n'; }

int main()
{
    jelaskan(5);
    jelaskan(true);
}`, out: "nilai biasa\nya" }
  ],
  kuis: [
    { q: "Kapan versi konkret dari template dibuat?", o: ["Saat runtime", "Saat compile, ketika template dipakai", "Saat linking saja", "Tidak pernah"], a: 1, e: "Compiler melakukan instansiasi template saat kode memakainya." },
    { q: "std::vector<int> adalah contoh…", o: ["Function template", "Class template", "Macro", "Inheritance"], a: 1, e: "vector adalah class template yang diinstansiasi dengan int." }
  ],
  tantangan: [
    { t: "Pasangan generik", lvl: 2, d: "Buat class template <code>Pasangan&lt;A, B&gt;</code> dengan dua anggota dan fungsi <code>cetak()</code>.", hint: "template <typename A, typename B>", sol: C`#include <iostream>
#include <string>

template <typename A, typename B>
class Pasangan
{
    A a; B b;
public:
    Pasangan(A x, B y) : a{x}, b{y} {}
    void cetak() const { std::cout << a << " - " << b << '\n'; }
};

int main()
{
    Pasangan<std::string, int> p{"Deva", 20};
    p.cetak();
}` },
    { t: "Stack sendiri", lvl: 3, d: "Buat <code>template&lt;typename T&gt; class Tumpukan</code> berbasis <code>std::vector</code> dengan <code>push</code>, <code>pop</code>, <code>top</code>, <code>kosong</code>.", hint: "push_back, pop_back, back(), empty().", sol: C`#include <iostream>
#include <vector>

template <typename T>
class Tumpukan
{
    std::vector<T> d;
public:
    void push(const T& x) { d.push_back(x); }
    void pop() { d.pop_back(); }
    const T& top() const { return d.back(); }
    bool kosong() const { return d.empty(); }
};

int main()
{
    Tumpukan<int> t;
    for (int i = 1; i <= 3; ++i) t.push(i);
    while (!t.kosong()) { std::cout << t.top() << ' '; t.pop(); }
    std::cout << '\n';
}` }
  ]
},
{
  id: "enum", mod: "oop", judul: "Enumerations", bab: "Bab 29–30",
  ringkas: "enum class memberi nama untuk sekumpulan pilihan tetap, misalnya arah, warna, atau level log.",
  isi: [
    `<p>Daripada memakai angka ajaib (<code>0 = merah, 1 = kuning</code>), beri nama. <b>Scoped enum</b> (<code>enum class</code>) lebih aman karena namanya tidak "bocor" dan tidak otomatis berubah jadi int.</p>`,
    { c: C`#include <iostream>

enum class Lampu { Merah, Kuning, Hijau };

const char* aksi(Lampu l)
{
    switch (l)
    {
    case Lampu::Merah:  return "Berhenti";
    case Lampu::Kuning: return "Hati-hati";
    case Lampu::Hijau:  return "Jalan";
    }
    return "?";
}

int main()
{
    Lampu l = Lampu::Kuning;
    std::cout << aksi(l) << '\n';
    std::cout << static_cast<int>(Lampu::Hijau) << '\n';  // 2
}`, out: "Hati-hati\n2" }
  ],
  kuis: [
    { q: "Kelebihan enum class dibanding enum biasa?", o: ["Lebih cepat", "Nama ter-scope dan tidak dikonversi otomatis ke int", "Bisa berisi fungsi", "Tidak ada"], a: 1, e: "Scoped enum mencegah nama bentrok dan konversi tak sengaja." }
  ],
  tantangan: [
    { t: "Menu restoran", lvl: 1, d: "Buat <code>enum class Menu { NasiGoreng, MieAyam, Sate }</code> dan fungsi yang mengembalikan harga setiap menu memakai switch.", hint: "int harga(Menu m)", sol: C`#include <iostream>

enum class Menu { NasiGoreng, MieAyam, Sate };

int harga(Menu m)
{
    switch (m)
    {
    case Menu::NasiGoreng: return 20000;
    case Menu::MieAyam:    return 15000;
    case Menu::Sate:       return 30000;
    }
    return 0;
}

int main()
{
    std::cout << harga(Menu::Sate) + harga(Menu::MieAyam) << '\n';
}` }
  ]
},
{
  id: "organisasi", mod: "oop", judul: "Header, Source & Namespace", bab: "Bab 31–32",
  ringkas: "Program besar dipecah menjadi header (.h, berisi deklarasi) dan source (.cpp, berisi definisi). Namespace mencegah nama bentrok.",
  isi: [
    `<p>Header seperti <b>daftar isi</b>: menyebutkan apa saja yang ada. File source adalah <b>isinya</b>. File lain cukup meng-<code>#include</code> header-nya.</p>`,
    { c: C`// ===== matematika.h =====
#ifndef MATEMATIKA_H      // header guard: cegah di-include dua kali
#define MATEMATIKA_H

namespace mtk
{
    int tambah(int a, int b);   // deklarasi
}

#endif

// ===== matematika.cpp =====
#include "matematika.h"

namespace mtk
{
    int tambah(int a, int b) { return a + b; }   // definisi
}

// ===== main.cpp =====
#include <iostream>
#include "matematika.h"

int main()
{
    std::cout << mtk::tambah(2, 3) << '\n';
}`, multi: true },
    `<p>Compile semua source sekaligus:</p>`,
    { c: C`g++ -std=c++23 main.cpp matematika.cpp -o program`, lang: "sh" },
    `<h3>Namespace bersarang</h3><p>Sejak C++17 kamu bisa menulis <code>namespace toko::gudang { … }</code> sebagai pengganti dua blok namespace yang bersarang.</p>`,
    `<div class="tip">Banyak compiler juga mendukung <code>#pragma once</code> sebagai pengganti header guard.</div>`
  ],
  kuis: [
    { q: "Apa fungsi header guard?", o: ["Mengenkripsi header", "Mencegah isi header ter-include lebih dari sekali", "Mempercepat program", "Menyembunyikan fungsi"], a: 1, e: "#ifndef/#define/#endif mencegah definisi ganda." },
    { q: "Biasanya definisi (isi) fungsi ditulis di…", o: ["File .h", "File .cpp", "Komentar", "Namespace std"], a: 1, e: "Header berisi deklarasi; source (.cpp) berisi definisi." }
  ],
  tantangan: [
    { t: "Pisahkan class", lvl: 2, d: "Ambil class <code>Rekening</code> dari pelajaran Class, pecah ke <code>rekening.h</code> (deklarasi + guard), <code>rekening.cpp</code> (definisi), dan <code>main.cpp</code>, lalu bungkus dalam <code>namespace bank</code>.", hint: "Di .cpp, definisikan fungsi dengan bank::Rekening::setor(...) atau di dalam blok namespace bank.", sol: C`// ===== rekening.h =====
#ifndef REKENING_H
#define REKENING_H
namespace bank
{
    class Rekening
    {
        double saldo_{0};
    public:
        void setor(double n);
        bool tarik(double n);
        double saldo() const;
    };
}
#endif

// ===== rekening.cpp =====
#include "rekening.h"
namespace bank
{
    void Rekening::setor(double n) { if (n > 0) saldo_ += n; }
    bool Rekening::tarik(double n)
    {
        if (n > saldo_) return false;
        saldo_ -= n;
        return true;
    }
    double Rekening::saldo() const { return saldo_; }
}

// ===== main.cpp =====
#include <iostream>
#include "rekening.h"
int main()
{
    bank::Rekening r;
    r.setor(50000);
    std::cout << r.saldo() << '\n';
}`, multi: true }
  ]
},

/* ================= MODERN C++ ================= */
{
  id: "konversi", mod: "lanjut", judul: "Konversi Tipe", bab: "Bab 33",
  ringkas: "Konversi implisit terjadi otomatis dan kadang berbahaya. Untuk konversi eksplisit, pakai static_cast.",
  isi: [
    { c: C`#include <iostream>

int main()
{
    int a = 3.99;                     // implisit: jadi 3 (desimal hilang!)
    double b = 7;                     // implisit: 7.0 (aman)
    char c = 65;                      // 'A'

    int total{7}, jumlah{2};
    double rata = static_cast<double>(total) / jumlah;  // eksplisit & jelas

    std::cout << a << ' ' << b << ' ' << c << ' ' << rata << '\n';
}`, out: "3 7 A 3.5" },
    `<table class="tbl"><tr><th>Cast</th><th>Kegunaan</th></tr>
    <tr><td><code>static_cast</code></td><td>konversi umum yang masuk akal (paling sering dipakai)</td></tr>
    <tr><td><code>dynamic_cast</code></td><td>menurunkan pointer base ke derived dengan pengecekan</td></tr>
    <tr><td><code>const_cast</code></td><td>menambah atau membuang const (jarang)</td></tr>
    <tr><td><code>reinterpret_cast</code></td><td>tafsir ulang bit (sangat jarang, berbahaya)</td></tr></table>`,
    `<div class="warn">Hindari cast gaya C <code>(int)x</code>. Cast C++ lebih mudah dicari di kode dan lebih jelas niatnya.</div>`
  ],
  kuis: [
    { q: "int x = 9.8; Nilai x?", o: ["10", "9", "9.8", "Error"], a: 1, e: "Konversi double→int memotong desimal (truncation), bukan membulatkan." },
    { q: "Cast yang paling umum dan disarankan?", o: ["(int)x", "reinterpret_cast", "static_cast", "const_cast"], a: 2, e: "static_cast dipakai untuk konversi biasa yang aman dan eksplisit." }
  ],
  tantangan: [
    { t: "Persentase", lvl: 1, d: "Dari <code>int benar{17}, soal{20}</code>, cetak persentase <code>85</code> memakai static_cast.", hint: "static_cast<double>(benar) / soal * 100", sol: C`#include <iostream>

int main()
{
    int benar{17}, soal{20};
    std::cout << static_cast<double>(benar) / soal * 100 << "%\n";
}` }
  ]
},
{
  id: "exception", mod: "lanjut", judul: "Exceptions", bab: "Bab 34",
  ringkas: "Exception adalah cara melaporkan error: throw melempar, try/catch menangkap dan menangani.",
  isi: [
    `<p>Saat terjadi masalah yang tidak bisa diatasi di tempat itu (misalnya membagi dengan nol atau file tidak ada), <code>throw</code> sebuah exception. Kode di atasnya yang memegang <code>try</code> akan menangkapnya.</p>`,
    { c: C`#include <iostream>
#include <stdexcept>

double bagi(double a, double b)
{
    if (b == 0)
        throw std::invalid_argument{"Pembagi tidak boleh nol"};
    return a / b;
}

int main()
{
    try
    {
        std::cout << bagi(10, 2) << '\n';
        std::cout << bagi(1, 0) << '\n';   // melempar
        std::cout << "Baris ini tidak dijalankan\n";
    }
    catch (const std::invalid_argument& e)
    {
        std::cout << "Error: " << e.what() << '\n';
    }
    catch (const std::exception& e)       // tangkap jenis lain
    {
        std::cout << "Error umum: " << e.what() << '\n';
    }
}`, out: "5\nError: Pembagi tidak boleh nol" },
    `<div class="tip">Tangkap exception <b>by const reference</b>. Letakkan <code>catch</code> yang paling spesifik di atas dan yang paling umum (<code>std::exception</code>) di bawah.</div>`
  ],
  kuis: [
    { q: "Kata kunci untuk melempar exception?", o: ["raise", "throw", "error", "catch"], a: 1, e: "throw melempar objek exception." },
    { q: "Urutan catch yang benar?", o: ["Umum dulu, lalu spesifik", "Spesifik dulu, lalu umum", "Bebas", "Hanya boleh satu catch"], a: 1, e: "catch dicek dari atas. Jika yang umum di atas, catch yang spesifik tidak akan pernah tercapai." }
  ],
  tantangan: [
    { t: "Input umur valid", lvl: 2, d: "Tulis fungsi <code>setUmur(int)</code> yang melempar <code>std::out_of_range</code> jika umur &lt; 0 atau &gt; 150. Tangkap di main.", hint: "#include <stdexcept>", sol: C`#include <iostream>
#include <stdexcept>

int setUmur(int u)
{
    if (u < 0 || u > 150) throw std::out_of_range{"Umur tidak masuk akal"};
    return u;
}

int main()
{
    try
    {
        setUmur(25);
        setUmur(200);
    }
    catch (const std::out_of_range& e)
    {
        std::cout << e.what() << '\n';
    }
}` }
  ]
},
{
  id: "smart-pointer", mod: "lanjut", judul: "Smart Pointers", bab: "Bab 35–36",
  ringkas: "unique_ptr dan shared_ptr membebaskan memori secara otomatis. Tidak perlu delete manual, sehingga tidak ada memory leak.",
  isi: [
    `<p>Smart pointer adalah pointer yang <b>bertanggung jawab</b>: saat ia mati, memorinya ikut dibersihkan. Prinsip ini disebut <b>RAII</b>.</p>
    <table class="tbl"><tr><th>Jenis</th><th>Kepemilikan</th><th>Dibuat dengan</th></tr>
    <tr><td><code>std::unique_ptr</code></td><td>satu pemilik saja, tidak bisa disalin tapi bisa dipindah</td><td><code>std::make_unique</code></td></tr>
    <tr><td><code>std::shared_ptr</code></td><td>banyak pemilik; memori dibebaskan saat pemilik terakhir hilang</td><td><code>std::make_shared</code></td></tr></table>`,
    { c: C`#include <iostream>
#include <memory>

class Pesan
{
public:
    Pesan()  { std::cout << "Pesan dibuat\n"; }
    ~Pesan() { std::cout << "Pesan dihapus\n"; }
    void tampil() const { std::cout << "Halo dari heap\n"; }
};

int main()
{
    {
        auto p = std::make_unique<Pesan>();
        p->tampil();
        auto q = std::move(p);   // pindah kepemilikan
        std::cout << std::boolalpha << (p == nullptr) << '\n';
    }   // q mati, jadi Pesan otomatis dihapus

    auto s1 = std::make_shared<int>(7);
    auto s2 = s1;                // dua pemilik
    std::cout << "Pemilik: " << s1.use_count() << '\n';
}`, out: "Pesan dibuat\nHalo dari heap\ntrue\nPesan dihapus\nPemilik: 2" },
    `<div class="tip"><b>Aturan:</b> pilih <code>unique_ptr</code> sebagai default. Pakai <code>shared_ptr</code> hanya jika memang ada beberapa pemilik.</div>`
  ],
  kuis: [
    { q: "unique_ptr bisa disalin (auto b = a;)?", o: ["Bisa", "Tidak, hanya bisa dipindah dengan std::move", "Bisa jika const", "Hanya di C++23"], a: 1, e: "Kepemilikan unik berarti tidak boleh ada salinan." },
    { q: "Kapan memori shared_ptr dibebaskan?", o: ["Saat salinan pertama mati", "Saat pemilik terakhir mati", "Saat program mulai", "Harus delete manual"], a: 1, e: "Reference count turun ke 0 → memori dibebaskan." }
  ],
  tantangan: [
    { t: "Ganti new/delete", lvl: 2, d: "Tulis ulang kode berikut memakai <code>std::unique_ptr</code>:<br><code>int* p = new int{5}; *p *= 2; std::cout &lt;&lt; *p; delete p;</code>", hint: "auto p = std::make_unique<int>(5);", sol: C`#include <iostream>
#include <memory>

int main()
{
    auto p = std::make_unique<int>(5);
    *p *= 2;
    std::cout << *p << '\n';
}   // otomatis dibebaskan` }
  ]
},
{
  id: "stream", mod: "lanjut", judul: "File & String Streams", bab: "Bab 37",
  ringkas: "std::ofstream menulis ke file, std::ifstream membaca file, dan std::stringstream mengolah teks seperti stream.",
  isi: [
    { c: C`#include <iostream>
#include <fstream>
#include <string>

int main()
{
    // tulis
    std::ofstream out{"catatan.txt"};
    out << "Baris satu\n" << "Baris dua\n";
    out.close();

    // baca baris demi baris
    std::ifstream in{"catatan.txt"};
    if (!in) { std::cout << "Gagal membuka file\n"; return 1; }
    std::string baris;
    while (std::getline(in, baris))
        std::cout << "> " << baris << '\n';
}`, out: "> Baris satu\n> Baris dua" },
    `<div class="tip">Tambahkan <code>std::ios::app</code> agar <b>menambah</b> isi file, bukan menimpanya: <code>std::ofstream f{"log.txt", std::ios::app};</code></div>`,
    `<h3>stringstream</h3><p>Berguna untuk memecah kalimat menjadi kata, atau mengubah teks menjadi angka.</p>`,
    { c: C`#include <iostream>
#include <sstream>
#include <string>

int main()
{
    std::istringstream data{"Deva 20 3.8"};
    std::string nama; int umur; double ipk;
    data >> nama >> umur >> ipk;

    std::ostringstream os;
    os << nama << " (" << umur << ") IPK " << ipk;
    std::cout << os.str() << '\n';
}`, out: "Deva (20) IPK 3.8" }
  ],
  kuis: [
    { q: "Class untuk MENULIS ke file?", o: ["std::ifstream", "std::ofstream", "std::cin", "std::sstream"], a: 1, e: "o = output → ofstream." },
    { q: "Cara cek file gagal dibuka?", o: ["if (!in)", "if (in == 0)", "in.error()", "Tidak bisa"], a: 0, e: "Stream bisa diuji sebagai bool; false berarti gagal." }
  ],
  tantangan: [
    { t: "Hitung kata", lvl: 2, d: "Hitung jumlah kata dalam sebuah kalimat memakai <code>std::istringstream</code>.", hint: "while (ss >> kata) ++n;", sol: C`#include <iostream>
#include <sstream>
#include <string>

int main()
{
    std::istringstream ss{"aku sedang belajar c++ modern"};
    std::string kata;
    int n{0};
    while (ss >> kata) ++n;
    std::cout << n << '\n';
}` }
  ]
},
{
  id: "stl", mod: "lanjut", judul: "Standard Library: Container & Algoritma", bab: "Bab 38–39",
  ringkas: "vector, array, set, map menyimpan data. Iterator menelusurinya. Algoritma seperti sort dan find bekerja di atasnya. Lambda adalah fungsi kecil tanpa nama.",
  isi: [
    `<table class="tbl"><tr><th>Container</th><th>Bayangkan</th><th>Header</th></tr>
    <tr><td><code>std::vector</code></td><td>array yang bisa tumbuh</td><td>&lt;vector&gt;</td></tr>
    <tr><td><code>std::array</code></td><td>array ukuran tetap tapi aman</td><td>&lt;array&gt;</td></tr>
    <tr><td><code>std::set</code></td><td>kumpulan unik, otomatis terurut</td><td>&lt;set&gt;</td></tr>
    <tr><td><code>std::map</code></td><td>kamus kunci → nilai</td><td>&lt;map&gt;</td></tr>
    <tr><td><code>std::pair</code></td><td>dua nilai berpasangan</td><td>&lt;utility&gt;</td></tr></table>`,
    { c: C`#include <iostream>
#include <vector>
#include <map>
#include <set>

int main()
{
    std::vector<int> v{5, 2, 8};
    v.push_back(1);                 // tambah di belakang
    std::cout << "Ukuran: " << v.size() << ", v[2] = " << v[2] << '\n';

    std::set<int> unik{3, 1, 3, 2, 1};
    for (int x : unik) std::cout << x << ' ';   // 1 2 3
    std::cout << '\n';

    std::map<std::string, int> stok{{"apel", 10}, {"jeruk", 4}};
    stok["mangga"] = 7;
    for (const auto& [buah, n] : stok)          // structured binding (C++17)
        std::cout << buah << ": " << n << '\n';
}`, out: "Ukuran: 4, v[2] = 8\n1 2 3\napel: 10\njeruk: 4\nmangga: 7" },
    `<h3>Iterator</h3><p>Iterator seperti <b>jari yang menunjuk</b> elemen. <code>begin()</code> menunjuk elemen pertama, <code>end()</code> menunjuk <i>setelah</i> elemen terakhir.</p>`,
    `<h3>Algoritma & lambda</h3>`,
    { c: C`#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>

int main()
{
    std::vector<int> v{7, 3, 9, 1, 4};

    std::sort(v.begin(), v.end());                          // 1 3 4 7 9
    auto it = std::find(v.begin(), v.end(), 7);
    std::cout << "7 di indeks " << (it - v.begin()) << '\n';

    int genap = std::count_if(v.begin(), v.end(),
                              [](int x) { return x % 2 == 0; });   // lambda
    int total = std::accumulate(v.begin(), v.end(), 0);

    std::sort(v.begin(), v.end(), [](int a, int b) { return a > b; }); // menurun
    std::cout << "Genap: " << genap << ", total: " << total << ", terbesar: " << v[0] << '\n';
}`, out: "7 di indeks 3\nGenap: 1, total: 24, terbesar: 9" },
    `<div class="tip"><b>Anatomi lambda:</b> <code>[tangkap](parameter) { badan }</code>. <code>[&amp;]</code> menangkap variabel sekitar by reference, <code>[=]</code> menangkap by copy.</div>`
  ],
  kuis: [
    { q: "Container yang otomatis membuang duplikat dan mengurutkan?", o: ["vector", "set", "array", "pair"], a: 1, e: "std::set hanya menyimpan elemen unik, terurut." },
    { q: "Apa yang ditunjuk v.end()?", o: ["Elemen terakhir", "Satu posisi setelah elemen terakhir", "Elemen pertama", "nullptr"], a: 1, e: "end() adalah penanda batas, bukan elemen; jangan di-dereference." },
    { q: "[](int x){ return x * 2; } adalah…", o: ["Template", "Lambda", "Macro", "Pointer"], a: 1, e: "Lambda: fungsi anonim yang bisa ditulis langsung di tempat." }
  ],
  tantangan: [
    { t: "Ranking nilai", lvl: 1, d: "Simpan 6 nilai di vector, urutkan dari terbesar, cetak 3 teratas.", hint: "std::sort dengan std::greater<int>{} atau lambda.", sol: C`#include <iostream>
#include <vector>
#include <algorithm>

int main()
{
    std::vector<int> n{70, 95, 60, 88, 100, 75};
    std::sort(n.begin(), n.end(), std::greater<int>{});
    for (int i = 0; i < 3; ++i) std::cout << n[i] << ' ';
    std::cout << '\n';
}` },
    { t: "Frekuensi huruf", lvl: 2, d: "Hitung berapa kali setiap huruf muncul dalam <code>\"mississippi\"</code> memakai <code>std::map&lt;char,int&gt;</code>.", hint: "++frek[c];", sol: C`#include <iostream>
#include <map>
#include <string>

int main()
{
    std::map<char, int> frek;
    for (char c : std::string{"mississippi"}) ++frek[c];
    for (const auto& [c, n] : frek) std::cout << c << '=' << n << ' ';
    std::cout << '\n';
}` },
    { t: "Filter & transform", lvl: 3, d: "Dari vector 1..10, buat vector baru berisi kuadrat dari angka ganjil saja (1, 9, 25, 49, 81).", hint: "copy_if ke vector sementara, lalu std::transform, atau satu loop dengan push_back.", sol: C`#include <iostream>
#include <vector>
#include <algorithm>

int main()
{
    std::vector<int> v(10);
    for (int i = 0; i < 10; ++i) v[i] = i + 1;

    std::vector<int> ganjil;
    std::copy_if(v.begin(), v.end(), std::back_inserter(ganjil),
                 [](int x) { return x % 2 != 0; });
    std::transform(ganjil.begin(), ganjil.end(), ganjil.begin(),
                   [](int x) { return x * x; });
    for (int x : ganjil) std::cout << x << ' ';
    std::cout << '\n';
}` }
  ]
},
{
  id: "standar-modern", mod: "lanjut", judul: "Fitur C++11 sampai C++23", bab: "Bab 40",
  ringkas: "Tur singkat fitur modern: structured bindings, string_view, optional, variant, concepts, ranges, sampai std::print.",
  isi: [
    `<table class="tbl"><tr><th>Standar</th><th>Fitur penting</th></tr>
    <tr><td>C++11</td><td><code>auto</code>, lambda, <code>nullptr</code>, range-for, smart pointer, <code>enum class</code>, move semantics, <code>unordered_map</code></td></tr>
    <tr><td>C++14</td><td>generic lambda, <code>std::make_unique</code>, digit separator <code>1'000'000</code>, binary literal <code>0b1010</code></td></tr>
    <tr><td>C++17</td><td>structured bindings, <code>std::string_view</code>, <code>std::optional</code>, <code>std::variant</code>, <code>std::filesystem</code>, nested namespace</td></tr>
    <tr><td>C++20</td><td>concepts, ranges, modules, coroutines, <code>std::span</code>, konstanta matematika <code>std::numbers::pi</code></td></tr>
    <tr><td>C++23</td><td><code>std::print</code>, <code>string::contains</code>, multidimensional subscript, akhiran <code>uz</code> untuk size_t</td></tr></table>`,
    { c: C`#include <iostream>
#include <map>
#include <ranges>
#include <string>
#include <type_traits>
#include <string_view>
#include <vector>
#include <numbers>

// C++20 concept: hanya terima tipe angka
template <typename T>
concept Angka = std::is_arithmetic_v<T>;

template <Angka T>
T kali2(T x) { return x * 2; }

void sapa(std::string_view nama) { std::cout << "Hai " << nama << '\n'; }  // tanpa salinan

int main()
{
    std::map<std::string, int> m{{"a", 1}, {"b", 2}};
    for (auto [k, v] : m) std::cout << k << v << ' ';             // C++17
    std::cout << '\n';

    std::vector<int> v{1, 2, 3, 4, 5, 6};
    for (int x : v | std::views::filter([](int n) { return n % 2 == 0; })
                   | std::views::transform([](int n) { return n * 10; }))
        std::cout << x << ' ';                                     // C++20 ranges
    std::cout << '\n';

    std::cout << kali2(21) << ' ' << std::numbers::pi << '\n';
    sapa("Deva");
}`, out: "a1 b2\n20 40 60\n42 3.14159\nHai Deva" },
    `<h3>C++23: std::print</h3><p>Cara mencetak yang lebih ringkas, mirip Python. Kode di bawah butuh compiler terbaru (GCC 14+).</p>`,
    { c: C`#include <print>

int main()
{
    std::println("Halo {}, umurmu {} tahun", "Deva", 20);
    std::println("{:.2f}", 3.14159);
}`, out: "Halo Deva, umurmu 20 tahun\n3.14", gcc: "g141" }
  ],
  kuis: [
    { q: "std::string_view berguna untuk…", o: ["Menyalin string", "Melihat string tanpa menyalinnya", "Mengubah string jadi angka", "Menampilkan GUI"], a: 1, e: "string_view adalah 'jendela' baca saja ke data string." },
    { q: "Fitur C++20 untuk membatasi tipe parameter template?", o: ["Modules", "Concepts", "Coroutines", "Lambdas"], a: 1, e: "Concepts mengekspresikan syarat pada template." }
  ],
  tantangan: [
    { t: "optional", lvl: 2, d: "Tulis fungsi <code>std::optional&lt;int&gt; cari(const std::vector&lt;int&gt;&amp;, int)</code> yang mengembalikan indeks atau kosong jika tidak ada.", hint: "return std::nullopt; untuk 'kosong'. Cek dengan if (hasil).", sol: C`#include <iostream>
#include <optional>
#include <vector>

std::optional<int> cari(const std::vector<int>& v, int x)
{
    for (int i = 0; i < static_cast<int>(v.size()); ++i)
        if (v[i] == x) return i;
    return std::nullopt;
}

int main()
{
    std::vector<int> v{4, 8, 15, 16, 23, 42};
    if (auto r = cari(v, 16)) std::cout << "Ketemu di " << *r << '\n';
    if (!cari(v, 99)) std::cout << "99 tidak ada\n";
}` }
  ]
}
];

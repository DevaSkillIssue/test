/* Proyek: 6 pertama bertahap untuk pemula, sisanya diadaptasi dari Bab 41 buku (Project I–VI) + proyek tambahan */
const PROYEK = [
{
  id: "kalkulator", judul: "Kalkulator Terminal", lvl: 1, pakai: ["input", "operator", "percabangan", "perulangan"],
  desk: "Kalkulator yang terus meminta operasi sampai pengguna mengetik q.",
  syarat: [
    "Baca angka, operator (+ - * /), lalu angka kedua",
    "Hitung memakai switch",
    "Tolak pembagian dengan nol dengan pesan yang jelas",
    "Ulangi sampai pengguna memasukkan operator q",
    "Tampilkan jumlah operasi yang berhasil di akhir"
  ],
  langkah: ["Tulis satu kali hitung tanpa loop dulu.", "Bungkus dengan while (true) dan keluar dengan break saat op == 'q'.", "Tambahkan penghitung operasi."],
  sol: C`#include <iostream>

int main()
{
    int berhasil{0};
    while (true)
    {
        double a{}, b{};
        char op{};
        std::cout << "Masukkan (angka op angka), atau 0 q 0 untuk keluar: ";
        if (!(std::cin >> a >> op >> b) || op == 'q') break;

        switch (op)
        {
        case '+': std::cout << a + b << '\n'; ++berhasil; break;
        case '-': std::cout << a - b << '\n'; ++berhasil; break;
        case '*': std::cout << a * b << '\n'; ++berhasil; break;
        case '/':
            if (b == 0) std::cout << "Tidak bisa membagi dengan nol\n";
            else { std::cout << a / b << '\n'; ++berhasil; }
            break;
        default: std::cout << "Operator tidak dikenal\n";
        }
    }
    std::cout << "Operasi berhasil: " << berhasil << '\n';
}`
},
{
  id: "tebak-angka", judul: "Tebak Angka", lvl: 1, pakai: ["perulangan", "percabangan", "input"],
  desk: "Komputer memilih angka acak 1–100, lalu pemain menebak dengan petunjuk 'terlalu besar' atau 'terlalu kecil'.",
  syarat: [
    "Angka acak memakai &lt;random&gt; (std::mt19937 dan std::uniform_int_distribution)",
    "Beri petunjuk setiap tebakan",
    "Hitung jumlah percobaan",
    "Batasi 7 percobaan; jika gagal, tampilkan jawabannya",
    "Tanya 'main lagi? (y/n)'"
  ],
  langkah: ["Buat generator acak di luar loop.", "Loop tebakan memakai for (int coba = 1; coba <= 7; ++coba).", "Loop luar do-while untuk main lagi."],
  sol: C`#include <iostream>
#include <random>

int main()
{
    std::mt19937 gen{std::random_device{}()};
    std::uniform_int_distribution<int> dist{1, 100};
    char lagi{'y'};
    do
    {
        int rahasia = dist(gen);
        bool menang{false};
        for (int coba = 1; coba <= 7; ++coba)
        {
            std::cout << "Tebakan ke-" << coba << ": ";
            int t{};
            if (!(std::cin >> t)) return 0;
            if (t < rahasia) std::cout << "Terlalu kecil\n";
            else if (t > rahasia) std::cout << "Terlalu besar\n";
            else { std::cout << "Benar! dalam " << coba << " percobaan\n"; menang = true; break; }
        }
        if (!menang) std::cout << "Kalah. Jawabannya " << rahasia << '\n';
        std::cout << "Main lagi? (y/n) ";
        std::cin >> lagi;
    } while (lagi == 'y');
}`
},
{
  id: "rapor", judul: "Rapor Nilai Kelas", lvl: 1, pakai: ["array", "fungsi", "stl"],
  desk: "Program yang menerima nilai siswa lalu menghitung statistik dan memberi huruf mutu.",
  syarat: [
    "Simpan nilai di std::vector&lt;double&gt;",
    "Fungsi terpisah untuk rata-rata, tertinggi, dan terendah",
    "Fungsi char huruf(double) yang memberi A/B/C/D/E",
    "Cetak tabel nilai dengan huruf mutunya",
    "Hitung berapa siswa yang lulus (≥ 70)"
  ],
  langkah: ["Mulai dengan data tetap di kode, baru ganti ke input.", "Kirim vector ke fungsi sebagai const reference.", "Pakai std::max_element / std::count_if jika ingin tantangan ekstra."],
  sol: C`#include <iostream>
#include <vector>
#include <algorithm>
#include <numeric>

double rata(const std::vector<double>& v) { return std::accumulate(v.begin(), v.end(), 0.0) / v.size(); }
double tertinggi(const std::vector<double>& v) { return *std::max_element(v.begin(), v.end()); }
double terendah(const std::vector<double>& v) { return *std::min_element(v.begin(), v.end()); }

char huruf(double n)
{
    if (n >= 85) return 'A';
    if (n >= 75) return 'B';
    if (n >= 65) return 'C';
    if (n >= 50) return 'D';
    return 'E';
}

int main()
{
    std::vector<double> nilai{88, 72.5, 64, 91, 55, 79};
    for (std::size_t i = 0; i < nilai.size(); ++i)
        std::cout << "Siswa " << i + 1 << ": " << nilai[i] << " (" << huruf(nilai[i]) << ")\n";

    auto lulus = std::count_if(nilai.begin(), nilai.end(), [](double n) { return n >= 70; });
    std::cout << "Rata-rata: " << rata(nilai) << '\n'
              << "Tertinggi: " << tertinggi(nilai) << '\n'
              << "Terendah: " << terendah(nilai) << '\n'
              << "Lulus: " << lulus << " dari " << nilai.size() << '\n';
}`
},
{
  id: "inventaris-buku", judul: "Inventaris Buku", lvl: 2, buku: "Project I", pakai: ["class", "string", "stl"],
  desk: "Kelola daftar buku memakai class Book dan std::vector. Ini proyek pertama di Bab 41 buku.",
  syarat: [
    "Class Book dengan dua data member (judul, halaman) yang private",
    "Dua constructor: default dan yang menerima argumen",
    "Getter dan setter untuk setiap member",
    "Satu fungsi utilitas, misalnya tebal() yang mengembalikan true jika lebih dari 300 halaman",
    "Di main: buat satu objek dengan default constructor dan satu dengan constructor berargumen",
    "Simpan beberapa Book di std::vector dan telusuri sambil memanggil member function"
  ],
  langkah: ["Mulai dari kerangka class kosong + main.", "Tambahkan data member private.", "Tambahkan constructor dengan initializer list.", "Tambahkan getter/setter, lalu vector."],
  sol: C`#include <iostream>
#include <string>
#include <vector>

class Book
{
private:
    std::string title;
    int pages;

public:
    Book() : title{"Tanpa Judul"}, pages{0} {}
    Book(const std::string& t, int p) : title{t}, pages{p} {}

    const std::string& getTitle() const { return title; }
    int getPages() const { return pages; }
    void setTitle(const std::string& t) { title = t; }
    void setPages(int p) { if (p >= 0) pages = p; }

    bool tebal() const { return pages > 300; }
    void info() const
    {
        std::cout << title << " (" << pages << " hlm)" << (tebal() ? " - tebal" : "") << '\n';
    }
};

int main()
{
    Book kosong;
    kosong.info();

    Book b{"Laskar Pelangi", 529};
    b.setPages(534);
    b.info();

    std::vector<Book> rak{{"Bumi Manusia", 535}, {"Filosofi Teras", 320}, {"Cantik Itu Luka", 505}, {"Si Kancil", 40}};
    for (const auto& buku : rak)
        buku.info();
}`
},
{
  id: "inventaris-multi", judul: "Inventaris Buku: Multi-File", lvl: 2, buku: "Project II", pakai: ["organisasi", "class"],
  desk: "Pecah proyek Inventaris Buku ke file header dan source, seperti proyek sungguhan.",
  syarat: [
    "book.h berisi deklarasi class Book dengan header guard",
    "book.cpp berisi definisi semua member function",
    "source.cpp berisi main dan meng-include book.h",
    "Bungkus class dalam namespace (misalnya perpus)",
    "Compile semua file dan jalankan"
  ],
  langkah: ["Salin class dari proyek sebelumnya.", "Pindahkan badan fungsi ke book.cpp dengan format Book::nama().", "Compile: g++ -std=c++23 source.cpp book.cpp -o app"],
  sol: C`// ===== book.h =====
#ifndef BOOK_H
#define BOOK_H
#include <string>

namespace perpus
{
    class Book
    {
    private:
        std::string title;
        int pages;
    public:
        Book();
        Book(const std::string& t, int p);
        const std::string& getTitle() const;
        int getPages() const;
        void setTitle(const std::string& t);
        void setPages(int p);
        void info() const;
    };
}
#endif

// ===== book.cpp =====
#include "book.h"
#include <iostream>

namespace perpus
{
    Book::Book() : title{"Tanpa Judul"}, pages{0} {}
    Book::Book(const std::string& t, int p) : title{t}, pages{p} {}
    const std::string& Book::getTitle() const { return title; }
    int Book::getPages() const { return pages; }
    void Book::setTitle(const std::string& t) { title = t; }
    void Book::setPages(int p) { if (p >= 0) pages = p; }
    void Book::info() const { std::cout << title << " (" << pages << " hlm)\n"; }
}

// ===== source.cpp =====
#include "book.h"
#include <vector>

int main()
{
    std::vector<perpus::Book> rak{{"Bumi Manusia", 535}, {"Si Kancil", 40}};
    for (const auto& b : rak) b.info();
}`, multi: true
},
{
  id: "logger", judul: "Message Logger", lvl: 2, buku: "Project III", pakai: ["class", "enum", "stream", "konstanta"],
  desk: "Class yang mencatat pesan beserta level kepentingannya ke layar dan ke file.",
  syarat: [
    "enum class LogLevel { Info, Warning, Error }",
    "Konstanta nama file log",
    "Class MyLogger dengan fungsi log(LogLevel, pesan)",
    "Setiap baris diberi awalan level, misalnya [ERROR]",
    "Pesan ditulis ke file dengan mode append (std::ios::app) dan juga dicetak ke layar",
    "Bonus: abaikan pesan di bawah level minimum yang diset di constructor"
  ],
  langkah: ["Buat enum dan fungsi pengubah enum ke teks.", "Simpan std::ofstream sebagai member class.", "Bandingkan level dengan static_cast<int> untuk filter level minimum."],
  sol: C`#include <iostream>
#include <fstream>
#include <string>

enum class LogLevel { Info, Warning, Error };
const std::string NAMA_FILE{"app.log"};

const char* teks(LogLevel l)
{
    switch (l)
    {
    case LogLevel::Info:    return "INFO";
    case LogLevel::Warning: return "WARNING";
    case LogLevel::Error:   return "ERROR";
    }
    return "?";
}

class MyLogger
{
    std::ofstream file;
    LogLevel minimum;
public:
    explicit MyLogger(LogLevel min = LogLevel::Info)
        : file{NAMA_FILE, std::ios::app}, minimum{min} {}

    void log(LogLevel lvl, const std::string& pesan)
    {
        if (static_cast<int>(lvl) < static_cast<int>(minimum)) return;
        std::string baris = std::string{"["} + teks(lvl) + "] " + pesan;
        std::cout << baris << '\n';
        if (file) file << baris << '\n';
    }
};

int main()
{
    MyLogger log{LogLevel::Warning};
    log.log(LogLevel::Info, "Aplikasi mulai");        // diabaikan
    log.log(LogLevel::Warning, "Memori hampir penuh");
    log.log(LogLevel::Error, "Gagal menyimpan data");
}`
},
{
  id: "logger-multi", judul: "Logger: Multi-File + Namespace", lvl: 2, buku: "Project IV", pakai: ["organisasi", "enum"],
  desk: "Pecah Message Logger ke mylogger.h, mylogger.cpp, dan source.cpp di dalam namespace nm.",
  syarat: [
    "Deklarasi class, enum, dan konstanta di mylogger.h dengan header guard",
    "Definisi member di mylogger.cpp",
    "main di source.cpp",
    "Semua kode logger dibungkus namespace nm",
    "Compile ketiga file bersama"
  ],
  langkah: ["Konstanta di header sebaiknya inline constexpr atau const std::string_view.", "Fungsi bebas di header ditandai inline atau dipindah ke .cpp."],
  sol: C`// ===== mylogger.h =====
#ifndef MYLOGGER_H
#define MYLOGGER_H
#include <fstream>
#include <string>

namespace nm
{
    enum class LogLevel { Info, Warning, Error };
    inline const std::string NAMA_FILE{"app.log"};

    class MyLogger
    {
        std::ofstream file;
        LogLevel minimum;
    public:
        explicit MyLogger(LogLevel min = LogLevel::Info);
        void log(LogLevel lvl, const std::string& pesan);
    };
}
#endif

// ===== mylogger.cpp =====
#include "mylogger.h"
#include <iostream>

namespace nm
{
    static const char* teks(LogLevel l)
    {
        switch (l)
        {
        case LogLevel::Info:    return "INFO";
        case LogLevel::Warning: return "WARNING";
        case LogLevel::Error:   return "ERROR";
        }
        return "?";
    }

    MyLogger::MyLogger(LogLevel min) : file{NAMA_FILE, std::ios::app}, minimum{min} {}

    void MyLogger::log(LogLevel lvl, const std::string& pesan)
    {
        if (static_cast<int>(lvl) < static_cast<int>(minimum)) return;
        std::string baris = std::string{"["} + teks(lvl) + "] " + pesan;
        std::cout << baris << '\n';
        if (file) file << baris << '\n';
    }
}

// ===== source.cpp =====
#include "mylogger.h"

int main()
{
    nm::MyLogger log;
    log.log(nm::LogLevel::Info, "Halo dari multi-file");
}`, multi: true
},
{
  id: "sistem-karyawan", judul: "Sistem Informasi Karyawan", lvl: 3, buku: "Project V", pakai: ["inheritance", "smart-pointer", "class", "organisasi"],
  desk: "Kumpulan objek polimorfik Person dan Employee di dalam satu container.",
  syarat: [
    "Base class Person dengan beberapa constructor dan minimal satu fungsi virtual",
    "Class Employee turunan Person yang meng-override fungsi virtual itu",
    "Kedua class dibungkus dalam namespace",
    "Mendukung copy dan move semantics (copy/move constructor dan assignment)",
    "Di main: vector berisi pointer polimorfik, ditelusuri sambil memanggil fungsi virtual"
  ],
  langkah: ["Pakai = default untuk copy/move karena member-nya std::string sudah mendukungnya.", "Destructor base wajib virtual.", "Gunakan std::unique_ptr<Person> di vector."],
  sol: C`#include <iostream>
#include <memory>
#include <string>
#include <vector>

namespace hr
{
    class Person
    {
    protected:
        std::string nama;
        int umur;
    public:
        Person() : nama{"Anonim"}, umur{0} {}
        Person(std::string n, int u) : nama{std::move(n)}, umur{u} {}
        Person(const Person&) = default;
        Person(Person&&) noexcept = default;
        Person& operator=(const Person&) = default;
        Person& operator=(Person&&) noexcept = default;
        virtual ~Person() = default;

        virtual void info() const { std::cout << nama << ", " << umur << " th\n"; }
    };

    class Employee : public Person
    {
        std::string jabatan;
        double gaji;
    public:
        Employee(std::string n, int u, std::string j, double g)
            : Person{std::move(n), u}, jabatan{std::move(j)}, gaji{g} {}

        void info() const override
        {
            std::cout << nama << ", " << umur << " th - " << jabatan << ", Rp " << gaji << '\n';
        }
    };
}

int main()
{
    std::vector<std::unique_ptr<hr::Person>> data;
    data.push_back(std::make_unique<hr::Person>("Sari", 30));
    data.push_back(std::make_unique<hr::Employee>("Budi", 28, "Programmer", 12000000));
    data.push_back(std::make_unique<hr::Employee>("Rina", 35, "Manajer", 20000000));

    for (const auto& p : data) p->info();

    hr::Employee a{"Tono", 40, "Analis", 15000000};
    hr::Employee b = a;               // copy
    hr::Employee c = std::move(a);    // move
    b.info();
    c.info();
}`
},
{
  id: "sistem-multi", judul: "Sistem Karyawan: Multi-File", lvl: 3, buku: "Project VI", pakai: ["organisasi", "inheritance"],
  desk: "Pecah Sistem Informasi Karyawan menjadi person.h/.cpp, employee.h/.cpp, dan source.cpp.",
  syarat: [
    "Setiap class punya header (dengan guard) dan source sendiri",
    "employee.h meng-include person.h",
    "Namespace tetap dipakai",
    "source.cpp hanya berisi main",
    "Compile: g++ -std=c++23 source.cpp person.cpp employee.cpp -o hr"
  ],
  langkah: ["Mulai dari solusi Project V.", "Jangan menulis kata kunci override atau virtual di definisi .cpp, cukup di deklarasi."],
  sol: C`// ===== person.h =====
#ifndef PERSON_H
#define PERSON_H
#include <string>
namespace hr
{
    class Person
    {
    protected:
        std::string nama;
        int umur;
    public:
        Person();
        Person(std::string n, int u);
        virtual ~Person() = default;
        virtual void info() const;
    };
}
#endif

// ===== person.cpp =====
#include "person.h"
#include <iostream>
namespace hr
{
    Person::Person() : nama{"Anonim"}, umur{0} {}
    Person::Person(std::string n, int u) : nama{std::move(n)}, umur{u} {}
    void Person::info() const { std::cout << nama << ", " << umur << " th\n"; }
}

// ===== employee.h =====
#ifndef EMPLOYEE_H
#define EMPLOYEE_H
#include "person.h"
namespace hr
{
    class Employee : public Person
    {
        std::string jabatan;
    public:
        Employee(std::string n, int u, std::string j);
        void info() const override;
    };
}
#endif

// ===== employee.cpp =====
#include "employee.h"
#include <iostream>
namespace hr
{
    Employee::Employee(std::string n, int u, std::string j)
        : Person{std::move(n), u}, jabatan{std::move(j)} {}
    void Employee::info() const { std::cout << nama << " - " << jabatan << '\n'; }
}

// ===== source.cpp =====
#include "employee.h"
#include <memory>
#include <vector>
int main()
{
    std::vector<std::unique_ptr<hr::Person>> v;
    v.push_back(std::make_unique<hr::Employee>("Budi", 28, "Programmer"));
    v.push_back(std::make_unique<hr::Person>("Sari", 30));
    for (const auto& p : v) p->info();
}`, multi: true
},
{
  id: "todo", judul: "To-Do List dengan File", lvl: 2, pakai: ["stream", "stl", "string", "perulangan"],
  desk: "Aplikasi daftar tugas yang menyimpan datanya ke file, jadi tugas tetap ada setelah program ditutup.",
  syarat: [
    "Menu: 1 tambah, 2 lihat, 3 tandai selesai, 4 hapus, 0 keluar",
    "Setiap tugas berupa struct { std::string teks; bool selesai; }",
    "Muat dari todo.txt saat program mulai, simpan saat keluar",
    "Validasi nomor tugas yang dimasukkan",
    "Tampilkan [x] atau [ ] di depan tugas"
  ],
  langkah: ["Format file per baris: 0|Beli susu atau 1|Kerjakan PR.", "Pakai std::getline untuk teks tugas, dan std::cin.ignore() setelah membaca angka menu.", "Hapus elemen vector dengan v.erase(v.begin() + i)."],
  sol: C`#include <iostream>
#include <fstream>
#include <limits>
#include <string>
#include <vector>

struct Tugas { std::string teks; bool selesai{false}; };
const std::string FILE_TODO{"todo.txt"};

std::vector<Tugas> muat()
{
    std::vector<Tugas> v;
    std::ifstream in{FILE_TODO};
    std::string baris;
    while (std::getline(in, baris))
        if (baris.size() > 2) v.push_back({baris.substr(2), baris[0] == '1'});
    return v;
}

void simpan(const std::vector<Tugas>& v)
{
    std::ofstream out{FILE_TODO};
    for (const auto& t : v) out << (t.selesai ? '1' : '0') << '|' << t.teks << '\n';
}

int main()
{
    auto daftar = muat();
    int pilih{-1};
    while (pilih != 0)
    {
        std::cout << "\n1 Tambah  2 Lihat  3 Selesai  4 Hapus  0 Keluar\n> ";
        if (!(std::cin >> pilih)) break;
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');

        if (pilih == 1)
        {
            std::cout << "Tugas: ";
            std::string t;
            std::getline(std::cin, t);
            if (!t.empty()) daftar.push_back({t});
        }
        else if (pilih == 2)
        {
            for (std::size_t i = 0; i < daftar.size(); ++i)
                std::cout << i + 1 << ". [" << (daftar[i].selesai ? 'x' : ' ') << "] " << daftar[i].teks << '\n';
        }
        else if (pilih == 3 || pilih == 4)
        {
            std::cout << "Nomor: ";
            std::size_t n{};
            std::cin >> n;
            if (n < 1 || n > daftar.size()) { std::cout << "Nomor tidak valid\n"; continue; }
            if (pilih == 3) daftar[n - 1].selesai = true;
            else daftar.erase(daftar.begin() + (n - 1));
        }
    }
    simpan(daftar);
    std::cout << "Tersimpan di " << FILE_TODO << '\n';
}`
},
{
  id: "kamus-kata", judul: "Analisis Teks", lvl: 2, pakai: ["stl", "stream", "string"],
  desk: "Baca sebuah file teks, lalu tampilkan jumlah kata, kata unik, dan 5 kata yang paling sering muncul.",
  syarat: [
    "Baca file teks yang namanya dimasukkan pengguna",
    "Ubah semua huruf ke huruf kecil dan buang tanda baca",
    "Hitung frekuensi dengan std::map&lt;std::string, int&gt;",
    "Urutkan berdasarkan frekuensi memakai vector of pair + std::sort + lambda",
    "Tampilkan top 5"
  ],
  langkah: ["std::tolower dan std::isalpha ada di &lt;cctype&gt;.", "Salin map ke std::vector<std::pair<std::string,int>> agar bisa diurutkan menurut nilai."],
  sol: C`#include <algorithm>
#include <cctype>
#include <fstream>
#include <iostream>
#include <map>
#include <string>
#include <vector>

int main()
{
    std::cout << "Nama file: ";
    std::string nama;
    std::cin >> nama;
    std::ifstream in{nama};
    if (!in) { std::cout << "File tidak ditemukan\n"; return 1; }

    std::map<std::string, int> frek;
    std::string kata;
    int total{0};
    while (in >> kata)
    {
        std::string bersih;
        for (unsigned char c : kata)
            if (std::isalpha(c)) bersih += static_cast<char>(std::tolower(c));
        if (bersih.empty()) continue;
        ++frek[bersih];
        ++total;
    }

    std::vector<std::pair<std::string, int>> urut(frek.begin(), frek.end());
    std::sort(urut.begin(), urut.end(), [](const auto& a, const auto& b) { return a.second > b.second; });

    std::cout << "Total kata: " << total << ", unik: " << frek.size() << '\n';
    for (std::size_t i = 0; i < urut.size() && i < 5; ++i)
        std::cout << i + 1 << ". " << urut[i].first << " (" << urut[i].second << ")\n";
}`
},
{
  id: "bank", judul: "Mini Bank dengan Exception", lvl: 3, pakai: ["class", "exception", "smart-pointer", "inheritance", "stl"],
  desk: "Simulasi bank: beberapa jenis rekening, transfer antar rekening, dan error yang ditangani dengan exception.",
  syarat: [
    "Base class Rekening (nomor, pemilik, saldo) dengan virtual bool bisaTarik(double)",
    "Turunan Tabungan (minimal saldo 50.000) dan Giro (boleh minus sampai batas overdraft)",
    "tarik() melempar exception khusus SaldoTidakCukup (turunan std::runtime_error)",
    "Transfer antar rekening; jika gagal, saldo kedua rekening tidak berubah",
    "Rekening disimpan di std::map&lt;int, std::unique_ptr&lt;Rekening&gt;&gt;",
    "Cari rekening yang tidak ada → lempar std::out_of_range"
  ],
  langkah: ["Buat class exception sendiri: class SaldoTidakCukup : public std::runtime_error { using runtime_error::runtime_error; };", "Di transfer, panggil tarik() dulu. Jika ia melempar, setor() tidak pernah terjadi.", "map.at(kunci) otomatis melempar std::out_of_range."],
  sol: C`#include <iostream>
#include <map>
#include <memory>
#include <stdexcept>
#include <string>

class SaldoTidakCukup : public std::runtime_error
{
public:
    using std::runtime_error::runtime_error;
};

class Rekening
{
protected:
    std::string pemilik;
    double saldo;
public:
    Rekening(std::string p, double s) : pemilik{std::move(p)}, saldo{s} {}
    virtual ~Rekening() = default;
    virtual bool bisaTarik(double n) const = 0;

    void setor(double n)
    {
        if (n <= 0) throw std::invalid_argument{"Jumlah setor harus positif"};
        saldo += n;
    }
    void tarik(double n)
    {
        if (!bisaTarik(n)) throw SaldoTidakCukup{"Saldo " + pemilik + " tidak cukup"};
        saldo -= n;
    }
    void info() const { std::cout << pemilik << ": Rp " << saldo << '\n'; }
};

class Tabungan : public Rekening
{
public:
    using Rekening::Rekening;
    bool bisaTarik(double n) const override { return saldo - n >= 50000; }
};

class Giro : public Rekening
{
    double overdraft{1000000};
public:
    using Rekening::Rekening;
    bool bisaTarik(double n) const override { return saldo - n >= -overdraft; }
};

class Bank
{
    std::map<int, std::unique_ptr<Rekening>> data;
public:
    void buka(int no, std::unique_ptr<Rekening> r) { data[no] = std::move(r); }
    Rekening& cari(int no) { return *data.at(no); }
    void transfer(int dari, int ke, double n)
    {
        Rekening& a = cari(dari);
        Rekening& b = cari(ke);   // cek dulu tujuan ada sebelum uang berpindah
        a.tarik(n);
        b.setor(n);
    }
    void laporan() const { for (const auto& [no, r] : data) { std::cout << no << " "; r->info(); } }
};

int main()
{
    Bank bank;
    bank.buka(101, std::make_unique<Tabungan>("Deva", 500000));
    bank.buka(202, std::make_unique<Giro>("Raka", 100000));

    try { bank.transfer(101, 202, 200000); std::cout << "Transfer 1 berhasil\n"; }
    catch (const std::exception& e) { std::cout << "Gagal: " << e.what() << '\n'; }

    try { bank.transfer(101, 202, 280000); }
    catch (const SaldoTidakCukup& e) { std::cout << "Gagal: " << e.what() << '\n'; }

    try { bank.transfer(101, 999, 1000); }
    catch (const std::out_of_range&) { std::cout << "Gagal: rekening tidak ditemukan\n"; }

    bank.laporan();
}`
}
];

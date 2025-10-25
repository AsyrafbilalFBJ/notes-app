import ReactCountryFlag from "react-country-flag";

const registerPage = {
  id: {
    heroTitle: "Kelola semua tugasmu di sini!",
    heroText: "Cepat, praktis, dan sepenuhnya gratis!",
    labelName: "Nama Lengkap",
    namePlaceholder: "Masukkan nama lengkap Anda",
    emailPlaceholder: "Masukkan alamat email Anda",
    passwordPlaceholder: "Masukkan kata sandi Anda",
    confirmPassword: "Konfirmasi Kata Sandi",
    passwordConfPlaceholder: "Masukkan ulang kata sandi Anda",
    registerBtn: "Buat Akun",
    accountAsk: "Sudah punya akun? ",
    loginAsk: "Masuk di sini",
    passwordAlert: "Kata sandi tidak cocok",
    registerLabel: "Mulai Daftar Sekarang!",
    registerText: "Rasakan pengalaman mencatat yang baru",
  },
  en: {
    heroTitle: "Manage all your tasks right here!",
    heroText: "Fast, simple, and completely free!",
    labelName: "Full Name",
    namePlaceholder: "Type your full name",
    emailPlaceholder: "Type your email address",
    passwordPlaceholder: "Type your password",
    confirmPassword: "Confirm Your Password",
    passwordConfPlaceholder: "Re-enter your password",
    registerBtn: "Sign Up",
    accountAsk: "Already registered? ",
    loginAsk: "Sign in here",
    passwordAlert: "Passwords don't match",
    registerLabel: "Get Registered Today!",
    registerText: "Enjoy a refreshed note-taking experience",
  },
};

const loginPage = {
  id: {
    heroTitle: "Kelola semua tugasmu di sini!",
    heroText: "Cepat, praktis, dan sepenuhnya gratis!",
    emailPlaceholder: "Masukkan alamat email Anda",
    passwordPlaceholder: "Masukkan kata sandi Anda",
    loginBtn: "Masuk Sekarang",
    accountAsk: "Belum punya akun? ",
    registerAsk: "Daftar di sini",
    loginLabel: "Selamat datang kembali",
    loginText: "Aktivitasmu sudah menanti!",
  },
  en: {
    heroTitle: "Manage all your tasks right here!",
    heroText: "Fast, simple, and completely free!",
    emailPlaceholder: "Type your email address",
    passwordPlaceholder: "Type your password",
    loginBtn: "Log In Now",
    accountAsk: "Still need an account? ",
    registerAsk: "Sign up right here",
    loginLabel: "Glad to have you back",
    loginText: "Your tasks are ready and waiting!",
  },
};

const navFront = {
  id: {
    flag: (
      <ReactCountryFlag
        countryCode="ID"
        svg
        style={{
          width: "1.2em",
          height: "1.2em",
        }}
        title="Ubah Bahasa"
      />
    ),
    archive: "Lihat Arsip",
    home: "Halaman Utama",
    changeClr: "Ubah Skema Warna",
    logout: "Keluar dari Akun",
  },
  en: {
    flag: (
      <ReactCountryFlag
        countryCode="GB"
        svg
        style={{
          width: "1.2em",
          height: "1.2em",
        }}
        title="Switch Language"
      />
    ),
    archive: "View Archive",
    home: "Home Page",
    changeClr: "Switch the Color Scheme",
    logout: "Sign Out",
  },
};

const noteSearch = {
  id: {
    placeholder: "Cari catatanmu di sini...",
  },
  en: {
    placeholder: "Find your notes here...",
  },
};

const noteCard = {
  id: {
    arch: "Arsipkan",
    unarch: "Keluarkan dari Arsip",
  },
  en: {
    arch: "Move to Archive",
    unarch: "Restore from Archive",
  },
};

const noteDelete = {
  id: {
    delete: "Hapus Catatan",
  },
  en: {
    delete: "Delete Note",
  },
};

const noteEmpty = {
  id: {
    none: "Belum ada catatan di sini...",
    p: "Tambahkan catatanmu untuk mulai menata diri",
    ptwo: "dengan cara yang paling pas untukmu!",
  },
  en: {
    none: "No notes yet...",
    p: "Add a note to start getting organized",
    ptwo: "in the way that suits you best!",
  },
};

const pageEmpty = {
  id: {
    opps: "Ups, kami tak menemukan halaman ini.",
    massage:
      "Tapi tenang, masih banyak hal menarik di beranda kami.",
    back: "Kembali",
  },
  en: {
    opps: "Oops, we couldn't locate that page.",
    massage: "But no worries, there's plenty more waiting on our homepage.",
    back: "Go Back",
  },
};

const landingPage = {
  id: {
    header: "Kumpulan Catatan",
  },
  en: {
    header: "Your Notes Collection",
  },
};

const addNotePage = {
  id: {
    header: "Buat Catatan Baru",
    inputTitlePlaceholder: "Judul catatan...",
    inputTextPlaceholder: "Isi catatan...",
    save: "Simpan Catatan",
  },
  en: {
    header: "Create a New Note",
    inputTitlePlaceholder: "Note title...",
    inputTextPlaceholder: "Note contents...",
    save: "Save Note",
  },
};

const archivePage = {
  id: {
    header: "Kumpulan Catatan Arsip",
  },
  en: {
    header: "Archived Notes Collection",
  },
};

const addNote = {
  id: {
    add: "Tambah Catatan",
  },
  en: {
    add: "Add a Note",
  },
};

export const datas = {
  registerPage,
  loginPage,
  navFront,
  noteSearch,
  noteCard,
  noteDelete,
  noteEmpty,
  pageEmpty,
  landingPage,
  addNotePage,
  archivePage,
  addNote,
};

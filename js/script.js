/* ==========================================================================
   SIAM - Sistem Informasi Akademik Mahasiswa
   File JavaScript Utama (Semua Halaman & Fitur Interaktif)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  const currentPage = document.body.getAttribute("data-page") || "login";

  if (currentPage === "login") {
    initLoginPage();
    return;
  }

  // Halaman selain login wajib melewati pemeriksaan status login (Auth Guard)
  const activeUser = requireAuth();
  if (!activeUser) return;

  // Render Sidebar, Topbar, dan Modal Konfirmasi Logout
  renderAppShell(currentPage, activeUser);

  // Jalankan logika khusus sesuai halaman yang sedang dibuka
  switch (currentPage) {
    case "dashboard":
      initDashboardPage(activeUser);
      break;
    case "jadwal":
      initJadwalPage();
      break;
    case "krs":
      initKrsPage();
      break;
    case "khs":
      initKhsPage();
      break;
    case "nilai":
      initNilaiPage();
      break;
    case "absensi":
      initAbsensiPage();
      break;
    case "pembayaran":
      initPembayaranPage();
      break;
    case "pengumuman":
      initPengumumanPage();
      break;
    case "profil":
      initProfilPage(activeUser);
      break;
  }
});

/* ==========================================================================
   1. MANAJEMEN SESI & DATA LOCALSTORAGE
   ========================================================================== */
function requireAuth() {
  const isLoggedIn = localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN) === "true";
  const user = getActiveUser();

  if (!isLoggedIn || !user) {
    window.location.href = "index.html";
    return null;
  }

  return user;
}

function getActiveUser() {
  const raw = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch (error) {
    return null;
  }
}

function saveActiveUser(userProfile) {
  localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(userProfile));
}

function getKrsCodes() {
  const raw = localStorage.getItem(STORAGE_KEYS.KRS_LIST);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.KRS_LIST, JSON.stringify(DEFAULT_KRS_CODES));
    return [...DEFAULT_KRS_CODES];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...DEFAULT_KRS_CODES];
  } catch (error) {
    return [...DEFAULT_KRS_CODES];
  }
}

function saveKrsCodes(codes) {
  localStorage.setItem(STORAGE_KEYS.KRS_LIST, JSON.stringify(codes));
}

function getSelectedKrsCourses() {
  const codes = getKrsCodes();
  return COURSE_CATALOG.filter(function (course) {
    return codes.includes(course.kode);
  });
}

function getPaymentsList() {
  const raw = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
  if (!raw) {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(DEFAULT_PAYMENTS));
    return DEFAULT_PAYMENTS.map(function (item) {
      return Object.assign({}, item);
    });
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : DEFAULT_PAYMENTS;
  } catch (error) {
    return DEFAULT_PAYMENTS;
  }
}

function savePaymentsList(payments) {
  localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
}

/* ==========================================================================
   2. SHELL APLIKASI (SIDEBAR, HEADER & LOGOUT KONFIRMASI)
   ========================================================================== */
function renderAppShell(activePage, user) {
  const sidebarEl = document.getElementById("sidebar");
  const topbarEl = document.getElementById("topbar");

  const pageMetaMap = {
    dashboard: { title: "Dashboard", subtitle: "Ringkasan informasi akademik mahasiswa" },
    jadwal: { title: "Jadwal Kuliah", subtitle: "Daftar jadwal perkuliahan semester aktif" },
    krs: { title: "Kartu Rencana Studi (KRS)", subtitle: "Kelola rencana pengambilan mata kuliah" },
    khs: { title: "Kartu Hasil Studi (KHS)", subtitle: "Laporan hasil studi per semester" },
    nilai: { title: "Nilai Akademik", subtitle: "Rekapitulasi nilai tugas, UTS, UAS, dan akhir" },
    absensi: { title: "Absensi Perkuliahan", subtitle: "Riwayat dan persentase kehadiran mahasiswa" },
    pembayaran: { title: "Pembayaran Akademik", subtitle: "Daftar tagihan dan status pembayaran kuliah" },
    pengumuman: { title: "Pengumuman Kampus", subtitle: "Informasi dan pemberitahuan akademik terbaru" },
    profil: { title: "Profil Mahasiswa", subtitle: "Informasi pribadi dan pengaturan akun" }
  };

  const menuItems = [
    {
      key: "dashboard",
      label: "Dashboard",
      href: "dashboard.html",
      icon: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>'
    },
    {
      key: "jadwal",
      label: "Jadwal Kuliah",
      href: "jadwal.html",
      icon: '<rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>'
    },
    {
      key: "krs",
      label: "Kartu Rencana Studi",
      href: "krs.html",
      icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/>'
    },
    {
      key: "khs",
      label: "Kartu Hasil Studi",
      href: "khs.html",
      icon: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'
    },
    {
      key: "nilai",
      label: "Nilai Akademik",
      href: "nilai.html",
      icon: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>'
    },
    {
      key: "absensi",
      label: "Absensi",
      href: "absensi.html",
      icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>'
    },
    {
      key: "pembayaran",
      label: "Pembayaran",
      href: "pembayaran.html",
      icon: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>'
    },
    {
      key: "pengumuman",
      label: "Pengumuman",
      href: "pengumuman.html",
      icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>'
    },
    {
      key: "profil",
      label: "Profil Mahasiswa",
      href: "profil.html",
      icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
    }
  ];

  if (sidebarEl) {
    const navLinksHtml = menuItems
      .map(function (item) {
        const activeClass = item.key === activePage ? " active" : "";
        return (
          '<a href="' + item.href + '" class="nav-link' + activeClass + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
          item.icon +
          "</svg>" +
          "<span>" + item.label + "</span>" +
          "</a>"
        );
      })
      .join("");

    sidebarEl.innerHTML =
      '<div class="sidebar-header">' +
      '  <a href="dashboard.html" class="sidebar-brand">' +
      '    <div class="sidebar-logo">' +
      '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '        <path d="M22 10L12 5 2 10l10 5 10-5z"/>' +
      '        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"/>' +
      "      </svg>" +
      "    </div>" +
      '    <div class="sidebar-brand-text">' +
      "      <strong>SIAM</strong>" +
      "      <span>Portal Akademik</span>" +
      "    </div>" +
      "  </a>" +
      '  <button type="button" id="sidebarCloseBtn" class="sidebar-close-btn" aria-label="Tutup menu">' +
      '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>' +
      "  </button>" +
      "</div>" +
      '<nav class="sidebar-nav" aria-label="Menu Utama">' +
      '  <div class="nav-section-label">Menu Akademik</div>' +
      navLinksHtml +
      "</nav>" +
      '<div class="sidebar-footer">' +
      '  <button type="button" id="logoutMenuBtn" class="nav-link nav-link-logout">' +
      '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' +
      '      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>' +
      '      <polyline points="16 17 21 12 16 7"/>' +
      '      <line x1="21" y1="12" x2="9" y2="12"/>' +
      "    </svg>" +
      "    <span>Logout</span>" +
      "  </button>" +
      "</div>";
  }

  if (topbarEl) {
    const meta = pageMetaMap[activePage] || { title: "SIAM", subtitle: "" };
    topbarEl.innerHTML =
      '<div class="topbar-left">' +
      '  <button type="button" id="menuToggleBtn" class="menu-toggle-btn" aria-label="Buka menu navigasi">' +
      '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '      <line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>' +
      "    </svg>" +
      "  </button>" +
      '  <div class="page-title-group">' +
      "    <h1>" + meta.title + "</h1>" +
      "    <p>" + meta.subtitle + "</p>" +
      "  </div>" +
      "</div>" +
      '<div class="topbar-right">' +
      '  <div class="topbar-academic-pill">' +
      "    <span>Semester " + escapeHtml(String(user.semester)) + " &bull; " + escapeHtml(user.tahunAkademik) + "</span>" +
      "  </div>" +
      '  <a href="profil.html" class="topbar-profile" title="Lihat Profil Mahasiswa">' +
      '    <div class="topbar-profile-info">' +
      '      <strong id="topbarUserName">' + escapeHtml(user.namaLengkap) + "</strong>" +
      '      <span id="topbarUserNpm">' + escapeHtml(user.npm) + "</span>" +
      "    </div>" +
      '    <div class="avatar-circle" id="topbarAvatar">' + buildAvatarContent(user) + "</div>" +
      "  </a>" +
      "</div>";
  }

  // Tambahkan backdrop sidebar & modal konfirmasi logout ke body
  setupMobileSidebar();
  setupLogoutModal();
}

function refreshTopbarProfile(user) {
  const nameEl = document.getElementById("topbarUserName");
  const npmEl = document.getElementById("topbarUserNpm");
  const avatarEl = document.getElementById("topbarAvatar");
  const pillEl = document.querySelector(".topbar-academic-pill span");

  if (nameEl) nameEl.textContent = user.namaLengkap;
  if (npmEl) npmEl.textContent = user.npm;
  if (avatarEl) avatarEl.innerHTML = buildAvatarContent(user);
  if (pillEl) {
    pillEl.innerHTML =
      "Semester " + escapeHtml(String(user.semester)) + " &bull; " + escapeHtml(user.tahunAkademik);
  }
}

function setupMobileSidebar() {
  const sidebar = document.getElementById("sidebar");
  if (!sidebar) return;

  let backdrop = document.getElementById("sidebarBackdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "sidebarBackdrop";
    backdrop.className = "sidebar-backdrop";
    document.body.appendChild(backdrop);
  }

  const toggleBtn = document.getElementById("menuToggleBtn");
  const closeBtn = document.getElementById("sidebarCloseBtn");

  function closeSidebar() {
    sidebar.classList.remove("is-open");
    backdrop.classList.remove("is-open");
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      sidebar.classList.add("is-open");
      backdrop.classList.add("is-open");
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeSidebar);
  backdrop.addEventListener("click", closeSidebar);
}

function setupLogoutModal() {
  if (!document.getElementById("logoutModal")) {
    const modal = document.createElement("div");
    modal.id = "logoutModal";
    modal.className = "modal-overlay hidden";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML =
      '<div class="modal-box">' +
      "  <h3>Konfirmasi Logout</h3>" +
      "  <p>Apakah Anda yakin ingin keluar dari Sistem Informasi Akademik Mahasiswa (SIAM)?</p>" +
      '  <div class="modal-actions">' +
      '    <button type="button" id="cancelLogoutBtn" class="btn btn-secondary">Batal</button>' +
      '    <button type="button" id="confirmLogoutBtn" class="btn btn-danger">Ya, Keluar</button>' +
      "  </div>" +
      "</div>";
    document.body.appendChild(modal);
  }

  const logoutMenuBtn = document.getElementById("logoutMenuBtn");
  const logoutModal = document.getElementById("logoutModal");
  const cancelBtn = document.getElementById("cancelLogoutBtn");
  const confirmBtn = document.getElementById("confirmLogoutBtn");

  if (logoutMenuBtn) {
    logoutMenuBtn.addEventListener("click", function () {
      logoutModal.classList.remove("hidden");
    });
  }

  if (cancelBtn) {
    cancelBtn.addEventListener("click", function () {
      logoutModal.classList.add("hidden");
    });
  }

  if (logoutModal) {
    logoutModal.addEventListener("click", function (event) {
      if (event.target === logoutModal) {
        logoutModal.classList.add("hidden");
      }
    });
  }

  if (confirmBtn) {
    confirmBtn.addEventListener("click", function () {
      localStorage.removeItem(STORAGE_KEYS.IS_LOGGED_IN);
      window.location.href = "index.html";
    });
  }
}

/* ==========================================================================
   3. HALAMAN LOGIN (index.html)
   ========================================================================== */
function initLoginPage() {
  // Jika sudah login, langsung arahkan ke dashboard
  if (localStorage.getItem(STORAGE_KEYS.IS_LOGGED_IN) === "true" && getActiveUser()) {
    window.location.href = "dashboard.html";
    return;
  }

  const loginForm = document.getElementById("loginForm");
  const npmInput = document.getElementById("npmInput");
  const passwordInput = document.getElementById("passwordInput");
  const togglePasswordBtn = document.getElementById("togglePasswordBtn");
  const eyeIconShow = document.getElementById("eyeIconShow");
  const eyeIconHide = document.getElementById("eyeIconHide");
  const fillDemoBtn = document.getElementById("fillDemoBtn");

  togglePasswordBtn.addEventListener("click", function () {
    const isHidden = passwordInput.type === "password";
    if (isHidden) {
      passwordInput.type = "text";
      eyeIconShow.classList.add("hidden");
      eyeIconHide.classList.remove("hidden");
      togglePasswordBtn.setAttribute("aria-label", "Sembunyikan password");
    } else {
      passwordInput.type = "password";
      eyeIconShow.classList.remove("hidden");
      eyeIconHide.classList.add("hidden");
      togglePasswordBtn.setAttribute("aria-label", "Tampilkan password");
    }
  });

  if (fillDemoBtn) {
    fillDemoBtn.addEventListener("click", function () {
      npmInput.value = DEMO_ACCOUNTS[0].npm;
      passwordInput.value = DEMO_ACCOUNTS[0].password;
      clearFieldErrors();
      hideAlert("loginAlert");
      npmInput.focus();
    });
  }

  npmInput.addEventListener("input", function () {
    setFieldError("npmInput", "npmError", "");
  });

  passwordInput.addEventListener("input", function () {
    setFieldError("passwordInput", "passwordError", "");
  });

  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const identifierValue = npmInput.value.trim();
    const passwordValue = passwordInput.value;

    clearFieldErrors();
    hideAlert("loginAlert");

    let isValid = true;
    if (identifierValue === "") {
      setFieldError("npmInput", "npmError", "NPM / Username tidak boleh kosong.");
      isValid = false;
    }
    if (passwordValue.trim() === "") {
      setFieldError("passwordInput", "passwordError", "Password tidak boleh kosong.");
      isValid = false;
    }

    if (!isValid) {
      showAlert("loginAlert", "Mohon lengkapi NPM / Username dan Password terlebih dahulu.", "danger");
      return;
    }

    const matchedAccount = DEMO_ACCOUNTS.find(function (account) {
      const idMatch =
        account.npm === identifierValue ||
        account.username.toLowerCase() === identifierValue.toLowerCase();
      return idMatch && account.password === passwordValue;
    });

    if (!matchedAccount) {
      showAlert("loginAlert", "NPM / Username atau Password salah. Silakan periksa kembali.", "danger");
      setFieldError("npmInput", "npmError", " ");
      setFieldError("passwordInput", "passwordError", " ");
      return;
    }

    saveLoginSession(matchedAccount);
    showAlert(
      "loginAlert",
      "Login berhasil! Selamat datang, " + matchedAccount.namaLengkap + ". Mengalihkan ke Dashboard...",
      "success"
    );

    setTimeout(function () {
      window.location.href = "dashboard.html";
    }, 700);
  });
}

function saveLoginSession(account) {
  localStorage.setItem(STORAGE_KEYS.IS_LOGGED_IN, "true");

  const existingUser = getActiveUser();
  if (existingUser && existingUser.npm === account.npm) {
    return;
  }

  const userProfile = {
    npm: account.npm,
    username: account.username,
    namaLengkap: account.namaLengkap,
    programStudi: account.programStudi,
    fakultas: account.fakultas,
    semester: account.semester,
    tahunAkademik: account.tahunAkademik,
    email: account.email,
    fotoProfil: account.fotoProfil
  };

  saveActiveUser(userProfile);
}

/* ==========================================================================
   4. HALAMAN DASHBOARD (dashboard.html)
   ========================================================================== */
function initDashboardPage(user) {
  // Isi banner selamat datang
  const welcomeAvatar = document.getElementById("welcomeAvatar");
  const welcomeName = document.getElementById("welcomeName");
  const welcomeMeta = document.getElementById("welcomeMeta");
  const chipSemester = document.getElementById("chipSemester");
  const chipTahun = document.getElementById("chipTahun");

  if (welcomeAvatar) welcomeAvatar.innerHTML = buildAvatarContent(user);
  if (welcomeName) welcomeName.textContent = "Selamat Datang, " + user.namaLengkap;
  if (welcomeMeta) {
    welcomeMeta.textContent =
      "NPM " + user.npm + " • " + user.programStudi + " (" + user.fakultas + ")";
  }
  if (chipSemester) chipSemester.textContent = "Semester " + user.semester;
  if (chipTahun) chipTahun.textContent = user.tahunAkademik;

  // Hitung metrik ringkasan
  const krsCourses = getSelectedKrsCourses();
  const totalSksKrs = krsCourses.reduce(function (sum, mk) {
    return sum + mk.sks;
  }, 0);
  const ipkInfo = calculateGpaSummary(KHS_RECORDS);
  const avgAttendance = calculateAverageAttendance(ATTENDANCE_DATA);

  document.getElementById("statIpk").textContent = ipkInfo.gpa.toFixed(2);
  document.getElementById("statIpkDesc").textContent = "Total " + ipkInfo.totalSks + " SKS lulus (Sem. 1–4)";
  document.getElementById("statSks").textContent = totalSksKrs + " SKS";
  document.getElementById("statSksDesc").textContent = "Batas maks. " + MAX_KRS_SKS + " SKS semester ini";
  document.getElementById("statMatkul").textContent = krsCourses.length + " MK";
  document.getElementById("statKehadiran").textContent = avgAttendance + "%";

  // Render Jadwal Kuliah Hari Ini
  const dayNames = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const todayName = dayNames[new Date().getDay()];
  const todayLabel = document.getElementById("todayDayLabel");
  if (todayLabel) todayLabel.textContent = "Hari ini: " + todayName;

  const todayContainer = document.getElementById("todayScheduleList");
  const todayCourses = krsCourses.filter(function (mk) {
    return mk.hari === todayName;
  });

  if (todayCourses.length === 0) {
    todayContainer.innerHTML =
      '<div class="empty-state">' +
      "<p>Tidak ada jadwal perkuliahan pada hari <strong>" + todayName + "</strong>.</p>" +
      '<a href="jadwal.html" class="btn-link">Lihat seluruh jadwal minggu ini &rarr;</a>' +
      "</div>";
  } else {
    todayContainer.innerHTML = todayCourses
      .map(function (mk) {
        return (
          '<div class="list-card-item">' +
          "  <div>" +
          "    <h4>" + escapeHtml(mk.nama) + "</h4>" +
          "    <p>" + escapeHtml(mk.dosen) + " &bull; " + escapeHtml(mk.ruang) + "</p>" +
          "  </div>" +
          '  <span class="badge badge-primary">' + escapeHtml(mk.jam) + "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  // Render Pengumuman Terbaru (3 teratas)
  const announcementContainer = document.getElementById("latestAnnouncementsList");
  announcementContainer.innerHTML = ANNOUNCEMENTS_DATA.slice(0, 3)
    .map(function (item) {
      return (
        '<div class="list-card-item">' +
        "  <div>" +
        '    <div style="margin-bottom:4px;"><span class="badge badge-neutral">' +
        escapeHtml(item.kategori) +
        '</span> <small style="color:var(--text-muted); margin-left:6px;">' +
        escapeHtml(item.tanggal) +
        "</small></div>" +
        "    <h4>" + escapeHtml(item.judul) + "</h4>" +
        "    <p>" + escapeHtml(item.ringkasan) + "</p>" +
        "  </div>" +
        "</div>"
      );
    })
    .join("");
}

/* ==========================================================================
   5. HALAMAN JADWAL KULIAH (jadwal.html)
   ========================================================================== */
function initJadwalPage() {
  const dayFilter = document.getElementById("jadwalDayFilter");
  const searchInput = document.getElementById("jadwalSearchInput");
  const tableBody = document.getElementById("jadwalTableBody");
  const totalCountEl = document.getElementById("jadwalTotalCount");

  const dayOrder = { Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6 };

  function renderJadwal() {
    const selectedDay = dayFilter.value;
    const keyword = searchInput.value.trim().toLowerCase();

    // Tampilkan jadwal berdasarkan mata kuliah yang diambil di KRS
    const krsCourses = getSelectedKrsCourses().sort(function (a, b) {
      return (dayOrder[a.hari] || 99) - (dayOrder[b.hari] || 99);
    });

    const filtered = krsCourses.filter(function (mk) {
      const matchDay = selectedDay === "Semua" || mk.hari === selectedDay;
      const matchKeyword =
        mk.nama.toLowerCase().includes(keyword) ||
        mk.dosen.toLowerCase().includes(keyword) ||
        mk.kode.toLowerCase().includes(keyword);
      return matchDay && matchKeyword;
    });

    totalCountEl.textContent = "Menampilkan " + filtered.length + " jadwal mata kuliah";

    if (filtered.length === 0) {
      tableBody.innerHTML =
        '<tr><td colspan="6" class="empty-state">Tidak ada jadwal kuliah yang sesuai dengan filter.</td></tr>';
      return;
    }

    tableBody.innerHTML = filtered
      .map(function (mk) {
        return (
          "<tr>" +
          '  <td><span class="badge badge-primary">' + escapeHtml(mk.hari) + "</span></td>" +
          "  <td><strong>" + escapeHtml(mk.jam) + "</strong></td>" +
          "  <td><strong>" + escapeHtml(mk.nama) + "</strong><br><small style=\"color:var(--text-muted);\">" + escapeHtml(mk.kode) + " &bull; " + mk.sks + " SKS</small></td>" +
          "  <td>" + escapeHtml(mk.dosen) + "</td>" +
          "  <td>" + escapeHtml(mk.ruang) + "</td>" +
          '  <td class="text-center"><span class="badge badge-success">Terjadwal</span></td>' +
          "</tr>"
        );
      })
      .join("");
  }

  dayFilter.addEventListener("change", renderJadwal);
  searchInput.addEventListener("input", renderJadwal);
  renderJadwal();
}

/* ==========================================================================
   6. HALAMAN KRS (krs.html)
   ========================================================================== */
function initKrsPage() {
  const availableBody = document.getElementById("krsAvailableBody");
  const selectedBody = document.getElementById("krsSelectedBody");
  const totalSksEl = document.getElementById("krsTotalSks");
  const totalMkEl = document.getElementById("krsTotalMk");
  const sksProgressBar = document.getElementById("krsProgressBar");
  const resetKrsBtn = document.getElementById("resetKrsBtn");

  function renderKrs() {
    const selectedCodes = getKrsCodes();
    const selectedCourses = COURSE_CATALOG.filter(function (mk) {
      return selectedCodes.includes(mk.kode);
    });

    const totalSks = selectedCourses.reduce(function (sum, mk) {
      return sum + mk.sks;
    }, 0);

    totalSksEl.textContent = totalSks + " / " + MAX_KRS_SKS + " SKS";
    totalMkEl.textContent = selectedCourses.length + " Mata Kuliah";

    const percentage = Math.min(100, Math.round((totalSks / MAX_KRS_SKS) * 100));
    sksProgressBar.style.width = percentage + "%";

    // Tabel KRS yang Sudah Diambil
    if (selectedCourses.length === 0) {
      selectedBody.innerHTML =
        '<tr><td colspan="6" class="empty-state">Belum ada mata kuliah yang diambil. Silakan tambah dari daftar di bawah.</td></tr>';
    } else {
      selectedBody.innerHTML = selectedCourses
        .map(function (mk, idx) {
          return (
            "<tr>" +
            "  <td>" + (idx + 1) + "</td>" +
            "  <td><code>" + escapeHtml(mk.kode) + "</code></td>" +
            "  <td><strong>" + escapeHtml(mk.nama) + "</strong><br><small style=\"color:var(--text-muted);\">" + escapeHtml(mk.dosen) + "</small></td>" +
            '  <td class="text-center">' + mk.sks + "</td>" +
            "  <td>" + escapeHtml(mk.hari) + ", " + escapeHtml(mk.jam) + "</td>" +
            '  <td class="text-center"><button type="button" class="btn btn-danger-outline btn-sm" data-action="remove" data-kode="' + escapeHtml(mk.kode) + '">Hapus</button></td>' +
            "</tr>"
          );
        })
        .join("");
    }

    // Tabel Daftar Mata Kuliah Tersedia
    availableBody.innerHTML = COURSE_CATALOG.map(function (mk) {
      const isTaken = selectedCodes.includes(mk.kode);
      const actionBtn = isTaken
        ? '<span class="badge badge-success">Sudah Diambil</span>'
        : '<button type="button" class="btn btn-primary btn-sm" data-action="add" data-kode="' + escapeHtml(mk.kode) + '">+ Tambah</button>';

      return (
        "<tr>" +
        "  <td><code>" + escapeHtml(mk.kode) + "</code></td>" +
        "  <td><strong>" + escapeHtml(mk.nama) + "</strong><br><small style=\"color:var(--text-muted);\">" + escapeHtml(mk.dosen) + "</small></td>" +
        '  <td class="text-center">' + mk.sks + "</td>" +
        "  <td>" + escapeHtml(mk.hari) + ", " + escapeHtml(mk.jam) + " (" + escapeHtml(mk.ruang) + ")</td>" +
        '  <td class="text-center">' + actionBtn + "</td>" +
        "</tr>"
      );
    }).join("");
  }

  // Event delegation untuk tambah mata kuliah
  availableBody.addEventListener("click", function (event) {
    const btn = event.target.closest('button[data-action="add"]');
    if (!btn) return;

    const kode = btn.getAttribute("data-kode");
    const course = COURSE_CATALOG.find(function (mk) {
      return mk.kode === kode;
    });
    if (!course) return;

    const currentCodes = getKrsCodes();
    if (currentCodes.includes(kode)) return;

    const currentSks = getSelectedKrsCourses().reduce(function (sum, mk) {
      return sum + mk.sks;
    }, 0);

    if (currentSks + course.sks > MAX_KRS_SKS) {
      showAlert(
        "krsAlert",
        "Gagal menambahkan \"" + course.nama + "\". Total SKS akan melebihi batas maksimal " + MAX_KRS_SKS + " SKS.",
        "danger"
      );
      return;
    }

    currentCodes.push(kode);
    saveKrsCodes(currentCodes);
    showAlert("krsAlert", "Mata kuliah \"" + course.nama + "\" (" + course.sks + " SKS) berhasil ditambahkan ke KRS.", "success");
    renderKrs();
  });

  // Event delegation untuk hapus mata kuliah
  selectedBody.addEventListener("click", function (event) {
    const btn = event.target.closest('button[data-action="remove"]');
    if (!btn) return;

    const kode = btn.getAttribute("data-kode");
    const course = COURSE_CATALOG.find(function (mk) {
      return mk.kode === kode;
    });

    const updatedCodes = getKrsCodes().filter(function (item) {
      return item !== kode;
    });
    saveKrsCodes(updatedCodes);

    const courseName = course ? course.nama : kode;
    showAlert("krsAlert", "Mata kuliah \"" + courseName + "\" berhasil dihapus dari KRS.", "info");
    renderKrs();
  });

  if (resetKrsBtn) {
    resetKrsBtn.addEventListener("click", function () {
      saveKrsCodes([...DEFAULT_KRS_CODES]);
      showAlert("krsAlert", "KRS dikembalikan ke daftar mata kuliah awal.", "info");
      renderKrs();
    });
  }

  renderKrs();
}

/* ==========================================================================
   7. HALAMAN KHS (khs.html)
   ========================================================================== */
function initKhsPage() {
  const semesterSelect = document.getElementById("khsSemesterSelect");
  const tableBody = document.getElementById("khsTableBody");
  const khsSksEl = document.getElementById("khsTotalSks");
  const khsIpsEl = document.getElementById("khsIps");
  const khsTotalMutuEl = document.getElementById("khsTotalMutu");

  function renderKhs() {
    const selectedSem = semesterSelect.value;
    const filtered = KHS_RECORDS.filter(function (row) {
      return selectedSem === "all" || String(row.semester) === selectedSem;
    });

    const summary = calculateGpaSummary(filtered);
    khsSksEl.textContent = summary.totalSks + " SKS";
    khsIpsEl.textContent = summary.gpa.toFixed(2);
    khsTotalMutuEl.textContent = summary.totalMutu.toFixed(1);

    if (filtered.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="7" class="empty-state">Data KHS tidak ditemukan.</td></tr>';
      return;
    }

    tableBody.innerHTML = filtered
      .map(function (row) {
        const mutu = (row.sks * row.bobot).toFixed(1);
        return (
          "<tr>" +
          "  <td>Semester " + row.semester + "</td>" +
          "  <td><code>" + escapeHtml(row.kode) + "</code></td>" +
          "  <td><strong>" + escapeHtml(row.nama) + "</strong></td>" +
          '  <td class="text-center">' + row.sks + "</td>" +
          '  <td class="text-center">' + row.nilaiAngka + "</td>" +
          '  <td class="text-center"><span class="badge ' + getGradeBadgeClass(row.nilaiHuruf) + '">' + escapeHtml(row.nilaiHuruf) + "</span></td>" +
          '  <td class="text-center">' + mutu + "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  semesterSelect.addEventListener("change", renderKhs);
  renderKhs();
}

/* ==========================================================================
   8. HALAMAN NILAI AKADEMIK (nilai.html)
   ========================================================================== */
function initNilaiPage() {
  const semesterFilter = document.getElementById("nilaiSemesterFilter");
  const searchInput = document.getElementById("nilaiSearchInput");
  const tableBody = document.getElementById("nilaiTableBody");
  const ipkEl = document.getElementById("nilaiIpk");
  const sksLulusEl = document.getElementById("nilaiSksLulus");
  const jumlahMkEl = document.getElementById("nilaiJumlahMk");

  const globalSummary = calculateGpaSummary(KHS_RECORDS);
  ipkEl.textContent = globalSummary.gpa.toFixed(2);
  sksLulusEl.textContent = globalSummary.totalSks + " SKS";
  jumlahMkEl.textContent = KHS_RECORDS.length + " Mata Kuliah";

  function renderNilai() {
    const sem = semesterFilter.value;
    const keyword = searchInput.value.trim().toLowerCase();

    const filtered = KHS_RECORDS.filter(function (row) {
      const matchSem = sem === "all" || String(row.semester) === sem;
      const matchKeyword =
        row.nama.toLowerCase().includes(keyword) ||
        row.kode.toLowerCase().includes(keyword);
      return matchSem && matchKeyword;
    });

    if (filtered.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="9" class="empty-state">Tidak ada data nilai yang sesuai.</td></tr>';
      return;
    }

    tableBody.innerHTML = filtered
      .map(function (row) {
        return (
          "<tr>" +
          "  <td>Sem. " + row.semester + "</td>" +
          "  <td><code>" + escapeHtml(row.kode) + "</code></td>" +
          "  <td><strong>" + escapeHtml(row.nama) + "</strong></td>" +
          '  <td class="text-center">' + row.sks + "</td>" +
          '  <td class="text-center">' + row.tugas + "</td>" +
          '  <td class="text-center">' + row.uts + "</td>" +
          '  <td class="text-center">' + row.uas + "</td>" +
          '  <td class="text-center"><strong>' + row.nilaiAngka + "</strong></td>" +
          '  <td class="text-center"><span class="badge ' + getGradeBadgeClass(row.nilaiHuruf) + '">' + escapeHtml(row.nilaiHuruf) + "</span></td>" +
          "</tr>"
        );
      })
      .join("");
  }

  semesterFilter.addEventListener("change", renderNilai);
  searchInput.addEventListener("input", renderNilai);
  renderNilai();
}

/* ==========================================================================
   9. HALAMAN ABSENSI (absensi.html)
   ========================================================================== */
function initAbsensiPage() {
  const avgEl = document.getElementById("absensiAvg");
  const eligibleCountEl = document.getElementById("absensiEligibleCount");
  const totalAlphaEl = document.getElementById("absensiTotalAlpha");
  const tableBody = document.getElementById("absensiTableBody");

  const avgPercent = calculateAverageAttendance(ATTENDANCE_DATA);
  let eligibleCount = 0;
  let totalAlpha = 0;

  tableBody.innerHTML = ATTENDANCE_DATA.map(function (row) {
    const percent = Math.round((row.hadir / row.totalPertemuan) * 100);
    const isEligible = percent >= 75;
    if (isEligible) eligibleCount++;
    totalAlpha += row.alpha;

    const barClass = percent >= 85 ? "is-good" : percent >= 75 ? "is-warn" : "is-bad";
    const statusBadge = isEligible
      ? '<span class="badge badge-success">Memenuhi Syarat UAS</span>'
      : '<span class="badge badge-danger">Perlu Perhatian</span>';

    return (
      "<tr>" +
      "  <td><code>" + escapeHtml(row.kode) + "</code></td>" +
      "  <td><strong>" + escapeHtml(row.nama) + "</strong></td>" +
      '  <td class="text-center">' + row.totalPertemuan + "</td>" +
      '  <td class="text-center">' + row.hadir + "</td>" +
      '  <td class="text-center">' + row.izin + "</td>" +
      '  <td class="text-center">' + row.sakit + "</td>" +
      '  <td class="text-center">' + row.alpha + "</td>" +
      "  <td style=\"min-width:150px;\">" +
      '    <div style="display:flex; align-items:center; gap:8px;">' +
      '      <div class="progress-track"><div class="progress-fill ' + barClass + '" style="width:' + percent + '%;"></div></div>' +
      "      <strong>" + percent + "%</strong>" +
      "    </div>" +
      "  </td>" +
      '  <td class="text-center">' + statusBadge + "</td>" +
      "</tr>"
    );
  }).join("");

  avgEl.textContent = avgPercent + "%";
  eligibleCountEl.textContent = eligibleCount + " / " + ATTENDANCE_DATA.length + " MK";
  totalAlphaEl.textContent = totalAlpha + " Pertemuan";
}

/* ==========================================================================
   10. HALAMAN PEMBAYARAN (pembayaran.html)
   ========================================================================== */
function initPembayaranPage() {
  const totalTagihanEl = document.getElementById("payTotalTagihan");
  const totalLunasEl = document.getElementById("payTotalLunas");
  const totalBelumEl = document.getElementById("payTotalBelum");
  const tableBody = document.getElementById("pembayaranTableBody");

  function renderPayments() {
    const payments = getPaymentsList();
    let totalTagihan = 0;
    let totalLunas = 0;
    let totalBelum = 0;

    payments.forEach(function (item) {
      totalTagihan += item.nominal;
      if (item.status === "Lunas") {
        totalLunas += item.nominal;
      } else {
        totalBelum += item.nominal;
      }
    });

    totalTagihanEl.textContent = formatRupiah(totalTagihan);
    totalLunasEl.textContent = formatRupiah(totalLunas);
    totalBelumEl.textContent = formatRupiah(totalBelum);

    tableBody.innerHTML = payments
      .map(function (item) {
        const isLunas = item.status === "Lunas";
        const badge = isLunas
          ? '<span class="badge badge-success">Lunas</span>'
          : '<span class="badge badge-warning">Belum Lunas</span>';
        const action = isLunas
          ? '<span style="color:var(--text-muted); font-size:0.82rem;">Terbayar (' + escapeHtml(item.tanggalBayar) + ")</span>"
          : '<button type="button" class="btn btn-primary btn-sm" data-pay-id="' + escapeHtml(item.id) + '">Bayar Simulasi</button>';

        return (
          "<tr>" +
          "  <td><code>" + escapeHtml(item.id) + "</code></td>" +
          "  <td><strong>" + escapeHtml(item.keterangan) + "</strong><br><small style=\"color:var(--text-muted);\">" + escapeHtml(item.periode) + "</small></td>" +
          "  <td>" + escapeHtml(item.jatuhTempo) + "</td>" +
          "  <td><strong>" + formatRupiah(item.nominal) + "</strong></td>" +
          '  <td class="text-center">' + badge + "</td>" +
          '  <td class="text-center">' + action + "</td>" +
          "</tr>"
        );
      })
      .join("");
  }

  tableBody.addEventListener("click", function (event) {
    const btn = event.target.closest("button[data-pay-id]");
    if (!btn) return;

    const payId = btn.getAttribute("data-pay-id");
    const payments = getPaymentsList();
    const target = payments.find(function (item) {
      return item.id === payId;
    });

    if (!target || target.status === "Lunas") return;

    const today = new Date().toLocaleDateString("id-ID", {
      day: "2-digit",
      month: "long",
      year: "numeric"
    });

    target.status = "Lunas";
    target.tanggalBayar = today;
    savePaymentsList(payments);

    showAlert(
      "pembayaranAlert",
      "Simulasi pembayaran \"" + target.keterangan + "\" sebesar " + formatRupiah(target.nominal) + " berhasil dicatat sebagai Lunas.",
      "success"
    );
    renderPayments();
  });

  renderPayments();
}

/* ==========================================================================
   11. HALAMAN PENGUMUMAN (pengumuman.html)
   ========================================================================== */
function initPengumumanPage() {
  const categoryFilter = document.getElementById("pengumumanCategoryFilter");
  const searchInput = document.getElementById("pengumumanSearchInput");
  const gridContainer = document.getElementById("pengumumanGrid");
  const modal = document.getElementById("pengumumanModal");
  const modalTitle = document.getElementById("pengumumanModalTitle");
  const modalMeta = document.getElementById("pengumumanModalMeta");
  const modalBody = document.getElementById("pengumumanModalBody");
  const closeModalBtn = document.getElementById("closePengumumanModalBtn");

  function renderAnnouncements() {
    const category = categoryFilter.value;
    const keyword = searchInput.value.trim().toLowerCase();

    const filtered = ANNOUNCEMENTS_DATA.filter(function (item) {
      const matchCat = category === "Semua" || item.kategori === category;
      const matchKeyword =
        item.judul.toLowerCase().includes(keyword) ||
        item.ringkasan.toLowerCase().includes(keyword);
      return matchCat && matchKeyword;
    });

    if (filtered.length === 0) {
      gridContainer.innerHTML =
        '<div class="card empty-state" style="grid-column:1 / -1;">Tidak ada pengumuman yang cocok dengan pencarian Anda.</div>';
      return;
    }

    gridContainer.innerHTML = filtered
      .map(function (item) {
        return (
          '<article class="announcement-card">' +
          "  <div>" +
          '    <div class="announcement-meta">' +
          '      <span class="badge badge-primary">' + escapeHtml(item.kategori) + "</span>" +
          '      <span class="announcement-date">' + escapeHtml(item.tanggal) + "</span>" +
          "    </div>" +
          "    <h3>" + escapeHtml(item.judul) + "</h3>" +
          "    <p>" + escapeHtml(item.ringkasan) + "</p>" +
          "  </div>" +
          '  <div><button type="button" class="btn btn-primary-outline btn-sm" data-announcement-id="' + item.id + '">Baca Selengkapnya</button></div>' +
          "</article>"
        );
      })
      .join("");
  }

  gridContainer.addEventListener("click", function (event) {
    const btn = event.target.closest("button[data-announcement-id]");
    if (!btn) return;

    const id = Number(btn.getAttribute("data-announcement-id"));
    const item = ANNOUNCEMENTS_DATA.find(function (ann) {
      return ann.id === id;
    });
    if (!item) return;

    modalTitle.textContent = item.judul;
    modalMeta.textContent = item.kategori + " • " + item.tanggal;
    modalBody.textContent = item.isi;
    modal.classList.remove("hidden");
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", function () {
      modal.classList.add("hidden");
    });
  }

  if (modal) {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        modal.classList.add("hidden");
      }
    });
  }

  categoryFilter.addEventListener("change", renderAnnouncements);
  searchInput.addEventListener("input", renderAnnouncements);
  renderAnnouncements();
}

/* ==========================================================================
   12. HALAMAN PROFIL MAHASISWA (profil.html)
   ========================================================================== */
function initProfilPage(initialUser) {
  let currentUser = Object.assign({}, initialUser);

  const form = document.getElementById("profilForm");
  const npmInput = document.getElementById("profilNpm");
  const namaInput = document.getElementById("profilNama");
  const prodiInput = document.getElementById("profilProdi");
  const fakultasInput = document.getElementById("profilFakultas");
  const semesterInput = document.getElementById("profilSemester");
  const emailInput = document.getElementById("profilEmail");
  const fotoInput = document.getElementById("profilFotoInput");
  const hapusFotoBtn = document.getElementById("hapusFotoBtn");

  function fillProfileView(user) {
    document.getElementById("profileCardAvatar").innerHTML = buildAvatarContent(user);
    document.getElementById("profileCardName").textContent = user.namaLengkap;
    document.getElementById("profileCardNpm").textContent = "NPM: " + user.npm;
    document.getElementById("profileCardProdi").textContent = user.programStudi;
    document.getElementById("profileCardFakultas").textContent = user.fakultas;
    document.getElementById("profileCardSemester").textContent = "Semester " + user.semester;
    document.getElementById("profileCardEmail").textContent = user.email;

    npmInput.value = user.npm;
    namaInput.value = user.namaLengkap;
    prodiInput.value = user.programStudi;
    fakultasInput.value = user.fakultas;
    semesterInput.value = user.semester;
    emailInput.value = user.email;
  }

  // Upload foto profil dan simpan sebagai Data URL di LocalStorage
  fotoInput.addEventListener("change", function () {
    const file = fotoInput.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      showAlert("profilAlert", "File harus berupa gambar (JPG, PNG, atau WebP).", "danger");
      return;
    }

    if (file.size > 1024 * 1024) {
      showAlert("profilAlert", "Ukuran foto maksimal 1 MB agar penyimpanan browser tetap ringan.", "danger");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      currentUser.fotoProfil = e.target.result;
      saveActiveUser(currentUser);
      fillProfileView(currentUser);
      refreshTopbarProfile(currentUser);
      showAlert("profilAlert", "Foto profil berhasil diperbarui.", "success");
    };
    reader.readAsDataURL(file);
  });

  hapusFotoBtn.addEventListener("click", function () {
    currentUser.fotoProfil = "";
    fotoInput.value = "";
    saveActiveUser(currentUser);
    fillProfileView(currentUser);
    refreshTopbarProfile(currentUser);
    showAlert("profilAlert", "Foto profil dikembalikan ke avatar inisial.", "info");
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    hideAlert("profilAlert");

    const nama = namaInput.value.trim();
    const prodi = prodiInput.value.trim();
    const fakultas = fakultasInput.value.trim();
    const semester = Number(semesterInput.value);
    const email = emailInput.value.trim();

    if (!nama || !prodi || !fakultas || !email || !semester) {
      showAlert("profilAlert", "Semua kolom profil wajib diisi dengan lengkap.", "danger");
      return;
    }

    if (!email.includes("@")) {
      showAlert("profilAlert", "Format alamat email tidak valid.", "danger");
      return;
    }

    currentUser.namaLengkap = nama;
    currentUser.programStudi = prodi;
    currentUser.fakultas = fakultas;
    currentUser.semester = semester;
    currentUser.email = email;

    saveActiveUser(currentUser);
    fillProfileView(currentUser);
    refreshTopbarProfile(currentUser);
    showAlert("profilAlert", "Perubahan profil mahasiswa berhasil disimpan ke LocalStorage.", "success");
  });

  fillProfileView(currentUser);
}

/* ==========================================================================
   13. FUNGSI BANTUAN (HELPERS)
   ========================================================================== */
function buildAvatarContent(user) {
  if (user.fotoProfil) {
    return '<img src="' + user.fotoProfil + '" alt="Foto ' + escapeHtml(user.namaLengkap) + '" />';
  }
  const parts = (user.namaLengkap || "M").trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? (parts[0][0] + parts[1][0]).toUpperCase()
      : parts[0].slice(0, 2).toUpperCase();
  return escapeHtml(initials);
}

function calculateGpaSummary(records) {
  let totalSks = 0;
  let totalMutu = 0;

  records.forEach(function (row) {
    totalSks += row.sks;
    totalMutu += row.sks * row.bobot;
  });

  const gpa = totalSks > 0 ? totalMutu / totalSks : 0;
  return { totalSks: totalSks, totalMutu: totalMutu, gpa: gpa };
}

function calculateAverageAttendance(records) {
  if (!records.length) return 0;
  const totalPercent = records.reduce(function (sum, row) {
    return sum + (row.hadir / row.totalPertemuan) * 100;
  }, 0);
  return Math.round(totalPercent / records.length);
}

function getGradeBadgeClass(huruf) {
  if (huruf === "A" || huruf === "A-") return "badge-success";
  if (huruf === "B+" || huruf === "B") return "badge-primary";
  if (huruf === "C+" || huruf === "C") return "badge-warning";
  return "badge-danger";
}

function formatRupiah(amount) {
  return "Rp " + Number(amount).toLocaleString("id-ID");
}

function setFieldError(inputId, errorId, message) {
  const inputEl = document.getElementById(inputId);
  const errorEl = document.getElementById(errorId);
  if (!inputEl || !errorEl) return;

  if (message !== "") {
    inputEl.classList.add("is-invalid");
    errorEl.textContent = message;
  } else {
    inputEl.classList.remove("is-invalid");
    errorEl.textContent = "";
  }
}

function clearFieldErrors() {
  setFieldError("npmInput", "npmError", "");
  setFieldError("passwordInput", "passwordError", "");
}

function showAlert(elementId, message, type) {
  const alertBox = document.getElementById(elementId);
  if (!alertBox) return;
  alertBox.className = "alert alert-" + type;
  alertBox.textContent = message;
}

function hideAlert(elementId) {
  const alertBox = document.getElementById(elementId);
  if (!alertBox) return;
  alertBox.className = "alert hidden";
  alertBox.textContent = "";
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

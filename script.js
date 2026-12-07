
// ======================================
// 1. TAHUN OTOMATIS PADA FOOTER
// ======================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ======================================
// 2. NAVBAR RESPONSIVE
// ======================================

const navLinks = document.querySelectorAll(".nav-link");

const navbarMenu = document.getElementById("navbarMenu");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        if (window.innerWidth < 992) {

            const menu =
                bootstrap.Collapse.getOrCreateInstance(navbarMenu);

            menu.hide();

        }

    });

});


// ======================================
// 3. NAVBAR AKTIF OTOMATIS
// ======================================

const sections = document.querySelectorAll("section[id]");

function updateActiveMenu() {

    let currentSection = "home";

    sections.forEach(function(section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });

    navLinks.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveMenu);

updateActiveMenu();


// ======================================
// 4. DATA DETAIL SETIAP PROYEK
// ======================================

const projectData = {

    creative: {
        title: "Creative Class",
        description:
            "Creative Class merupakan proyek website workshop desain grafis. Website ini menyediakan fitur pendaftaran peserta, pemilihan workshop, pemesanan tiket, serta tampilan sertifikat berdasarkan data peserta."
    },

    teleria: {
        title: "TELERIA",
        description:
            "TELERIA merupakan proyek perencanaan bisnis produk es teler. Proyek ini mencakup penyusunan business plan, analisis target pasar, perencanaan pemasaran, perhitungan harga pokok produksi, dan strategi penjualan."
    },

    pkm: {
        title: "PkM Desa Sangiang",
        description:
            "Proyek Pengabdian kepada Masyarakat di Desa Sangiang dengan tema peningkatan literasi keamanan siber melalui edukasi pencegahan penipuan digital dan perlindungan data pribadi."
    },

    laundry: {
        title: "CRM Laundry Hidayah",
        description:
            "Proyek analisis Customer Relationship Management pada UMKM Laundry Hidayah. Kegiatan ini mempelajari proses pelayanan pelanggan, pencatatan informasi pelanggan, penanganan keluhan, serta strategi mempertahankan pelanggan."
    },

    keuangan: {
        title: "Aplikasi Catatan Keuangan",
        description:
            "Proyek aplikasi pencatatan keuangan menggunakan Flutter dengan integrasi API dan database. Aplikasi ini dikembangkan untuk membantu proses pencatatan transaksi keuangan."
    },

    portfolio: {
        title: "Personal Portfolio",
        description:
            "Website personal portfolio ini dibuat menggunakan HTML, CSS, JavaScript, dan Bootstrap. Website menampilkan profil pribadi, pendidikan, kemampuan, daftar proyek, serta informasi kontak."
    }

};


// ======================================
// 5. TOMBOL LIHAT DETAIL PROYEK
// ======================================

const projectButtons =
    document.querySelectorAll(".project-detail");

const projectModalElement =
    document.getElementById("projectModal");

const projectTitle =
    document.getElementById("projectTitle");

const projectDescription =
    document.getElementById("projectDescription");

const projectModal =
    new bootstrap.Modal(projectModalElement);


projectButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const projectName =
            this.getAttribute("data-project");

        const project = projectData[projectName];

        if (project) {

            projectTitle.textContent = project.title;

            projectDescription.textContent =
                project.description;

            projectModal.show();

        }

    });

});


// ======================================
// 6. TOMBOL KEMBALI KE ATAS
// ======================================

const backToTop =
    document.getElementById("backToTop");


window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});


backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ======================================
// 7. ANIMASI SAAT SECTION MUNCUL
// ======================================

const revealElements =
    document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach(function(element) {

    observer.observe(element);

});


// ======================================
// 8. PESAN KONSOL
// ======================================

console.log("Personal Portfolio berhasil dijalankan!");

console.log("Semua fitur JavaScript sudah aktif.");

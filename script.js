// Data Aplikasi Berdasarkan Kategori
const dataAplikasi = {
    'bahasa': [
        { judul: 'Mengenal Huruf Vokal', desc: 'Media interaktif literasi dasar untuk mengenal huruf-huruf vokal.', link: 'https://vokalkelas1.github.io/index.html' },
        { judul: 'SI HUKA', desc: 'Media interaktif dasar tentang mengenal huruf dan angka secara bersamaan.', link: 'https://sihuka1.github.io/index.html' },
        { judul: 'Belajar Vokal V1', desc: 'Stimulasi audio visual dan pengenalan huruf vokal pada tahap baca mula.', link: 'https://belajarvokalv1.github.io' },
        { judul: 'Belajar Abjad Seru', desc: 'Pengenalan abjad dengan visual dan suara atraktif agar tidak bosan.', link: 'https://belajarabjadv3.github.io' },
        { judul: 'Huruf Warna', desc: 'Stimulasi memori berdasarkan pelabelan kelompok warna untuk mengingat huruf.', link: 'https://hurufwarna.github.io' },
        { judul: 'Membaca Permulaan', desc: 'Pendekatan membaca menggunakan metode Montessori yang menyenangkan.', link: 'https://fudakmontessori.github.io/index.html' },
        { judul: 'Belca Fonik', desc: 'Metode fonik interaktif untuk belajar bunyi huruf dan suku kata.', link: 'https://rintitesis.github.io/index.html' },
        { judul: 'Belajar Abjad Menarik', desc: 'Pengenalan abjad dengan visual menarik untuk melatih kefokusan anak.', link: 'https://belajar-abjad-menarik.my.canva.site/' },
        { judul: 'Belajar Huruf Abjad', desc: 'Mengenalkan huruf dengan visual sederhana tanpa banyak gangguan.', link: 'https://belajar-huruf-abjad.my.canva.site/' },
        { judul: 'Abjad Dengan Gambar', desc: 'Mengaitkan bentuk huruf dengan gambar objek nyata yang mudah dikenali.', link: 'https://hasil-kekulusansdnmunggut03.my.canva.site/aplikasi-interaktif-pengenalan-abjad-dengan-gambar-menarik' },
        { judul: 'Huruf Vokal 123', desc: 'Fokus hanya pada huruf vokal (A, I, U, E, O) untuk tahap awal sekali.', link: 'https://belajar-huruf-vokal-1234.my.canva.site/' },
        { judul: 'Membedakan Huruf', desc: 'Melatih kepekaan visual anak untuk membedakan bentuk huruf yang mirip.', link: 'https://belajar-membedakan-huruf.my.canva.site/' },
        { judul: 'Color ABC Buddy', desc: 'Belajar ABC menggunakan stimulasi warna yang kuat untuk menjaga atensi.', link: 'https://color-abc-buddy.lovable.app' },
        { judul: 'Senyum Aksara Ceria', desc: 'Aplikasi ceria untuk belajar mengeja suku kata dengan perlahan.', link: 'https://senyum-aksara-ceria.lovable.app/' },
        { judul: 'Eja Ceria Anak', desc: 'Permainan edukatif mengeja suku kata dengan cara yang bahagia.', link: 'https://eja-ceria-anak.lovable.app' },
        { judul: 'Belajar Suku Kata', desc: 'Pengenalan suku kata dengan visual yang tenang dan mudah dipahami.', link: 'https://belajar-suku-kata.my.canva.site/' },
        { judul: 'Buah Cerita Indonesia', desc: 'Membacakan cerita-cerita sederhana pendek bergambar untuk anak.', link: 'https://buah-cerita-indoe.lovable.app' }
    ],
    'kognitif': [
        { judul: 'Menghitung Buah Apel', desc: 'Aplikasi matematika menggunakan visual buah apel untuk menghitung (1-10).', link: 'https://berhitung1-10.netlify.app' },
        { judul: 'Belang Berhitung', desc: 'Aplikasi interaktif sederhana untuk pengenalan angka dasar.', link: 'https://belangberhitung.netlify.app' },
        { judul: 'Mencocokkan Warna', desc: 'Game edukasi mengelompokkan benda berdasarkan jumlah dan warnanya.', link: 'https://mengenalsuara.my.canva.site/aplikasi-matematika-mencocokkan-jumlah-dan-mengelompokkan-warna' },
        { judul: 'Wampi Bangun Datar', desc: 'Mengenalkan sifat dan bentuk geometri (lingkaran, kotak, segitiga).', link: 'https://wampibangundatar.netlify.app' },
        { judul: 'Hitung Ceria Anakku', desc: 'Belajar operasi hitung dasar dengan pendekatan yang ceria.', link: 'https://hitung-ceria-anakku.lovable.app' },
        { judul: 'Mengenal Hewan', desc: 'Mengenalkan berbagai macam hewan yang ada di sekitar kita.', link: 'https://stroryline1.github.io/index.html' },
        { judul: 'Ayo Berhitung 1 - 10', desc: 'Mengajarkan berhitung 1-10 dengan visual buah apel yang konkret.', link: 'https://berhitung1-10.my.canva.site/aplikasi-pembelajaran-matematika-menghitung-buah-apel-warna-warni-untuk-anak-inklusi' },
        { judul: 'Sound Snap Learn', desc: 'Mencocokkan gambar dan melatih memori otak anak usia dini.', link: 'https://sound-snap-learn.lovable.app' },
        { judul: 'Huruf Dan Warna', desc: 'Menggabungkan pengenalan huruf sekaligus pengenalan warna dasar.', link: 'https://belajar-huruf-dan-warna.my.canva.site/' },
        { judul: 'Ayo Belajar Berhitung', desc: 'Konsep berhitung dasar yang diajarkan secara bertahap dan perlahan.', link: 'https://claude.ai/public/artifacts/013e79a3-a5ba-4568-b54e-0f5e85b4bab6' }
    ],
    'fisik': [
        { judul: 'Tinta Ajaib Multisensori', desc: 'Melatih motorik halus anak (persiapan menulis) secara interaktif.', link: 'https://tesisuswatun.github.io/index.html' },
        { judul: 'BATUTA (Tubuh Kita)', desc: 'Mengenalkan bagian-bagian tubuh manusia beserta fungsinya.', link: 'https://batutampi.github.io/index.html' }
    ],
    'agama': [
        { judul: 'Huruf Hijaiyah Ceria', desc: 'Mengenal huruf dasar Hijaiyah dengan visual yang sangat ramah dan mudah diikuti.', link: 'https://aplikasi-huruf-hijaiyyah-untuk-inklusi.my.canva.site/' },
        { judul: 'Bersyukur & Sayang Teman', desc: 'Mengenal rasa syukur, kasih sayang kepada keluarga dan teman, serta berbuat baik.', link: 'https://agamakls1sms1.github.io/index.html' },
        { judul: 'Menjadi Anak Baik', desc: 'Melanjutkan belajar nilai-nilai kebaikan, kerukunan, dan budi pekerti keseharian.', link: 'https://agamakls1sms2bab678.github.io/index.html' },
        { judul: 'Mengenal Malaikat Baik', desc: 'Mengenalkan nama malaikat yang selalu menemani dan mencatat perbuatan baik kita.', link: 'https://tugasmalaikat.github.io' },
        { judul: 'Bina Iman Kasih (Kristen)', desc: 'Belajar tentang ajaran kasih, doa dasar yang sederhana, dan rasa syukur.', link: 'https://silebahkristen.netlify.app/' },
        { judul: 'Bina Iman Kasih (Katolik)', desc: 'Membentuk karakter baik, mengenal doa-doa sederhana, dan selalu bersyukur.', link: 'https://silebahkatolik.netlify.app/' }
    ],
    'sosial': [
        { judul: 'Aku Anak Rukun', desc: 'Belajar aturan sehari-hari, hidup rukun, dan nilai dasar berbagi dengan teman.', link: 'https://pancasilakls1sms1.github.io/index.html' },
        { judul: 'Juara Sabar Mengantre', desc: 'Melanjutkan belajar nilai-nilai baik, sikap toleransi, dan sabar mengantre.', link: 'https://pknkls1sms2.github.io/index.html' },
        { judul: 'Pantun Nasihat', desc: 'Mengingat nasihat perilaku sehari-hari dan bersikap baik melalui rima pantun.', link: 'https://suprihaditesis.github.io/index.html' },
        { judul: 'Berbudi Indonesia', desc: 'Mengajarkan budi pekerti, tata krama, dan sopan santun terhadap teman sebaya.', link: 'https://berbudiindonesia.github.io/index.html' },
        { judul: 'Jago Kebersihan', desc: 'Melatih kemandirian anak dengan menjaga kebersihan diri dan merapikan tempat.', link: 'https://jagokebersihan.netlify.app' }
    ],
    'seni': [
        { judul: 'Menggambar Menulis 2', desc: 'Aktivitas menggambar dan menulis kreatif untuk melatih koordinasi tangan dan mata anak.', link: 'https://menggambarmenulis.netlify.app' },
        { judul: 'Menulis Huruf & Kalimat', desc: 'Latihan khusus untuk menulis abjad dan merangkai kalimat untuk anak usia dini.', link: 'https://menulishurufkalimat.netlify.app' },
        { judul: 'Tinta Ajaib Multisensori', desc: 'Menstimulasi indera anak saat belajar menulis dan membaca seperti bermain sulap ceria.', link: 'https://tesisuswatun.github.io/index.html' },
        { judul: 'Belajar Menulis & Membaca', desc: 'Kombinasi latihan menelusuri/menulis garis dan huruf dipadukan dengan membaca.', link: 'https://wampimenebali.netlify.app' },
        { judul: 'Membaca Menulis & Bermain', desc: 'Belajar membaca dan dasar menulis dibungkus dengan sentuhan game seru agar tidak bosan.', link: 'https://membacamenulis.github.io' },
        { judul: 'Berlian Membaca & Menulis', desc: 'Aplikasi Berlian (Belajar Rajin Lincah) untuk berlatih dan memperlancar kemampuan menulis.', link: 'https://wampiberlian.netlify.app/' }
    ]
};

const mainView = document.getElementById('mainView');
const detailView = document.getElementById('detailView');
const appListContainer = document.getElementById('appListContainer');
const detailTitle = document.getElementById('detailTitle');

// URL Apps Script (HARUS SAMA DENGAN YANG DI LOGIN.HTML)
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzjonURAa1hE-zRy_KdqUSp98qP6nGwELZX18rt3z0q05tPf4HXEhydA2UuN2dzd9iw/exec';

// Fungsi Kirim Data Statistik (Tracking)
function kirimDataStatistik(aksi, detail) {
    if(!APPS_SCRIPT_URL || APPS_SCRIPT_URL.includes('YOUR_ID')) return;
    
    const rawData = localStorage.getItem('userData');
    if (rawData) {
        try {
            const userData = JSON.parse(rawData);
            fetch(APPS_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    tipe: 'klik',
                    namaLengkap: userData.namaLengkap || 'Unknown',
                    asalSekolah: userData.asalSekolah || 'Unknown',
                    aksi: aksi,
                    detail: detail
                })
            }).catch(e => console.log('Tracking error:', e)); // Diam-diam saja
        } catch (e) {}
    }
}

function bukaMisi(kategori, judul, warnaTema, ikon) {
    // TRACKING KATEGORI
    kirimDataStatistik('Buka Kategori', judul);

    // Sembunyikan halaman utama, tampilkan halaman detail
    mainView.classList.add('hidden');
    mainView.classList.remove('animate-fade-in');
    
    detailView.classList.remove('hidden');
    // Paksa reflow untuk me-restart animasi CSS
    void detailView.offsetWidth;
    detailView.classList.add('animate-fade-in');

    // Setel Judul dan Warna Header Detail
    detailTitle.innerText = ikon + " Misi " + judul;
    detailTitle.style.color = warnaTema;
    
    // Bersihkan kontainer aplikasi
    appListContainer.innerHTML = '';

    const daftar = dataAplikasi[kategori];

    if (daftar && daftar.length > 0) {
        // Jika aplikasi tersedia: Tampilkan dalam format GRID seperti Dashboard
        appListContainer.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 w-full';

        daftar.forEach((app, index) => {
            // Penentuan Icon Emoji secara random berdasarkan tema atau index agar terlihat bervariasi
            const iconList = ['🎮', '🚀', '⭐', '🎈', '✨', '🎯', '🧩'];
            const randomIcon = iconList[index % iconList.length];

            const appCard = document.createElement('div');
            // Struktur Kelas CSS sama persis dengan kartu di Dashboard
            appCard.className = 'bg-cardBg/30 backdrop-blur-md rounded-3xl p-6 flex flex-col items-center text-center border-b-[6px] card-hover shadow-xl';
            appCard.style.borderBottomColor = warnaTema;
            
            appCard.innerHTML = `
                <div class="text-5xl mb-4 drop-shadow-md">${randomIcon}</div>
                <h3 class="font-bold text-xl mb-2" style="color: ${warnaTema}">${app.judul}</h3>
                <p class="text-slate-300 text-sm mb-6 flex-grow">${app.desc}</p>
                <a href="${app.link}" target="_blank" rel="noopener noreferrer" 
                   onclick="kirimDataStatistik('Buka Aplikasi', '${app.judul.replace(/'/g, "\\'")}')"
                   class="w-full text-center font-bold py-3.5 px-4 rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.3)] transition-all active:scale-95 relative z-20 hover:brightness-110"
                   style="background-color: ${warnaTema}; color: #0f172a;">
                    MAIN SEKARANG 🚀
                </a>
            `;
            appListContainer.appendChild(appCard);
        });
    } else {
        // Jika kosong (Belum ada data): Tampilkan notifikasi "Sedang Disiapkan"
        appListContainer.className = 'flex justify-center items-center w-full min-h-[40vh]';
        appListContainer.innerHTML = `
            <div class="text-center flex flex-col items-center bg-slate-800/50 backdrop-blur-md p-10 rounded-3xl border border-slate-700 max-w-2xl w-full mx-auto shadow-lg">
                <div class="text-7xl mb-6 animate-bounce">🚧</div>
                <h3 class="text-white font-bold text-2xl mb-4">Misi Sedang Disiapkan!</h3>
                <p class="text-slate-400 text-lg">
                    Wah, teknisi luar angkasa kita sedang membuat permainan seru untuk kategori ini. Ayo kembali dan coba mainkan misi yang lain dulu!
                </p>
            </div>
        `;
    }
}

function kembaliKeMenu() {
    // Sembunyikan halaman detail, kembalikan ke halaman utama
    detailView.classList.add('hidden');
    detailView.classList.remove('animate-fade-in');
    
    mainView.classList.remove('hidden');
    // Paksa reflow
    void mainView.offsetWidth;
    mainView.classList.add('animate-fade-in');
    
    // Scroll ke atas halaman saat kembali agar rapi
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Menjalankan saat DOM sudah siap
document.addEventListener('DOMContentLoaded', () => {
    // Baca data user dari Local Storage
    const userDataStr = localStorage.getItem('userData');
    if (userDataStr) {
        const userData = JSON.parse(userDataStr);
        
        // Ubah teks sapaan "Halo Teman Hebat!" menjadi "Halo [Nama]!"
        const haloText = document.getElementById('haloText');
        if (haloText && userData.namaLengkap) {
            // Ambil kata pertama dari nama panjang untuk sapaan
            const namaPendek = userData.namaLengkap.split(' ')[0];
            haloText.innerHTML = `Halo ${namaPendek}! 👋`;
        }

        // Ubah badge sekolah menjadi asal sekolah yang didaftarkan
        const sekolahBadge = document.getElementById('sekolahBadge');
        if (sekolahBadge && userData.asalSekolah) {
            sekolahBadge.innerHTML = `🏫 ${userData.asalSekolah}`;
        }
    }
});

// ==========================================
// LOGIC DROPDOWN & MODAL USER
// ==========================================
const userProfileBtn = document.getElementById('userProfileBtn');
const userDropdown = document.getElementById('userDropdown');

if (userProfileBtn && userDropdown) {
    // Toggle Dropdown
    userProfileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        userDropdown.classList.toggle('hidden');
    });

    // Tutup Dropdown jika klik di luar area
    document.addEventListener('click', (e) => {
        if (!userDropdown.contains(e.target) && !userProfileBtn.contains(e.target)) {
            userDropdown.classList.add('hidden');
        }
    });
}

function bukaModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        // Tutup dropdown jika sedang terbuka
        if (userDropdown) userDropdown.classList.add('hidden');
    }
}

function tutupModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
}

// Menutup modal jika area abu-abu (backdrop) diklik
window.addEventListener('click', (e) => {
    if (e.target.id === 'modalTentang') tutupModal('modalTentang');
    if (e.target.id === 'modalAboutMe') tutupModal('modalAboutMe');
    if (e.target.id === 'modalKeluar') tutupModal('modalKeluar');
});

// Fungsi Logout
function prosesKeluar() {
    localStorage.removeItem('userData');
    window.location.href = 'login.html';
}

// API Key Publik Gratis dari TheSportsDB adalah "3" (untuk keperluan edukasi/testing)
const apiKey = "3";

// Inisialisasi Elemen HTML (DOM)
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const welcomeState = document.getElementById('welcome-state');
const playerCard = document.getElementById('player-card');
const loading = document.getElementById('loading');
const errorBox = document.getElementById('error-box');
const errorMessage = document.getElementById('error-message');

// Event saat tombol cari diklik
searchBtn.addEventListener('click', () => {
    fetchPlayer(searchInput.value.trim());
});

// Event saat menekan tombol Enter pada keyboard di kolom input
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        fetchPlayer(searchInput.value.trim());
    }
});

// Fungsi Utama untuk Mengambil Data dari Public API
async function fetchPlayer(name) {
    if (!name) {
        showError("Silakan masukkan nama pemain terlebih dahulu!");
        return;
    }

    // Reset visibilitas komponen UI sebelum melakukan request
    welcomeState.classList.add('hidden');
    playerCard.classList.add('hidden');
    errorBox.classList.add('hidden');
    loading.classList.remove('hidden');

    // Menggunakan endpoint searchplayer (p = nama pemain)
    const apiUrl = `https://www.thesportsdb.com/api/v1/json/${apiKey}/searchplayers.php?p=${encodeURIComponent(name)}`;

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("Gagal terhubung ke database olahraga.");
        }

        const data = await response.json();

        // API ini mengembalikan objek { player: null } jika nama tidak ditemukan
        if (!data.player) {
            throw new Error("Pemain tidak ditemukan! Pastikan ejaan nama lengkapnya benar.");
        }

        // Ambil indeks pertama dari array pemain yang ditemukan, lalu render ke layar
        displayPlayer(data.player[0]);

    } catch (error) {
        showError(error.message);
    } finally {
        // Matikan efek loading apapun hasil akhirnya (sukses/gagal)
        loading.classList.add('hidden');
    }
}

// Fungsi untuk memasukkan objek data JSON ke elemen HTML DOM
function displayPlayer(player) {
    document.getElementById('player-name').innerText = player.strPlayer;
    document.getElementById('player-nationality').innerText = player.strNationality;
    document.getElementById('player-club').innerText = player.strTeam || 'Tidak terikat klub';
    document.getElementById('player-position').innerText = player.strPosition || '-';
    
    // Gunakan deskripsi bahasa Inggris (bawaan API)
    document.getElementById('player-description').innerText = player.strDescriptionEN || "Informasi profil tidak tersedia.";

    // Antisipasi jika foto/thumbnail pemain tidak tersedia di database API
    const playerImg = document.getElementById('player-thumb');
    if (player.strThumb) {
        playerImg.src = player.strThumb;
    } else {
        // Gambar alternatif gratis dari Unsplash jika foto kosong
        playerImg.src = "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?q=80&w=300"; 
    }

    // Tampilkan kartu informasi pemain ke pengguna
    playerCard.classList.remove('hidden');
}

// Fungsi untuk menampilkan kotak pesan kesalahan/error
function showError(msg) {
    errorMessage.innerText = msg;
    errorBox.classList.remove('hidden');
    loading.classList.add('hidden');
    playerCard.classList.add('hidden');
    welcomeState.classList.add('hidden');
}
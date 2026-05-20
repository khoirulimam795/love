(function () {
    // ---------- CANVAS BACKGROUND (floating "i love you bbe" subtle) ----------
    const canvas = document.getElementById('canvas-bg');
    const ctx = canvas.getContext('2d');
    let width, height;

    // background text particles: tiny floating love words
    const bgParticles = [];
    const BG_TEXT = "i love you bbe ♡";

    class BgTextParticle {
        constructor() {
            this.x = Math.random() * 2000;
            this.y = Math.random() * 2000;
            this.size = Math.random() * 18 + 8;
            this.speedY = Math.random() * 0.35 + 0.15;
            this.opacity = Math.random() * 0.28 + 0.08;
            this.angle = Math.random() * Math.PI * 2;
        }
        update(w, h) {
            this.y -= this.speedY;
            if (this.y < -50) {
                this.y = h + 40;
                this.x = Math.random() * w;
            }
            // slight horizontal drift
            this.x += Math.sin(Date.now() * 0.001 + this.angle) * 0.1;
            if (this.x > w + 60) this.x = -60;
            if (this.x < -60) this.x = w + 60;
        }
        draw(w, h) {
            ctx.font = `500 ${this.size}px 'Juliette Pluto', cursive`;
            ctx.fillStyle = `rgba(255, 100, 130, ${this.opacity})`;
            ctx.shadowBlur = 0;
            ctx.fillText(BG_TEXT, this.x, this.y);
        }
    }

    function initBgParticles(count) {
        for (let i = 0; i < count; i++) {
            bgParticles.push(new BgTextParticle());
        }
    }

    function resizeCanvas() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        ctx.clearRect(0, 0, width, height);
    }

    window.addEventListener('resize', () => {
        resizeCanvas();
    });
    resizeCanvas();
    initBgParticles(45);

    function animateBackground() {
        if (!ctx) return;
        ctx.clearRect(0, 0, width, height);
        ctx.shadowBlur = 0;
        bgParticles.forEach(p => {
            p.update(width, height);
            p.draw(width, height);
        });
        requestAnimationFrame(animateBackground);
    }
    animateBackground();

    // ---------- DOM ELEMENTS MANAGEMENT (RED TEXT, BLUE TEXT, HEARTS, PHOTOS) ----------
    const overlay = document.getElementById('dynamicOverlay');

    // Global flag: apakah phase foto sudah dimulai? (setelah 2.5 detik dari halaman dimuat)
    let photoPhaseActive = false;
    let photoInterval = null;

    // --- 1. FUNGSI MEMBUAT TEKS MERAH (hanya sebelum foto aktif, tapi bisa juga dicampur setelah? sesuai permintaan: "ubah animasi tulisan jadi merah dan beri jeda untuk foto nya muncul seperti 2.5 detik hanya animasi tulisan dan baru muncul fotonya"
    // Maksudnya: selama 2.5 detik pertama hanya animasi tulisan (merah), setelah 2.5 detik baru foto muncul, lalu font berubah biru seterusnya.
    // Jadi: phase1 (0-2.5s) hanya teks MERAH dan hearts, tanpa photo. phase2 (setelah 2.5s) spawn foto + teks BIRU (merah juga boleh dikurangi atau tetap? tapi lebih baik sesuai "fontnya berubah menjadi warna biru seterusnya")
    // Maka setelah 2.5 detik, kita matikan spawn teks merah, aktifkan spawn teks biru & foto.

    let redTextInterval = null;
    let blueTextInterval = null;
    let heartInterval = null;

    // Spawn teks merah
    function spawnRedGlowText() {
        const div = document.createElement('div');
        div.className = 'glowing-text-red';
        // teks "i love you bbe"
        div.innerText = "i love you bbe ♡";
        const randSize = Math.floor(Math.random() * 40) + 28; // 28px - 68px
        div.style.fontSize = `${randSize}px`;
        div.style.left = `${Math.random() * 85 + 5}%`;
        div.style.top = `${Math.random() * 85 + 5}%`;
        div.style.fontWeight = "900";
        overlay.appendChild(div);
        setTimeout(() => { if (div.parentNode) div.remove(); }, 5200);
    }

    // Spawn teks biru (setelah phase foto dimulai)
    function spawnBlueGlowText() {
        const div = document.createElement('div');
        div.className = 'glowing-text-blue';
        div.innerText = "i love you bbe ♡";
        const randSize = Math.floor(Math.random() * 42) + 26;
        div.style.fontSize = `${randSize}px`;
        div.style.left = `${Math.random() * 85 + 5}%`;
        div.style.top = `${Math.random() * 85 + 5}%`;
        div.style.fontWeight = "900";
        overlay.appendChild(div);
        setTimeout(() => { if (div.parentNode) div.remove(); }, 5500);
    }

    // Hati (love hearts)
    function createHeart() {
        const isRedHeart = Math.random() > 0.4; // mostly red
        const size = Math.random() * 28 + 16;
        const svgNS = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(svgNS, "svg");
        svg.setAttribute("viewBox", "0 0 32 32");
        svg.setAttribute("width", size);
        svg.setAttribute("height", size);
        svg.classList.add("heart-svg");
        if (isRedHeart) {
            svg.classList.add("heart-red");
        } else {
            svg.classList.add("heart-white");
        }
        const path = document.createElementNS(svgNS, "path");
        path.setAttribute("d", "M16 28.5L14.1 26.8C7.15 20.65 2.5 16.65 2.5 11.5C2.5 7.4 5.7 4.2 9.8 4.2C12.1 4.2 14.35 5.25 15.85 7.1C17.35 5.25 19.6 4.2 21.9 4.2C26 4.2 29.2 7.4 29.2 11.5C29.2 16.65 24.55 20.65 17.6 26.8L16 28.5Z");
        svg.appendChild(path);
        svg.style.left = Math.random() * 90 + 5 + "%";
        svg.style.top = "105vh";
        svg.style.transition = "transform 4.5s linear, opacity 4s ease";
        svg.style.opacity = "0.9";
        overlay.appendChild(svg);

        // animate upward with rotation
        const rot = Math.random() * 360;
        requestAnimationFrame(() => {
            svg.style.transform = `translateY(-125vh) rotate(${rot}deg)`;
            svg.style.opacity = "0.3";
        });
        setTimeout(() => {
            if (svg.parentNode) svg.remove();
        }, 4600);
    }

    // ----- PHOTO SPAWN (dengan efek fade masuk) -----
    // Gunakan gambar placeholder yang random tapi aesthetic. Jika ingin ganti, bisa pakai API atau gambar statis.
    // Supaya lebih romantis, saya gunakan gambar dari picsum dengan tema cinta? atau random tapi bisa di custom.
    // Untuk demo menggunakan loremflick? Tapi lebih baik picsum dengan seed variatif.
    // PHOTO FRAME - VERSI SUPER FRIENDLY (otomatis landscape/portrait)
    function createPhotoFrame() {
        if (!photoPhaseActive) return;

        const frame = document.createElement('div');
        frame.className = 'photo-frame';

        // Posisi random tapi gak terlalu pinggir
        const leftPos = Math.random() * 70 + 15;
        const topPos = Math.random() * 65 + 15;
        frame.style.left = leftPos + '%';
        frame.style.top = topPos + '%';

        // Container untuk gambar agar proporsional
        const imgWrapper = document.createElement('div');
        imgWrapper.style.width = '100%';
        imgWrapper.style.height = '100%';
        imgWrapper.style.display = 'flex';
        imgWrapper.style.alignItems = 'center';
        imgWrapper.style.justifyContent = 'center';
        imgWrapper.style.overflow = 'hidden';
        imgWrapper.style.borderRadius = '8px';

        const img = document.createElement('img');

        // ====== GANTI DENGAN FOTO KAMU DI SINI ======
        // Bisa pakai link online atau array kosong dulu
        const daftarFotoKita = [
            "foto/download.jpg",
            "foto/download(1).jpg",
            "foto/download (2).jpg",
            "foto/jiwo.jpg",
            "foto/jiwo1.jpg"
        ];

        // Pake foto random dari array di atas
        const randomIndex = Math.floor(Math.random() * daftarFotoKita.length);
        img.src = daftarFotoKita[randomIndex];

        // === FITUR KLIK UNTUK GANTI FOTO DARI GALERI USER ===
        frame.style.cursor = 'pointer';
        frame.style.pointerEvents = 'auto';
        frame.style.transition = 'transform 0.2s ease';

        // Efek hover sedikit membesar
        frame.addEventListener('mouseenter', () => {
            frame.style.transform = 'scale(1.02)';
        });
        frame.addEventListener('mouseleave', () => {
            frame.style.transform = 'scale(1)';
        });

        // Klik foto => buka galeri HP/user
        frame.addEventListener('click', (e) => {
            e.stopPropagation();
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'image/*';
            input.capture = 'environment'; // opsional, buat buka kamera
            input.onchange = (event) => {
                const file = event.target.files[0];
                if (file && file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    reader.onload = (loadEvent) => {
                        img.src = loadEvent.target.result;
                        // Kasih notifikasi kecil (opsional)
                        img.style.animation = 'glowPulse 0.4s ease';
                        setTimeout(() => { img.style.animation = ''; }, 400);
                    };
                    reader.readAsDataURL(file);
                } else {
                    alert("Pilih file gambar ya! 😊");
                }
            };
            input.click();
        });

        // Biar fotonya proporsional landscape/portrait
        img.style.width = '100%';
        img.style.height = '100%';
        img.style.objectFit = 'cover'; // Ini kunci! gak bakal gepeng atau kepotong aneh
        img.style.borderRadius = '8px';

        // Tambah efek glow pas foto diganti
        const style = document.createElement('style');
        if (!document.querySelector('#photo-glow-animation')) {
            style.id = 'photo-glow-animation';
            style.textContent = `
            @keyframes glowPulse {
                0% { filter: brightness(1) drop-shadow(0 0 0px white); }
                50% { filter: brightness(1.2) drop-shadow(0 0 12px #ff88aa); }
                100% { filter: brightness(1) drop-shadow(0 0 0px white); }
            }
        `;
            document.head.appendChild(style);
        }

        imgWrapper.appendChild(img);
        frame.appendChild(imgWrapper);
        overlay.appendChild(frame);

        // Animasi muncul
        requestAnimationFrame(() => {
            frame.classList.add('show');
        });

        // Foto ilang setelah 7 detik (biar dinamis)
        setTimeout(() => {
            if (frame) {
                frame.classList.remove('show');
                frame.classList.add('hide');
                setTimeout(() => {
                    if (frame.parentNode) frame.remove();
                }, 500);
            }
        }, 7000);
    }

    // --- JEDA 2.5 DETIK: hanya animasi tulisan merah + hearts, setelah 2.5s aktifkan foto dan ganti teks jadi biru ---

    function startInitialRedPhase() {
        // hanya merah & hearts
        if (redTextInterval) clearInterval(redTextInterval);
        if (blueTextInterval) clearInterval(blueTextInterval);
        if (heartInterval) clearInterval(heartInterval);
        if (photoInterval) clearInterval(photoInterval);

        // aktifkan spawn teks merah (interval 0.4 detik)
        redTextInterval = setInterval(spawnRedGlowText, 380);
        // hearts tetap berjalan sepanjang waktu (cinta abadi)
        heartInterval = setInterval(createHeart, 280);

        // Setelah 2.5 detik, MATIKAN spawn teks merah, AKTIFKAN spawn teks biru & foto
        setTimeout(() => {
            // matikan teks merah
            if (redTextInterval) {
                clearInterval(redTextInterval);
                redTextInterval = null;
            }
            // nyalakan phase foto = true
            photoPhaseActive = true;
            // spawn teks biru setiap 0.45 detik
            blueTextInterval = setInterval(spawnBlueGlowText, 440);
            // spawn foto setiap 2.8 detik (agar banyak momen)
            photoInterval = setInterval(createPhotoFrame, 2800);
            // opsional: tambahkan beberapa foto awal langsung
            for (let i = 0; i < 2; i++) setTimeout(() => createPhotoFrame(), i * 300);
        }, 2500); // jeda 2.5 detik persis
    }

    // untuk keamanan, bersihkan semua interval pada page unload
    window.addEventListener('beforeunload', () => {
        if (redTextInterval) clearInterval(redTextInterval);
        if (blueTextInterval) clearInterval(blueTextInterval);
        if (heartInterval) clearInterval(heartInterval);
        if (photoInterval) clearInterval(photoInterval);
    });

    // Inisialisasi utama: mulai phase merah, setelah 2.5 detik beralih ke biru + foto
    startInitialRedPhase();

    // Tambahan: floating effect agar tulisan biru & merah makin estetik (tidak ada konflik)
    // background juga sudah ada gerakan lembut teks.

    // Ekstra: event untuk touch atau klik tidak mengganggu, biarkan cinta mengalir.

    // Karena diminta "ubah animasi tulisan jadi merah dan beri jeda untuk foto nya muncul seperti 2.5 detik hanya animasi tulisan dan baru muncul fotonya lalu fontnya berubah menjadi warna biru seterusnya"
    // Sudah sesuai: 2.5 detik hanya tulisan merah + hati, setelah itu foto muncul dan teks menjadi biru (biru terus)
    // Font yang digunakan: Juliette Pluto di semua teks mengambang.

    // untuk memastikan elemen foto tidak menumpuk berlebihan, limit: tapi tidak masalah karena remove setelah timeout.

    // Bonus: Saat biru aktif, bisa sesekali muncul tulisan merah? sesuai request "fontnya berubah menjadi warna biru seterusnya", jadi biru dominan.
    // Tetapi hearts tetap ada tanpa batasan warna.

    // OPTIONAL: untuk memberi efek photo dengan gaya TikTok, kita juga bisa menambahkan polaroid style.
    // Dipercantik dengan border radius dan bayangan

    // JIKA ada error karena font Juliette Pluto tidak terinstall di sistem, fallback ke cursive / Arial Black tetap kelihatan editan.
    console.log("💖 LOVE EDIT AKTIF — Red text for 2.5s, then photos + Blue text forever");

    // Memastikan bahwa frame foto muncul dengan smooth dan tidak double interval.
    // karena photoPhaseActive di set true setelah 2.5 detik, createPhotoFrame yang dipanggil interval tidak akan jalan sebelum itu.

    // Sekaligus menambahkan event resize untuk menjaga canvas
    window.addEventListener('resize', () => {
        if (canvas) {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
    });

    // TAMBAHAN: Efek floating pada foto? sudah menggunakan transisi show/hide
    // beberapa teks biru akan muncul dengan animasi berbeda

    // --- menambahkan beberapa hati instant diawal biar ramai
    for (let i = 0; i < 8; i++) {
        setTimeout(() => createHeart(), i * 120);
    }
    // awal langsung teks merah beberapa
    for (let i = 0; i < 5; i++) {
        setTimeout(() => spawnRedGlowText(), i * 200);
    }

    // sedikit modifikasi: saat foto muncul, kita bisa memastikan bahwa foto tidak tertimpa teks yang overlapping, tapi justru aesthetic.
    // custom style additional: semua teks memiliki white-space nowrap sudah diatur.
})();

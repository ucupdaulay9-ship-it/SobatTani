document.addEventListener("DOMContentLoaded", function() {
    
    // --- 1. SISTEM NAVIGASI HALAMAN (SPA) ---
    const navButtons = document.querySelectorAll('.nav-btn');
    const pages = document.querySelectorAll('.halaman');
    
    function switchPage(targetId) {
        pages.forEach(page => page.classList.remove('aktif'));
        const targetPage = document.getElementById(targetId);
        if(targetPage) targetPage.classList.add('aktif');

        navButtons.forEach(btn => {
            btn.classList.remove('active');
            if(btn.getAttribute('data-target') === targetId && (btn.classList.contains('nav-item') || btn.parentElement.classList.contains('nav-links'))) {
                btn.classList.add('active');
            }
        });
        window.scrollTo(0, 0);
    }

    navButtons.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('data-target');
            if (targetId) switchPage(targetId);
        });
    });

    // --- 2. LOGIKA ANIMASI & FILTER KATEGORI TOKO ---
    const kategoriPills = document.querySelectorAll('#halaman-toko .kategori-pill');
    const produkCards = document.querySelectorAll('#halaman-toko .produk-grid .produk-card');

    kategoriPills.forEach(pill => {
        pill.addEventListener('click', function() {
            kategoriPills.forEach(p => p.classList.remove('active'));
            this.classList.add('active');

            const nilaiFilter = this.getAttribute('data-filter');

            produkCards.forEach(card => {
                const kategoriProduk = card.getAttribute('data-category');
                card.classList.remove('show-anim');

                if (nilaiFilter === 'semua' || kategoriProduk === nilaiFilter) {
                    card.classList.remove('hide');
                    void card.offsetWidth; 
                    card.classList.add('show-anim');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // --- 3. SISTEM KERANJANG BELANJA (CART POP-UP) ---
    let cartItems = []; 
    const addCartBtns = document.querySelectorAll('.btn-add-cart');
    const cartIcons = document.querySelectorAll('.cart-icon-wrapper');
    const cartBadges = document.querySelectorAll('.cart-badge');
    const modalKeranjang = document.getElementById('modal-keranjang');
    const btnCloseCart = document.getElementById('btn-close-cart');
    const cartContainer = document.getElementById('cart-items-container');
    const cartTotalLabel = document.getElementById('cart-total');

    const formatRupiah = (angka) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
    };

    function updateCartUI() {
        cartContainer.innerHTML = ''; 
        let totalHarga = 0;

        if(cartItems.length === 0) {
            cartContainer.innerHTML = '<p class="empty-cart-text">Keranjang masih kosong</p>';
        } else {
            cartItems.forEach((item, index) => {
                totalHarga += parseInt(item.price);
                cartContainer.innerHTML += `
                    <div class="cart-item">
                        <div class="cart-item-img" style="background-image: url('${item.img}')"></div>
                        <div class="cart-item-info">
                            <div class="cart-item-title">${item.name}</div>
                            <div class="harga-aktif">${formatRupiah(item.price)}</div>
                        </div>
                        <button class="btn-remove" data-index="${index}"><i class="fa-solid fa-trash"></i></button>
                    </div>
                `;
            });
        }

        cartTotalLabel.textContent = formatRupiah(totalHarga);
        cartBadges.forEach(badge => {
            badge.textContent = cartItems.length;
            if(cartItems.length > 0) badge.classList.add('show');
            else badge.classList.remove('show');
        });
    }

    addCartBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); 
            const namaProduk = this.getAttribute('data-name');
            const hargaProduk = this.getAttribute('data-price');
            const gambarProduk = this.getAttribute('data-img');
            
            cartItems.push({ name: namaProduk, price: hargaProduk, img: gambarProduk });
            updateCartUI();

            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fa-solid fa-check"></i>';
            this.style.backgroundColor = '#16a34a'; 
            
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.style.backgroundColor = '#2c5123';
            }, 800);
        });
    });

    cartContainer.addEventListener('click', function(e) {
        const removeBtn = e.target.closest('.btn-remove');
        if(removeBtn) {
            const indexToRemove = removeBtn.getAttribute('data-index');
            cartItems.splice(indexToRemove, 1); 
            updateCartUI(); 
        }
    });

    cartIcons.forEach(icon => {
        icon.addEventListener('click', () => modalKeranjang.classList.add('show'));
    });
    btnCloseCart.addEventListener('click', () => modalKeranjang.classList.remove('show'));
    modalKeranjang.addEventListener('click', function(e) {
        if(e.target === modalKeranjang) modalKeranjang.classList.remove('show');
    });

    updateCartUI();

    // --- 4. INTERAKSI HALAMAN AKUN (BARU) ---
    const akunMenuItems = document.querySelectorAll('.akun-menu-item');
    const btnEditAkun = document.querySelector('.akun-edit');
    const toast = document.getElementById('toast-container');
    
    // Fungsi memunculkan notifikasi pop-up dari bawah
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2500); // Pesan hilang setelah 2.5 detik
    }

    // Aksi ketika daftar menu akun ditekan
    akunMenuItems.forEach(item => {
        item.addEventListener('click', function() {
            const menuName = this.querySelector('.menu-text').textContent;
            showToast(`Membuka halaman ${menuName}...`);
        });
    });

    // Aksi klik logo edit pensil di profil
    if(btnEditAkun) {
        btnEditAkun.addEventListener('click', () => showToast('Membuka pengaturan Profil...'));
    }

    // Aksi Tombol Keluar / Logout
    const btnLogout = document.querySelector('.btn-logout');
    const modalLogout = document.getElementById('modal-logout');
    const btnBatalLogout = document.getElementById('btn-batal-logout');
    const btnKonfirmLogout = document.getElementById('btn-konfirm-logout');

    if(btnLogout) {
        btnLogout.addEventListener('click', () => modalLogout.classList.add('show'));
    }
    
    if(btnBatalLogout) {
        btnBatalLogout.addEventListener('click', () => modalLogout.classList.remove('show'));
    }
    
    if(btnKonfirmLogout) {
        btnKonfirmLogout.addEventListener('click', () => {
            modalLogout.classList.remove('show');
            showToast('Anda berhasil keluar dari akun.');
            
            // Simulasi redirect kembali ke halaman utama
            setTimeout(() => {
                document.querySelector('[data-target="halaman-beranda"]').click();
                window.scrollTo(0,0);
            }, 1000);
        });
    }

    // Tutup peringatan logout jika klik di area layar yang kosong
    if(modalLogout) {
        modalLogout.addEventListener('click', function(e) {
            if(e.target === modalLogout) modalLogout.classList.remove('show');
        });
    }

// ==========================================
    // TAMBAHAN: 5. FITUR PENCARIAN (SEARCH)
    // ==========================================

    // A. Pencarian di Halaman Konsultasi
    const inputCariKonsultasi = document.querySelector('#halaman-konsultasi .search-container input');
    const daftarKonsultan = document.querySelectorAll('.konsultan-card');

    if(inputCariKonsultasi) {
        inputCariKonsultasi.addEventListener('input', function() {
            const kataKunci = this.value.toLowerCase();

            daftarKonsultan.forEach(konsultan => {
                // Mengambil teks nama dan spesialisasi dari masing-masing kartu
                const nama = konsultan.querySelector('.name-row h4').innerText.toLowerCase();
                const spesialisasi = konsultan.querySelector('.spesialis').innerText.toLowerCase();

                // Jika kata kunci cocok dengan nama ATAU spesialisasi, tampilkan kartunya
                if(nama.includes(kataKunci) || spesialisasi.includes(kataKunci)) {
                    konsultan.style.display = ''; 
                } else {
                    konsultan.style.display = 'none'; // Sembunyikan jika tidak cocok
                }
            });
        });
    }

    // B. Pencarian di Halaman Toko (Terintegrasi dengan Filter Kategori)
    const inputCariToko = document.querySelector('#halaman-toko .search-container input');
    const daftarProduk = document.querySelectorAll('#produk-container .produk-card');
    const pilKategori = document.querySelectorAll('.kategori-pill');

    // Fungsi gabungan untuk menyaring berdasarkan Ketikan (Search) & Klik Kategori
    function filterGabunganToko() {
        const kataKunci = inputCariToko ? inputCariToko.value.toLowerCase() : '';
        const kategoriAktif = document.querySelector('.kategori-pill.active').getAttribute('data-filter');

        daftarProduk.forEach(produk => {
            const namaProduk = produk.querySelector('.produk-judul').innerText.toLowerCase();
            const kategoriProduk = produk.getAttribute('data-category');

            // Cek dua syarat: apakah teksnya cocok? dan apakah kategorinya cocok?
            const cocokKataKunci = namaProduk.includes(kataKunci);
            const cocokKategori = (kategoriAktif === 'semua' || kategoriProduk === kategoriAktif);

            if(cocokKataKunci && cocokKategori) {
                produk.classList.remove('hide');
                produk.classList.add('show-anim');
            } else {
                produk.classList.add('hide');
                produk.classList.remove('show-anim');
            }
        });
    }

    // Jalankan filter saat pengguna mengetik di kolom pencarian Toko
    if(inputCariToko) {
        inputCariToko.addEventListener('input', filterGabunganToko);
    }

    // Perbarui fungsi klik kategori sebelumnya agar tidak bertabrakan dengan kolom pencarian
    pilKategori.forEach(pill => {
        pill.addEventListener('click', function() {
            pilKategori.forEach(p => p.classList.remove('active'));
            this.classList.add('active');
            filterGabunganToko(); // Panggil fungsi gabungan
        });
    });

});
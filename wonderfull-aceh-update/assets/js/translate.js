/* ==========================================================
   Multi-language Translation (ID / ACE / EN) - Wonderful Aceh
   Bahasa: Indonesia (default), Basa Acèh, English
   ========================================================== */
(function () {
    'use strict';

    var STORAGE_KEY = 'wa_lang';
    var VALID_LANGS = ['id', 'ace', 'en'];
    var HTML_LANG = { id: 'id', ace: 'ace', en: 'en' };

    /* Kamus: kunci = teks Indonesia asli (whitespace dinormalisasi)
       nilai = [Basa Acèh, English] */
    var DICT = {
        /* ===== META & TITLE ===== */
        'Wonderful Aceh - Indonesia': ['Wonderful Aceh - Indônèsia', 'Wonderful Aceh - Indonesia'],
        'Platform informasi pariwisata, sejarah, dan kearifan lokal provinsi Aceh.': [
            'Platform haba wisata, seujarah, ngon kearifan lokal prôvinsi Acèh.',
            'An information platform for tourism, history, and local wisdom of Aceh Province.'
        ],
        'Wisata & Kuliner - Wonderful Aceh': ['Wisata & Peunajôh - Wonderful Aceh', 'Tourism & Culinary - Wonderful Aceh'],
        'Destinasi wisata, kuliner, dan minuman khas Aceh.': [
            'Teumpat wisata, peunajôh, ngon ie jép khas Acèh.',
            'Tourist destinations, culinary specialties, and traditional drinks of Aceh.'
        ],
        'Resep Khas Aceh - Wonderful Aceh': ['Resèp Khas Acèh - Wonderful Aceh', 'Authentic Aceh Recipes - Wonderful Aceh'],
        'Resep masakan khas Aceh dengan pengaturan porsi, untuk dicoba di rumah.': [
            'Resèp peunajôh khas Acèh ngon atôr porsi, keu geucuba di rumoh.',
            'Authentic Acehnese recipes with adjustable servings to try at home.'
        ],
        'Sejarah Aceh - Wonderful Aceh': ['Seujarah Acèh - Wonderful Aceh', 'History of Aceh - Wonderful Aceh'],
        'Sejarah Aceh dari masa ke masa: kerajaan awal Islam, Kesultanan Aceh Darussalam, perang melawan penjajah, hingga Aceh modern.': [
            'Seujarah Acèh dari masa u masa: keurajeuen awai Islam, Keusultanan Acèh Darussalam, prang lawan peunjajah, sampoe Acèh modèrèn.',
            'The history of Aceh through the ages: early Islamic kingdoms, the Sultanate of Aceh Darussalam, resistance against colonizers, and modern Aceh.'
        ],

        /* ===== NAVBAR & COMMON ===== */
        'Beranda': ['Beranda', 'Home'],
        'Tentang': ['Teuntang', 'About'],
        'Fitur Utama': ['Fitur Utama', 'Key Features'],
        'Peraturan Syariat': ['Atôran Syariat', 'Sharia Regulations'],
        'Wisata & Kuliner': ['Wisata & Peunajôh', 'Tourism & Culinary'],
        'Resep': ['Resèp', 'Recipes'],
        'Sejarah': ['Seujarah', 'History'],
        'Menu': ['Menu', 'Menu'],
        'Copyright © 2026 Wonderful Aceh - Developed by': [
            'Hak cipta © 2026 Wonderful Aceh - Geupeugöt lé',
            'Copyright © 2026 Wonderful Aceh - Developed by'
        ],
        'Kembali ke atas': ['Gisa u ateueh', 'Back to top'],

        /* ===== INDEX.HTML - BANNER ===== */
        'Museum Tsunami Aceh': ['Museum Tsunami Acèh', 'Aceh Tsunami Museum'],
        'Monumen Edukasi & Bencana': ['Monumèn Édukasi & Musibah', 'Education & Disaster Monument'],
        'Wisata Bahari Aceh': ['Wisata Laôt Acèh', 'Aceh Marine Tourism'],
        'Pesona Bahari': ['Peusona Laôt', 'Marine Charm'],
        'Keindahan Alam Serambi Mekkah': ['Keuindahan Alam Seuramoe Mekkah', 'Natural Beauty of the Veranda of Mecca'],
        'Masjid Raya Baiturrahman': ['Meuseujid Raya Baiturrahman', 'Baiturrahman Grand Mosque'],
        'Ikon Sejarah & Wisata Religi': ['Ikon Seujarah & Wisata Agama', 'Historical Icon & Religious Tourism'],

        /* ===== INDEX.HTML - ABOUT & TEAM ===== */
        'Tentang Kami': ['Teuntang Kamoe', 'About Us'],
        'Selamat Datang di Wonderful Aceh': ['Seulamat Teuka di Wonderful Aceh', 'Welcome to Wonderful Aceh'],
        'adalah platform website yang menyajikan informasi lengkap seputar provinsi Aceh untuk memudahkan para wisatawan mengenal, menjelajahi, dan memahami kearifan lokal Aceh dengan lebih dekat.': [
            'nakeuh platform website nyang geupeuhah haba lengkap seputar prôvinsi Acèh keu geupeumudah ureueng wisata geuturi, geujelajahi, ngon geupaham kearifan lokal Acèh leubèh röt.',
            'is a website platform that presents comprehensive information about Aceh Province to help travelers discover, explore, and better understand Acehnese local wisdom.'
        ],
        'Tim Pengembang': ['Tim Peungembang', 'Development Team'],
        'Tim Semen Dan Beton': ['Tim Semen Dan Beton', 'Semen Dan Beton Team'],
        'Terima kasih dari tim Semen Dan Beton': ['Teurimong geunaseh dari tim Semen Dan Beton', 'Thank you from the Semen Dan Beton team'],
        'Kami adalah tim siswa/pengembang di balik website Wonderful Aceh. Berkomitmen memperkenalkan keindahan & budaya Aceh melalui media digital': [
            'Kamoe nakeuh tim aneuk sikula/peungembang di likôt website Wonderful Aceh. Meukomitmèn geupeuturi keuindahan & budaya Acèh rot media digital',
            'We are the student/developer team behind the Wonderful Aceh website, committed to introducing the beauty and culture of Aceh through digital media.'
        ],
        'Anggota sebelumnya': ['Anggota sigohlom jih', 'Previous member'],
        'Anggota berikutnya': ['Anggota salanjut jih', 'Next member'],

        /* ===== INDEX.HTML - FEATURES ===== */
        'LAYANAN & FITUR': ['LAYANAN & FITUR', 'SERVICES & FEATURES'],
        'Eksplor Fitur Utama Website': ['Éksplôr Fitur Utama Website', 'Explore Main Website Features'],
        'PANDUAN SYARIAT': ['PEUTUNYOK SYARIAT', 'SHARIA GUIDE'],
        'Informasi praktis dan etika berkunjung bagi wisatawan luar Aceh, seperti tata cara berpakaian dan tata krama lokal.': [
            'Haba praktis ngon adab jak meuen keu ureueng wisata lua Acèh, lagèe cara meupaké ngon adab lokal.',
            'Practical information and visiting etiquette for travelers from outside Aceh, such as dress codes and local manners.'
        ],
        'DESTINASI & KULINER': ['TEUMPAT & PEUNAJÔH', 'DESTINATIONS & CULINARY'],
        'Katalog lengkap tempat ikonik di Aceh—mulai dari wisata sejarah, wisata alam, hingga kuliner terpopuler.': [
            'Katalog lengkap teumpat ikon di Acèh—mulai dari wisata seujarah, wisata alam, sampoe peunajôh paléng meuceuhu.',
            'A complete catalog of iconic places in Aceh—from historical and natural attractions to the most popular local dishes.'
        ],
        'SEJARAH PROVINSI': ['SEUJARAH PRÔVINSI', 'PROVINCE HISTORY'],
        'Kilas balik alur perjalanan sejarah provinsi Aceh dari era Kesultanan hingga masa modern.': [
            'Calitra masa u likôt perjalanan seujarah prôvinsi Acèh dari masa Keusultanan sampoe masa modèrèn.',
            'A look back at the historical journey of Aceh Province from the Sultanate era to modern times.'
        ],
        'RESEP KHAS ACEH': ['RESÈP KHAS ACÈH', 'AUTHENTIC ACEH RECIPES'],
        'Daftar resep autentik masakan Aceh beserta bahan dan langkah pembuatan untuk dicoba di rumah.': [
            'Dafta resèp asli peunajôh Acèh meusajan bahan ngon cara peugöt keu geucuba di rumoh.',
            'A list of authentic Acehnese recipes complete with ingredients and cooking steps to try at home.'
        ],

        /* ===== INDEX.HTML - PERATURAN SYARIAT ===== */
        'Pedoman & Ketentuan': ['Peutunyok & Keuteuntuan', 'Guidelines & Provisions'],
        'Peraturan Syariat Islam': ['Atôran Syariat Islam', 'Islamic Sharia Regulations'],
        'Panduan dan ketentuan pelaksanaan Syariat Islam di Provinsi Aceh sesuai dengan Qanun yang berlaku untuk menjaga ketertiban dan norma keagamaan.': [
            'Peutunyok ngon keuteuntuan pelaksanaan Syariat Islam di Prôvinsi Acèh sesuai Qanun nyang berlaku keu geujaga keuteurtiban ngon aturan agama.',
            'Guidelines and provisions for implementing Islamic Sharia in Aceh Province in accordance with applicable Qanun to uphold public order and religious norms.'
        ],
        'Busana Islami': ['Pakéyan Islami', 'Islamic Dress'],
        'Wajib mengenakan pakaian yang menutup aurat dan sopan bagi seluruh masyarakat di ruang publik.': [
            'Wajéb meupaké bajèe nyang tôp aurat ngon sopan keu mandum ureueng di teumpat umum.',
            'Modest clothing that covers the aurat is required for everyone in public spaces.'
        ],
        'Penghentian Saat Azan': ['Piyôh Watèe Azan', 'Pause During Adhan'],
        'Aktivitas perdagangan dan pelayanan publik diimbau berhenti sejenak saat waktu shalat tiba.': [
            'Buet meuniaga ngon layanan publik geuhimbau piyôh siat watèe seumayang teuka.',
            'Commercial activities and public services are encouraged to pause briefly during prayer times.'
        ],
        'Larangan Khamr & Judi (Maisir)': ['Larangan Khamr & Judi (Maisir)', 'Ban on Alcohol & Gambling (Maisir)'],
        'Dilarang keras memproduksi, mendistribusikan, memperjualbelikan, serta mengonsumsi minuman keras maupun terlibat dalam segala jenis perjudian.': [
            'Geularang kreueh peugöt, bagoe, publoe, ngon jép ie mabôk atawa ikôt lam mandum macôm perjudian.',
            'Producing, distributing, selling, or consuming alcoholic beverages and participating in any form of gambling are strictly prohibited.'
        ],
        'Pergaulan & Ikhtilat': ['Peugaoan & Ikhtilat', 'Social Interaction & Ikhtilat'],
        'Menjaga batasan pergaulan antara pria dan wanita yang bukan mahram untuk mencegah perbuatan yang melanggar norma agama di tempat umum.': [
            'Geujaga batas peugaoan antara agam ngon inong nyang kon mahram keu geucegah buet nyang langga aturan agama di teumpat umum.',
            'Maintaining appropriate boundaries between non-mahram men and women to prevent actions violating religious norms in public places.'
        ],
        'Lembaga Penegak Khusus': ['Lembaga Peunegak Khusus', 'Special Enforcement Bodies'],
        'Lembaga pengawas yang bertugas melakukan pengawasan dan penertiban.': [
            'Lembaga peungawas nyang bertugas geupeungawas ngon geupeuteurtib.',
            'The supervisory body tasked with monitoring and enforcing order.'
        ],
        'Lembaga pertimbangan fatwa terkait penerapan hukum Islam.': [
            'Lembaga peutimbangan fatwa meukait penerapan hukôm Islam.',
            'The advisory council responsible for issuing fatwas regarding the implementation of Islamic law.'
        ],

        /* ===== KULINER_ACEH.HTML ===== */
        'Wisata & Kuliner Aceh': ['Wisata & Peunajôh Acèh', 'Aceh Tourism & Culinary'],
        'Jelajahi tempat ikonik dan cicipi makanan serta minuman khas Aceh. Pilih bagian yang ingin kamu lihat.': [
            'Jelajahi teumpat ikon ngon rasa peunajôh seurta ie jép khas Acèh. Piléh bagian nyang neu keuneuk kalön.',
            'Explore iconic spots and taste signature Acehnese foods and drinks. Choose the section you want to view.'
        ],
        'Destinasi Wisata': ['Teumpat Wisata', 'Tourist Destinations'],
        'Kuliner Khas': ['Peunajôh Khas', 'Signature Dishes'],
        'Minuman': ['Ie Jép', 'Drinks'],
        'Sejarah, alam, dan pantai yang bisa kamu kunjungi di Aceh.': [
            'Seujarah, alam, ngon panté nyang jeuet neu jak u Acèh.',
            'Historical sites, nature, and beaches you can visit in Aceh.'
        ],
        'Sejarah & Religi': ['Seujarah & Agama', 'History & Religion'],
        'Masjid kebanggaan Aceh dengan kubah hitam dan halaman luas, dibangun pada masa Sultan Iskandar Muda.': [
            'Meuseujid kebanggaan Acèh ngon kubah itam seurta halaman luah, geupudong bak masa Sultan Iskandar Muda.',
            'Aceh’s iconic mosque featuring black domes and a wide courtyard, originally built during the reign of Sultan Iskandar Muda.'
        ],
        'Lihat lokasi di Maps': ['Kalön lokasi di Maps', 'View location on Maps'],
        'Sejarah & Edukasi': ['Seujarah & Édukasi', 'History & Education'],
        'Mengenang tsunami 2004 sekaligus belajar mitigasi bencana lewat lorong gelap, ruang doa, dan dinding nama korban.': [
            'Meukenang tsunami 2004 sigo meurunoe mitigasi musibah rot lurông seupôt, ruang do\'a, ngon dinding nan korban.',
            'Commemorating the 2004 tsunami while teaching disaster mitigation through a dark corridor, prayer chamber, and wall of victims\' names.'
        ],
        'Kapal pembangkit listrik raksasa yang terseret tsunami ke daratan dan kini menjadi monumen bencana.': [
            'Kapai pembangkit listrik raya nyang teutarék tsunami u darat ngon jinoe jeuet keu monumèn musibah.',
            'A massive power-plant ship carried inland by the tsunami, now preserved as a disaster monument.'
        ],
        'Bahari': ['Laôt', 'Marine'],
        'Pulau Weh dan Sabang': ['Pulau Weh ngon Sabang', 'Weh Island and Sabang'],
        'Pulau di ujung barat Indonesia dengan snorkeling dan diving yang jernih, serta Tugu Nol Kilometer.': [
            'Pulau di ujông barat Indônèsia ngon snorkeling seurta diving nyang jernih, dan Tugu Nol Kilometer.',
            'An island at the western tip of Indonesia offering crystal-clear snorkeling and diving, plus the Zero Kilometer Monument.'
        ],
        'Alam': ['Alam', 'Nature'],
        'Danau pegunungan berudara sejuk di dataran tinggi Gayo, cocok untuk bersantai dan naik perahu.': [
            'Danau gunong meuhawa sijuek di dataran tinggi Gayo, cocok keu piyôh ngon ék prahu.',
            'A cool highland lake in the Gayo mountains, perfect for relaxing and taking a boat ride.'
        ],
        'Pantai': ['Panté', 'Beach'],
        'Pantai Lampuuk': ['Panté Lampuuk', 'Lampuuk Beach'],
        'Pantai berpasir putih dengan ombak untuk berselancar, ramai saat sore untuk melihat matahari terbenam.': [
            'Panté meupasir putéh ngon geulumbang keu berselancar, ramè watèe seupôt keu kalön mata uroe lôp.',
            'A white-sand beach with surfing waves, popular in the late afternoon for watching the sunset.'
        ],
        'Kuliner Khas Aceh': ['Peunajôh Khas Acèh', 'Signature Acehnese Cuisine'],
        'Makanan khas Aceh yang wajib dicoba. Klik tombol lokasi untuk membuka Google Maps.': [
            'Peunajôh khas Acèh nyang wajéb geucuba. Klik tombôi lokasi keu buka Google Maps.',
            'Must-try Acehnese dishes. Click the location button to open Google Maps.'
        ],
        'Makanan Utama': ['Peunajôh Utama', 'Main Dish'],
        'Mie kuning tebal berbumbu rempah kuat, tersedia goreng, tumis, atau kuah dengan daging sapi, kambing, atau seafood.': [
            'Mie kunèng teubai meubumbu rempah kreueh, na gorèng, tumèh, atawa kuah ngon sie leumo, kamèng, atawa eungkôt laôt.',
            'Thick yellow noodles cooked in rich aromatic spices, served fried, stir-fried, or in broth with beef, goat, or seafood.'
        ],
        'Gulai daging sapi atau kambing berkuah santan kental dengan rempah khas Aceh, dimasak dalam belanga besar.': [
            'Gulee sie leumo atawa kamèng meukuah santan teubai ngon rempah khas Acèh, geutaguen lam beulangong raya.',
            'Rich beef or goat curry simmered in thick coconut milk with traditional Acehnese spices, cooked in a large iron cauldron.'
        ],
        'Ayam goreng berbumbu rempah dengan taburan daun pandan, daun kari, dan cabai hijau yang harum dan renyah.': [
            'Manok gorèng meubumbu rempah ngon taburan ôn pandan, ôn temurui, ngon campli ijô nyang harôm dan rangup.',
            'Spiced fried chicken topped with crispy, fragrant pandan leaves, curry leaves, and sliced green chilies.'
        ],
        'Daging yang direbus dengan cuka dan bumbu, awet disimpan dan biasa disantap saat hari besar.': [
            'Sie nyang geureubôh ngon cuka dan bumbu, awèt geusimpan ngon biasa geupajôh watèe uroe raya.',
            'Slow-simmered spiced meat preserved with vinegar, long-lasting and traditionally served on festive days.'
        ],
        'Sate sapi atau kambing dengan kuah kacang kental dan pedas, berasal dari Matang, Bireuen.': [
            'Sate leumo atawa kamèng ngon kuah kacang teubai dan peudeueh, asai dari Matang, Bireuen.',
            'Beef or goat skewers served with thick, spicy peanut sauce, originating from Matang, Bireuen.'
        ],
        'Minuman Khas Aceh': ['Ie Jép Khas Acèh', 'Signature Acehnese Drinks'],
        'Kopi dan minuman tradisional untuk menemani perjalananmu. Klik tombol lokasi untuk membuka Google Maps.': [
            'Kupi ngon ie jép tradisional keu teman perjalanan droeneuh. Klik tombôi lokasi keu buka Google Maps.',
            'Coffee and traditional drinks to accompany your journey. Click the location button to open Google Maps.'
        ],
        'Kopi arabika dataran tinggi Gayo dengan rasa seimbang dan aroma kuat.': [
            'Kupi arabika dataran tinggi Gayo ngon rasa seimbang dan harôm kreueh.',
            'Highland Gayo Arabica coffee known for its balanced flavor and bold aroma.'
        ],
        'Kopi unik yang disajikan dalam gelas terbalik di atas piring kecil, diminum dengan cara khusus.': [
            'Kupi unik nyang geuhidang lam gelah teubalék di ateueh piring cut, geujép ngon cara khusus.',
            'A unique coffee served in an upside-down glass on a small saucer, sipped in a distinctive way.'
        ],
        'Minuman tradisional Aceh berbahan telur ayam yang menghangatkan badan.': [
            'Ie jép tradisional Acèh dari boh manok nyang peuhangat tubôh.',
            'A traditional Acehnese drink made with egg that warms the body.'
        ],
        'Kopi susu khas Aceh yang creamy dan manis pas, favorit di warung kopi.': [
            'Kupi susu khas Acèh nyang lembut dan mamèh pas, paléng galak di keudè kupi.',
            'Creamy, perfectly sweet Acehnese milk coffee, a local coffee-shop favorite.'
        ],

        /* ===== RESEP.HTML (STATIC + DYNAMIC) ===== */
        'Rindu masakan Aceh setelah pulang? Pilih hidangan, atur jumlah porsi, dan takaran bahan akan menyesuaikan.': [
            'Rindu peunajôh Acèh lheueh gisa? Piléh hidangan, atôr jumlah porsi, ngon ukuran bahan akan meusesuaikan.',
            'Missing Acehnese food after your trip? Pick a dish, adjust the servings, and ingredient amounts will scale automatically.'
        ],
        'Pilih resep': ['Piléh resèp', 'Choose a recipe'],
        'Jumlah porsi': ['Jumlah porsi', 'Servings'],
        'Kurangi porsi': ['Kureueng porsi', 'Decrease servings'],
        'Tambah porsi': ['Tamah porsi', 'Increase servings'],
        'Kembali ke resep asli': ['Gisa u resèp asli', 'Reset to original recipe'],
        'Bahan': ['Bahan', 'Ingredients'],
        'Takaran sudah dihitung ulang, tapi cicipi dulu sebelum menambah garam dan cabai. Waktu memasak tidak ikut dikali.': [
            'Ukuran ka geuhitông ulang, tapi cuba dilee sigohlom tamah sira ngon campli. Watèe taguen han ikôt geukali.',
            'Quantities have been recalculated, but taste as you go before adding salt and chili. Cooking time does not scale.'
        ],
        'Cara membuat': ['Cara peugöt', 'Instructions'],
        'Mudah': ['Mudah', 'Easy'],
        'Sedang': ['Sedang', 'Medium'],
        'secukupnya': ['seucukup jih', 'to taste'],
        'Tips:': ['Petunyok:', 'Tips:'],
        'Bahan utama': ['Bahan utama', 'Main ingredients'],
        'Bumbu halus': ['Bumbu halôh', 'Spice paste'],
        'Rempah utuh': ['Rempah utôh', 'Whole spices'],
        'Ayam': ['Manok', 'Chicken'],
        'Taburan': ['Taburan', 'Crispy toppings'],
        'Itik dan kuah': ['Iték ngon kuah', 'Duck and broth'],
        'Penyajian': ['Hidangan', 'Serving'],

        /* Resep 1: Mie Aceh Goreng */
        'Mie Aceh Goreng': ['Mie Acèh Gorèng', 'Fried Mie Aceh'],
        'Mie kuning tebal berbumbu rempah kuat, pedas, dan gurih. Isinya bisa udang, daging sapi, atau cumi.': [
            'Mie kunèng teubai meubumbu rempah kreueh, peudeueh, ngon gurih. Isinya jeuet udeung, sie leumo, atawa cumi.',
            'Thick yellow noodles tossed in bold, spicy, savory spices. Can be made with shrimp, beef, or squid.'
        ],
        'mi kuning tebal, rebus setengah matang': ['mie kunèng teubai, reubôh siteungoh masak', 'thick yellow noodles, parboiled'],
        'udang atau daging sapi iris tipis': ['udeung atawa sie leumo iréh tipéh', 'shrimp or thinly sliced beef'],
        'tomat, potong': ['tomat, potông', 'tomatoes, chopped'],
        'tauge': ['tauge', 'bean sprouts'],
        'daun bawang': ['ôn bawang', 'scallions'],
        'kecap manis': ['kécap mamèh', 'sweet soy sauce'],
        'minyak goreng': ['minyeuk gorèng', 'cooking oil'],
        'garam': ['sira', 'salt'],
        'bawang merah': ['bawang mirah', 'shallots'],
        'bawang putih': ['bawang putéh', 'garlic'],
        'cabai merah keriting': ['campli mirah keriting', 'curly red chilies'],
        'kemiri': ['kemiri', 'candlenuts'],
        'ketumbar sangrai': ['ketumbar sangrai', 'toasted coriander seeds'],
        'jintan': ['jintan', 'cumin'],
        'kapulaga': ['kapulaga', 'cardamom pods'],
        'bubuk kari': ['bubôk kari', 'curry powder'],
        'Tumis bumbu halus dengan minyak sampai harum dan matang, sekitar 5 menit.': [
            'Tumèh bumbu halôh ngon minyeuk sampoe harôm dan masak, kira-kira 5 menit.',
            'Sauté the spice paste in oil until fragrant and cooked through, about 5 minutes.'
        ],
        'Masukkan udang atau daging, masak sampai berubah warna.': [
            'Pasoe udeung atawa sie, taguen sampoe meugantoe wareuna.',
            'Add the shrimp or beef and cook until it changes color.'
        ],
        'Tambahkan tomat dan kecap manis, aduk rata.': [
            'Tamah tomat ngon kécap mamèh, aduk rata.',
            'Add the tomatoes and sweet soy sauce, stirring well.'
        ],
        'Masukkan mi dan tauge, aduk dengan api besar selama 3 menit.': [
            'Pasoe mie ngon tauge, aduk ngon apui raya selama 3 menit.',
            'Add the noodles and bean sprouts, stir-frying over high heat for 3 minutes.'
        ],
        'Tambahkan daun bawang dan garam. Sajikan dengan emping, acar, dan jeruk nipis.': [
            'Tamah ôn bawang ngon sira. Hidang ngon emping, acar, dan kruet nipéh.',
            'Add scallions and salt. Serve with melinjo crackers, pickles, and lime.'
        ],
        'Tidak ada mi tebal? Spageti rebus atau mi telur lebar bisa dipakai.': [
            'Hana mie teubai? Spageti reubôh atawa mie boh manok luah jeuet geupaké.',
            'No thick noodles? Boiled spaghetti or wide egg noodles work as substitutes.'
        ],

        /* Resep 2: Kuah Beulangong */
        'Gulai daging berkuah santan kental dengan nangka muda, biasa disajikan saat kenduri. Cocok dengan nasi hangat.': [
            'Gulee sie meukuah santan teubai ngon boh panah muda, biasa geuhidang watèe kenduri. Cocok ngon bu suum.',
            'Rich meat curry in thick coconut milk with young jackfruit, traditionally served at communal feasts. Best with warm rice.'
        ],
        'daging kambing atau sapi, potong': ['sie kamèng atawa leumo, potông', 'goat or beef meat, cubed'],
        'nangka muda, potong': ['boh panah muda, potông', 'young jackfruit, chopped'],
        'santan kental': ['santan teubai', 'thick coconut milk'],
        'air': ['ie', 'water'],
        'serai, memarkan': ['seureu, geprek', 'lemongrass stalks, bruised'],
        'daun kari': ['ôn temurui (daun kari)', 'curry leaves'],
        'daun jeruk': ['ôn kruet', 'kaffir lime leaves'],
        'asam sunti (atau belimbing wuluh)': ['asam sunti (atawa boh limèng)', 'asam sunti (or bilimbi)'],
        'kunyit': ['kunyèt', 'turmeric'],
        'jahe': ['jaih', 'ginger'],
        'ketumbar': ['ketumbar', 'coriander seeds'],
        'lada': ['lada', 'black pepper'],
        'kayu manis': ['kulét manèh', 'cinnamon stick'],
        'cengkeh': ['cengkèh', 'cloves'],
        'Rebus daging dengan air secukupnya 30 menit sampai setengah empuk, buang busanya.': [
            'Reubôh sie ngon ie seucukup jih 30 menit sampoe siteungoh leumbék, buang buih jih.',
            'Boil the meat in enough water for 30 minutes until half-tender, skimming off the foam.'
        ],
        'Tumis bumbu halus bersama rempah utuh, serai, daun kari, dan daun jeruk sampai harum.': [
            'Tumèh bumbu halôh meusajan rempah utôh, seureu, ôn temurui, dan ôn kruet sampoe harôm.',
            'Sauté the spice paste with whole spices, lemongrass, curry leaves, and kaffir lime leaves until fragrant.'
        ],
        'Masukkan tumisan ke rebusan daging bersama nangka muda dan asam sunti.': [
            'Pasoe tumèhan u reubôhan sie meusajan boh panah muda ngon asam sunti.',
            'Add the sautéed spices into the pot of meat along with young jackfruit and asam sunti.'
        ],
        'Tuang santan sedikit demi sedikit sambil diaduk supaya tidak pecah.': [
            'Tuang santan bacut-bacut sambil geuaduk mangat han pecah.',
            'Pour in the coconut milk gradually while stirring so it does not curdle.'
        ],
        'Masak dengan api kecil sekitar 45 menit sampai daging empuk dan kuah mengental.': [
            'Taguen ngon apui cut kira-kira 45 menit sampoe sie leumbék dan kuah meuteubai.',
            'Simmer over low heat for about 45 minutes until the meat is tender and the gravy thickens.'
        ],
        'Pakai panci presto untuk merebus daging, waktunya jadi sekitar 20 menit.': [
            'Paké panci presto keu reubôh sie, watèe jih jeuet kira-kira 20 menit.',
            'Use a pressure cooker to tenderize the meat faster, cutting the time to about 20 minutes.'
        ],

        /* Resep 3: Ayam Pramugari */
        'Ayam goreng yang ditumpuki daun kari, daun pandan, dan cabai hijau goreng yang renyah. Di beberapa tempat dikenal sebagai ayam tangkap.': [
            'Manok gorèng nyang geutampôk ôn temurui, ôn pandan, ngon campli ijô gorèng rangup. Di padum teumpat geuturi manok tangkap.',
            'Fried chicken piled high with crispy fried curry leaves, pandan leaves, and green chilies. Also known in some places as ayam tangkap.'
        ],
        'ayam, potong 8 bagian': ['manok, potông 8 bagian', 'chicken, cut into 8 pieces'],
        'bawang putih, haluskan': ['bawang putéh, peuhalôh', 'garlic, mashed'],
        'kunyit, haluskan': ['kunyèt, peuhalôh', 'turmeric, mashed'],
        'minyak untuk menggoreng': ['minyeuk keu gorèng', 'oil for frying'],
        'daun kari, buang tangkai': ['ôn temurui, buang tangkai', 'curry leaves, stems removed'],
        'daun pandan, iris halus': ['ôn pandan, iréh halôh', 'pandan leaves, finely sliced'],
        'serai, iris tipis': ['seureu, iréh tipéh', 'lemongrass, thinly sliced'],
        'cabai hijau, iris serong': ['campli ijô, iréh séréng', 'green chilies, sliced diagonally'],
        'bawang merah, iris tipis': ['bawang mirah, iréh tipéh', 'shallots, thinly sliced'],
        'Lumuri ayam dengan bumbu halus, garam, dan lada. Diamkan 30 menit.': [
            'Balôt manok ngon bumbu halôh, sira, dan lada. Peudiam 30 menit.',
            'Coat the chicken with the ground paste, salt, and pepper. Let marinate for 30 minutes.'
        ],
        'Goreng ayam sampai matang keemasan, angkat dan tiriskan.': [
            'Gorèng manok sampoe masak keuemas-emasan, angkat dan tiréh.',
            'Fry the chicken until golden and cooked through, then remove and drain.'
        ],
        'Di minyak yang sama, goreng bawang merah, serai, dan cabai hijau, lalu daun kari dan pandan sampai kering renyah.': [
            'Lam minyeuk nyang saban, gorèng bawang mirah, seureu, dan campli ijô, lheueh nyan ôn temurui dan pandan sampoe kréng rangup.',
            'In the same oil, fry the shallots, lemongrass, and green chilies, followed by the curry and pandan leaves until crisp.'
        ],
        'Tumpuk taburan di atas ayam dan sajikan selagi panas.': [
            'Tampôk taburan di ateueh manok dan hidang watèe suum.',
            'Pile the crispy toppings over the chicken and serve hot.'
        ],
        'Di Aceh dipakai daun temurui. Kalau sulit dicari, daun kari dan pandan sudah cukup dekat aromanya.': [
            'Di Acèh geupaké ôn temurui. Meunyo susah geumita, ôn kari ngon pandan ka röt harôm jih.',
            'Aceh uses temurui leaves. If hard to find, curry leaves and pandan come close in aroma.'
        ],

        /* Resep 4: Sie Reuboh */
        'Daging yang direbus dengan cuka dan bumbu. Awet disimpan dan rasanya makin meresap setelah didiamkan semalam.': [
            'Sie nyang geureubôh ngon cuka dan bumbu. Awèt geusimpan ngon rasa jih makin meureusap lheueh geupeudiam simalam.',
            'Meat simmered with vinegar and spices. It keeps well and tastes even richer after resting overnight.'
        ],
        'daging sapi berlemak sedikit, potong kotak': ['sie leumo meuleumak bacut, potông kotak', 'slightly fatty beef, cubed'],
        'cuka (cuka aren jika ada)': ['cuka (cuka jôk meunyo na)', 'vinegar (palm vinegar if available)'],
        'bawang merah, iris': ['bawang mirah, iréh', 'shallots, sliced'],
        'bawang putih, iris': ['bawang putéh, iréh', 'garlic, sliced'],
        'cabai merah, iris kasar': ['campli mirah, iréh kasar', 'red chilies, roughly sliced'],
        'jahe, geprek': ['jaih, geprek', 'ginger, bruised'],
        'kunyit, memarkan': ['kunyèt, geprek', 'turmeric, bruised'],
        'lada butir': ['lada boh', 'whole peppercorns'],
        'Masukkan semua bahan ke panci bersama air.': [
            'Pasoe mandum bahan u panci meusajan ie.',
            'Combine all ingredients with water in a pot.'
        ],
        'Didihkan, lalu kecilkan api.': [
            'Peusu-um sampoe meugruep, lheueh nyan peu-cut apui.',
            'Bring to a boil, then lower the heat.'
        ],
        'Rebus sekitar 60 menit sambil sesekali diaduk sampai daging empuk dan air menyusut.': [
            'Reubôh kira-kira 60 menit sambil geuaduk siat-siat sampoe sie leumbék dan ie meusurut.',
            'Simmer for about 60 minutes, stirring occasionally, until the meat is tender and the liquid reduces.'
        ],
        'Koreksi rasa. Sajikan dengan nasi putih.': [
            'Cuba rasa. Hidang ngon bu putéh.',
            'Adjust seasoning to taste. Serve with steamed white rice.'
        ],
        'Panaskan kembali sebelum disantap kalau disimpan semalam.': [
            'Peusu-um keulayi sigohlom geupajôh meunyo geusimpan simalam.',
            'Reheat before serving if stored overnight.'
        ],

        /* Resep 5: Bu Sie Itek */
        'Nasi putih hangat dengan sie itek, masakan itik berkuah rempah yang tidak berbau amis dan jadi andalan warung makan Aceh.': [
            'Bu putéh suum ngon sie iték, peunajôh iték meukuah rempah nyang hana bau amèh dan jeuet keu andalan keudè bu Acèh.',
            'Warm white rice served with sie itek, a spiced duck curry with no gamey smell that is a staple of Acehnese eateries.'
        ],
        'daging itik, potong sedang': ['sie iték, potông sedang', 'duck meat, cut into medium pieces'],
        'jeruk nipis, untuk melumuri itik': ['kruet nipéh, keu balôt iték', 'lime, for rubbing the duck'],
        'asam sunti (atau 3 belimbing wuluh)': ['asam sunti (atawa 3 boh limèng)', 'asam sunti (or 3 bilimbi)'],
        'nasi putih hangat': ['bu putéh suum', 'warm white rice'],
        'Lumuri itik dengan air jeruk nipis dan sedikit garam, diamkan 15 menit, lalu cuci bersih. Ini mengurangi bau amis.': [
            'Balôt iték ngon ie kruet nipéh dan sira bacut, peudiam 15 menit, lheueh nyan rah gléh. Nyoe geupeukureueng bau amèh.',
            'Rub the duck with lime juice and a pinch of salt, rest 15 minutes, then rinse clean to reduce the gamey smell.'
        ],
        'Rebus itik dengan air sampai mendidih sekitar 10 menit, buang air rebusan pertama dan busanya.': [
            'Reubôh iték ngon ie sampoe meugruep kira-kira 10 menit, buang ie reubôhan phôn dan buih jih.',
            'Boil the duck in water for about 10 minutes, then discard the first boiling water and foam.'
        ],
        'Tumis bumbu halus bersama rempah utuh, serai, dan daun kari sampai harum dan matang.': [
            'Tumèh bumbu halôh meusajan rempah utôh, seureu, dan ôn temurui sampoe harôm dan masak.',
            'Sauté the spice paste with whole spices, lemongrass, and curry leaves until fragrant and cooked.'
        ],
        'Masukkan itik, aduk sampai bumbu merata, lalu tuang air dan asam sunti. Masak dengan api kecil sampai itik hampir empuk.': [
            'Pasoe iték, aduk sampoe bumbu rata, lheueh nyan tuang ie ngon asam sunti. Taguen ngon apui cut sampoe iték karap leumbék.',
            'Add the duck, stir to coat, then pour in water and asam sunti. Simmer on low heat until nearly tender.'
        ],
        'Tuang santan sedikit demi sedikit sambil diaduk. Masak sampai itik empuk dan kuah mengental, lalu beri garam. Sajikan dengan nasi hangat.': [
            'Tuang santan bacut-bacut sambil geuaduk. Taguen sampoe iték leumbék dan kuah meuteubai, lheueh nyan boh sira. Hidang ngon bu suum.',
            'Pour in coconut milk gradually while stirring. Cook until tender and thick, season with salt, and serve with warm rice.'
        ],
        'Daging itik lebih alot daripada ayam, jadi sabar dengan api kecil. Panci presto bisa memangkas waktu menjadi sekitar 40 menit.': [
            'Sie iték leubèh liat dari manok, jadi saba ngon apui cut. Panci presto jeuet peugisa watèe jeuet kira-kira 40 menit.',
            'Duck is tougher than chicken, so keep the heat low and be patient. A pressure cooker cuts cooking time to about 40 minutes.'
        ],

        /* Resep 6: Keumamah */
        'Gulai ikan kayu, yaitu tongkol yang direbus lalu dikeringkan, dimasak dengan asam sunti, kunyit, dan daun kari. Dulu jadi bekal para pejuang Aceh karena bisa disimpan lama.': [
            'Gulee eungkôt kayèe, nakeuh surè nyang geureubôh lheueh nyan geupukréng, geutaguen ngon asam sunti, kunyèt, dan ôn temurui. Jinoe sigohlom jeuet keu beukal peujuang Acèh sebab awèt geusimpan.',
            'A curry made from boiled, dried skipjack tuna cooked with asam sunti, turmeric, and curry leaves. It once served as rations for Acehnese fighters because it keeps for a long time.'
        ],
        'ikan kayu (atau tongkol/cakalang asap), iris tipis': ['eungkôt kayèe (atawa surè asap), iréh tipéh', 'dried tuna (or smoked skipjack), thinly sliced'],
        'santan encer': ['santan éncèr', 'thin coconut milk'],
        'cabai merah, iris serong': ['campli mirah, iréh séréng', 'red chilies, sliced diagonally'],
        'Rendam irisan ikan kayu dengan air panas selama 10 menit supaya lunak, tiriskan dan peras.': [
            'Reundam iréhan eungkôt kayèe ngon ie suum selama 10 menit mangat leumbék, tiréh dan peurah.',
            'Soak the sliced dried tuna in hot water for 10 minutes to soften, then drain and squeeze dry.'
        ],
        'Tumis bumbu halus bersama serai dan daun kari sampai harum.': [
            'Tumèh bumbu halôh meusajan seureu dan ôn temurui sampoe harôm.',
            'Sauté the spice paste with lemongrass and curry leaves until fragrant.'
        ],
        'Masukkan ikan kayu, aduk rata dengan bumbu.': [
            'Pasoe eungkôt kayèe, aduk rata ngon bumbu.',
            'Add the dried tuna and toss well with the spices.'
        ],
        'Tuang air, santan, dan asam sunti. Masak dengan api sedang sambil sesekali diaduk.': [
            'Tuang ie, santan, ngon asam sunti. Taguen ngon apui sedang sambil geuaduk siat-siat.',
            'Pour in water, coconut milk, and asam sunti. Cook over medium heat, stirring occasionally.'
        ],
        'Tambahkan cabai dan tomat, masak sampai kuah menyusut dan bumbu meresap, sekitar 15 menit. Koreksi rasa.': [
            'Tamah campli ngon tomat, taguen sampoe kuah meusurut dan bumbu meureusap, kira-kira 15 menit. Cuba rasa.',
            'Add chilies and tomato, simmering for about 15 minutes until the sauce reduces and flavors absorb. Adjust seasoning.'
        ],
        'Ikan kayu mudah dibeli di Banda Aceh, tapi di luar Aceh bisa diganti tongkol atau cakalang asap. Tambah cabai rawit kalau suka lebih pedas.': [
            'Eungkôt kayèe mudah geubloe di Banda Acèh, tapi di lua Acèh jeuet geugantoe ngon surè asap. Tamah campli cut meunyo galak leubèh peudeueh.',
            'Dried tuna is easy to buy in Banda Aceh; elsewhere, substitute smoked tuna or skipjack. Add bird\'s eye chili if you prefer it spicier.'
        ],

        /* ===== SEJARAH-ACEH.HTML ===== */
        'Sejarah Aceh dari Masa ke Masa': ['Seujarah Acèh dari Masa u Masa', 'The History of Aceh Through the Ages'],
        'Dari kerajaan Islam pertama di Nusantara, kejayaan Kesultanan Aceh Darussalam, perlawanan panjang melawan penjajah, sampai Aceh yang bangkit setelah tsunami.': [
            'Dari keurajeuen Islam phôn di Nusantara, keujayaan Keusultanan Acèh Darussalam, peulawanan panyang lawan peunjajah, sampoe Acèh nyang beudoh lheueh tsunami.',
            'From the first Islamic kingdom in the archipelago and the golden age of the Aceh Sultanate, through long resistance against colonizers, to Aceh rising again after the tsunami.'
        ],
        'tahun jejak sejarah': ['thôn jejak seujarah', 'years of history'],
        'babak besar': ['babak rayek', 'major eras'],
        'peristiwa penting': ['peristiwa peunténg', 'key events'],
        'Baca selengkapnya': ['Beuet leubèh lengkap', 'Read more'],

        /* Babak 1 */
        'Kerajaan Awal & Masuknya Islam': ['Keurajeuen Awai & Tamong Islam', 'Early Kingdoms & the Arrival of Islam'],
        'Abad ke-9 hingga ke-15': ['Abad keu-9 sampoe keu-15', '9th to 15th century'],
        '± 840 M': ['± 840 M', 'c. 840 CE'],
        'Kerajaan Peureulak': ['Keurajeuen Peureulak', 'Kingdom of Peureulak'],
        'Peureulak di pesisir timur Aceh dikenal sebagai salah satu kerajaan Islam tertua di Nusantara. Pelabuhannya ramai disinggahi pedagang dari Arab, Persia, dan India.': [
            'Peureulak di pasisi timu Acèh geuturi seubagoë saboh keurajeuen Islam tuha di Nusantara. Peulabuhan jih ramè geusinggah saudagar dari Arab, Pèrsia, ngon India.',
            'Peureulak on Aceh’s east coast is known as one of the oldest Islamic kingdoms in the archipelago. Its port bustled with traders from Arabia, Persia, and India.'
        ],
        'Letak Aceh di ujung barat Sumatra, pintu masuk Selat Malaka, membuat wilayah ini lebih dulu bersentuhan dengan pedagang dan ulama dari luar. Karena itu Aceh dijuluki Serambi Mekkah.': [
            'Teumpat Acèh di ujông barat Sumatra, pintô tamong Seulat Malaka, peugöt daerah nyoe leubèh dilèe meurumpok ngon saudagar dan ulama dari lua. Sebab nyan Acèh geubri nan Seuramoe Mekkah.',
            'Aceh’s location at the western tip of Sumatra, the gateway to the Strait of Malacca, put it in early contact with foreign merchants and scholars—earning it the nickname Veranda of Mecca.'
        ],
        '± 1267 M': ['± 1267 M', 'c. 1267 CE'],
        'Kerajaan Samudra Pasai': ['Keurajeuen Samudra Pasai', 'Sultanate of Samudra Pasai'],
        'Samudra Pasai di pesisir utara Aceh menjadi pusat perdagangan dan penyebaran agama Islam. Raja pertamanya, Sultan Malik al-Saleh, dimakamkan di Aceh Utara.': [
            'Samudra Pasai di pasisi utara Acèh jeuet keu pusat meuniaga dan peunyebaran agama Islam. Raja phôn jih, Sultan Malik al-Saleh, geumeukubur di Acèh Utara.',
            'Samudra Pasai on Aceh’s northern coast became a center of trade and the spread of Islam. Its first ruler, Sultan Malik al-Saleh, is buried in North Aceh.'
        ],
        'Pasai mencetak mata uang emas (dirham) sendiri dan menjadi pusat belajar agama. Pengaruhnya menjalar ke berbagai kerajaan Islam lain di Nusantara.': [
            'Pasai geucétak pèng meuh (dirham) keudroe dan jeuet keu pusat meurunoe agama. Pengaruh jih meujalar u keurajeuen Islam laén di Nusantara.',
            'Pasai minted its own gold coins (dirham) and became a hub of Islamic scholarship, influencing Islamic kingdoms across the archipelago.'
        ],

        /* Babak 2 */
        'Kesultanan Aceh Darussalam': ['Keusultanan Acèh Darussalam', 'Sultanate of Aceh Darussalam'],
        'Abad ke-16 hingga ke-19': ['Abad keu-16 sampoe keu-19', '16th to 19th century'],
        '± 1496 M': ['± 1496 M', 'c. 1496 CE'],
        'Sultan Ali Mughayat Syah mendirikan Kesultanan': ['Sultan Ali Mughayat Syah geupudong Keusultanan', 'Sultan Ali Mughayat Syah Founds the Sultanate'],
        'Kerajaan-kerajaan kecil di Aceh dipersatukan di bawah Kesultanan Aceh Darussalam dengan pusat pemerintahan di Bandar Aceh Darussalam, kini Banda Aceh.': [
            'Keurajeuen-keurajeuen cut di Acèh geupeusatu di miyeup Keusultanan Acèh Darussalam ngon pusat pamaréntahan di Bandar Acèh Darussalam, jinoe Banda Acèh.',
            'Smaller kingdoms in Aceh were united under the Sultanate of Aceh Darussalam, with its capital at Bandar Aceh Darussalam, now Banda Aceh.'
        ],
        'Setelah Portugis menguasai Malaka pada 1511, pedagang Muslim banyak berpindah ke Aceh, sehingga pelabuhan Aceh makin ramai dan kuat.': [
            'Lheueh Portugis kuasai Malaka bak 1511, saudagar Muslim le geupindah u Acèh, sahingga peulabuhan Acèh makin ramè dan teuga.',
            'After the Portuguese captured Malacca in 1511, many Muslim merchants shifted to Aceh, making its ports even busier and stronger.'
        ],
        'Masa Keemasan Sultan Iskandar Muda': ['Masa Keujayaan Sultan Iskandar Muda', 'Golden Age of Sultan Iskandar Muda'],
        'Kesultanan Aceh mencapai puncak kekuasaan. Wilayahnya meluas di Sumatra dan Semenanjung Malaya, armada lautnya disegani, dan Aceh menjadi pusat perdagangan serta ilmu Islam.': [
            'Keusultanan Acèh sampoe puncak keukuasaan. Wilayah jih meuluah di Sumatra dan Seumenanjung Malaya, armada laôt jih geuseugani, dan Acèh jeuet keu pusat meuniaga seurta éleumèe Islam.',
            'The Sultanate reached the height of its power, expanding across Sumatra and the Malay Peninsula with a formidable navy and flourishing trade and Islamic scholarship.'
        ],
        'Masjid Raya Baiturrahman dikenal berasal dari masa ini. Ulama besar seperti Hamzah Fansuri, Syamsuddin as-Sumatrani, dan Nuruddin ar-Raniri berkarya pada masa kejayaan Aceh.': [
            'Meuseujid Raya Baiturrahman geuturi asai dari masa nyoe. Ulama rayek lagèe Hamzah Fansuri, Syamsuddin as-Sumatrani, ngon Nuruddin ar-Raniri meukarya bak masa keujayaan Acèh.',
            'The Baiturrahman Grand Mosque traces its origins to this era, when renowned scholars such as Hamzah Fansuri, Syamsuddin as-Sumatrani, and Nuruddin ar-Raniri flourished.'
        ],
        'Era Para Sultanah': ['Masa Para Sultanah', 'Era of the Sultanahs'],
        'Setelah Iskandar Thani wafat, Kesultanan dipimpin empat sultanah berturut-turut, dimulai dari Sultanah Safiatuddin Syah. Aceh tetap stabil dan ilmu pengetahuan terus berkembang.': [
            'Lheueh Iskandar Thani wafat, Keusultanan geupimpin lé peut droë sultanah meuturôt-turôt, mulai dari Sultanah Safiatuddin Syah. Acèh teutap stabil dan éleumèe teurôs meukembang.',
            'After Iskandar Thani passed away, the Sultanate was ruled successively by four female sultans (sultanahs), beginning with Sultanah Safiatuddin Syah, maintaining stability and scholarship.'
        ],
        'Masa ini jarang ditemui di kerajaan lain pada zamannya. Perempuan memimpin pemerintahan selama hampir enam dekade, dibantu para ulama dan hulubalang.': [
            'Masa nyoe jarang geurumpok di keurajeuen laén bak jameun nyan. Ureueng inong geupimpin pamaréntahan karap nam dekade, geubantu lé para ulama dan hulubalang.',
            'Rare among kingdoms of that era, women led the government for nearly six decades, supported by Islamic scholars and local nobles.'
        ],

        /* Babak 3 */
        'Perang & Penjajahan': ['Prang & Peunjajahan', 'War & Colonization'],
        '1873 hingga 1945': ['1873 sampoe 1945', '1873 to 1945'],
        'Perang Aceh melawan Belanda': ['Prang Acèh lawan Beulanda', 'The Aceh War Against the Dutch'],
        'Pada 26 Maret 1873, Belanda menyatakan perang kepada Kesultanan Aceh. Rakyat Aceh melawan lebih dari tiga dekade, salah satu perang terlama yang dihadapi Belanda di Nusantara.': [
            'Bak 26 Maret 1873, Beulanda geupeugah prang u Keusultanan Acèh. Rakyat Acèh geulawan leubèh dari lhèe dekade, saboh prang paléng trép nyang geurasa lé Beulanda di Nusantara.',
            'On March 26, 1873, the Dutch declared war on the Sultanate of Aceh. The Acehnese resisted for over three decades, one of the longest wars the Dutch faced in the archipelago.'
        ],
        'Penyerangan pertama gagal dan jenderal Belanda tewas di depan Masjid Raya. Belanda lalu membakar masjid itu dan baru membangunnya kembali pada 1881 untuk meredam kemarahan rakyat.': [
            'Seurangan phôn gagal dan jenderal Beulanda maté di keue Meuseujid Raya. Beulanda lheueh nyan geutôt meuseujid nyan dan barô geupeugöt keulayi bak 1881 keu peu-adem amarah rakyat.',
            'The first assault failed and the Dutch general was killed before the Grand Mosque. The Dutch burned the mosque and later rebuilt it in 1881 to appease public anger.'
        ],
        'Pahlawan Perlawanan Aceh': ['Pahlawan Peulawanan Acèh', 'Heroes of Acehnese Resistance'],
        'Perlawanan dipimpin tokoh seperti Teungku Chik di Tiro, Teuku Umar, Cut Nyak Dhien, Cut Meutia, dan Panglima Polem. Perang gerilya berlanjut meski Sultan Muhammad Daud Syah menyerah pada 1903.': [
            'Peulawanan geupimpin lé tokoh lagèe Teungku Chik di Tiro, Teuku Umar, Cut Nyak Dhien, Cut Meutia, ngon Panglima Polem. Prang gerilya teurôs meujalan bah pih Sultan Muhammad Daud Syah meunyerah bak 1903.',
            'Resistance was led by figures such as Teungku Chik di Tiro, Teuku Umar, Cut Nyak Dhien, Cut Meutia, and Panglima Polem. Guerrilla warfare continued even after Sultan Muhammad Daud Syah surrendered in 1903.'
        ],
        'Cut Nyak Dhien terus bergerilya hingga ditangkap pada 1905 lalu diasingkan ke Sumedang. Hingga kini nama-nama mereka diabadikan sebagai pahlawan nasional.': [
            'Cut Nyak Dhien teurôs meugerilya sampoe geudrop bak 1905 lheueh nyan geupisah u Sumedang. Sampoe jinoe nan-nan ureueng nyan geuabadikan seubagoë pahlawan nasional.',
            'Cut Nyak Dhien fought on until she was captured in 1905 and exiled to Sumedang. Today their names are honored as national heroes.'
        ],
        'Pendudukan Jepang': ['Peundudukan Jeupang', 'Japanese Occupation'],
        'Jepang masuk ke Aceh pada 1942 dengan dukungan sebagian ulama dan rakyat yang ingin lepas dari Belanda. Masa pendudukan ternyata penuh kesulitan, dan perlawanan rakyat pecah di beberapa daerah.': [
            'Jeupang tamong u Acèh bak 1942 ngon dukungan sabagian ulama dan rakyat nyang keuneuk leupah dari Beulanda. Masa peundudukan rupa jih pênôh keusulitan, dan peulawanan rakyat pecah di padum daerah.',
            'Japan entered Aceh in 1942 with support from some scholars and residents eager to end Dutch rule. The occupation proved harsh, sparking local uprisings.'
        ],
        'Salah satunya pemberontakan di Bayu dan Pandrah yang dipimpin ulama setempat. Pengalaman ini membentuk semangat rakyat Aceh menyambut kemerdekaan.': [
            'Saboh jih peumberontakan di Bayu ngon Pandrah nyang geupimpin ulama teumpat. Peungalaman nyoe peugöt seumangat rakyat Acèh geusambôt keumerdèkaan.',
            'Among them were uprisings in Bayu and Pandrah led by local scholars, strengthening Aceh’s resolve heading into independence.'
        ],

        /* Babak 4 */
        'Masa Kemerdekaan': ['Masa Keumerdèkaan', 'Independence Era'],
        '1945 hingga 1976': ['1945 sampoe 1976', '1945 to 1976'],
        'Aceh Mendukung Republik': ['Acèh Geudukung Rèpublik', 'Aceh Supports the Republic'],
        'Ulama Aceh mengeluarkan maklumat yang menyerukan rakyat membela kemerdekaan Indonesia. Aceh menjadi daerah yang tidak pernah dikuasai kembali oleh Belanda.': [
            'Ulama Acèh geupeulua maklumat nyang geuhimbau rakyat béla keumerdèkaan Indônèsia. Acèh jeuet keu daerah nyang hantom geukuasai keulayi lé Beulanda.',
            'Acehnese scholars issued a decree calling on the people to defend Indonesian independence. Aceh became a region the Dutch never reoccupied.'
        ],
        'Pada 1948 rakyat Aceh menyumbangkan emas untuk membeli pesawat Dakota RI-001 Seulawah, cikal bakal maskapai penerbangan Indonesia. Karena itu Aceh disebut Daerah Modal.': [
            'Bak 1948 rakyat Acèh geusumbang meuh keu bloe pesawat Dakota RI-001 Seulawah, asai mula maskapai Indônèsia. Sebab nyan Acèh geukheun Daerah Modal.',
            'In 1948 the people of Aceh donated gold to buy the Dakota RI-001 Seulawah aircraft, the forerunner of Indonesia’s national airline—earning Aceh the title Capital Region.'
        ],
        'Darul Islam dan Status Daerah Istimewa': ['Darul Islam ngon Status Daerah Istimèwa', 'Darul Islam & Special Region Status'],
        'Penggabungan Aceh ke Provinsi Sumatra Utara memicu kekecewaan dan pemberontakan yang dipimpin Teungku Daud Beureueh. Konflik mereda setelah Aceh diberi status Daerah Istimewa pada 1959.': [
            'Peunggabungan Acèh u Prôvinsi Sumatra Utara peucah keucewa dan peumberontakan nyang geupimpin Teungku Daud Beureueh. Konflik meureda lheueh Acèh geubri status Daerah Istimèwa bak 1959.',
            'Merging Aceh into North Sumatra triggered unrest and a rebellion led by Teungku Daud Beureueh. The conflict eased after Aceh was granted Special Region status in 1959.'
        ],
        'Status itu memberi keleluasaan di bidang agama, adat, dan pendidikan. Aceh kemudian kembali berstatus provinsi sendiri.': [
            'Status nyan geubri keuluasan lam bidang agama, adat, dan peundidikan. Acèh lheueh nyan gisa meustatus prôvinsi keudroe.',
            'That status granted autonomy in religion, customary law, and education, and Aceh later regained its status as a separate province.'
        ],

        /* Babak 5 */
        'Aceh Modern': ['Acèh Modèrèn', 'Modern Aceh'],
        '1976 hingga sekarang': ['1976 sampoe jinoe', '1976 to present'],
        'Konflik Bersenjata di Aceh': ['Konflik Meuseunjata di Acèh', 'Armed Conflict in Aceh'],
        'Gerakan Aceh Merdeka dideklarasikan pada 1976 dan konflik dengan pemerintah berlangsung puluhan tahun. Masa ini berdampak besar pada kehidupan masyarakat sipil di banyak daerah Aceh.': [
            'Gerakan Acèh Merdèka geudèklarasikan bak 1976 dan konflik ngon pamaréntah meujalan puluhan thôn. Masa nyoe berdampak rayek bak udep masyarakat sipil di le daerah Acèh.',
            'The Free Aceh Movement (GAM) was declared in 1976, beginning decades of conflict with the government that deeply affected civilian life across Aceh.'
        ],
        'Aceh sempat ditetapkan sebagai Daerah Operasi Militer (1989–1998), lalu berada di bawah darurat militer pada 2003. Berbagai upaya damai ditempuh selama masa ini.': [
            'Acèh seumpat geutetapkan seubagoë Daerah Operasi Militer (1989–1998), lheueh nyan di miyeup darurat militer bak 2003. Macôm usaha damè geutempuh selama masa nyoe.',
            'Aceh was designated a Military Operations Zone (1989–1998) and placed under martial law in 2003 while various peace efforts were pursued.'
        ],
        '26 Des 2004': ['26 Dés 2004', 'Dec 26, 2004'],
        'Gempa dan Tsunami Aceh': ['Geumpa ngon Tsunami Acèh', 'Aceh Earthquake and Tsunami'],
        'Gempa berkekuatan lebih dari 9 magnitudo disusul tsunami dahsyat menghantam pesisir Aceh. Lebih dari 160 ribu jiwa di Aceh meninggal dunia atau hilang, dan banyak kawasan pesisir hancur.': [
            'Geumpa teuga leubèh dari 9 magnitudo geuturôt tsunami raya nyang hantam pasisi Acèh. Leubèh dari 160 ribèe jiwa di Acèh meuninggai atawa gadöh, dan le teumpat pasisi hancô.',
            'A magnitude 9+ earthquake followed by a devastating tsunami struck Aceh’s coastline, leaving over 160,000 people dead or missing and destroying coastal communities.'
        ],
        'Dunia bergerak membantu pemulihan. Jejak peristiwa ini bisa dikunjungi di Museum Tsunami, PLTD Apung, dan kapal di atas rumah di Lampulo.': [
            'Dunya meugerak geubantu pemulihan. Jejak peristiwa nyoe jeuet geukunjungi di Museum Tsunami, PLTD Apung, dan kapai di ateueh rumoh di Lampulo.',
            'The world mobilized to aid recovery. Landmarks of the event can be visited at the Tsunami Museum, PLTD Apung, and the boat on a house in Lampulo.'
        ],
        '15 Agu 2005': ['15 Agu 2005', 'Aug 15, 2005'],
        'Perdamaian MoU Helsinki': ['Peudamèan MoU Helsinki', 'Helsinki MoU Peace Agreement'],
        'Pemerintah Indonesia dan GAM menandatangani kesepakatan damai di Helsinki, Finlandia. Tragedi tsunami ikut mendorong kedua pihak kembali ke meja perundingan.': [
            'Pamaréntah Indônèsia ngon GAM geutandatangan seupakat damè di Helsinki, Finlandia. Musibah tsunami ikôt dorong dua pihak gisa u meja peundingan.',
            'The Indonesian government and GAM signed a peace agreement in Helsinki, Finland. The tsunami helped bring both sides back to the negotiating table.'
        ],
        'Kesepakatan ini mengakhiri konflik bersenjata dan membuka jalan bagi pemerintahan yang diatur khusus untuk Aceh.': [
            'Seupakat nyoe peuek konflik meuseunjata dan buka jalan keu pamaréntahan nyang geuatôr khusus keu Acèh.',
            'The agreement ended the armed conflict and paved the way for special self-governance arrangements in Aceh.'
        ],
        '2006 – kini': ['2006 – jinoe', '2006 – present'],
        'Otonomi Khusus dan Aceh Hari Ini': ['Otonomi Khusus ngon Acèh Uroe Nyoe', 'Special Autonomy & Aceh Today'],
        'Undang-Undang Pemerintahan Aceh (2006) menjadi dasar kekhususan Aceh, termasuk pelaksanaan Syariat Islam. Aceh kini membangun diri lewat pariwisata, kopi, dan budaya.': [
            'Undang-Undang Pamaréntahan Acèh (2006) jeuet keu dasar keukhususan Acèh, teumasôk pelaksanaan Syariat Islam. Acèh jinoe peugöt droë rot wisata, kupi, dan budaya.',
            'The 2006 Law on the Governing of Aceh established Aceh’s special status, including the implementation of Islamic Sharia. Today Aceh builds its future through tourism, coffee, and culture.'
        ],
        'Banda Aceh, Sabang, dan dataran tinggi Gayo kini menjadi tujuan wisata sejarah, bahari, dan alam yang bisa kamu jelajahi lewat halaman Wisata & Kuliner.': [
            'Banda Acèh, Sabang, dan dataran tinggi Gayo jinoe jeuet keu tujuan wisata seujarah, laôt, dan alam nyang jeuet neu jelajahi rot halaman Wisata & Peunajôh.',
            'Banda Aceh, Sabang, and the Gayo highlands are now destinations for historical, marine, and nature tourism that you can explore on the Tourism & Culinary page.'
        ],
        'Ringkasan ini disusun sebagai pengantar. Tahun dan angka dapat berbeda antar sumber sejarah, jadi untuk keperluan akademik rujuklah buku sejarah dan arsip resmi.': [
            'Ringkasan nyoe geususôn seubagoë peungantar. Thôn dan angka jeuet meubèda antara sumbèr seujarah, jadi keu keperluan akademik rujuklah kitab seujarah ngon arsip resmi.',
            'This summary serves as an introduction. Dates and figures may vary between historical sources, so consult history books and official archives for academic reference.'
        ]
    };

    var UNIT_MAP = {
        ace: {
            sdm: 'séndok rayek', sdt: 'séndok cut', siung: 'ulas', buah: 'boh',
            batang: 'batang', lembar: 'ôn', butir: 'boh', ekor: 'droë',
            genggam: 'genggam', piring: 'pingan', liter: 'liter', g: 'g', ml: 'ml', kg: 'kg', cm: 'cm'
        },
        en: {
            sdm: 'tbsp', sdt: 'tsp', siung: 'cloves', buah: 'pcs',
            batang: 'stalks', lembar: 'leaves', butir: 'pcs', ekor: 'whole',
            genggam: 'handfuls', piring: 'plates', liter: 'L', g: 'g', ml: 'ml', kg: 'kg', cm: 'cm'
        }
    };

    var origText = new WeakMap();
    var origAttr = new WeakMap();
    var currentLang = 'id';
    var observer = null;
    var isApplying = false;

    function norm(s) {
        return String(s).replace(/\s+/g, ' ').trim();
    }

    function getSavedLang() {
        try {
            var v = localStorage.getItem(STORAGE_KEY);
            return VALID_LANGS.indexOf(v) !== -1 ? v : 'id';
        } catch (e) {
            return 'id';
        }
    }

    function saveLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) { /* abaikan jika storage diblokir */ }
    }

    function translateString(raw, lang) {
        if (lang === 'id') return raw;
        var idx = lang === 'ace' ? 0 : 1;
        var key = norm(raw);
        if (!key) return raw;

        if (Object.prototype.hasOwnProperty.call(DICT, key)) {
            return DICT[key][idx];
        }

        // Pola dinamis halaman resep
        var m;
        m = key.match(/^Kembali ke (\d+) porsi$/);
        if (m) {
            return lang === 'ace'
                ? 'Gisa u ' + m[1] + ' porsi'
                : 'Reset to ' + m[1] + ' servings';
        }

        m = key.match(/^(\d+) menit$/);
        if (m) {
            return lang === 'ace'
                ? m[1] + ' menit'
                : m[1] + ' mins';
        }

        m = key.match(/^([0-9,¼½¾]+)\s*(sdm|sdt|siung|buah|batang|lembar|butir|ekor|genggam|piring|liter|g|ml|kg|cm)$/);
        if (m) {
            var unit = (UNIT_MAP[lang] && UNIT_MAP[lang][m[2]]) || m[2];
            var num = lang === 'en' ? m[1].replace(',', '.') : m[1];
            return num + ' ' + unit;
        }

        return null;
    }

    function isKnownVariant(nodeTextNorm, base) {
        for (var i = 0; i < VALID_LANGS.length; i++) {
            var variant = translateString(base, VALID_LANGS[i]);
            if (variant !== null && norm(variant) === nodeTextNorm) {
                return true;
            }
        }
        return false;
    }

    function applyTextNode(node, lang) {
        if (!node || !node.parentElement) return;
        var tag = node.parentElement.tagName;
        if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return;
        if (node.parentElement.closest('.wa-lang-nav')) return;

        var raw = node.nodeValue;
        var base = origText.has(node) ? origText.get(node) : raw;
        var baseNorm = norm(base);
        if (!baseNorm) return;

        // Jika teks benar-benar diganti oleh script lain (misal resep_aceh.js), simpan ulang sebagai teks asli baru
        if (origText.has(node)) {
            var currentNorm = norm(raw);
            if (!isKnownVariant(currentNorm, base)) {
                if (translateString(raw, 'en') === null && translateString(raw, 'ace') === null) {
                    return;
                }
                base = raw;
                origText.set(node, base);
            }
        } else {
            // Hanya simpan jika memang ada terjemahannya
            if (translateString(base, 'en') === null && translateString(base, 'ace') === null) {
                return;
            }
            origText.set(node, base);
        }

        if (lang === 'id') {
            if (node.nodeValue !== base) node.nodeValue = base;
            return;
        }

        var translated = translateString(base, lang);
        if (translated === null) return;

        var lead = (base.match(/^\s*/) || [''])[0];
        var trail = (base.match(/\s*$/) || [''])[0];
        var next = lead + translated + trail;
        if (node.nodeValue !== next) node.nodeValue = next;
    }

    function applyAttr(el, attr, lang) {
        if (!el.hasAttribute(attr)) return;
        var map = origAttr.get(el);
        if (!map) {
            map = {};
            origAttr.set(el, map);
        }
        if (!(attr in map)) {
            var val = el.getAttribute(attr);
            if (translateString(val, 'en') === null && translateString(val, 'ace') === null) {
                return;
            }
            map[attr] = val;
        }
        var base = map[attr];
        var next = lang === 'id' ? base : (translateString(base, lang) || base);
        if (el.getAttribute(attr) !== next) {
            el.setAttribute(attr, next);
        }
    }

    function walkAndTranslate(root, lang) {
        if (!root) return;

        if (root.nodeType === 3) {
            applyTextNode(root, lang);
            return;
        }
        if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;

        var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
        var node;
        while ((node = walker.nextNode())) {
            applyTextNode(node, lang);
        }

        if (root.querySelectorAll) {
            var attrs = ['alt', 'title', 'aria-label', 'data-name', 'data-role'];
            var els = root.querySelectorAll('[alt],[title],[aria-label],[data-name],[data-role]');
            for (var i = 0; i < els.length; i++) {
                var el = els[i];
                if (el.closest && el.closest('.wa-lang-nav')) continue;
                for (var j = 0; j < attrs.length; j++) {
                    applyAttr(el, attrs[j], lang);
                }
            }
        }
    }

    function updateMeta(lang) {
        document.documentElement.lang = HTML_LANG[lang] || 'id';

        var titleEl = document.querySelector('title');
        if (titleEl) {
            if (!origText.has(titleEl)) origText.set(titleEl, titleEl.textContent);
            var origT = origText.get(titleEl);
            titleEl.textContent = lang === 'id' ? origT : (translateString(origT, lang) || origT);
        }

        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) {
            applyAttr(metaDesc, 'content', lang);
        }
    }

    function updateTeamCarouselDisplay() {
        var activeCard = document.querySelector('#team-carousel .tc-card.is-active');
        if (!activeCard) return;
        var nameEl = document.querySelector('#team-carousel .tc-name');
        var roleEl = document.querySelector('#team-carousel .tc-role');
        if (nameEl) nameEl.textContent = activeCard.getAttribute('data-name') || '';
        if (roleEl) roleEl.textContent = activeCard.getAttribute('data-role') || '';
    }

    var LANGS = [
        { code: 'id', label: 'ID', name: 'Bahasa Indonesia' },
        { code: 'ace', label: 'ACE', name: 'Basa Acèh' },
        { code: 'en', label: 'EN', name: 'English' }
    ];

    function getLangMeta(code) {
        for (var i = 0; i < LANGS.length; i++) {
            if (LANGS[i].code === code) return LANGS[i];
        }
        return LANGS[0];
    }

    function setDropdownOpen(open) {
        var wrap = document.querySelector('.wa-lang-nav');
        var toggle = wrap && wrap.querySelector('.wa-lang-toggle');
        if (!wrap || !toggle) return;
        wrap.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function updateCompactMode() {
        var wrap = document.querySelector('.wa-lang-nav');
        var toggle = wrap && wrap.querySelector('.wa-lang-toggle');
        var header = document.querySelector('header.header-area');
        var nav = document.querySelector('.header-area .main-nav .nav');
        if (!wrap || !toggle || !header || !nav) return;

        var headerRect = header.getBoundingClientRect();

        if (window.innerWidth <= 767) {
            // Di HP: posisikan tepat di tengah antara logo WONDERFUL ACEH dan tombol menu
            wrap.style.right = 'auto';
            var logo = header.querySelector('.logo');
            var trigger = header.querySelector('.menu-trigger');

            if (logo && trigger) {
                var logoRect = logo.getBoundingClientRect();
                var triggerRect = trigger.getBoundingClientRect();
                var availGap = triggerRect.left - logoRect.right;

                wrap.classList.remove('is-compact');
                var fullMobileWidth = toggle.getBoundingClientRect().width || 68;
                var minSideGap = 14;
                var activeWidth;

                if (availGap >= fullMobileWidth + minSideGap * 2) {
                    activeWidth = fullMobileWidth;
                } else {
                    wrap.classList.add('is-compact');
                    activeWidth = toggle.getBoundingClientRect().width || 40;
                }

                var centeredLeft = Math.round(((logoRect.right + triggerRect.left - activeWidth) / 2) - headerRect.left);
                wrap.style.left = Math.max(4, centeredLeft) + 'px';
            } else {
                wrap.style.left = '';
                wrap.style.right = '76px';
            }
            return;
        }

        // Di tablet & desktop: out-of-flow di sebelah kanan menu navbar
        wrap.style.left = '';
        var navRect = nav.getBoundingClientRect();
        var rightSpace = headerRect.right - navRect.right;

        wrap.classList.remove('is-compact');
        var fullWidth = toggle.getBoundingClientRect().width || 80;
        var edgePad = 20;
        var minNavGap = 14;
        var maxNavGap = 28;

        if (rightSpace >= fullWidth + edgePad + minNavGap) {
            var idealGap = Math.min(maxNavGap, Math.max(minNavGap, Math.round((rightSpace - fullWidth) / 2)));
            var rightPx = Math.max(edgePad, Math.round(headerRect.right - (navRect.right + idealGap + fullWidth)));
            wrap.style.right = rightPx + 'px';
        } else {
            wrap.classList.add('is-compact');
            var compactWidth = toggle.getBoundingClientRect().width || 44;
            var compactRight = Math.max(12, Math.round((rightSpace - compactWidth) / 2));
            wrap.style.right = compactRight + 'px';
        }
    }

    function updateSwitcherUI(lang) {
        var meta = getLangMeta(lang);
        var codeEl = document.querySelector('.wa-lang-current');
        if (codeEl) codeEl.textContent = meta.label;

        var toggle = document.querySelector('.wa-lang-toggle');
        if (toggle) toggle.setAttribute('title', meta.name);

        var options = document.querySelectorAll('.wa-lang-option');
        for (var i = 0; i < options.length; i++) {
            var active = options[i].getAttribute('data-lang') === lang;
            options[i].classList.toggle('active', active);
            options[i].setAttribute('aria-checked', active ? 'true' : 'false');
        }
    }

    function applyLanguage(lang, emitEvent) {
        if (VALID_LANGS.indexOf(lang) === -1) lang = 'id';
        currentLang = lang;
        saveLang(lang);

        isApplying = true;
        try {
            updateMeta(lang);
            walkAndTranslate(document.body, lang);
            updateTeamCarouselDisplay();
            updateSwitcherUI(lang);
        } finally {
            isApplying = false;
        }

        updateCompactMode();

        if (emitEvent) {
            try {
                document.dispatchEvent(new CustomEvent('wa:langchange', { detail: { lang: lang } }));
            } catch (e) { /* abaikan browser lama */ }
        }
    }

    function createSwitcher() {
        if (document.querySelector('.wa-lang-nav')) return;

        var header = document.querySelector('header.header-area');
        if (!header) return;

        var wrap = document.createElement('div');
        wrap.className = 'wa-lang-nav';

        var toggle = document.createElement('button');
        toggle.type = 'button';
        toggle.className = 'wa-lang-toggle';
        toggle.setAttribute('aria-haspopup', 'true');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Pilih bahasa / Select language');
        toggle.innerHTML =
            '<i class="fa fa-globe wa-lang-icon" aria-hidden="true"></i>' +
            '<span class="wa-lang-current">ID</span>' +
            '<i class="fa fa-angle-down wa-lang-caret" aria-hidden="true"></i>';

        var menu = document.createElement('ul');
        menu.className = 'wa-lang-menu';
        menu.setAttribute('role', 'menu');
        menu.setAttribute('aria-label', 'Bahasa');

        LANGS.forEach(function (item) {
            var optLi = document.createElement('li');
            optLi.setAttribute('role', 'none');

            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'wa-lang-option';
            btn.setAttribute('role', 'menuitemradio');
            btn.setAttribute('data-lang', item.code);
            btn.setAttribute('aria-checked', 'false');
            btn.innerHTML =
                '<span class="wa-lang-option-text">' +
                    '<span class="wa-lang-option-code">' + item.label + '</span>' +
                    '<span>' + item.name + '</span>' +
                '</span>' +
                '<i class="fa fa-check wa-lang-check" aria-hidden="true"></i>';

            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                applyLanguage(item.code, true);
                setDropdownOpen(false);
            });

            optLi.appendChild(btn);
            menu.appendChild(optLi);
        });

        toggle.addEventListener('click', function (e) {
            e.stopPropagation();
            var isOpen = wrap.classList.contains('is-open');
            setDropdownOpen(!isOpen);
        });

        // Tutup dropdown saat klik di luar (capture agar tetap jalan saat klik link #section)
        document.addEventListener('click', function (e) {
            if (!wrap.contains(e.target)) {
                setDropdownOpen(false);
            }
        }, true);

        // Tutup dropdown saat tekan Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                setDropdownOpen(false);
            }
        });

        window.addEventListener('resize', updateCompactMode);
        window.addEventListener('load', updateCompactMode);
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(updateCompactMode);
        }

        wrap.appendChild(toggle);
        wrap.appendChild(menu);
        header.appendChild(wrap);
    }

    function setupObserver() {
        if (!('MutationObserver' in window) || observer) return;
        observer = new MutationObserver(function (mutations) {
            if (isApplying || currentLang === 'id') return;
            isApplying = true;
            try {
                for (var i = 0; i < mutations.length; i++) {
                    var m = mutations[i];
                    if (m.type === 'characterData') {
                        applyTextNode(m.target, currentLang);
                    } else if (m.type === 'childList') {
                        for (var j = 0; j < m.addedNodes.length; j++) {
                            walkAndTranslate(m.addedNodes[j], currentLang);
                        }
                    }
                }
            } finally {
                isApplying = false;
            }
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true,
            characterData: true
        });
    }

    window.WA_TRANSLATE = {
        getLang: function () { return currentLang; },
        setLang: function (lang) { applyLanguage(lang, true); },
        t: function (idText) {
            var res = translateString(idText, currentLang);
            return res !== null ? res : idText;
        }
    };

    function init() {
        createSwitcher();
        var initial = getSavedLang();
        applyLanguage(initial, true);
        setupObserver();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();

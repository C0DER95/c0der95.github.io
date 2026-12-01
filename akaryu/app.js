const pages = [
  { id:"profil", label:"PROFİL", title:"Karakter Profili" },
  { id:"hikaye", label:"HİKÂYE AKIŞI", title:"Hikâye Akışı" },
  { id:"hafiza", label:"HAFIZA DOSYALARI", title:"Hafıza Dosyaları" },
  { id:"guc", label:"GÜÇ SİSTEMİ", title:"Güç Sistemi" },
  { id:"teknikler", label:"KI TEKNİKLERİ", title:"Ki Teknikleri" },
  { id:"aile", label:"AİLE & BAĞLAR", title:"Aile ve Bağlar" },
  { id:"arsiv", label:"GÖRSEL ARŞİV", title:"Görsel Arşiv" }
];

const app = document.querySelector("#app");
const sideNav = document.querySelector("#sideNav");

sideNav.innerHTML = pages.map((page, i) =>
  `<a href="#${page.id}" data-page="${page.id}" class="${i === 0 ? "active" : ""}">${String(i+1).padStart(2,"0")}  ${page.label}</a>`
).join("");

app.innerHTML = `
<section class="section active" id="profil" data-title="Profil">
  <div class="hero">
    <div class="hero-art"></div>
    <div class="hero-copy">
      <div class="eyebrow">CHARACTER DOSSIER / 07</div>
      <h1>AKARYU<span>AZUKI</span></h1>
      <p class="hero-sub">Dağların yalnızlığında büyüyen, geçmişini parça parça hatırlayan ve hayatta kalmayı öğrenen bir savaşçı.</p>
      <div class="hero-actions">
        <button class="primary-button" onclick="goTo('hikaye')">DOSYAYI AÇ</button>
        <button class="text-button" onclick="goTo('arsiv')">GÖRSEL ARŞİV</button>
      </div>
    </div>
    <div class="profile-strip">
      <div><small>ASIL AD</small><strong>AZUKI</strong></div>
      <div><small>YER</small><strong>BİLİNMEYEN DAĞ</strong></div>
      <div><small>HIZ METRİĞİ</small><strong>HIZLANAN</strong></div>
      <div><small>DURUM</small><strong>YENİ BAŞLANGIÇ</strong></div>
    </div>
    <div class="hero-index"><span></span><span></span><span></span><span></span></div>
  </div>
</section>

<section class="section" id="hikaye" data-title="Hikâye Akışı">
  <div class="content-wrap">
    <header class="page-head"><div><div class="eyebrow">KÖKEN / ZAMAN ÇİZGİSİ</div><h2>Hikâye Akışı</h2></div><div class="page-number">02</div></header>
    <div class="intro-grid">
      <p class="lead"><span class="drop">B</span>ir doğum değil; bir uyanışla başlıyor hatıralar. Kızıl bir göktaşının ardından sesler kesiliyor, gökyüzü değişiyor ve küçük Azuki kırılmış bir dünyanın ortasında tek başına kalıyor. Geçmişi yüzlerden çok yarım sesler ve koruyucu kollarla hatırlıyor.</p>
      <div class="data-card"><h3>TEMEL VERİLER</h3><div class="data-row"><span>Kimlik</span><strong>Akaryu / Azuki</strong></div><div class="data-row"><span>Başlangıç</span><strong>Dağlık yaban</strong></div><div class="data-row"><span>Adın izi</span><strong>Kızıl göktaşı / kızıl ejder</strong></div><div class="data-row"><span>Yoldaş</span><strong>Mavi saçlı kadın</strong></div></div>
    </div>
    <div class="timeline">
      <article class="timeline-item"><div class="timeline-year">01</div><div class="timeline-body"><h3>Karanlıktan Uyanış</h3><p>Uyanışın çevresinde yıkılmış bir dünya ve cevap vermeyen bir sessizlik vardır. Hafızasında net yüzlerden çok, annesinin sesi ve onu koruyan kolların sıcaklığı kalır. Nereden geldiğini bilmeden dağlara doğru ilerler.</p></div></article>
      <article class="timeline-item"><div class="timeline-year">02</div><div class="timeline-body"><h3>Dağların Savaşı</h3><p class="timeline-quote">“Hayatta kalmak, gücün ilk biçimidir.”</p></div></article>
      <article class="timeline-item"><div class="timeline-year">03</div><div class="timeline-body"><h3>Kızıl Göktaşı</h3><p>Kızıl gökyüzünü yaran göktaşı, geçmişinin ve adının simgesine dönüşür. “Akaryu” — kızıl ejder — adını bu kızıl izden alır; seçtiği isim, kaybettiklerinden sonra kendine kurduğu ilk kimlik olur.</p></div></article>
      <article class="timeline-item"><div class="timeline-year">04</div><div class="timeline-body"><h3>Mavi Saçlı Yoldaş</h3><p>Mavi saçlı kadınla karşılaşması, yalnız geçen günlerin arasına ilk güven bağını bırakır. Kadın ona kelimelerle yeni dünyayı anlatırken Akaryu da dağlarda öğrendiği yaşamı ve içgüdülerini paylaşır.</p></div></article>
      <article class="timeline-item"><div class="timeline-year">05</div><div class="timeline-body"><h3>Yeni Başlangıç</h3><p>Dağların tanıdık sınırı geride kalır. Şehirlerin ve yeni insanların dünyasına adım atarken önünde geçmişini çözmekten daha büyük bir ihtimal belirir: kendi geleceğini kurmak.</p></div></article>
    </div>
    <article class="story-detail">
      <div class="eyebrow">HİKÂYENİN DEVAMI / KÖKEN DOSYASI</div>
      <h3>Kırık Hatıradan Yeni Başlangıca</h3>
      <p>Dünyanın yıkılışından sonra Akaryu için her şey bir açıklamayla değil, sessizlikle başlar. Uyanışına eşlik eden kızıl gökyüzü ve göktaşının izi, hatırlayamadığı geçmişin tek belirgin işaretleri olur. Yüzler zihninde tamamlanmaz; geriye sesler, dokunuşlar ve onu bir zamanlar korumuş kolların hissi kalır.</p>
      <p>Dağlar, bilmediği geçmişin yerine ilk kez tanıdığı bir hayat sunar. Avlanmayı, düşüp yeniden kalkmayı ve bedeninin sınırlarını öğrenir. Taşlara vuran yumruklar güçlenir; yabanın karşısında hayatta kalmak her gün yeniden kazanılması gereken bir mücadeleye dönüşür. Devasa bir ayıyla karşılaştığında içindeki kızıl güç ilk kez belirgin biçimde yüzeye çıkar.</p>
      <p>Kızıl göktaşı yalnızca felaketin hatırası değildir. O kızıl göğün altında kendine bir ad seçer: Akaryu, kızıl ejder. Bu isim ona geçmişinin bütün cevaplarını vermez; fakat kim olduğunu kendi iradesiyle söyleyebildiği ilk şey olur. Azuki'nin taşıdığı eski sesler ile Akaryu'nun seçtiği yeni ad, aynı hikâyenin iki ayrı yankısı hâline gelir.</p>
      <p>Mavi saçlı kadınla kurduğu yoldaşlık, dağların dışındaki dünyanın kapısını aralar. Yeni kelimeler, yeni yüzler ve daha önce bilmediği yaşam biçimleriyle tanışır. Bu bağ, Akaryu'nun geçmişini silmez; yalnızca geleceğe doğru atacağı adımlara başka bir yön ekler.</p>
      <p>Annesinden kalan “Büyü ve güçlen, benim küçük Azukim” sözü ile korumacı abilerine dair parçalı hatıralar, onun köklerine uzanan en kişisel izlerdir. Hikâye ilerledikçe Akaryu, yalnızca nereden geldiğini değil, bu bağları yanında taşıyarak nasıl bir hayat kuracağını da keşfedecektir.</p>
    </article>
    <section class="personality-block">
      <div class="eyebrow">KARAKTER DOSYASI / KİŞİLİK</div>
      <h3>İçgüdüyle Yaşayan Bir Savaşçı</h3>
      <div class="personality-grid">
        <article class="personality-card"><span>01 / DÖVÜŞ TUTKUSU</span><p>Güçlü bir rakip, Akaryu için tehditten çok davettir; dövüşme isteği gözlerindeki parıltıdan anlaşılır. Kurnaz planlardan ziyade içgüdüsüyle ve anlık kararlarla hareket eder.</p></article>
        <article class="personality-card"><span>02 / SAF VE DOĞRUDAN</span><p>Yalnız ve hayvanlarla iç içe büyümesi, sosyal ortamlardaki dilini alışılmadık kılar. Düşündüğünü filtresiz söyler; bu dürüstlük bazen tuhaf, saf ya da komik görünmesine yol açar. Kin tutmaz, karmaşık planlar kurmaz.</p></article>
        <article class="personality-card"><span>03 / HIZLI ÖĞRENİR</span><p>Dövüş sırasında gördüğü tekniğin mantığını birkaç denemede kavrayabilir; bu onu stratejik değil, gözlemci ve çevik bir öğrenen yapar. Hızlı kavrayış otomatik kopyalama değildir; uygulama yine deneme ve çalışma ister.</p></article>
        <article class="personality-card"><span>04 / YALNIZLIK VE GELİŞİM</span><p>Kendini geliştirmek için çoğu zaman yalnızlığı seçebilir. Bazen açıklayamadığı bir tanıdıklık hissi belirir; o anlarda sessizleşip dalar, ardından günlük akışına geri döner.</p></article>
        <article class="personality-card"><span>05 / DUYGULARI</span><p>Yakınlarına zarar gelmesi öfkesini kökünden yükseltir; öfkeliyken çevresinde olup biteni gözden kaçırıp doğrudan olayın içine dalabilir. Üzüldüğünde kenara çekilip içine kapanır; mutlu olduğundaysa bunu saklayamaz.</p></article>
      </div>
    </section>
  </div>
</section>

<section class="section" id="hafiza" data-title="Hafıza Dosyaları">
  <div class="content-wrap">
    <header class="page-head"><div><div class="eyebrow">UNUTULAN / YANKILANAN</div><h2>Hafıza Dosyaları</h2></div><div class="page-number">03</div></header>
    <div class="memory-layout">
      <img class="memory-portrait" src="assets/akaryu-2.webp" alt="Akaryu yakın portresi">
      <div>
        <div class="memory-tabs" role="tablist" aria-label="Hafıza dosyaları">
          <button class="memory-tab active" id="tab-sesler" type="button" role="tab" aria-selected="true" aria-controls="sesler" data-tab="sesler">SESLER</button>
          <button class="memory-tab" id="tab-koken" type="button" role="tab" aria-selected="false" aria-controls="koken" data-tab="koken" tabindex="-1">KÖKEN</button>
          <button class="memory-tab" id="tab-golgeler" type="button" role="tab" aria-selected="false" aria-controls="gölgeler" data-tab="gölgeler" tabindex="-1">GÖLGELER</button>
          <button class="memory-tab" id="tab-rp-arsiv" type="button" role="tab" aria-selected="false" aria-controls="rp-arsiv" data-tab="rp-arsiv" tabindex="-1">İPUCU ARŞİVİ</button>
        </div>
        <div class="memory-panel active" id="sesler" role="tabpanel" aria-labelledby="tab-sesler" tabindex="0">
          <article class="memory-card"><h3>“Güç, yıkmak için değil.”</h3></article>
          <article class="memory-card"><h3>“Büyü ve güçlen, benim küçük Azukim.”</h3></article>
          <article class="memory-card"><h3>“Kalk. Tekrar dene.”</h3></article>
          <article class="memory-card"><h3>“Bizi unutma.”</h3></article>
        </div>
        <div class="memory-panel" id="koken" role="tabpanel" aria-labelledby="tab-koken" tabindex="0">
          <article class="memory-card"><small>KÖKEN // 001</small><h3>Kızıl Göktaşı</h3><p>Kızıl gökyüzünü yaran taş, Akaryu adının ve “kızıl ejder” anlamının hafızadaki kaynağıdır.</p></article>
          <article class="memory-card"><small>KÖKEN // 002</small><h3>Dağların Sınavı</h3><p>Yabanın içinde öğrenilen her şey, hayatta kalma mücadelesinin izini taşır. Bir ayıyla karşılaşma, içindeki kızıl gücün ilk belirgin uyanışıdır.</p></article>
          <article class="memory-card"><small>KÖKEN // 003</small><h3>Mavi Saçlı Yoldaş</h3><p>Dağların dışındaki dünyayı anlatan ilk bağ; kelimeler ve karşılıklı öğrenme üzerinden kurulur.</p></article>
          <article class="memory-card"><small>KÖKEN // 004</small><h3>Unutulmuş Geçmiş</h3><p>Kızıl göktaşından önce nereden geldiği ve yaşananların bütünü hâlâ belirsizdir. Hafızada yalnızca kesik sesler, koruyucu kollar ve kızıl gökyüzü kalmıştır; bu boşluk henüz açılmamış bir sır olarak durur.</p></article>
        </div>
        <div class="memory-panel" id="gölgeler" role="tabpanel" aria-labelledby="tab-golgeler" tabindex="0">
          <article class="memory-card"><small>FİLE // 007</small><h3>Koruyucu Bağlar</h3><p>Birinci abi ve üçüncü kardeş olan abi, Akaryu'nun hatıralarında korumacı kişiler olarak yer alır.</p></article>
          <article class="memory-card"><small>FİLE // 008</small><h3>Kızıl Gökyüzü</h3><p>Göktaşının düşüşüyle belleğe kazınan kızıl renk; seçtiği adın başlangıcına dönüşür.</p></article>
          <article class="memory-card"><small>FİLE // 009</small><h3>Son Kelime</h3><p>“Bizi unutma.” Hafızanın en ağır emri, geride kalan bağların tek dileği.</p></article>
        </div>
        <div class="memory-panel" id="rp-arsiv" role="tabpanel" aria-labelledby="tab-rp-arsiv" tabindex="0">
          <div class="memory-archive" aria-labelledby="memoryArchiveHeading">
            <header class="memory-archive-head">
              <div>
                <div class="eyebrow">RP / YENİ İPUÇLARI</div>
                <h3 id="memoryArchiveHeading">Açılmayı Bekleyen Kayıtlar</h3>
              </div>
              <p id="memoryArchiveProgress" aria-live="polite">Arşiv yükleniyor…</p>
            </header>
            <p class="memory-archive-empty" id="memoryArchiveEmpty" hidden>
              Henüz yeni RP kaydı yok. Bir ipucu netleştiğinde <code>memories.json</code>
              dosyasına ekle; bu bölümde sıradaki kayıt açılabilir.
            </p>
            <ol class="memory-archive-list" id="memoryArchiveList" aria-live="polite"></ol>
            <div class="memory-archive-actions">
              <button class="primary-button" id="revealMemoryButton" type="button" disabled>SIRADAKİ KAYDI AÇ</button>
              <button class="text-button" id="resetMemoryButton" type="button" hidden>ARŞİVİ BAŞTAN GÖSTER</button>
            </div>
            <p class="memory-archive-note">Açılan kayıtlar bu tarayıcıda saklanır.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section" id="guc" data-title="Güç Sistemi">
  <div class="content-wrap">
    <header class="page-head"><div><div class="eyebrow">SAİYAN EVRİMİ / DÖNÜŞÜMLER</div><h2>Güç Sistemi</h2></div><div class="page-number">04</div></header>
    <div class="power-intro"><p class="lead"><span class="drop">K</span>i, yaşam enerjisinin bilinçli dışa vurumudur. İçeride fiziksel güç ve reflekslere aktarılır; dışarıda ışın, enerji küresi ve savunma biçimleri oluşturur.</p><div class="status-stamp">SAİYAN DNA // AKTİF</div></div>
    <h3 class="subhead">I. TEMEL &amp; KLASİK FORM</h3>
    <div class="form-grid">
      <article class="form-card base"><div class="form-card-head"><span>01</span><strong>Temel Ki</strong><b>SAF</b></div><p>Ham Ki kontrolü ve temel savaş sanatları. Rütbe yükseldikçe algı, Kaioken ve ileri enerji teknikleri açılabilir.</p><div class="passives"><strong>Zenkai Boost</strong><span>Ağır yaralanma veya yenilginin ardından iyileşmede kalıcı Ki sıçraması. Gerçek ölüm tehlikesinde ve GM onayıyla tetiklenir.</span></div></article>
      <article class="form-card transform-card" style="--form-accent:#f0d15b;--form-wash:rgba(240,209,91,.12)"><figure class="form-art"><img src="assets/forms/ssj1.jpg" alt="Altın auralı ilk dönüşüm" loading="lazy"><figcaption>ALTIN AURA / UYANIŞ</figcaption></figure><div class="form-card-head"><span>80</span><strong>SSJ</strong><b>PUAN</b></div><p>Altın aura ve dikleşen saçlarla görülen ilk büyük güç sıçraması. Enerji ve savaş içgüdüsünü keskinleştirir.</p><ul><li>+1 Özel Güç</li><li>Savaş Adaptasyonu</li><li>Saiyan Savaş İçgüdüsü</li></ul></article>
      <article class="form-card transform-card" style="--form-accent:#8fcaff;--form-wash:rgba(143,202,255,.12)"><figure class="form-art"><img src="assets/forms/ssj2.jpg" alt="Elektrik kıvılcımlarıyla çevrili altın saçlı savaşçı" loading="lazy"><figcaption>ELEKTRİKSEL KI AKIŞI</figcaption></figure><div class="form-card-head"><span>120</span><strong>SSJ2</strong><b>PUAN</b></div><p>Daha keskin aura ve elektrik kıvılcımlarıyla gücü yoğunlaştırır; refleks ve tepki hızını artırır.</p><ul><li>+1 Özel Güç / +1 Hız</li><li>Yüksek Reaksiyon</li><li>Elektriksel Ki; otomatik felç yok</li></ul></article>
      <article class="form-card transform-card" style="--form-accent:#ecd9a4;--form-wash:rgba(236,217,164,.12)"><figure class="form-art"><img src="assets/forms/ssj3.jpg" alt="Uzun altın saçlı ileri dönüşüm" loading="lazy"><figcaption>EZİCİ GÜÇ / YÜKSEK TÜKETİM</figcaption></figure><div class="form-card-head"><span>250</span><strong>SSJ3</strong><b>PUAN</b></div><p>Uzayan saç ve ağır aura, yüksek enerji çıkışını yansıtır. Güçlüdür ancak enerjiyi çok hızlı tüketir.</p><ul><li>+2 Özel Güç</li><li>Ezici Ki Baskısı</li><li>Saldırı İsteği</li></ul></article>
      <article class="form-card transform-card" style="--form-accent:#dc6c5e;--form-wash:rgba(220,108,94,.12)"><figure class="form-art"><img src="assets/forms/ssj4.jpg" alt="Kızıl kürklü ilkel savaş formu" loading="lazy"><figcaption>İLKEL GÜÇ / YAKIN DÖVÜŞ</figcaption></figure><div class="form-card-head"><span>150</span><strong>SSJ4</strong><b>PUAN</b></div><p>Kızıl kürk ve ilkel aura, fiziksel savaş ile içgüdüsel yakın dövüşü öne çıkarır. Tanrısal Ki içermez.</p><ul><li>+1 Fiziksel / +1 Hız / +1 Dayanıklılık</li><li>İlkel Savaş İçgüdüsü</li><li>Fiziksel Direnç</li></ul></article>
    </div>
    <h3 class="subhead">II. TANRISAL &amp; İLERİ FORM</h3>
    <div class="form-grid god">
      <article class="form-card transform-card" style="--form-accent:#fa765f;--form-wash:rgba(250,118,95,.12)"><figure class="form-art"><img src="assets/forms/ssjgod.jpg" alt="Kızıl saçlı tanrısal enerji formu" loading="lazy"><figcaption>KIZIL KI / DİNGİNLİK</figcaption></figure><div class="form-card-head"><span>150</span><strong>SSJG</strong><b>PUAN</b></div><p>Kızıl tonlu, sakin ve verimli tanrısal Ki. Hassas kontrolü ve uzun süreli mücadeleyi destekler.</p><ul><li>+2 ÖG / +1 Kontrol</li><li>Dinginlik ve enerji gizliliği</li><li>Tanrısal beden / enerjiyle yara onarımı</li></ul></article>
      <article class="form-card transform-card" style="--form-accent:#53aaff;--form-wash:rgba(83,170,255,.13)"><figure class="form-art"><img src="assets/forms/blue.png" alt="Mavi saçlı ve mavi auralı tanrısal dönüşüm" loading="lazy"><figcaption>MAVİ KI / YOĞUN BASKI</figcaption></figure><div class="form-card-head"><span>200</span><strong>SSJ BLUE</strong><b>PUAN</b></div><p>Tanrısal Ki'yi saldırgan dönüşüm gücüyle birleştirir. Daha yoğun saldırı, daha yüksek enerji bedeli getirir.</p><ul><li>+2 Özel Güç / +1 Fiziksel Güç</li><li>Tanrısal enerji gizliliği</li><li>Yoğunlaştırılmış Ki</li></ul></article>
      <article class="form-card transform-card" style="--form-accent:#ef78d0;--form-wash:rgba(239,120,208,.13)"><figure class="form-art"><img src="assets/forms/ssj-rose.jpg" alt="Pembe ve mor tonlu yıkıcı enerji formu" loading="lazy"><figcaption>ROZE KI / YIKICI AKIŞ</figcaption></figure><div class="form-card-head"><span>200</span><strong>SSJ ROSÉ</strong><b>PUAN</b></div><p>Pembe-mor tanrısal aura, saldırgan ve yıkıcı enerji kullanımını vurgular; verimlilikten çok baskı sağlar.</p><ul><li>-1 Kontrol / +2 Özel Güç</li><li>+1 Fiziksel / +1 Yıkıcılık</li><li>Enerji savunmasını zorlar; otomatik aşmaz</li></ul></article>
      <article class="form-card transform-card" style="--form-accent:#f35e69;--form-wash:rgba(243,94,105,.14)"><figure class="form-art"><img src="assets/forms/ssj4-lb.jpg" alt="Kızıl enerjiyle güçlenmiş sınır aşımı formu" loading="lazy"><figcaption>SINIR AŞIMI / DÜŞÜK KONTROL</figcaption></figure><div class="form-card-head"><span>200</span><strong>SSJ4 LB</strong><b>PUAN</b></div><p>İlkel fiziksel gücü daha ileri taşır. Enerji akışı daha vahşi ve kontrolü daha zordur.</p><ul><li>-2 Kontrol / +1 Özel Güç</li><li>+2 Fiziksel / +1 Dayanıklılık</li><li>Vahşi enerji akışı</li></ul></article>
    </div>
    <h3 class="subhead">III. İÇGÜDÜSEL FORMLAR // STATLAR BELİRLENMEDİ</h3>
    <div class="form-grid instinct-grid">
      <article class="form-card transform-card" style="--form-accent:#a99aff;--form-wash:rgba(169,154,255,.13)"><figure class="form-art"><img src="assets/forms/tui.jpg" alt="İçgüdüsel savaş hâlini gösteren mavi-mor aura" loading="lazy"><figcaption>DUYGULAR / İÇGÜDÜ</figcaption></figure><div class="form-card-head"><span>—</span><strong>TUI</strong><b>STAT YOK</b></div><p>True Ultra Instinct, içgüdüyü duyguları bastırmadan kullanır. MUI'nin sakin ve gümüş saçlı hâlinden farklı olarak siyah saç görünümünü koruyup duygusal yoğunluktan güç alır.</p><div class="form-note">Bu wiki için puan veya stat bonusu tanımlanmamıştır.</div></article>
      <article class="form-card transform-card" style="--form-accent:#d4e4f2;--form-wash:rgba(212,228,242,.12)"><figure class="form-art"><img src="assets/forms/ui-mui-tui.jpg" alt="Gümüş beyazı enerjiyle çevrili içgüdüsel form" loading="lazy"><figcaption>GÜMÜŞ AURA / OTOMATİK TEPKİ</figcaption></figure><div class="form-card-head"><span>—</span><strong>UI / MUI</strong><b>STAT YOK</b></div><p>Ultra İçgüdü, bedenin düşünceyi beklemeden savunma ve karşı saldırı üretmesidir. MUI, bu tekniğin sakin ve gümüş saçlı ustalaşmış hâlidir; refleks ve hassas kontrolü öne çıkarır.</p><div class="form-note">Bu wiki için puan veya stat bonusu tanımlanmamıştır.</div></article>
    </div>
    <h3 class="subhead">IV. EFSANEVİ FORM // GM ONAYLI</h3>
    <div class="lssj-card">
      <figure class="lssj-art"><img src="assets/forms/lssj.jpg" alt="Yeşil enerjiyle çevrili efsanevi güç formu" loading="lazy"><figcaption>YEŞİL KI / TAŞKIN GÜÇ</figcaption></figure>
      <div class="lssj-copy"><div class="lssj-code">LSSJ // 250 PUAN</div><h3>Legendary Super Saiyan</h3><p>Yeşil aura, büyüyen fiziksel yapı ve taşkın Ki ile ham gücü öne çıkarır. Savaş uzadıkça öfke ve saldırı baskısı artabilir; hassas enerji kontrolü zorlaşır.</p></div>
      <div class="lssj-stats"><span><b>+2 FG</b> Fiziksel</span><span><b>+1 ÖG</b> Özel Güç</span><span><b>+1 DAY.</b> Dayanıklılık</span><span><b>-3</b> Kontrol</span></div>
      <div class="lssj-warning"><strong>FORM SINIRI</strong><span>İstek üzerine açılamaz. Duygusal çöküşte GM onayı ve anlatı gerekçesi gerekir. Bilinç ve dost-düşman ayrımı bozulabilir; sonrasında ağır bitkinlik ve şuur bulanıklığı yaşanır.</span></div>
    </div>
    <h3 class="subhead">GENEL STAT TABLOSU</h3>
    <div class="stat-table-wrap"><table class="stat-table"><thead><tr><th>FORM</th><th>PUAN</th><th>ÖG</th><th>FG</th><th>HIZ</th><th>DAY.</th><th>KONTROL</th><th>ÇIKTI</th></tr></thead><tbody>
      <tr><td>SSJ</td><td>80</td><td>+1</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr><tr><td>SSJ2</td><td>120</td><td>+1</td><td>—</td><td>+1</td><td>—</td><td>—</td><td>—</td></tr><tr><td>SSJ3</td><td>250</td><td>+2</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr><tr><td>SSJ4</td><td>150</td><td>—</td><td>+1</td><td>+1</td><td>+1</td><td>—</td><td>—</td></tr><tr><td>SSJG</td><td>150</td><td>+2</td><td>—</td><td>—</td><td>—</td><td>+1</td><td>—</td></tr><tr><td>Blue</td><td>200</td><td>+2</td><td>+1</td><td>—</td><td>—</td><td>+1</td><td>—</td></tr><tr><td>SSJ4 LB</td><td>200</td><td>+1</td><td>+2</td><td>—</td><td>+1</td><td>-2</td><td>—</td></tr><tr><td>Rosé</td><td>200</td><td>+2</td><td>+1</td><td>—</td><td>—</td><td>-1</td><td>+1</td></tr>
    </tbody></table></div>
  </div>
</section>

<section class="section" id="teknikler" data-title="Ki Teknikleri">
  <div class="content-wrap">
    <header class="page-head"><div><div class="eyebrow">KI / TEKNİK ENERJİ BEDELİ</div><h2>Ki Teknikleri</h2></div><div class="page-number">05</div></header>
    <div class="tech-layout">
      <div class="tech-list">
        <article class="tech-item"><div><span>25 Kİ</span><h3>Ki Blast</h3></div><p>Basit enerji atışı. Özel Güç statından ölçeklenir.</p></article>
        <article class="tech-item"><div><span>35 Kİ</span><h3>Kiai</h3></div><p>Rakibi itmek veya dengelerini bozmak için Ki darbesi.</p></article>
        <article class="tech-item"><div><span>70 Kİ</span><h3>Solar Flare</h3></div><p>Geçici kör edici ışık patlaması.</p></article>
        <article class="tech-item"><div><span>60 Kİ</span><h3>Ki Bariyeri</h3></div><p>Geçici enerji savunması.</p></article>
        <article class="tech-item"><div><span>+30 Kİ</span><h3>Aura Burst</h3></div><p>Yakın çevreye yayılan itici Ki patlaması.</p></article>
        <article class="tech-item"><div><span>90 Kİ</span><h3>Ağızdan Ki Dalgası</h3></div><p>Yoğunlaştırılmış ağız tabanlı enerji saldırısı.</p></article>
        <article class="tech-item"><div><span>100 Kİ</span><h3>Masenko</h3></div><p>Ellerle gerçekleştirilen yoğunlaştırılmış enerji ışını.</p></article>
        <article class="tech-item"><div><span>100 + 25</span><h3>Spirit Ball</h3></div><p>Yönlendirilebilir enerji küresi; kontrol emote'u başına ek bedel.</p></article>
        <article class="tech-item signature"><div><span>140 / 180 / 220</span><h3>Kamehameha</h3></div><p>Üç güç seviyesine sahip temel enerji ışını. Kademe boyutu değil, saldırının büyüklüğünü etkiler.</p></article>
        <article class="tech-item"><div><span>150 Kİ</span><h3>Dodonpa</h3></div><p>ÖG'den 2 kademe düşük hasar; saldırı hızı 2 kademe yüksektir.</p></article>
        <article class="tech-item"><div><span>150 Kİ</span><h3>Destructo Disc</h3></div><p>Kesici enerji diski. +1 kademe saldırı; savunmayı otomatik aşmaz.</p></article>
        <article class="tech-item"><div><span>150 / 200</span><h3>Galick Gun</h3></div><p>Yoğunlaştırılmış uzun menilli enerji ışını.</p></article>
        <article class="tech-item"><div><span>200 Kİ</span><h3>Hellzone Grenade</h3></div><p>Birkaç enerji küresiyle alan kontrolü. Enerji küresi sayısı kadar hasar; 2 emote bekleme.</p></article>
        <article class="tech-item"><div><span>200 / 270</span><h3>Makankōsappō</h3></div><p>1 emote hazırlık; Özel Güçten 2 kademe yüksek delici hasar.</p></article>
        <article class="tech-item"><div><span>300 Kİ</span><h3>Dragon Fist</h3></div><p>Ejderha biçimli Ki ile yakın dövüş darbesi. +1 Özel Güç kademe bonusu.</p></article>
        <article class="tech-item"><div><span>100 Kİ</span><h3>Tri-Beam</h3></div><p>Alan baskısı, şok dalgası veya enerji duvarı olarak uygulanır; kullanıcıyı fiziksel yorar.</p></article>
        <article class="tech-item"><div><span>300 Kİ</span><h3>Gelişmiş Kamehameha</h3></div><p>Yoğunlaştırılmış üst seviye enerji ışını.</p></article>
        <article class="tech-item"><div><span>300 Kİ</span><h3>Final Flash</h3></div><p>Geniş alanlı yıkıcı ışın. Özel Güçten 1 kademe yüksek hasar.</p></article>
        <article class="tech-item"><div><span>450 Kİ</span><h3>Final Kamehameha</h3></div><p>Final Flash ve Kamehameha birleşimi. Özel Güçten 2 kademe yüksek hasar.</p></article>
        <article class="tech-item"><div><span>500 Kİ</span><h3>Big Bang Kamehameha</h3></div><p>Yüksek patlama gücü ve alan hasarı. Özel Güçten 2 kademe yüksek hasar.</p></article>
        <article class="tech-item spirit"><div><span>500 + ŞARJ</span><h3>Genki-dama</h3></div><p>Başlangıç bedeli 500; her şarj emote'u +100. Maks. 5 şarj, ÖG+1 kademe. Şarj sırasında hareket edemez, ayrıca % kadar ustalık artar.</p></article>
        <article class="tech-item final"><div><span>%99 Ki</span><h3>Final Explosion</h3></div><p>Mevcut Ki'nin %99'u harcanır; +3 bonus sağlar ve kullanım sonrası bayılma ile savaş dışı kalma.</p></article>
        <article class="tech-item soul"><div><span>300 Kİ</span><h3>Soul Punisher</h3></div><p>Kötücül enerji ve ruh yapısını hedefleyen özel teknik. Sıradan saldırı sayılmaz; güçlü kötücül niyetlere karşı daha yüksek kademe hasar verebilir ve diğer tekniklerle birleşebilir.</p></article>
      </div>
    </div>
  </div>
</section>

<section class="section" id="aile" data-title="Aile ve Bağlar">
  <div class="content-wrap">
    <header class="page-head"><div><div class="eyebrow">BAĞLAR / BİYOGRAFİK</div><h2>Aile ve Bağlar</h2></div><div class="page-number">06</div></header>
    <article class="family-memory">
      <img src="assets/akaryu-mother-memory.png" alt="Anne ve çocuğun vedalaşma anısını gösteren görsel" loading="lazy">
      <div class="family-memory-copy"><div class="eyebrow">ANNE / HAFIZA KAYDI</div><blockquote>“Büyü ve güçlen, benim küçük Azukim.”</blockquote><p>Bir annenin sevgisi ve geleceğe dair dileği, dağınık hatıraların içinden kalan en sıcak seslerden biri.</p></div>
    </article>
    <h3 class="subhead">AİLE ÜYELERİ VE BAĞLAR</h3>
    <div class="guardian-grid">
      <article class="guardian-card"><span>01</span><h3>Anne</h3><p>“Büyü ve güçlen, benim küçük Azukim.”</p></article>
      <article class="guardian-card"><span>02</span><h3>Baba</h3><p>Koruyucu kolların hafızası.</p></article>
      <article class="guardian-card"><span>03</span><h3>1. Abi</h3><p>Korumacı kişi.</p></article>
      <article class="guardian-card"><span>04</span><h3>3. Kardeş / Abi</h3><p>Korumacı kişi.</p></article>
      <article class="guardian-card"><span>05</span><h3>Ablası / Sıcak Hatıra</h3><p>Saçını okşayan, sarılışıyla güven veren yakınlık.</p></article>
      <article class="guardian-card"><span>06</span><h3>Ablası / Sert Hatıra</h3><p>Keskin tavrının ardında kalan, sözsüz bir yumuşama.</p></article>
    </div>
  </div>
</section>

<section class="section" id="arsiv" data-title="Görsel Arşiv">
  <div class="content-wrap">
    <header class="page-head"><div><div class="eyebrow">MULTİMEDYA / TEMA ARŞİVİ</div><h2>Görsel &amp; Tema Arşivi</h2></div><div class="page-number">07</div></header>
    <div class="clip-grid">
      <div class="video-card">
        <video id="clip" src="assets/akaryu-clip.mp4" loop muted playsinline></video>
        <button id="playClip" aria-label="Videoyu oynat">▶</button>
      </div>
      <aside class="clip-info"><div class="eyebrow">MOTTO / A-01</div><h3>“Daha da ilerisine!”</h3></aside>
    </div>
    <h3 class="subhead">DÖRT TEMEL TEMALI ORTAM</h3>
    <div class="theme-grid">
      <article class="theme-card"><iframe src="https://www.youtube-nocookie.com/embed/4bwfFVV9X-A" title="Akaryu tema 1" allowfullscreen></iframe><div><span>TEMA // 01</span><h3>Savaş Başlangıcı</h3></div></article>
      <article class="theme-card"><iframe src="https://www.youtube-nocookie.com/embed/i8mLdsbTCkA" title="Akaryu tema 2" allowfullscreen></iframe><div><span>TEMA // 02</span><h3>İçgüdüsel Dönüşüm</h3></div></article>
      <article class="theme-card"><iframe src="https://www.youtube-nocookie.com/embed/lHVqoiG0CUU" title="Akaryu tema 3" allowfullscreen></iframe><div><span>TEMA // 03</span><h3>Tanrısal Baskı</h3></div></article>
      <article class="theme-card"><iframe src="https://www.youtube-nocookie.com/embed/Upsm3E2NUI8" title="Akaryu tema 4" allowfullscreen></iframe><div><span>TEMA // 04</span><h3>Efsanevi Yıkım</h3></div></article>
    </div>
  </div>
</section>`;

function goTo(id) {
  location.hash = id;
}

function activatePage(id) {
  const target = pages.find(p => p.id === id) ? id : "profil";
  document.querySelectorAll(".section").forEach(s => s.classList.toggle("active", s.id === target));
  document.querySelectorAll("#sideNav a").forEach(a => a.classList.toggle("active", a.dataset.page === target));
  document.querySelector(".progress-line span").style.width = `${((pages.findIndex(p => p.id === target) + 1) / pages.length) * 100}%`;
  document.querySelector("#sidebar").classList.remove("open");
  document.querySelector("#menuButton").classList.remove("open");
  window.scrollTo({ top:0, behavior:"instant" });
  app.focus({ preventScroll:true });
}

window.addEventListener("hashchange", () => activatePage(location.hash.slice(1)));
activatePage(location.hash.slice(1) || "profil");

document.querySelector("#menuButton").addEventListener("click", function(){
  this.classList.toggle("open");
  document.querySelector("#sidebar").classList.toggle("open");
});

const memoryTabs = [...document.querySelectorAll(".memory-tab")];
memoryTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    memoryTabs.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
      item.tabIndex = -1;
    });
    document.querySelectorAll(".memory-panel").forEach(panel => panel.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    tab.tabIndex = 0;
    document.querySelector("#" + tab.dataset.tab).classList.add("active");
  });

  tab.addEventListener("keydown", event => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % memoryTabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + memoryTabs.length) % memoryTabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = memoryTabs.length - 1;
    else return;

    event.preventDefault();
    memoryTabs[nextIndex].focus();
    memoryTabs[nextIndex].click();
  });
});

const clip = document.querySelector("#clip");
document.querySelector("#playClip").addEventListener("click", function(){
  if (clip.paused) { clip.play(); this.textContent = "Ⅱ"; }
  else { clip.pause(); this.textContent = "▶"; }
});

const soundButton = document.querySelector("#soundButton");
soundButton.addEventListener("click", () => {
  clip.muted = !clip.muted;
  document.querySelector("#soundLabel").textContent = clip.muted ? "SESSİZ" : "SES AÇIK";
});

const archiveStorageKey = "akaryu-memory-archive-revealed";
const archiveList = document.querySelector("#memoryArchiveList");
const archiveProgress = document.querySelector("#memoryArchiveProgress");
const archiveEmpty = document.querySelector("#memoryArchiveEmpty");
const revealMemoryButton = document.querySelector("#revealMemoryButton");
const resetMemoryButton = document.querySelector("#resetMemoryButton");
let archiveStorageUnavailable = false;

function readRevealedMemoryIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(archiveStorageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(id => typeof id === "string") : []);
  } catch {
    archiveStorageUnavailable = true;
    return new Set();
  }
}

const revealedMemoryIds = readRevealedMemoryIds();

function saveRevealedMemoryIds() {
  try {
    localStorage.setItem(archiveStorageKey, JSON.stringify([...revealedMemoryIds]));
  } catch {
    archiveStorageUnavailable = true;
  }
}

function renderMemoryArchive(memories) {
  const revealed = memories.filter(memory => revealedMemoryIds.has(memory.id));
  archiveList.replaceChildren();

  for (const memory of revealed) {
    const card = document.createElement("li");
    card.className = "memory-card";

    const label = document.createElement("small");
    label.textContent = memory.clue ? `İPUCU // ${memory.clue}` : "RP KAYDI";
    card.append(label);

    const title = document.createElement("h3");
    title.textContent = memory.title;
    card.append(title);

    const body = document.createElement("p");
    body.textContent = memory.body;
    card.append(body);
    archiveList.append(card);
  }

  const nextMemory = memories.find(memory => !revealedMemoryIds.has(memory.id));
  archiveProgress.textContent = memories.length
    ? `${revealed.length} / ${memories.length} kayıt açıldı`
    : "Henüz yeni kayıt yok";
  if (archiveStorageUnavailable) {
    archiveProgress.textContent += " · Bu tarayıcı ilerlemeyi saklayamıyor";
  }
  archiveEmpty.hidden = memories.length > 0;
  revealMemoryButton.disabled = !nextMemory;
  revealMemoryButton.textContent = nextMemory
    ? "SIRADAKİ KAYDI AÇ"
    : memories.length
      ? "TÜM KAYITLAR AÇILDI"
      : "KAYIT BEKLENİYOR";
  resetMemoryButton.hidden = revealed.length === 0;
}

async function loadMemoryArchive() {
  try {
    const response = await fetch("memories.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Arşiv dosyası yüklenemedi (${response.status}).`);
    }

    const memories = await response.json();
    if (
      !Array.isArray(memories) ||
      memories.some(memory =>
        !memory ||
        typeof memory.id !== "string" ||
        !memory.id.trim() ||
        typeof memory.title !== "string" ||
        !memory.title.trim() ||
        typeof memory.body !== "string" ||
        !memory.body.trim()
      ) ||
      new Set(memories.map(memory => memory.id)).size !== memories.length
    ) {
      throw new Error("memories.json kayıt biçimi geçersiz.");
    }

    renderMemoryArchive(memories);
    revealMemoryButton.addEventListener("click", () => {
      const nextMemory = memories.find(memory => !revealedMemoryIds.has(memory.id));
      if (!nextMemory) return;
      revealedMemoryIds.add(nextMemory.id);
      saveRevealedMemoryIds();
      renderMemoryArchive(memories);
    });
    resetMemoryButton.addEventListener("click", () => {
      revealedMemoryIds.clear();
      saveRevealedMemoryIds();
      renderMemoryArchive(memories);
      revealMemoryButton.focus();
    });
  } catch (error) {
    archiveProgress.textContent = "Arşiv yüklenemedi.";
    archiveEmpty.hidden = false;
    archiveEmpty.textContent = `${error.message} Sayfayı bir web sunucusu üzerinden açmayı ve memories.json dosyasını kontrol etmeyi dene.`;
    revealMemoryButton.disabled = true;
  }
}

loadMemoryArchive();

// =========================================================
    // DATA LAYER & LOCALSTORAGE PERSISTENCE
    // =========================================================
    const Veri = {
      KEY_ITEMS: "mahalleTakas_items_v2",
      KEY_OFFERS: "mahalleTakas_offers_v2",
      KEY_FAVS: "mahalleTakas_favs_v2",

      KATEGORILER: {
        "Kitap & Dergi": { emoji: "📚", renk: "#fde68a", chart: "#f59e0b" },
        "Elektronik": { emoji: "🎧", renk: "#bfdbfe", chart: "#3b82f6" },
        "Ev & Yaşam": { emoji: "🪴", renk: "#bbf7d0", chart: "#10b981" },
        "Spor & Hobi": { emoji: "🚲", renk: "#fecaca", chart: "#ef4444" },
        "Çocuk & Oyuncak": { emoji: "🧸", renk: "#fbcfe8", chart: "#ec4899" },
        "Giyim & Aksesuar": { emoji: "🧥", renk: "#ddd6fe", chart: "#8b5cf6" },
        "Mutfak & Bahçe": { emoji: "☕", renk: "#fed7aa", chart: "#f97316" },
        "Müzik & Sanat": { emoji: "🎸", renk: "#99f6e4", chart: "#14b8a6" }
      },

      VARSAYILAN_KAYITLAR: [
        {
          id: 101,
          ad: "Dağ Bisikleti Kaskı (M Beden)",
          kategori: "Spor & Hobi",
          mahalle: "Moda / Kadıköy",
          istek: "Kamp matı veya 2 adet bilim kurgu kitabı",
          sahibi: "Kerem Demir",
          durumEsya: "Sıfır Gibi",
          durum: "Aktif",
          tarih: "2026-12-18",
          aciklama: "Sadece iki kez kullanıldı, çiziksiz ve kutusuyla birlikte teslim edilir."
        },
        {
          id: 102,
          ad: "French Press + 2 Porselen Kupa",
          kategori: "Mutfak & Bahçe",
          mahalle: "Bahçelievler / Çankaya",
          istek: "Saksı çiçeği veya sukulent seti",
          sahibi: "Elif Yılmaz",
          durumEsya: "Yeni",
          durum: "Aktif",
          tarih: "2026-12-19",
          aciklama: "Hediye geldi, evde benzeri olduğu için hiç açılmadı."
        },
        {
          id: 103,
          ad: "Bluetooth Kulak Üstü Kulaklık",
          kategori: "Elektronik",
          mahalle: "Talas / Kayseri",
          istek: "Masa lambası veya ahşap kitaplık",
          sahibi: "Mert Aydın",
          durumEsya: "İyi",
          durum: "Aktif",
          tarih: "2026-12-20",
          aciklama: "Şarjı uzun gidiyor, pedleri temiz. Type-C kablosu mevcut."
        },
        {
          id: 104,
          ad: "Klasik Roman Seti (5 Kitap)",
          kategori: "Kitap & Dergi",
          mahalle: "Alsancak / Konak",
          istek: "Çocuklar için kutu oyunu",
          sahibi: "Zeynep Karaca",
          durumEsya: "İyi",
          durum: "Aktif",
          tarih: "2026-12-21",
          aciklama: "Sayfalarda çizik yok, temiz ciltli baskı."
        },
        {
          id: 105,
          ad: "Ahşap Montessori Blok Seti",
          kategori: "Çocuk & Oyuncak",
          mahalle: "Nilüfer / Özlüce",
          istek: "Büyük boy termos veya spor çantası",
          sahibi: "Seda Arslan",
          durumEsya: "Sıfır Gibi",
          durum: "Aktif",
          tarih: "2026-12-22",
          aciklama: "48 parçalı eksiksiz set, doğal ahşap boyalı."
        },
        {
          id: 106,
          ad: "Büyük Boy Monstera Saksı Bitkisi",
          kategori: "Ev & Yaşam",
          mahalle: "Beşiktaş / Sinanpaşa",
          istek: "Türk kahvesi makinesi cezvesi veya el aleti seti",
          sahibi: "Caner Özkan",
          durumEsya: "Yeni",
          durum: "Aktif",
          tarih: "2026-12-23",
          aciklama: "Seramik saksısıyla birlikte sağlıklı büyüyen salon bitkisi."
        },
        {
          id: 107,
          ad: "Su Geçirmez Yağmurluk (L)",
          kategori: "Giyim & Aksesuar",
          mahalle: "Karşıyaka / Bostanlı",
          istek: "Yoga matı veya dambıl seti",
          sahibi: "Buse Şahin",
          durumEsya: "Kullanılabilir",
          durum: "Pasif",
          tarih: "2026-12-15",
          aciklama: "Şu an ayırtıldığı için geçici olarak pasife alındı."
        },
        {
          id: 108,
          ad: "Ukulele (Kılıfı ile)",
          kategori: "Müzik & Sanat",
          mahalle: "Göztepe / Kadıköy",
          istek: "Resim şövalesi veya sulu boya seti",
          sahibi: "Emre Çelik",
          durumEsya: "İyi",
          durum: "Takas Edildi",
          tarih: "2026-12-12",
          aciklama: "Komşumuzla şövale karşılığında başarıyla takas edildi."
        }
      ],

      VARSAYILAN_TEKLIFLER: [
        {
          id: 501,
          itemId: 101,
          itemAd: "Dağ Bisikleti Kaskı (M Beden)",
          gonderen: "Burak T.",
          teklif: "Az kullanılmış Decathlon kamp matı",
          not: "Cumartesi öğleden sonra Moda sahilde buluşabiliriz.",
          tarih: "2026-12-23",
          durum: "Bekliyor"
        },
        {
          id: 502,
          itemId: 102,
          itemAd: "French Press + 2 Porselen Kupa",
          gonderen: "Aslı M.",
          teklif: "3'lü el yapımı sukulent seti",
          not: "Bahçelievler metro çıkışına getirebilirim.",
          tarih: "2026-12-24",
          durum: "Onaylandı"
        }
      ],

      readLS(key, fallback) {
        try {
          const raw = localStorage.getItem(key);
          if (!raw) return null;
          return JSON.parse(raw);
        } catch (e) {
          return null;
        }
      },

      writeLS(key, value) {
        try {
          localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
          // Storage blocked or full
        }
      },

      yukleItems() {
        let data = this.readLS(this.KEY_ITEMS);
        if (!Array.isArray(data) || data.length === 0) {
          data = this.VARSAYILAN_KAYITLAR.map(x => ({ ...x }));
          this.writeLS(this.KEY_ITEMS, data);
        }
        return data;
      },

      kaydetItems(arr) {
        this.writeLS(this.KEY_ITEMS, arr);
      },

      yukleOffers() {
        let data = this.readLS(this.KEY_OFFERS);
        if (!Array.isArray(data)) {
          data = this.VARSAYILAN_TEKLIFLER.map(x => ({ ...x }));
          this.writeLS(this.KEY_OFFERS, data);
        }
        return data;
      },

      kaydetOffers(arr) {
        this.writeLS(this.KEY_OFFERS, arr);
      },

      yukleFavs() {
        const data = this.readLS(this.KEY_FAVS);
        return Array.isArray(data) ? data : [];
      },

      kaydetFavs(arr) {
        this.writeLS(this.KEY_FAVS, arr);
      },

      yeniId(arr, base = 100) {
        return arr.reduce((m, x) => Math.max(m, Number(x.id) || 0), base) + 1;
      },

      bugun() {
        return new Date().toISOString().slice(0, 10);
      }
    };

    // =========================================================
    // STATE & REFERENCES
    // =========================================================
    let state = {
      view: "public",          // "public" | "admin"
      adminTab: "dashboard",   // "dashboard" | "items" | "form" | "offers"
      publicCat: "Hepsi",
      onlyFavs: false,
      editingId: null,
      pendingDeleteId: null,
      activeDetailId: null
    };

    let catChart = null;
    let statusChart = null;
    let toastTimer = null;

    // Helpers
    const $ = id => document.getElementById(id);

    function showToast(msg, isError = false) {
      const t = $("toast");
      t.textContent = msg;
      t.classList.toggle("err", isError);
      t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => t.classList.remove("show"), 2800);
    }

    function escapeHtml(str) {
      return String(str || "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }

    function statusClass(durum) {
      if (durum === "Takas Edildi") return "status-TakasEdildi";
      if (durum === "Onaylandı") return "status-Onaylandi";
      if (durum === "Reddedildi") return "status-Reddedildi";
      return "status-" + durum;
    }

    function openModal(id) {
      $(id).classList.remove("hidden");
    }

    function closeModal(id) {
      $(id).classList.add("hidden");
    }

    // Populate Category Selects
    function initCategoryDropdowns() {
      const cats = Object.keys(Veri.KATEGORILER);
      const pfCat = $("pf-kategori");
      const afCat = $("af-kategori");
      const fCat = $("admin-filter-cat");
      pfCat.innerHTML = "";
      afCat.innerHTML = "";
      fCat.innerHTML = '<option value="Hepsi">Tüm Kategoriler</option>';
      cats.forEach(c => {
        const em = Veri.KATEGORILER[c].emoji;
        pfCat.add(new Option(em + " " + c, c));
        afCat.add(new Option(em + " " + c, c));
        fCat.add(new Option(em + " " + c, c));
      });
      $("af-tarih").value = Veri.bugun();
    }

    // =========================================================
    // ROUTING (PUBLIC <-> ADMIN)
    // =========================================================
    function setView(view, tab = null) {
      state.view = view;
      if (view === "admin") {
        $("public-view").classList.add("hidden");
        $("admin-view").classList.remove("hidden");
        if (tab) setAdminTab(tab);
        else renderAdmin();
        try { window.location.hash = "#/admin"; } catch (e) {}
        window.scrollTo({ top: 0, behavior: "instant" });
      } else {
        $("admin-view").classList.add("hidden");
        $("public-view").classList.remove("hidden");
        renderPublic();
        try { window.location.hash = "#/"; } catch (e) {}
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      $("mobile-drawer").classList.remove("open");
    }

    function setAdminTab(tab) {
      state.adminTab = tab;
      ["dashboard", "items", "form", "offers"].forEach(t => {
        $("tab-" + t).classList.toggle("hidden", t !== tab);
      });
      document.querySelectorAll(".sidebar-btn[data-tab]").forEach(btn => {
        btn.classList.toggle("active", btn.dataset.tab === tab);
      });
      const titles = {
        dashboard: "Dashboard — Genel Bakış",
        items: "Kayıt Listesi (CRUD)",
        form: state.editingId ? `Kaydı Düzenle (#${state.editingId})` : "Yeni Kayıt Ekle",
        offers: "Gelen Takas Teklifleri"
      };
      $("admin-page-title").textContent = titles[tab] || "Yönetim Paneli";
      $("admin-sidebar").classList.remove("open");
      $("sidebar-backdrop").classList.remove("open");
      renderAdmin();
    }

    // =========================================================
    // PUBLIC SITE RENDERING
    // =========================================================
    function renderPublic() {
      const items = Veri.yukleItems();
      const offers = Veri.yukleOffers();
      const favs = Veri.yukleFavs();
      const activeItems = items.filter(i => i.durum === "Aktif");
      const doneItems = items.filter(i => i.durum === "Takas Edildi");
      const hoods = new Set(items.map(i => i.mahalle.trim().toLowerCase()));

      // Stats
      $("header-active-count").textContent = activeItems.length;
      $("hero-stat-active").textContent = activeItems.length;
      $("hero-stat-hood").textContent = hoods.size;
      $("hero-stat-done").textContent = doneItems.length;
      $("hero-stat-offers").textContent = offers.length;
      $("fav-count").textContent = activeItems.filter(i => favs.includes(i.id)).length;
      $("fav-filter-btn").style.background = state.onlyFavs ? "#ffe4e6" : "#fff";
      $("fav-filter-btn").style.borderColor = state.onlyFavs ? "#fda4af" : "var(--border)";

      // Category Chips
      const chipsEl = $("public-chips");
      chipsEl.innerHTML = "";
      ["Hepsi", ...Object.keys(Veri.KATEGORILER)].forEach(cat => {
        const count = cat === "Hepsi"
          ? activeItems.length
          : activeItems.filter(i => i.kategori === cat).length;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "chip";
        btn.setAttribute("aria-pressed", String(state.publicCat === cat));
        const label = cat === "Hepsi" ? "Hepsi" : `${Veri.KATEGORILER[cat].emoji} ${cat}`;
        btn.innerHTML = `${escapeHtml(label)} <span class="chip-count">${count}</span>`;
        btn.addEventListener("click", () => {
          state.publicCat = cat;
          renderPublic();
        });
        chipsEl.appendChild(btn);
      });

      // Filter & Sort
      const q = $("public-search").value.trim().toLowerCase();
      const sort = $("public-sort").value;
      let filtered = activeItems.filter(item => {
        if (state.publicCat !== "Hepsi" && item.kategori !== state.publicCat) return false;
        if (state.onlyFavs && !favs.includes(item.id)) return false;
        if (!q) return true;
        const hay = `${item.ad} ${item.mahalle} ${item.sahibi} ${item.istek} ${item.kategori}`.toLowerCase();
        return hay.includes(q);
      });

      filtered.sort((a, b) => {
        if (sort === "oldest") return a.id - b.id;
        if (sort === "alpha") return a.ad.localeCompare(b.ad, "tr");
        if (sort === "hood") return a.mahalle.localeCompare(b.mahalle, "tr");
        return b.id - a.id;
      });

      // Cards
      const listEl = $("public-list");
      listEl.innerHTML = "";
      $("public-empty").classList.toggle("hidden", filtered.length > 0);

      filtered.forEach(item => {
        const meta = Veri.KATEGORILER[item.kategori] || { emoji: "📦", renk: "#e2e8f0" };
        const isFav = favs.includes(item.id);
        const card = document.createElement("article");
        card.className = "item-card";
        card.innerHTML = `
          <div class="card-top">
            <div class="card-emoji" style="background:${meta.renk};" aria-hidden="true">${meta.emoji}</div>
            <div class="card-top-right">
              <span class="cond-badge">${escapeHtml(item.durumEsya || "İyi")}</span>
              <button type="button" class="fav-btn ${isFav ? "active" : ""}" data-fav="${item.id}" aria-label="Favoriye ekle">${isFav ? "❤️" : "🤍"}</button>
            </div>
          </div>
          <h3>${escapeHtml(item.ad)}</h3>
          <div class="card-meta">
            <span>📍 ${escapeHtml(item.mahalle)}</span>
            <span>👤 ${escapeHtml(item.sahibi)}</span>
          </div>
          ${item.aciklama ? `<p class="card-desc">${escapeHtml(item.aciklama)}</p>` : ""}
          <div class="swap-box">
            <strong>Karşılığında İstenen</strong>
            ${escapeHtml(item.istek)}
          </div>
          <div class="card-footer">
            <span class="card-date">📅 ${escapeHtml(item.tarih)}</span>
            <div class="card-actions">
              <button type="button" class="btn btn-ghost" data-detail="${item.id}">Detay</button>
              <button type="button" class="btn btn-primary" data-offer="${item.id}">Teklif Et</button>
            </div>
          </div>
        `;
        listEl.appendChild(card);
      });
    }

    // Event delegation for public cards
    $("public-list").addEventListener("click", e => {
      const favBtn = e.target.closest("[data-fav]");
      if (favBtn) {
        const id = Number(favBtn.dataset.fav);
        let favs = Veri.yukleFavs();
        if (favs.includes(id)) {
          favs = favs.filter(x => x !== id);
          showToast("Favorilerden çıkarıldı.");
        } else {
          favs.push(id);
          showToast("❤️ Favorilere eklendi!");
        }
        Veri.kaydetFavs(favs);
        renderPublic();
        return;
      }

      const detailBtn = e.target.closest("[data-detail]");
      if (detailBtn) {
        openDetailModal(Number(detailBtn.dataset.detail));
        return;
      }

      const offerBtn = e.target.closest("[data-offer]");
      if (offerBtn) {
        openOfferModal(Number(offerBtn.dataset.offer));
      }
    });

    function openDetailModal(id) {
      const item = Veri.yukleItems().find(x => x.id === id);
      if (!item) return;
      state.activeDetailId = id;
      const meta = Veri.KATEGORILER[item.kategori] || { emoji: "📦", renk: "#e2e8f0" };
      $("detail-modal-title").textContent = `${meta.emoji} ${item.ad}`;
      $("detail-modal-body").innerHTML = `
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;">
          <span class="id-chip">ID #${item.id}</span>
          <span class="cond-badge">${escapeHtml(item.kategori)}</span>
          <span class="cond-badge" style="background:#fef3c7;color:#92400e;">${escapeHtml(item.durumEsya || "İyi")}</span>
        </div>
        <div style="display:grid;gap:10px;font-size:0.95rem;">
          <div><strong>Mahalle:</strong> ${escapeHtml(item.mahalle)}</div>
          <div><strong>Sahibi:</strong> ${escapeHtml(item.sahibi)}</div>
          <div><strong>Karşılığında İstenen:</strong> ${escapeHtml(item.istek)}</div>
          <div><strong>Yayın Tarihi:</strong> ${escapeHtml(item.tarih)}</div>
          ${item.aciklama ? `<div style="background:var(--bg);padding:12px;border-radius:10px;margin-top:4px;"><strong>Açıklama:</strong><br>${escapeHtml(item.aciklama)}</div>` : ""}
        </div>
      `;
      openModal("detail-modal");
    }

    $("detail-offer-btn").addEventListener("click", () => {
      closeModal("detail-modal");
      if (state.activeDetailId) openOfferModal(state.activeDetailId);
    });

    function openOfferModal(id) {
      const item = Veri.yukleItems().find(x => x.id === id);
      if (!item) return;
      $("of-item-id").value = item.id;
      $("of-sender").value = "";
      $("of-offered").value = "";
      $("of-note").value = "";
      $("err-of-sender").textContent = "";
      $("err-of-offered").textContent = "";
      $("offer-item-preview").innerHTML = `<strong>${escapeHtml(item.ad)}</strong><br><span style="color:var(--ink-muted);">📍 ${escapeHtml(item.mahalle)} · İstediği: ${escapeHtml(item.istek)}</span>`;
      openModal("offer-modal");
    }

    $("offer-form").addEventListener("submit", e => {
      e.preventDefault();
      const sender = $("of-sender").value.trim();
      const offered = $("of-offered").value.trim();
      let ok = true;
      $("err-of-sender").textContent = "";
      $("err-of-offered").textContent = "";
      if (sender.length < 2) { $("err-of-sender").textContent = "Lütfen adınızı girin."; ok = false; }
      if (offered.length < 2) { $("err-of-offered").textContent = "Teklif ettiğiniz eşyayı yazın."; ok = false; }
      if (!ok) return;

      const itemId = Number($("of-item-id").value);
      const item = Veri.yukleItems().find(x => x.id === itemId);
      if (!item) return;

      const offers = Veri.yukleOffers();
      offers.push({
        id: Veri.yeniId(offers, 500),
        itemId: item.id,
        itemAd: item.ad,
        gonderen: sender,
        teklif: offered,
        not: $("of-note").value.trim(),
        tarih: Veri.bugun(),
        durum: "Bekliyor"
      });
      Veri.kaydetOffers(offers);
      closeModal("offer-modal");
      renderPublic();
      updateSidebarBadges();
      showToast("🤝 Takas teklifin gönderildi ve Yönetim Paneli'ne iletildi!");
    });

    // Public Add Item Form
    $("public-form").addEventListener("submit", e => {
      e.preventDefault();
      const fields = [
        { id: "pf-ad", err: "err-pf-ad", msg: "Eşya adı en az 2 karakter olmalı." },
        { id: "pf-mahalle", err: "err-pf-mahalle", msg: "Mahalle alanı zorunludur." },
        { id: "pf-istek", err: "err-pf-istek", msg: "Karşılığında ne istediğinizi yazın." },
        { id: "pf-sahibi", err: "err-pf-sahibi", msg: "Adınız zorunludur." }
      ];
      let valid = true;
      fields.forEach(f => {
        const el = $(f.id);
        const er = $(f.err);
        el.classList.remove("invalid");
        er.textContent = "";
        if (el.value.trim().length < 2) {
          el.classList.add("invalid");
          er.textContent = f.msg;
          valid = false;
        }
      });
      if (!valid) {
        showToast("Lütfen zorunlu alanları doldurun.", true);
        return;
      }

      const items = Veri.yukleItems();
      const newItem = {
        id: Veri.yeniId(items, 100),
        ad: $("pf-ad").value.trim(),
        kategori: $("pf-kategori").value,
        mahalle: $("pf-mahalle").value.trim(),
        durumEsya: $("pf-durumEsya").value,
        istek: $("pf-istek").value.trim(),
        sahibi: $("pf-sahibi").value.trim(),
        durum: "Aktif",
        tarih: Veri.bugun(),
        aciklama: $("pf-aciklama").value.trim()
      };
      items.push(newItem);
      Veri.kaydetItems(items);
      $("public-form").reset();
      state.publicCat = "Hepsi";
      state.onlyFavs = false;
      $("public-search").value = "";
      renderPublic();
      updateSidebarBadges();
      showToast(`✅ "${newItem.ad}" (#${newItem.id}) listeye eklendi!`);
      $("ilanlar").scrollIntoView({ behavior: "smooth" });
    });

    // =========================================================
    // ADMIN PANEL RENDERING
    // =========================================================
    function updateSidebarBadges() {
      const items = Veri.yukleItems();
      const offers = Veri.yukleOffers();
      $("sb-total-count").textContent = items.length;
      const pending = offers.filter(o => o.durum === "Bekliyor").length;
      $("sb-offer-count").textContent = pending;
      $("sb-offer-count").style.display = pending > 0 ? "inline-block" : "none";
    }

    function renderAdmin() {
      const items = Veri.yukleItems();
      const offers = Veri.yukleOffers();
      updateSidebarBadges();

      // KPIs
      const activeCount = items.filter(i => i.durum === "Aktif").length;
      const passiveCount = items.filter(i => i.durum === "Pasif").length;
      const doneCount = items.filter(i => i.durum === "Takas Edildi").length;
      const pendingOffers = offers.filter(o => o.durum === "Bekliyor").length;

      $("kpi-total").textContent = items.length;
      $("kpi-active").textContent = activeCount;
      $("kpi-inactive").textContent = passiveCount + doneCount;
      $("kpi-inactive-sub").textContent = `${passiveCount} pasif · ${doneCount} takas edildi`;
      $("kpi-offers").textContent = offers.length;
      $("kpi-offers-sub").textContent = `${pendingOffers} onay bekliyor`;

      if (state.adminTab === "dashboard") {
        renderCharts(items);
        renderRecentRecords(items);
      } else if (state.adminTab === "items") {
        renderAdminTable(items);
      } else if (state.adminTab === "offers") {
        renderOffersTable(offers);
      }
    }

    function renderCharts(items) {
      if (typeof Chart === "undefined") return;

      // Category counts
      const catCounts = {};
      Object.keys(Veri.KATEGORILER).forEach(k => catCounts[k] = 0);
      items.forEach(i => {
        catCounts[i.kategori] = (catCounts[i.kategori] || 0) + 1;
      });
      const activeCats = Object.entries(catCounts).filter(([, v]) => v > 0);
      $("cat-count-label").textContent = `${activeCats.length} aktif kategori`;

      const catLabels = activeCats.map(([k]) => k);
      const catValues = activeCats.map(([, v]) => v);
      const catColors = activeCats.map(([k]) => (Veri.KATEGORILER[k] || {}).chart || "#94a3b8");

      if (catChart) catChart.destroy();
      catChart = new Chart($("chart-categories"), {
        type: "doughnut",
        data: {
          labels: catLabels,
          datasets: [{ data: catValues, backgroundColor: catColors, borderWidth: 2, borderColor: "#fff" }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: "bottom", labels: { boxWidth: 12, font: { family: "Inter", size: 11 } } }
          }
        }
      });

      // Status breakdown
      const sAktif = items.filter(i => i.durum === "Aktif").length;
      const sPasif = items.filter(i => i.durum === "Pasif").length;
      const sDone = items.filter(i => i.durum === "Takas Edildi").length;

      if (statusChart) statusChart.destroy();
      statusChart = new Chart($("chart-status"), {
        type: "bar",
        data: {
          labels: ["Aktif", "Pasif", "Takas Edildi"],
          datasets: [{
            label: "Kayıt Sayısı",
            data: [sAktif, sPasif, sDone],
            backgroundColor: ["#16a34a", "#f59e0b", "#2563eb"],
            borderRadius: 8
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1, precision: 0 } }
          }
        }
      });
    }

    function renderRecentRecords(items) {
      const container = $("recent-records-list");
      container.innerHTML = "";
      const recent = [...items].sort((a, b) => b.id - a.id).slice(0, 5);
      if (recent.length === 0) {
        container.innerHTML = '<div style="color:#64748b;font-size:0.9rem;">Henüz kayıt yok.</div>';
        return;
      }
      recent.forEach(item => {
        const meta = Veri.KATEGORILER[item.kategori] || { emoji: "📦", renk: "#e2e8f0" };
        const row = document.createElement("div");
        row.className = "recent-item";
        row.innerHTML = `
          <div class="recent-item-left">
            <div class="recent-emoji" style="background:${meta.renk};">${meta.emoji}</div>
            <div style="min-width:0;">
              <div class="recent-title"><span class="id-chip" style="margin-right:6px;">#${item.id}</span>${escapeHtml(item.ad)}</div>
              <div class="recent-sub">${escapeHtml(item.mahalle)} · ${escapeHtml(item.sahibi)} · ${escapeHtml(item.tarih)}</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0;">
            <span class="status-pill ${statusClass(item.durum)}">${escapeHtml(item.durum)}</span>
            <button type="button" class="btn-admin-sm btn-edit" data-edit="${item.id}">Düzenle</button>
          </div>
        `;
        container.appendChild(row);
      });
    }

    function renderAdminTable(items) {
      const q = $("admin-search").value.trim().toLowerCase();
      const cat = $("admin-filter-cat").value;
      const st = $("admin-filter-status").value;

      const filtered = [...items]
        .filter(item => {
          if (cat !== "Hepsi" && item.kategori !== cat) return false;
          if (st !== "Hepsi" && item.durum !== st) return false;
          if (!q) return true;
          const hay = `#${item.id} ${item.id} ${item.ad} ${item.kategori} ${item.mahalle} ${item.istek} ${item.sahibi} ${item.durum} ${item.durumEsya}`.toLowerCase();
          return hay.includes(q);
        })
        .sort((a, b) => b.id - a.id);

      $("table-filtered-count").textContent = filtered.length;
      const tbody = $("admin-table-body");
      tbody.innerHTML = "";
      $("admin-table-empty").classList.toggle("hidden", filtered.length > 0);

      filtered.forEach(item => {
        const meta = Veri.KATEGORILER[item.kategori] || { emoji: "📦" };
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><span class="id-chip">#${item.id}</span></td>
          <td><strong>${escapeHtml(item.ad)}</strong></td>
          <td>${meta.emoji} ${escapeHtml(item.kategori)}</td>
          <td>${escapeHtml(item.mahalle)}</td>
          <td>${escapeHtml(item.istek)}</td>
          <td>${escapeHtml(item.sahibi)}</td>
          <td>${escapeHtml(item.durumEsya || "İyi")}</td>
          <td><span class="status-pill ${statusClass(item.durum)}">${escapeHtml(item.durum)}</span></td>
          <td style="white-space:nowrap;">${escapeHtml(item.tarih)}</td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn-admin-sm btn-edit" data-edit="${item.id}" title="Düzenle">✏️ Düzenle</button>
              <button type="button" class="btn-admin-sm btn-toggle" data-toggle="${item.id}" title="Aktif/Pasif Değiştir">⚡</button>
              <button type="button" class="btn-admin-sm btn-delete" data-delete="${item.id}" title="Sil">🗑️ Sil</button>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function renderOffersTable(offers) {
      $("offers-total-label").textContent = offers.length;
      const tbody = $("offers-table-body");
      tbody.innerHTML = "";
      $("offers-empty").classList.toggle("hidden", offers.length > 0);

      [...offers].sort((a, b) => b.id - a.id).forEach(of => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td><span class="id-chip">#${of.id}</span></td>
          <td><strong>${escapeHtml(of.itemAd)}</strong><div style="font-size:0.75rem;color:#64748b;">İlan #${of.itemId}</div></td>
          <td>${escapeHtml(of.gonderen)}</td>
          <td>${escapeHtml(of.teklif)}${of.not ? `<div style="font-size:0.78rem;color:#64748b;margin-top:2px;">"${escapeHtml(of.not)}"</div>` : ""}</td>
          <td style="white-space:nowrap;">${escapeHtml(of.tarih)}</td>
          <td><span class="status-pill ${statusClass(of.durum)}">${escapeHtml(of.durum)}</span></td>
          <td>
            <div class="row-actions">
              <button type="button" class="btn-admin-sm btn-edit" style="background:#dcfce7;color:#15803d;border-color:#bbf7d0;" data-offer-act="Onaylandı" data-oid="${of.id}">✓ Onayla</button>
              <button type="button" class="btn-admin-sm btn-delete" data-offer-act="Reddedildi" data-oid="${of.id}">✕ Reddet</button>
            </div>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    // Delegated actions for Admin recent list & table
    function handleAdminActionClick(e) {
      const editBtn = e.target.closest("[data-edit]");
      if (editBtn) {
        startEditRecord(Number(editBtn.dataset.edit));
        return;
      }
      const toggleBtn = e.target.closest("[data-toggle]");
      if (toggleBtn) {
        const id = Number(toggleBtn.dataset.toggle);
        const items = Veri.yukleItems();
        const item = items.find(x => x.id === id);
        if (!item) return;
        item.durum = item.durum === "Aktif" ? "Pasif" : "Aktif";
        Veri.kaydetItems(items);
        renderAdmin();
        showToast(`⚡ #${id} durumu "${item.durum}" olarak güncellendi.`);
        return;
      }
      const delBtn = e.target.closest("[data-delete]");
      if (delBtn) {
        promptDeleteRecord(Number(delBtn.dataset.delete));
        return;
      }
      const offerActBtn = e.target.closest("[data-offer-act]");
      if (offerActBtn) {
        const oid = Number(offerActBtn.dataset.oid);
        const newStatus = offerActBtn.dataset.offerAct;
        const offers = Veri.yukleOffers();
        const of = offers.find(x => x.id === oid);
        if (!of) return;
        of.durum = newStatus;
        Veri.kaydetOffers(offers);
        renderAdmin();
        showToast(`Teklif #${oid} "${newStatus}" olarak işaretlendi.`);
      }
    }

    $("admin-table-body").addEventListener("click", handleAdminActionClick);
    $("recent-records-list").addEventListener("click", handleAdminActionClick);
    $("offers-table-body").addEventListener("click", handleAdminActionClick);

    // =========================================================
    // CREATE & UPDATE FORM LOGIC
    // =========================================================
    function clearAdminFormErrors() {
      ["af-ad", "af-mahalle", "af-istek", "af-sahibi"].forEach(id => {
        $(id).classList.remove("invalid");
      });
      ["err-af-ad", "err-af-mahalle", "err-af-istek", "err-af-sahibi"].forEach(id => {
        $(id).textContent = "";
      });
    }

    function resetAdminForm() {
      state.editingId = null;
      $("af-id").value = "";
      $("admin-form").reset();
      $("af-tarih").value = Veri.bugun();
      $("af-durum").value = "Aktif";
      $("af-durumEsya").value = "İyi";
      $("edit-banner").classList.add("hidden");
      $("admin-form-title").textContent = "Yeni Kayıt Ekle";
      $("admin-submit-btn").textContent = "💾 Kaydı Ekle";
      $("admin-page-title").textContent = "Yeni Kayıt Ekle";
      clearAdminFormErrors();
    }

    function startEditRecord(id) {
      const item = Veri.yukleItems().find(x => x.id === id);
      if (!item) return;
      state.editingId = id;
      clearAdminFormErrors();

      $("af-id").value = item.id;
      $("af-ad").value = item.ad;
      $("af-kategori").value = item.kategori;
      $("af-mahalle").value = item.mahalle;
      $("af-istek").value = item.istek;
      $("af-sahibi").value = item.sahibi;
      $("af-durumEsya").value = item.durumEsya || "İyi";
      $("af-durum").value = item.durum || "Aktif";
      $("af-tarih").value = item.tarih || Veri.bugun();
      $("af-aciklama").value = item.aciklama || "";

      $("edit-banner").classList.remove("hidden");
      $("edit-banner-text").textContent = `#${item.id} — ${item.ad}`;
      $("admin-form-title").textContent = `Kaydı Düzenle (#${item.id})`;
      $("admin-submit-btn").textContent = "✅ Değişiklikleri Güncelle";
      setAdminTab("form");
    }

    $("admin-form").addEventListener("submit", e => {
      e.preventDefault();
      clearAdminFormErrors();

      const checks = [
        { id: "af-ad", err: "err-af-ad", msg: "Eşya adı zorunludur (en az 2 karakter)." },
        { id: "af-mahalle", err: "err-af-mahalle", msg: "Mahalle alanı zorunludur." },
        { id: "af-istek", err: "err-af-istek", msg: "Karşılığında istenen alan zorunludur." },
        { id: "af-sahibi", err: "err-af-sahibi", msg: "Sahibi (komşu adı) zorunludur." }
      ];
      let valid = true;
      checks.forEach(c => {
        const el = $(c.id);
        if (el.value.trim().length < 2) {
          el.classList.add("invalid");
          $(c.err).textContent = c.msg;
          valid = false;
        }
      });
      if (!valid) {
        showToast("Lütfen zorunlu alanları kontrol edin.", true);
        return;
      }

      const items = Veri.yukleItems();
      const payload = {
        ad: $("af-ad").value.trim(),
        kategori: $("af-kategori").value,
        mahalle: $("af-mahalle").value.trim(),
        istek: $("af-istek").value.trim(),
        sahibi: $("af-sahibi").value.trim(),
        durumEsya: $("af-durumEsya").value,
        durum: $("af-durum").value,
        tarih: $("af-tarih").value || Veri.bugun(),
        aciklama: $("af-aciklama").value.trim()
      };

      if (state.editingId !== null) {
        const idx = items.findIndex(x => x.id === state.editingId);
        if (idx !== -1) {
          items[idx] = { id: state.editingId, ...payload };
          Veri.kaydetItems(items);
          showToast(`✅ Kayıt #${state.editingId} güncellendi ve siteye yansıtıldı!`);
        }
      } else {
        const newId = Veri.yeniId(items, 100);
        items.push({ id: newId, ...payload });
        Veri.kaydetItems(items);
        showToast(`🎉 Yeni kayıt #${newId} başarıyla eklendi!`);
      }

      resetAdminForm();
      setAdminTab("items");
    });

    // =========================================================
    // DELETE WITH IN-PAGE CONFIRMATION MODAL
    // =========================================================
    function promptDeleteRecord(id) {
      const item = Veri.yukleItems().find(x => x.id === id);
      if (!item) return;
      state.pendingDeleteId = id;
      $("delete-target-info").innerHTML = `<strong>#${item.id} — ${escapeHtml(item.ad)}</strong><br>${escapeHtml(item.kategori)} · ${escapeHtml(item.mahalle)} · ${escapeHtml(item.sahibi)}`;
      openModal("delete-modal");
    }

    $("confirm-delete-btn").addEventListener("click", () => {
      if (state.pendingDeleteId === null) return;
      const id = state.pendingDeleteId;
      const items = Veri.yukleItems().filter(x => x.id !== id);
      Veri.kaydetItems(items);
      const favs = Veri.yukleFavs().filter(x => x !== id);
      Veri.kaydetFavs(favs);
      if (state.editingId === id) resetAdminForm();
      state.pendingDeleteId = null;
      closeModal("delete-modal");
      renderAdmin();
      showToast(`🗑️ Kayıt #${id} silindi ve ana siteden kaldırıldı.`);
    });

    // =========================================================
    // EXPORT & RESET TOOLS
    // =========================================================
    function downloadFile(content, filename, mime) {
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    }

    $("btn-export-csv").addEventListener("click", () => {
      const items = Veri.yukleItems();
      const headers = ["ID", "Eşya Adı", "Kategori", "Mahalle", "Karşılığında", "Sahibi", "Eşya Durumu", "Yayın Durumu", "Tarih", "Açıklama"];
      const rows = items.map(i =>
        [i.id, i.ad, i.kategori, i.mahalle, i.istek, i.sahibi, i.durumEsya || "", i.durum, i.tarih, i.aciklama || ""]
          .map(v => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      );
      downloadFile("\uFEFF" + headers.join(",") + "\n" + rows.join("\n"), "mahalle-takas-kayitlar.csv", "text/csv;charset=utf-8");
      showToast("📥 CSV dosyası indirildi!");
    });

    $("btn-export-json").addEventListener("click", () => {
      const backup = {
        exportedAt: new Date().toISOString(),
        items: Veri.yukleItems(),
        offers: Veri.yukleOffers()
      };
      downloadFile(JSON.stringify(backup, null, 2), "mahalle-takas-yedek.json", "application/json");
      showToast("💾 JSON yedeği indirildi!");
    });

    $("btn-reset-demo").addEventListener("click", () => openModal("reset-modal"));
    $("confirm-reset-btn").addEventListener("click", () => {
      Veri.kaydetItems(Veri.VARSAYILAN_KAYITLAR.map(x => ({ ...x })));
      Veri.kaydetOffers(Veri.VARSAYILAN_TEKLIFLER.map(x => ({ ...x })));
      Veri.kaydetFavs([]);
      resetAdminForm();
      closeModal("reset-modal");
      renderAdmin();
      showToast("🔄 Varsayılan demo verileri geri yüklendi.");
    });

    // =========================================================
    // EVENT BINDINGS
    // =========================================================
    $("open-admin-btn").addEventListener("click", () => setView("admin", "dashboard"));
    $("open-admin-btn-mobile").addEventListener("click", () => setView("admin", "dashboard"));
    $("footer-admin-btn").addEventListener("click", () => setView("admin", "dashboard"));
    $("back-to-site-btn").addEventListener("click", () => setView("public"));
    $("topbar-back-site").addEventListener("click", () => setView("public"));

    $("mobile-menu-btn").addEventListener("click", () => $("mobile-drawer").classList.toggle("open"));
    $("sidebar-toggle").addEventListener("click", () => {
      $("admin-sidebar").classList.toggle("open");
      $("sidebar-backdrop").classList.toggle("open");
    });
    $("sidebar-backdrop").addEventListener("click", () => {
      $("admin-sidebar").classList.remove("open");
      $("sidebar-backdrop").classList.remove("open");
    });

    document.querySelectorAll(".sidebar-btn[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (btn.dataset.tab === "form" && state.adminTab !== "form") resetAdminForm();
        setAdminTab(btn.dataset.tab);
      });
    });

    $("topbar-new-record").addEventListener("click", () => { resetAdminForm(); setAdminTab("form"); });
    $("table-new-btn").addEventListener("click", () => { resetAdminForm(); setAdminTab("form"); });
    $("dash-view-all-btn").addEventListener("click", () => setAdminTab("items"));
    $("cancel-edit-top").addEventListener("click", () => { resetAdminForm(); setAdminTab("items"); });
    $("admin-reset-btn").addEventListener("click", resetAdminForm);

    $("public-search").addEventListener("input", renderPublic);
    $("public-sort").addEventListener("change", renderPublic);
    $("fav-filter-btn").addEventListener("click", () => {
      state.onlyFavs = !state.onlyFavs;
      renderPublic();
    });

    $("admin-search").addEventListener("input", () => renderAdminTable(Veri.yukleItems()));
    $("admin-filter-cat").addEventListener("change", () => renderAdminTable(Veri.yukleItems()));
    $("admin-filter-status").addEventListener("change", () => renderAdminTable(Veri.yukleItems()));

    document.querySelectorAll("[data-close]").forEach(btn => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });
    document.querySelectorAll(".modal-backdrop").forEach(bd => {
      bd.addEventListener("click", e => {
        if (e.target === bd) bd.classList.add("hidden");
      });
    });

    document.addEventListener("keydown", e => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach(m => m.classList.add("hidden"));
      }
    });

    // Live cross-tab sync via localStorage
    window.addEventListener("storage", e => {
      if (e.key === Veri.KEY_ITEMS || e.key === Veri.KEY_OFFERS) {
        if (state.view === "admin") renderAdmin();
        else renderPublic();
      }
    });

    // Hash routing support
    function handleInitialHash() {
      if (window.location.hash === "#/admin") {
        setView("admin", "dashboard");
      } else {
        setView("public");
      }
    }

    initCategoryDropdowns();
    handleInitialHash();

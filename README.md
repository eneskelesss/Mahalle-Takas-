# Mahalle Takas — Komşu Takas Platformu & Yönetim Paneli (CRUD)

Kullanmadığınız eşyaları mahallenizdeki komşularla ücretsiz takas edebileceğiniz, **tam CRUD özellikli Yönetim Paneli** ve `localStorage` veri kalıcılığına sahip web uygulaması.

## Dosya Yapısı
- `index.html` — Ana site (Vitrin, arama/filtreleme, favoriler, ilan ekleme ve takas teklif formu)
- `admin.html` — Yönetim Paneli doğrudan açılış sayfası (`#/admin`)
- `style.css` — Tüm tasarım, responsive düzen ve yönetim paneli stilleri
- `script.js` — Veri katmanı (`localStorage`), CRUD işlemleri, grafikler (Chart.js) ve modal yönetimi

## Özellikler
1. **Dashboard (Yönetim Paneli Ana Sayfası)**
   - Sol tarafta sabit/mobil uyumlu dikey navigasyon menüsü
   - Dinamik istatistik kartları (Toplam Kayıt, Aktif İlan, Pasif/Takas Edildi, Takas Teklifleri)
   - Kategori dağılımı ve yayın durumu grafikleri (Chart.js)
   - Son eklenen kayıtlar listesi ve "Ana Siteye Dön" butonu
2. **Veri Ekleme (Create)**
   - 8 veri alanlı doğrulamalı form (Eşya Adı, Kategori, Mahalle, Karşılığında İstenen, Sahibi, Eşya Durumu, Yayın Durumu, Kayıt Tarihi + Açıklama)
3. **Veri Listeleme (Read)**
   - Benzersiz ID değerli responsive tablo
   - Anlık arama, kategori filtresi ve durum filtresi
   - Her satırda Düzenle, Aktif/Pasif Değiştir ve Sil butonları
4. **Veri Güncelleme (Update)**
   - Düzenle butonuna basıldığında mevcut veriler forma aktarılır; güncelleme anında tabloya ve ana siteye yansır
5. **Veri Silme (Delete)**
   - Silme işlemi öncesinde onay penceresi açılır; silinen kayıt panelden ve siteden kaldırılır
6. **Veri Kalıcılığı**
   - Tüm kayıtlar, takas teklifleri ve favoriler `localStorage` üzerinde saklanır ve sayfa yenilendiğinde kaybolmaz
   - Sekmeler arası canlı senkronizasyon (`storage` eventi)
   - CSV dışa aktarma, JSON yedek alma ve demo verilerini sıfırlama araçları

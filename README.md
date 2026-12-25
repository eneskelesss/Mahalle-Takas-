# Mahalle Takas

## Proje Fikri
Mahalle Takas, aynı mahallede yaşayan insanların kullanmadığı eşyaları birbiriyle takas edebileceği bir web sitesidir. Amaç, işe yaramayan eşyaların çöpe gitmesi yerine ihtiyacı olan birine ulaşmasını sağlamaktır.

## Yapılanlar
- Proje fikri belirlendi.
- Site HTML, CSS ve JavaScript ile hazırlandı ve GitHub'a yüklendi.
- Eşyalar kartlar halinde listeleniyor; arama ve kategori filtresi çalışıyor.
- Eşya ekleme formu çalışıyor.
- Veriler `localStorage` içinde saklanıyor, sayfa yenilenince kaybolmuyor.
- Yönetim paneli (`admin.html`) eklendi:
  - Dashboard: istatistik kartları, toplam kayıt sayısı, son eklenen kayıtlar, ana siteye dönüş butonu
  - Ekleme (Create): 6 alanlı form, zorunlu alan kontrolü
  - Listeleme (Read): tablo, benzersiz ID, arama
  - Güncelleme (Update): düzenle butonuyla bilgiler forma aktarılır
  - Silme (Delete): silmeden önce onay alınır
- Panelde yapılan değişiklikler ana siteye yansıyor ("Takas edildi" durumundaki kayıtlar sitede gösterilmez, silinen kayıtlar kalkar).

## Yapılacaklar
- Fotoğraf ekleme
- Gerçek takas teklifi gönderme
- Verilerin ortak bir veri tabanında tutulması

## Dosyalar
- `index.html`: Ana sitenin yapısı
- `style.css`: Ana sitenin tasarımı
- `script.js`: Ana sitede arama, filtreleme ve eşya ekleme
- `data.js`: Site ve panelin ortak kullandığı localStorage veri katmanı
- `admin.html`, `admin.css`, `admin.js`: Yönetim paneli
- `AI_LOG.md`: Yapay zeka kullanım günlüğü

## Notlar
Veriler tarayıcının `localStorage` alanında tutulduğu için her tarayıcıda ayrıdır. Yönetim paneline ana sayfadaki "Yönetim" bağlantısından ulaşılır.

## Kullanılan Araçlar
- HTML, CSS, JavaScript
- GitHub
- Claude (yapay zeka asistanı)
- 

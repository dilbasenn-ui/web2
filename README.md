# Premium Görev Yöneticisi (Task Manager)

Bu proje, modern web geliştirme (React.js + Tailwind CSS) temellerini uygulamak amacıyla oluşturulmuş, estetik (Glassmorphism, Dark Mode) ve işlevsel bir Görev Yönetimi uygulamasıdır. 

![Proje Ekran Görüntüsü](./screenshot.png)

## 🚀 Özellikler

- **Modern Teknolojiler**: React.js, Tailwind CSS kullanılarak geliştirildi.
- **Premium Tasarım**: Dark mode ve glassmorphism (cam efekti) ile modern ve profesyonel bir görünüm.
- **CRUD İşlemleri**: 
  - ➕ **Ekleme**: Yeni görev eklenebilir.
  - 📋 **Listeleme**: Tüm görevler ve ilerleme durumu anlık listelenir.
  - 🔄 **Güncelleme**: Görev içeriği düzenlenebilir ve tamamlandı/tamamlanmadı olarak işaretlenebilir.
  - 🗑️ **Silme**: İstenmeyen görevler silinebilir.
- **Veri Kalıcılığı**: Girilen veriler tarayıcının `LocalStorage` belleğinde tutulur, sayfa yenilense dahi kaybolmaz.
- **Gelişmiş Klasör Yapısı**: Kod okunabilirliği ve yönetimi için `Components`, `Pages`, ve `Interfaces` klasörleri kullanıldı.

## 📂 Klasör Yapısı
```text
dilba web/
├── index.html           # Ana proje dosyası (React ve kütüphane bağlantıları)
├── app.jsx              # React uygulamasının başlangıç dosyası
├── Components/          # Yeniden kullanılabilir UI bileşenleri
│   ├── TaskForm.jsx     # Görev ekleme/düzenleme formu
│   ├── TaskItem.jsx     # Tekil görev listesi elemanı
│   └── TaskList.jsx     # Görevlerin listelendiği alan
├── Pages/               # Ana sayfa görünümleri
│   └── Home.jsx         # Uygulamanın birleştirildiği ana sayfa
└── Interfaces/          # Servis ve arayüz katmanı
    └── storage.js       # LocalStorage işlemlerini yöneten arayüz
```

## 🛠️ Nasıl Çalıştırılır?

Bu projede Babel CDN kullanıldığı için dosyalar ES Modülü gibi çekilmektedir. Uygulamayı sorunsuz çalıştırmak için bilgisayarınızda yerel bir sunucuya (Local Server) ihtiyacınız vardır.

**En Kolay Yöntem (VS Code Live Server ile):**
1. Proje klasörünü **Visual Studio Code** ile açın.
2. Eklentiler (Extensions) bölümünden **Live Server** eklentisini kurun.
3. `index.html` dosyasına sağ tıklayıp **"Open with Live Server"** seçeneğine tıklayın.
4. Uygulama otomatik olarak tarayıcınızda açılacaktır.

## 🌐 Yayına Alma (Deploy) ve GitHub Teslimi

**1. GitHub'a Yükleme:**
- GitHub'da yeni bir public repository oluşturun.
- Proje dizininde bir terminal açın ve aşağıdaki komutları sırasıyla çalıştırın:
  ```bash
  git init
  git add .
  git commit -m "İlk yükleme - Görev yöneticisi"
  git branch -M main
  git remote add origin https://github.com/KULLANICI_ADINIZ/REPO_ADINIZ.git
  git push -u origin main
  ```
- Bu GitHub linkini proje teslim formuna ekleyin.

**2. Netlify ile Yayına Alma:**
- [Netlify](https://www.netlify.com/) hesabınıza giriş yapın.
- Dashboard üzerinden **"Add new site" > "Import an existing project"** seçeneğini tıklayın.
- GitHub'ı seçip projenizi (repo'yu) bulup yetki verin.
- Proje ayarlarında "Build command" kısmını boş bırakın (Çünkü statik dosyalar kullanıyoruz).
- "Publish directory" kısmını boş bırakın veya `/` yapın.
- **Deploy Site** butonuna tıklayın. 
- Çıkan canlı linki teslimat formunda paylaşın!

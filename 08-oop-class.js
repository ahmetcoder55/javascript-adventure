// === 1. ANA SINIF (BASE CLASS) ===
class Kullanici {
    // Yapıcı Metot (Sadece isim alıyor)
    constructor(isim) {
        this.isim = isim;
    }

    bilgiGoster() {
        console.log(`Kullanıcı Adı: ${this.isim}`);
    }
}

// Nesne Üretme
const user1 = new Kullanici("Ahmet");
user1.bilgiGoster(); // Çıktı: Kullanıcı Adı: Ahmet


// === 2. KALITIM (INHERITANCE) - 'extends' ve 'super' ===
class Yonetici extends Kullanici {
    constructor(isim) {
        // Üst sınıfın (Kullanici) constructor'ına ismi gönderiyoruz
        super(isim); 
    }

    // Üst sınıftaki metodu ezme (Override)
    bilgiGoster() {
        console.log(`Yönetici Adı: ${this.isim}`);
    }

    silmeYetkisiKullan() {
        console.log(`${this.isim} sistemden veri sildi!`);
    }
}

// Alt sınıftan nesne üretme
const admin1 = new Yonetici("Kanka");
admin1.bilgiGoster();       // Çıktı: Yönetici Adı: Kanka
admin1.silmeYetkisiKullan(); // Çıktı: Kanka sistemden veri sildi!

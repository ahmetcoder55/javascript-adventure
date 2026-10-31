async function veriGetir() {
  try {
    console.log("Kendi .NET API'mize istek atılıyor...");
    
    const response = await fetch('https://localhost:7138/api/products');
    
    if (!response.ok) {
      throw new Error(`Bağlantı hatası: ${response.status}`);
    }
    
    const data = await response.json();
    console.log("Güvenli şekilde backend'den gelen veri:", data);
  } catch (error) {
    console.error("Hata:", error);
  }
}

// Fonksiyonu tetikle
veriGetir();

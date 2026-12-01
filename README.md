# Akaryu Hafıza Arşivi

Bu, RP sırasında ortaya çıkan ipuçlarıyla kayıtları sırayla açan statik bir sitedir. Arşiv başlangıçta boş bırakılmıştır; kaynak depoda mevcut kayıt bulunmadığından buraya kurgu veya hatıra eklenmemiştir.

## Kayıt ekleme ve çıkarma

GitHub'da `memories.json` dosyasını açıp düzenleyerek kayıt ekleyebilir, silebilir veya sıralarını değiştirebilirsin. Her kayıt şu biçimdedir:

```json
[
  {
    "id": "benzersiz-kayit-kimligi",
    "title": "Kayıt başlığı",
    "clue": "Kaydı açmayı sağlayan RP ipucu",
    "body": "Hatırlanan olayın metni."
  }
]
```

`clue` isteğe bağlıdır. Her kaydın `id` değeri benzersiz olmalı; `title` ve `body` metin olmalıdır. GitHub'daki dosyayı değiştirip `main` dalına gönderdiğinde Pages iş akışı siteyi yeniden yayımlar. Tarayıcıda açılan kayıt durumu, bu cihazın `localStorage` alanında tutulur; arşiv kartındaki **Arşivi baştan göster** düğmesi yalnızca bu tarayıcıdaki açılma durumunu sıfırlar.

## GitHub Pages

`C0DER95/c0der95.github.io` deposunda Pages zaten `main` dalının kök klasöründen yayın yapacak şekilde ayarlıdır. `main` dalına gönderilen değişiklikler `https://c0der95.github.io/` adresinde yayımlanır. Bu arşiv için ek bir Actions iş akışı, özel alan adı veya TXT kaydı gerekmez.

Bu statik site, içerikleri depodan okur ve sunucu tarafı kod çalıştırmaz. GitHub Pages yayını herkese açıktır.

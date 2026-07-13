// Verileri tutacak nesne (Kullanıcı etiketine göre değerler)
let kullanıcıVerileri = {};

/**
 * "2M", "2,5M" gibi ifadeleri gerçek sayıya çevirir
 */
function metniSayiyaCevir(metin) {
    let temizMetin = metin.toLowerCase().replace(',', '.');
    if (temizMetin.endsWith('m')) {
        return parseFloat(temizMetin) * 1000000;
    }
    return parseFloat(temizMetin);
}

function komutIsle(mesaj) {
    const parçalar = mesaj.split(" ");
    const komut = parçalar[0];

    if (komut === ".değerekle") {
        const tag = parçalar[1]; // Örn: @Tag
        const eklenecekler = parçalar.slice(2); // Örn: ["2M", "3M", "2,5M"]

        if (!tag || eklenecekler.length === 0) {
            return console.log("Hata: Kullanım '.değerekle @Tag 2M 3M'");
        }

        if (!kullanıcıVerileri[tag]) kullanıcıVerileri[tag] = [];

        eklenecekler.forEach(değer => {
            const sayısalDeger = metniSayiyaCevir(değer);
            if (!isNaN(sayısalDeger)) {
                kullanıcıVerileri[tag].push(sayısalDeger);
            }
        });

        console.log(`${tag} için değerler eklendi: [${kullanıcıVerileri[tag].join(", ")}]`);
    }

    if (komut === ".değersıralama") {
        const tag = parçalar[1];
        if (kullanıcıVerileri[tag]) {
            kullanıcıVerileri[tag].sort((a, b) => b - a); // Büyükten küçüğe
            console.log(`${tag} sıralandı: [${kullanıcıVerileri[tag].join(", ")}]`);
        } else {
            console.log("Bu kullanıcı için kayıtlı veri bulunamadı.");
        }
    }
}

// Test
komutIsle(".değerekle @Tag 2M 3M 2,5M");
komutIsle(".değersıralama @Tag");

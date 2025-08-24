# 💖 Mum Health - Zdraví pro mamu

Progressive Web App navržená speciálně pro podporu a sledování zdraví mam. Aplikace poskytuje jednoduché a intuitivní rozhraní pro sledování denních zdravotních aktivit, nálady, výživy a pohody.

## ✨ Funkce

### 🏠 Přehled
- **Rychlý přehled denních statistik** - voda, spánek, kroky, nálada
- **Rychlé akce** - přidání vody, zaznamenání nálady, začátek cvičení
- **Denní motivační citáty**

### ❤️ Zdraví
- **Sledování tlaku krve** - zaznamenání systolického a diastolického tlaku
- **Sledování váhy** - sledování změn váhy v čase
- **Symptomy** - rychlé zaznamenání příznaků (bolest hlavy, únava, atd.)

### 🍎 Výživa
- **Denník jídla** - zaznamenání snídaně, oběda a večeře
- **Výživové tipy** - denní doporučení pro zdravou výživu
- **Sledování hydratace** - počítadlo vypité vody

### 💪 Cvičení
- **Prenatální jóga** - bezpečná cvičení během těhotenství
- **Procházky** - sledování fyzické aktivity
- **Protažení** - prevence bolesti zad a svalů
- **Dechová cvičení** - relaxace a stress management

### 🧘‍♀️ Pohoda
- **Sledování nálady** - emotionální self-monitoring
- **Meditace** - guided relaxace s časovačem
- **Dechová cvičení** - techniky pro uklidnění
- **Denní afirmace** - pozitivní myšlenky pro každý den

## 🚀 PWA Funkce

- **✅ Offline přístup** - funguje i bez internetového připojení
- **📱 Instalovatelná** - lze nainstalovat na telefon nebo počítač
- **🔄 Automatická synchronizace** - data se ukládají lokálně a synchronizují se
- **📲 Push notifikace** - připomínky pro zdravotní rutiny
- **⚡ Rychlé načítání** - optimalizováno pro rychlý start

## 🛠️ Technologie

- **HTML5** - sémantická struktura
- **CSS3** - moderní design s gradients a animacemi
- **Vanilla JavaScript** - bez závislostí na frameworcích
- **Service Worker** - offline funkcionalita
- **Web App Manifest** - PWA metadata
- **LocalStorage** - lokální ukládání dat

## 📱 Instalace

### Webový prohlížeč
1. Otevřete aplikaci v prohlížeči
2. Klikněte na ikonu "Nainstalovat" v adresním řádku
3. Nebo použijte menu prohlížeče → "Přidat na domovskou obrazovku"

### Mobilní zařízení (iOS/Android)
1. Otevřete v Safari/Chrome
2. Klikněte na "Sdílet" → "Přidat na domovskou obrazovku"
3. Aplikace se nainstaluje jako nativní app

## 🎯 Jak používat

### První spuštění
1. Otevřete aplikace v prohlížeči
2. Povolte notifikace pro připomínky
3. Začněte zaznamenávat svá data

### Denní rutina
1. **Ráno**: Zaznamenejte náladu a snídani
2. **Během dne**: Přidávejte vodu, sledujte symptomy
3. **Večer**: Zaznamenejte večeři, spánek, reflektujte den

### Offline použití
- Aplikace funguje i bez internetu
- Data se ukládají lokálně
- Synchronizace proběhne při obnovení připojení

## 🔧 Vývoj

### Lokální spuštění
```bash
# Klonování repozitáře
git clone https://github.com/ionfet/Mum-health.git
cd Mum-health

# Spuštění místního serveru (Python)
python -m http.server 8000

# Nebo Node.js
npx http-server -p 8000

# Otevřete http://localhost:8000
```

### Struktura projektu
```
Mum-health/
├── index.html          # Hlavní HTML soubor
├── styles.css          # CSS styly
├── app.js              # JavaScript aplikační logika
├── sw.js               # Service Worker
├── manifest.json       # PWA manifest
├── icons/              # Ikony aplikace
├── screenshots/        # Screenshoty pro app store
├── create-icons.html   # Generátor ikon
└── README.md          # Dokumentace
```

### Vytvoření ikon
1. Otevřete `create-icons.html` v prohlížeči
2. Klikněte na "Vygenerovat všechny ikony"
3. Stáhněte všechny ikony do složky `icons/`

## 🤝 Přispívání

Příspěvky jsou vítány! Pokud máte nápad na vylepšení:

1. Forkněte repozitář
2. Vytvořte novou větev (`git checkout -b feature/amazing-feature`)
3. Commitněte změny (`git commit -m 'Add amazing feature'`)
4. Pushněte do větve (`git push origin feature/amazing-feature`)
5. Otevřete Pull Request

## 📋 Roadmapa

### v1.1 - Vylepšení
- [ ] Export dat do PDF
- [ ] Kalendářní zobrazení
- [ ] Grafy a trendy
- [ ] Více jazyků

### v1.2 - Integrace
- [ ] Integrace s fitness trackery
- [ ] Synchronizace s cloud službami
- [ ] Sdílení s lékařem
- [ ] Komunita matek

### v1.3 - AI funkce
- [ ] Inteligentní doporučení
- [ ] Predikce symptomů
- [ ] Personalizované tipy
- [ ] Chatbot poradce

## 📄 Licence

Tento projekt je licencován pod MIT licencí - viz [LICENSE](LICENSE) soubor pro detaily.

## 🙏 Poděkování

- **Font Awesome** - za krásné ikony
- **Google Fonts** - za písmo Inter
- **MDN Web Docs** - za dokumentaci PWA
- **Všem mamám** - za inspiraci k vytvoření této aplikace

## 📞 Kontakt

Pro otázky nebo podporu:
- **GitHub Issues**: [Issues](https://github.com/ionfet/Mum-health/issues)
- **Email**: health@mumapp.com
- **Web**: [mumhealth.app](https://mumhealth.app)

---

*Vytvořeno s ❤️ pro všechny úžasné mamy tam venku!*
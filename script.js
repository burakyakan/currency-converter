const baseCurrency = document.getElementById("base");
const quoteCurrency = document.getElementById("quote");
const baseAmount = document.getElementById("base-amount");
const quoteAmount = document.getElementById("quote-amount");
const convertButton = document.getElementById("convert-button");

const decimalSlider = document.getElementById("decimal-slider");
const decimalSliderOutput = document.getElementById("decimal-slider-output");

const swapButton = document.getElementById("swap-button");
const dateAndHour = document.getElementById("date-and-hour");

const lang = document.getElementById("lang");

const disclaimerButton = document.getElementById("disclaimer");
const disclaimerDialog = document.getElementById("disclaimer-dialog");
const closeDisclaimerButton = document.getElementById("close-disclaimer");

const addToFavsButton = document.getElementsByClassName("add-to-favs-button");

document.getElementById("year").textContent = new Date().getFullYear();

let langCode = 'tr-TR';
let formattedTime = '';

const translations = {
  tr: {
    title: "Döviz Çevirici",
    baseLabel: "Kaynak Para Birimi",
    quoteLabel: "Hedef Para Birimi",
    baseAmountLabel: "Kaynak Tutar",
    quoteAmountLabel: "Hedef Tutar",
    convertBtn: "Çevir",
    swapBtn: "Değiştir",
    sliderLabel: "Gösterilecek Ondalık Basamak Sayısı",
    darkModeBtn: "Koyu Mod",
    sourceCodeLink: "Kaynak Kodu",
    disclaimer: "Sorumluluk Reddi Beyanı",
    disclaimerText: "Bu web sitesinde gösterilen döviz kurları harici kaynaklardan alınmaktadır ve yalnızca bilgilendirme amaçlı sunulmaktadır. Bu kurların doğruluğunu veya gerçek zamanlı güncelliğini garanti etmiyoruz. Web sitemiz, bu bilgilerin kullanımından kaynaklanabilecek hiçbir mali kayıp veya zarardan sorumlu değildir; tüm finansal riskler tamamen kullanıcıya aittir. Herhangi bir finansal karar vermeden veya işlem yapmadan önce kurları her zaman resmi kaynaklardan doğrulayın.",
    currencyDataSource: "Kur Verisi Kaynağı:",
    addToFavsButton: "Favorilere Ekle",
    try: "Türk Lirası (TRY)",
    usd: "Amerikan Doları (USD)",
    eur: "Euro (EUR)",
    gbp: "İngiliz Sterlini (GBP)",
    chf: "İsviçre Frangı (CHF)",
    jpy: "Japon Yeni (JPY)",
    cad: "Kanada Doları (CAD)",
    aud: "Avustralya Doları (AUD)",
    cny: "Çin Yuanı (CNY)",
    hkd: "Hong Kong Doları (HKD)",
    sgd: "Singapur Doları (SGD)",
    inr: "Hindistan Rupisi (INR)",
    mxn: "Meksika Pesosu (MXN)",
    brl: "Brezilya Reali (BRL)",
    sar: "Suudi Arabistan Riyali (SAR)"
  },
  en: {
    title: "Currency Converter",
    baseLabel: "Base Currency",
    quoteLabel: "Convert Currency",
    baseAmountLabel: "Base Currency Amount",
    quoteAmountLabel: "Quote Currency Amount",
    convertBtn: "Convert",
    swapBtn: "Swap",
    sliderLabel: "Decimal Count to be Shown",
    darkModeBtn: "Dark Mode",
    sourceCodeLink: "Source Code",
    disclaimer: "Disclaimer",
    disclaimerText: "The exchange rates displayed on this website are gathered from external sources and are provided for informational purposes only. We do not guarantee the accuracy or real-time updates of these rates. Our website assumes no liability for any financial losses or damages resulting from the use of this information; all financial risks belong entirely to the user. Always verify the rates with official sources before making any financial decisions or transactions.",
    currencyDataSource: "Currency Data Source:",
    addToFavsButton: "Add to Favourites",
    try: "Turkish Lira (TRY)",
    usd: "United States Dollar (USD)",
    eur: "Euro (EUR)",
    gbp: "Great Britain Pound (GBP)",
    chf: "Swiss Franc (CHF)",
    jpy: "Japanese Yen (JPY)",
    cad: "Canadian Dollar (CAD)",
    aud: "Australian Dollar (AUD)",
    cny: "Chinese Yuan (CNY)",
    hkd: "Hong Kong Dollar (HKD)",
    sgd: "Singapore Dollar (SGD)",
    inr: "Indian Rupee (INR)",
    mxn: "Mexican Peso (MXN)",
    brl: "Brazilian Real (BRL)",
    sar: "Saudi Arabian Riyal (SAR)"
  },
  es: {
    title: "Conversor de Monedas",
    baseLabel: "Moneda Base",
    quoteLabel: "Convertir Moneda",
    baseAmountLabel: "Cantidad de Moneda Base",
    quoteAmountLabel: "Cantidad de Moneda de Destino",
    convertBtn: "Convertir",
    swapBtn: "Intercambiar",
    sliderLabel: "Dígitos Decimales a Mostrar",
    darkModeBtn: "Modo Oscuro",
    sourceCodeLink: "Código Fuente",
    disclaimer: "Descargo de Responsibilidad",
    disclaimerText: "Los tipos de cambio que se muestran en este sitio web se obtienen de fuentes externas y se proporcionan únicamente con fines informativos. No garantizamos la exactitud ni la actualización en tiempo real de estos tipos de cambio. Nuestro sitio web no asume ninguna responsabilidad por cualquier pérdida o daño financiero resultante del uso de esta información; todos los riesgos financieros pertenecen exclusivamente al usuario. Verifique siempre los tipos de cambio con fuentes oficiales antes de tomar cualquier decisión o realizar cualquier transacción financiera.",
    currencyDataSource: "Fuente de Datos de Divisas:",
    addToFavsButton: "Añadir al Favoritas",
    try: "Lira turca (TRY)",
    usd: "Dólar estadounidense (USD)",
    eur: "Euro (EUR)",
    gbp: "Libra esterlina (GBP)",
    chf: "Franco suizo (CHF)",
    jpy: "Yen japonés (JPY)",
    cad: "Dólar canadiense (CAD)",
    aud: "Dólar australiano (AUD)",
    cny: "Yuan chino (CNY)",
    hkd: "Dólar de Hong Kong (HKD)",
    sgd: "Dólar de Singapur (SGD)",
    inr: "Rupia india (INR)",
    mxn: "Peso mexicano (MXN)",
    brl: "Real brasileño (BRL)",
    sar: "Riyal saudí (SAR)"
  },
  fr: {
    title: "Convertisseur de Devises",
    baseLabel: "Monnaie de Base",
    quoteLabel: "Convertir en",
    baseAmountLabel: "Montant de la Monnaie de Base",
    quoteAmountLabel: "Montant de la Monnaie Convertie",
    convertBtn: "Convertir",
    swapBtn: "Inverser",
    sliderLabel: "Nombre de Décimales à Afficher",
    darkModeBtn: "Mode Sombre",
    sourceCodeLink: "Code Source",
    disclaimer: "Avertissement",
    disclaimerText: "Les taux de change affichés sur ce site web proviennent de sources externes et sont fournis à titre informatif uniquement. Nous ne garantissons pas l'exactitude ni la mise à jour en temps réel de ces taux. Notre site web décline toute responsabilité en cas de pertes ou de dommages financiers résultant de l'utilisation de ces informations ; tous les risques financiers appartiennent entièrement à l'utilisateur. Vérifiez toujours les taux auprès de sources officielles avant de prendre toute décision ou d'effectuer toute transaction financière.",
    currencyDataSource: "Source des Données de Devises :",
    try: "Livre Turque (TRY)",
    usd: "Dollar des États-Unis (USD)",
    eur: "Euro (EUR)",
    gbp: "Livre Sterling (GBP)",
    chf: "Franc Suisses (CHF)",
    jpy: "Yen Japonais (JPY)",
    cad: "Dollar Canadien (CAD)",
    aud: "Dollar Australien (AUD)",
    cny: "Yuan chinois (CNY)",
    hkd: "Dollar de Hong Kong (HKD)",
    sgd: "Dollar de Singapour (SGD)",
    inr: "Roupie indienne (INR)",
    mxn: "Peso mexicain (MXN)",
    brl: "Réal brésilien (BRL)",
    sar: "Riyal saoudien (SAR)"
  },
  de: {
    title: "Währungsrechner",
    baseLabel: "Basiskährung",
    quoteLabel: "Zielwährung",
    baseAmountLabel: "Betrag der Basiswährung",
    quoteAmountLabel: "Betrag der Zielwährung",
    convertBtn: "Umrechnen",
    swapBtn: "Tauschen",
    sliderLabel: "Anzuzeigende Dezimalstellen",
    darkModeBtn: "Dunkelmodus",
    sourceCodeLink: "Quellcode",
    disclaimer: "Haftungsausschluss",
    disclaimerText: "Die auf dieser Website angezeigten Wechselkurse stammen aus externen Quellen und dienen ausschließlich Informationszwecken. Wir übernehmen keine Garantie für die Richtigkeit oder Echtzeit-Aktualität dieser Kurse. Unsere Website übernimmt keine Haftung für finanzielle Verluste oder Schäden, die aus der Nutzung dieser Informationen entstehen; alle finanziellen Risiken liegen vollständig beim Nutzer. Überprüfen Sie die Kurse immer bei offiziellen Quellen, bevor Sie finanzielle Entscheidungen treffen oder Transaktionen durchführen.",
    currencyDataSource: "Währungsdatenquelle:",
    try: "Türkische Lira (TRY)",
    usd: "US-Dollar (USD)",
    eur: "Euro (EUR)",
    gbp: "Britisches Pfund (GBP)",
    chf: "Schweizer Franken (CHF)",
    jpy: "Japanischer Yen (JPY)",
    cad: "Kanadischer Dollar (CAD)",
    aud: "Australischer Dollar (AUD)",
    cny: "Chinesischer Yuan (CNY)",
    hkd: "Hongkong-Dollar (HKD)",
    sgd: "Singapur-Dollar (SGD)",
    inr: "Indische Rupie (INR)",
    mxn: "Mexikanischer Peso (MXN)",
    brl: "Brasilianischer Real (BRL)",
    sar: "Saudi-Rial (SAR)"
  },
  it: {
    title: "Convertitore di Valuta",
    baseLabel: "Valuta Base",
    quoteLabel: "Converti Valuta",
    baseAmountLabel: "Importo Valuta Base",
    quoteAmountLabel: "Importo Valuta di Conversione",
    convertBtn: "Converti",
    swapBtn: "Inverti",
    sliderLabel: "Numero di Decimali da Mostrare",
    darkModeBtn: "Modalità Scura",
    sourceCodeLink: "Codice Sorgente",
    disclaimer: "Avvertenza",
    disclaimerText: "I tassi di cambio visualizzati su questo sito web provengono da fonti esterne e sono forniti esclusivamente a scopo informativo. Non garantiamo l'accuratezza né l'aggiornamento in tempo reale di tali tassi. Il nostro sito web non si assume alcuna responsabilità per eventuali perdite o danni finanziari derivanti dall'uso di queste informazioni; tutti i rischi finanziari sono interamente a carico dell'utente. Verifica sempre i tassi presso fonti ufficiali prima di prendere qualsiasi decisione o effettuare qualsiasi transazione finanziaria.",
    currencyDataSource: "Fonte Dati Valuta:",
    try: "Lira Turca (TRY)",
    usd: "Dollaro Statunitense (USD)",
    eur: "Euro (EUR)",
    gbp: "Sterlina Britannica (GBP)",
    chf: "Franco Svizzero (CHF)",
    jpy: "Yen Giapponese (JPY)",
    cad: "Dollaro Canadese (CAD)",
    aud: "Dollaro Australiano (AUD)",
    cny: "Yuan cinese (CNY)",
    hkd: "Dollaro di Hong Kong (HKD)",
    sgd: "Dollaro di Singapore (SGD)",
    inr: "Rupia indiana (INR)",
    mxn: "Peso messicano (MXN)",
    brl: "Real brasiliano (BRL)",
    sar: "Riyal saudita (SAR)"
  },
  pt: {
    title: "Conversor de Moedas",
    baseLabel: "Moeda Base",
    quoteLabel: "Converter para",
    baseAmountLabel: "Valor da Moeda Base",
    quoteAmountLabel: "Valor da Moeda Convertida",
    convertBtn: "Converter",
    swapBtn: "Inverter",
    sliderLabel: "Número de Decimais a Exibir",
    darkModeBtn: "Modo Escuro",
    sourceCodeLink: "Código-Fonte",
    disclaimer: "Aviso Legal",
    disclaimerText: "As taxas de câmbio exibidas neste site são obtidas de fontes externas e fornecidas apenas para fins informativos. Não garantimos a precisão nem a atualização em tempo real dessas taxas. Nosso site não assume nenhuma responsabilidade por quaisquer perdas ou danos financeiros resultantes do uso dessas informações; todos os riscos financeiros pertencem inteiramente ao usuário. Sempre verifique as taxas com fontes oficiais antes de tomar qualquer decisão ou realizar qualquer transação financeira.",
    currencyDataSource: "Fonte dos Dados de Moeda:",
    try: "Lira Turca (TRY)",
    usd: "Dólar dos Estados Unidos (USD)",
    eur: "Euro (EUR)",
    gbp: "Libra Esterlina (GBP)",
    chf: "Franco Suíço (CHF)",
    jpy: "Iene Japonês (JPY)",
    cad: "Dólar Canadense (CAD)",
    aud: "Dólar Australiano (AUD)",
    cny: "Yuan chinês (CNY)",
    hkd: "Dólar de Hong Kong (HKD)",
    sgd: "Dólar de Singapura (SGD)",
    inr: "Rupia indiana (INR)",
    mxn: "Peso mexicano (MXN)",
    brl: "Real brasileiro (BRL)",
    sar: "Riyal saudita (SAR)"
  },
  nl: {
    title: "Valutacalculator",
    baseLabel: "Basisvaluta",
    quoteLabel: "Doelvaluta",
    baseAmountLabel: "Bedrag in Basisvaluta",
    quoteAmountLabel: "Bedrag in Doelvaluta",
    convertBtn: "Omrekenen",
    swapBtn: "Wisselen",
    sliderLabel: "Aantal te tonen decimalen",
    darkModeBtn: "Donkere modus",
    sourceCodeLink: "Broncode",
    disclaimer: "Disclaimer",
    disclaimerText: "De wisselkoersen die op deze website worden weergegeven, zijn afkomstig van externe bronnen en worden uitsluitend ter informatie verstrekt. Wij garanderen niet de nauwkeurigheid of realtime updates van deze koersen. Onze website aanvaardt geen aansprakelijkheid voor enige financiële verliezen of schade als gevolg van het gebruik van deze informatie; alle financiële risico's liggen volledig bij de gebruiker. Controleer de koersen altijd bij officiële bronnen voordat u financiële beslissingen neemt of transacties uitvoert.",
    currencyDataSource: "Valutagegevensbron:",
    try: "Turkse lira (TRY)",
    usd: "Amerikaanse dollar (USD)",
    eur: "Euro (EUR)",
    gbp: "Brits pond (GBP)",
    chf: "Zwitserse frank (CHF)",
    jpy: "Japanse yen (JPY)",
    cad: "Canadese dollar (CAD)",
    aud: "Australische dollar (AUD)",
    cny: "Chinese yuan (CNY)",
    hkd: "Hongkongse dollar (HKD)",
    sgd: "Singaporese dollar (SGD)",
    inr: "Indiase roepie (INR)",
    mxn: "Mexicaanse peso (MXN)",
    brl: "Braziliaanse real (BRL)",
    sar: "Saoedi-Arabische riyal (SAR)"
  },
  pl: {
    title: "Przelicznik Walut",
    baseLabel: "Waluta Bazowa",
    quoteLabel: "Waluta Docelowa",
    baseAmountLabel: "Kwota Waluty Bazowej",
    quoteAmountLabel: "Kwota Waluty Docelowej",
    convertBtn: "Przelicz",
    swapBtn: "Zamień",
    sliderLabel: "Liczba miejsc po przecinku",
    darkModeBtn: "Tryb Ciemny",
    sourceCodeLink: "Kod Źródłowy",
    disclaimer: "Zastrzeżenie",
    disclaimerText: "Kursy wymiany walut wyświetlane na tej stronie internetowej pochodzą ze źródeł zewnętrznych i są podawane wyłącznie w celach informacyjnych. Nie gwarantujemy dokładności ani aktualizacji tych kursów w czasie rzeczywistym. Nasza strona internetowa nie ponosi żadnej odpowiedzialności za jakiekolwiek straty lub szkody finansowe wynikające z wykorzystania tych informacji; wszelkie ryzyko finansowe spoczywa wyłącznie na użytkowniku. Zawsze weryfikuj kursy w oficjalnych źródłach przed podjęciem jakichkolwiek decyzji lub transakcji finansowych.",
    currencyDataSource: "Źródło Danych o Walutach:",
    try: "Lira turecka (TRY)",
    usd: "Dolar amerykański (USD)",
    eur: "Euro (EUR)",
    gbp: "Funt szterling (GBP)",
    chf: "Frank szwajcarski (CHF)",
    jpy: "Jen japoński (JPY)",
    cad: "Dolar kanadyjski (CAD)",
    aud: "Dolar australijski (AUD)",
    cny: "Juan chiński (CNY)",
    hkd: "Dolar hongkoński (HKD)",
    sgd: "Dolar singapurski (SGD)",
    inr: "Rupia indyjska (INR)",
    mxn: "Peso meksykańskie (MXN)",
    brl: "Real brazylijski (BRL)",
    sar: "Rial saudyjski (SAR)"
  },
  ru: {
    title: "Конвертер валют",
    baseLabel: "Базовая валюта",
    quoteLabel: "Целевая валюта",
    baseAmountLabel: "Сумма в базовой валюте",
    quoteAmountLabel: "Сумма в целевой валюте",
    convertBtn: "Конвертировать",
    swapBtn: "Поменять местами",
    sliderLabel: "Количество знаков после запятой",
    darkModeBtn: "Темный режим",
    sourceCodeLink: "Исходный код",
    disclaimer: "Отказ от ответственности",
    disclaimerText: "Обменные курсы, отображаемые на этом веб-сайте, получены из внешних источников и предоставляются исключительно в информационных целях. Мы не гарантируем точность или обновление этих курсов в режиме реального времени. Наш веб-сайт не несет никакой ответственности за любые финансовые потери или ущерб, возникшие в результате использования этой информации; все финансовые риски полностью лежат на пользователе. Всегда сверяйте курсы с официальными источниками перед принятием любых финансовых решений или совершением транзакций.",
    currencyDataSource: "Источник данных о валютах:",
    try: "Турецкая лира (TRY)",
    usd: "Доллар США (USD)",
    eur: "Евро (EUR)",
    gbp: "Британский фунт стерлингов (GBP)",
    chf: "Швейцарский франк (CHF)",
    jpy: "Японская иена (JPY)",
    cad: "Канадский доллар (CAD)",
    aud: "Австралийский доллар (AUD)",
    cny: "Китайский юань (CNY)",
    hkd: "Гонконгский доллар (HKD)",
    sgd: "Сингапурский доллар (SGD)",
    inr: "Индийская рупия (INR)",
    mxn: "Мексиканское песо (MXN)",
    brl: "Бразильский реал (BRL)",
    sar: "Саудовский риял (SAR)"
  },
  az: {
    title: "Valyuta Konvertoru",
    baseLabel: "Əsas Valyuta",
    quoteLabel: "Çevriləcək Valyuta",
    baseAmountLabel: "Əsas Valyuta Məbləği",
    quoteAmountLabel: "Çevrilən Valyuta Məbləği",
    convertBtn: "Çevir",
    swapBtn: "Dəyişdir",
    sliderLabel: "Göstəriləcək Onluq Rəqəmlərin Sayı",
    darkModeBtn: "Qaranlıq Rejim",
    sourceCodeLink: "Mənbə Kodu",
    disclaimer: "İmtina (Disclaimer)",
    disclaimerText: "Bu veb-saytda göstərilən valyuta məzənnələri xarici mənbələrdən əldə edilir və yalnız məlumatlandırma məqsədi daşıyır. Biz bu məzənnələrin dəqiqliyinə və ya real vaxt rejimində yenilənməsinə zəmanət vermirik. Veb-saytımız bu məlumatların istifadəsi nəticəsində yarana biləcək hər hansı maliyyə itkisi və ya zərərinə görə heç bir məsuliyyət daşımır; bütün maliyyə riskləri tamamilə istifadəçiyə məxsusdur. Hər hansı bir maliyyə qərarı verməzdən və ya əməliyyat etməzdən əvvəl məzənnələri həmişə rəsmi mənbələrdən dəqiqləşdirin.",
    currencyDataSource: "Valyuta Məlumat Mənbəyi:",
    try: "Türkiyə Lirəsi (TRY)",
    usd: "Amerika Birləşmiş Ştatları Dolları (USD)",
    eur: "Avro (EUR)",
    gbp: "Britaniya Funt Sterlinqi (GBP)",
    chf: "İsveçrə Frankı (CHF)",
    jpy: "Yapon Yeni (JPY)",
    cad: "Kanada Dolları (CAD)",
    aud: "Avstraliya Dolları (AUD)",
    cny: "Çin yuanı (CNY)",
    hkd: "Honq Konq dolları (HKD)",
    sgd: "Sinqapur dolları (SGD)",
    inr: "Hindistan rupisi (INR)",
    mxn: "Meksika pesosu (MXN)",
    brl: "Braziliya realı (BRL)",
    sar: "Səudiyyə Ərəbistanı riyalı (SAR)"
  }
};

function updateSiteLanguage() {
  const selectedLang = lang.value;
  const text = translations[selectedLang];

  document.getElementById("main-title").textContent = text.title;
  document.getElementById("base-label").textContent = text.baseLabel;
  document.getElementById("quote-label").textContent = text.quoteLabel;
  document.getElementById("base-amount-label").textContent = text.baseAmountLabel;
  document.getElementById("quote-amount-label").textContent = text.quoteAmountLabel;
  document.getElementById("convert-button").value = text.convertBtn;
  document.getElementById("swap-button").textContent = text.swapBtn;
  document.getElementById("decimal-slider-label").textContent = text.sliderLabel;
  document.getElementById("source-code-link").textContent = text.sourceCodeLink;
  document.getElementById("disclaimer").textContent = text.disclaimer;
  document.getElementById("disclaimer-dialog-title").textContent = text.disclaimer;
  document.getElementById("disclaimer-text").textContent = text.disclaimerText;
  document.getElementById("currency-data-source").textContent = text.currencyDataSource;
  document.getElementById("add-to-favs-button").textContent = text.addToFavsButton;

  const allCurrencyOptions = document.querySelectorAll("#base option, #quote option");
  allCurrencyOptions.forEach(option => {
    option.textContent = text[option.value] || translations.en[option.value];
  });
}

let favBaseCurrency;
let favQuoteCurrency;

function addToFavs(baseCurrency, quoteCurrency) {
  favBaseCurrency = baseCurrency;
  favQuoteCurrency = quoteCurrency;
  document.getElementById("fav-currency").textContent = `${favBaseCurrency} - ${favQuoteCurrency};`
}

function changeDateLanguage() {
  if (lang.value === "tr") {
    langCode = 'tr-TR'
  } else if (lang.value === "en") {
    langCode = 'en-US'
  } else if (lang.value === "es") {
    langCode = 'es-ES'
  } else if (lang.value === "fr") {
    langCode = 'fr-FR'
  } else if (lang.value === "de") {
    langCode = 'de-DE'
  } else if (lang.value === "it") {
    langCode = 'it-IT'
  } else if (lang.value === "pt") {
    langCode = 'pt-PT'
  } else if (lang.value === "nl") {
    langCode = 'nl-NL'
  } else if (lang.value === "pl") {
    langCode = 'pl-PL'
  } else if (lang.value === "ru") {
    langCode = 'ru-RU'
  } else if (lang.value === "az") {
    langCode = 'az-AZ'
  }

  const now = new Date();
  formattedTime = now.toLocaleString(`${langCode}`, {
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    weekday: 'long',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short'
  });
}

swapButton.addEventListener("click", (e) => {
  e.preventDefault();
  let x = baseCurrency.value;
  let y = quoteCurrency.value;
  quoteCurrency.value = x;
  baseCurrency.value = y;
  quoteAmount.value = null;
});

decimalSlider.addEventListener("input", (e) => {
  e.preventDefault();
  decimalSliderOutput.value = decimalSlider.value;
});

convertButton.addEventListener("click", (e) => {
  e.preventDefault();
  console.log("Converting...");
  document.getElementById("quote-amount").value = null;
  getCurrencyData(baseCurrency.value, quoteCurrency.value, baseAmount.value, quoteAmount.value);
  changeDateLanguage();
  dateAndHour.innerHTML = formattedTime;
});

lang.addEventListener("change", () => {
  updateSiteLanguage();
  changeDateLanguage();
  dateAndHour.innerHTML = formattedTime;
});


disclaimerButton.addEventListener("click", () => {
  disclaimerDialog.showModal();
});

closeDisclaimerButton.addEventListener("click", () => {
  disclaimerDialog.close();
});


async function getCurrencyData(baseCurrency, quoteCurrency, baseAmount, quoteAmount, decimalCount) {
  try {
    const currencyUrl = `https://api.frankfurter.dev/v2/rate/${baseCurrency}/${quoteCurrency}`;
    const currencyResponse = await fetch(currencyUrl);
    const currencyData = await currencyResponse.json();
    const { rate } = currencyData;
    quoteAmount = +(baseAmount * rate).toFixed(Number(decimalSliderOutput.value));
    console.log(`Base Currency: ${baseCurrency}, Base Amount: ${baseAmount}, Quote Currency: ${quoteCurrency}, Quote Amount: ${quoteAmount}, Exchange Rate: ${rate}`);
    document.getElementById("quote-amount").value = quoteAmount;
  }
  catch (error) {
    console.log("An error occured!", error);
  }
}
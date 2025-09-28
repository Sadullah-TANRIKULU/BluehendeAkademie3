const texte = {
  de: {
    titel: "Blühende Akademie",
    erstefrage: "Gib es ein Leben nach dem Tod? Ein Beispiel?",
    zweitefrage: "Kann ein Wal in einem See leben? Warum?",
    drittefrage:
      "Trauben sind süss, und zwar die Branche wirkt sehr getrocknet, oder?",
    simplenote:
      "Willkommen in unserem SimpleNote-Kanal. Bleibe auf dem Laufenden und erfahre mehr!",
    zurbuecher:
      "Sag ein Stichwort und finde es in deinem Telefon, wähl eine Abschnitt und lies!",
    zumtranskript:
      "Lass uns eine kurze Abschnitt vom Transkript des Videos auf Deutsch übersetzen!",
    kahoot: "Kahoot Zeit!",
    suchefaehigkeit: "Welche Farben bevorzugte unser Prophet aleyhissalatu vesselam, Friede sei mit ihm? Recherchieren Sie!",
    gebetuebung: "Namaz Übung! Rezitier laut!",
    gebetauswendiglernen:
      "Zeit, ein Gebet auswendig zu lernen! Zusammen und 7 Mal in der Reihe laut vorlesen!",
    fazit:
      "Lass uns heute, was wir gelernt haben, was wir gefühlen haben, was wir verstanden haben, was wir gedachten haben, als einen kurzen Text im Blog auf Deutsch oder auf Türkisch schreiben!",
  },
  tr: {
    titel: "Medresetü'z Zehra",
    erstefrage: "Ölümden sonra hayat var mı? Bir örnek verebilir misiniz?",
    zweitefrage: "Bir balina gölde yaşayabilir mi? Neden?",
    drittefrage: "Üzümler tatlıdır ve dalları çok kurumuş görünür, değil mi?",
    simplenote:
      "SimpleNote Kanalımıza hoş geldiniz. Güncel kalın ve daha fazla bilgi alın!",
    zurbuecher: "Anahtar kelime söyle, bölüm seç ve oku!",
    zumtranskript:
      "Haydi videonun transkriptinden kısa bir bölümü Almancaya çevirelim!",
    kahoot: "Kahoot Zamanı!",
    suchefaehigkeit: "Peygamberimiz aleyhissalatu vesselam, hangi renkleri tercih ederdi? Araştırınız!",
    gebetuebung: "Namaz alıştırması! Yüksek sesle ezberden Kur'an tilaveti!",
    gebetauswendiglernen:
      "Ezberleme zamanı! Birlikte ve sırayla 7 kez yüksek sesle okuyalım!",
    fazit:
      "Bugün öğrendiklerimizi, hissettiklerimizi, anladıklarımızı, düşündüklerimizi, blogda Almanca veya Türkçe olarak kısa bir metin şeklinde yazalım!",
  },
};

function wechselSprache(sprache) {
  for (let elID in texte[sprache]) {
    const el = document.getElementById(elID);

    if (el) {
      el.innerText = texte[sprache][elID];
    }
  }
}

wechselSprache("de");

document.getElementById("sprache").addEventListener("change", function () {
  const sprache = this.value;
  wechselSprache(sprache);
  document.documentElement.lang = sprache; // 'de' oder 'tr'
});

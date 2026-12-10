import type { Lang } from "@/lib/messages";
import type { TosDoc } from "@/lib/tos-copy";

function doc(
  title: string,
  kicker: string,
  back: string,
  sections: [string, string[]][],
): TosDoc {
  return {
    title,
    kicker,
    back,
    sections: sections.map(([heading, paragraphs]) => ({ heading, paragraphs })),
  };
}

export const impressumDocs: Record<Lang, TosDoc> = {
  en: doc(
    "Legal notice", "consolecheat.com", "Back to the hub", [
      ["Operator", [
        "This site is operated under the name consolecheat. No name and no postal address are published here.",
        "Questions go to support@consolecheat.com.",
      ]],
      ["What this is", [
        "consolecheat offers free tools for PlayStation Network. The site is not Sony and takes no payment here.",
        "PlayStation cuts the same avatar differently by region. That division is theirs, not ours.",
      ]],
      ["Other sites", [
        "Tools that leave this page run on their own address. Sony does not operate them.",
      ]],
      ["Questions", [
        "Anything unclear goes to support@consolecheat.com.",
      ]],
    ],
  ),
  de: doc(
    "Impressum", "consolecheat.com", "Zurück zum Hub", [
      ["Anbieter", [
        "Diese Seite wird unter dem Namen consolecheat betrieben. Ein Name und eine Anschrift werden hier nicht angegeben.",
        "Fragen gehen an support@consolecheat.com.",
      ]],
      ["Worum es geht", [
        "consolecheat stellt kostenlose Werkzeuge für PlayStation Network bereit. Die Seite ist nicht Sony und nimmt hier kein Geld an.",
        "PlayStation schneidet denselben Avatar je nach Region anders zu. Das ist deren Einteilung, nicht unsere.",
      ]],
      ["Andere Seiten", [
        "Werkzeuge, die von hier wegführen, laufen unter eigener Adresse. Sony betreibt sie nicht.",
      ]],
      ["Fragen", [
        "Was unklar ist, geht an support@consolecheat.com.",
      ]],
    ],
  ),
  fr: doc(
    "Mentions légales", "consolecheat.com", "Retour au hub", [
      ["Éditeur", [
        "Ce site est exploité sous le nom consolecheat. Aucun nom et aucune adresse postale ne sont publiés ici.",
        "Les questions vont à support@consolecheat.com.",
      ]],
      ["De quoi il s’agit", [
        "consolecheat propose des outils gratuits pour PlayStation Network. Le site n’est pas Sony et n’encaisse rien ici.",
        "PlayStation découpe le même avatar selon la région. Ce découpage est le leur, pas le nôtre.",
      ]],
      ["Autres sites", [
        "Les outils qui quittent cette page tournent à leur propre adresse. Sony ne les exploite pas.",
      ]],
      ["Questions", [
        "Ce qui n’est pas clair va à support@consolecheat.com.",
      ]],
    ],
  ),
  es: doc(
    "Aviso legal", "consolecheat.com", "Volver al hub", [
      ["Responsable", [
        "Este sitio se opera bajo el nombre consolecheat. Aquí no se publican nombre ni dirección postal.",
        "Las preguntas van a support@consolecheat.com.",
      ]],
      ["De qué se trata", [
        "consolecheat ofrece herramientas gratis para PlayStation Network. El sitio no es Sony y aquí no cobra.",
        "PlayStation recorta el mismo avatar según la región. Ese recorte es suyo, no nuestro.",
      ]],
      ["Otros sitios", [
        "Las herramientas que salen de esta página funcionan en su propia dirección. Sony no las opera.",
      ]],
      ["Preguntas", [
        "Lo que no esté claro va a support@consolecheat.com.",
      ]],
    ],
  ),
  pt: doc(
    "Aviso legal", "consolecheat.com", "Voltar ao hub", [
      ["Responsável", [
        "Este site é operado sob o nome consolecheat. Não são publicados nome nem morada.",
        "As perguntas vão para support@consolecheat.com.",
      ]],
      ["Do que se trata", [
        "O consolecheat oferece ferramentas grátis para a PlayStation Network. O site não é a Sony e não cobra aqui.",
        "A PlayStation corta o mesmo avatar conforme a região. Esse corte é dela, não nosso.",
      ]],
      ["Outros sites", [
        "As ferramentas que saem desta página correm no próprio endereço. A Sony não as opera.",
      ]],
      ["Perguntas", [
        "O que não estiver claro vai para support@consolecheat.com.",
      ]],
    ],
  ),
  it: doc(
    "Note legali", "consolecheat.com", "Torna al hub", [
      ["Titolare", [
        "Questo sito è gestito con il nome consolecheat. Qui non sono pubblicati nome né indirizzo.",
        "Le domande vanno a support@consolecheat.com.",
      ]],
      ["Di cosa si tratta", [
        "consolecheat offre strumenti gratuiti per PlayStation Network. Il sito non è Sony e qui non incassa.",
        "PlayStation taglia lo stesso avatar in base alla regione. Quel taglio è loro, non nostro.",
      ]],
      ["Altri siti", [
        "Gli strumenti che escono da questa pagina girano al proprio indirizzo. Sony non li gestisce.",
      ]],
      ["Domande", [
        "Ciò che non è chiaro va a support@consolecheat.com.",
      ]],
    ],
  ),
  nl: doc(
    "Colofon", "consolecheat.com", "Terug naar de hub", [
      ["Aanbieder", [
        "Deze site wordt gevoerd onder de naam consolecheat. Een naam en een postadres staan hier niet.",
        "Vragen gaan naar support@consolecheat.com.",
      ]],
      ["Waar het om gaat", [
        "consolecheat biedt gratis tools voor PlayStation Network. De site is niet Sony en ontvangt hier geen geld.",
        "PlayStation snijdt dezelfde avatar per regio anders. Die indeling is van hen, niet van ons.",
      ]],
      ["Andere sites", [
        "Tools die deze pagina verlaten, draaien op hun eigen adres. Sony exploiteert ze niet.",
      ]],
      ["Vragen", [
        "Wat onduidelijk is, gaat naar support@consolecheat.com.",
      ]],
    ],
  ),
  pl: doc(
    "Informacje prawne", "consolecheat.com", "Wróć do huba", [
      ["Podmiot", [
        "Ta strona działa pod nazwą consolecheat. Imienia i adresu pocztowego tu nie ma.",
        "Pytania idą na support@consolecheat.com.",
      ]],
      ["O co chodzi", [
        "consolecheat daje darmowe narzędzia dla PlayStation Network. Strona nie jest Sony i nie pobiera tu pieniędzy.",
        "PlayStation tnie tego samego awatara według regionu. Ten podział jest ich, nie nasz.",
      ]],
      ["Inne strony", [
        "Narzędzia, które opuszczają tę stronę, działają pod własnym adresem. Sony ich nie prowadzi.",
      ]],
      ["Pytania", [
        "To, co niejasne, idzie na support@consolecheat.com.",
      ]],
    ],
  ),
  sv: doc(
    "Juridisk information", "consolecheat.com", "Tillbaka till hubben", [
      ["Operatör", [
        "Den här sidan drivs under namnet consolecheat. Inget namn och ingen postadress publiceras här.",
        "Frågor går till support@consolecheat.com.",
      ]],
      ["Vad det är", [
        "consolecheat erbjuder gratis verktyg för PlayStation Network. Sidan är inte Sony och tar inte betalt här.",
        "PlayStation skär samma avatar olika efter region. Den uppdelningen är deras, inte vår.",
      ]],
      ["Andra sidor", [
        "Verktyg som lämnar den här sidan körs på sin egen adress. Sony driver dem inte.",
      ]],
      ["Frågor", [
        "Det som är oklart går till support@consolecheat.com.",
      ]],
    ],
  ),
  da: doc(
    "Juridiske oplysninger", "consolecheat.com", "Tilbage til hubben", [
      ["Udbyder", [
        "Dette site drives under navnet consolecheat. Navn og postadresse står ikke her.",
        "Spørgsmål går til support@consolecheat.com.",
      ]],
      ["Hvad det er", [
        "consolecheat tilbyder gratis værktøjer til PlayStation Network. Sitet er ikke Sony og tager ikke penge her.",
        "PlayStation skærer den samme avatar forskelligt efter region. Den opdeling er deres, ikke vores.",
      ]],
      ["Andre sider", [
        "Værktøjer, der forlader denne side, kører på deres egen adresse. Sony driver dem ikke.",
      ]],
      ["Spørgsmål", [
        "Det, der er uklart, går til support@consolecheat.com.",
      ]],
    ],
  ),
  no: doc(
    "Juridisk informasjon", "consolecheat.com", "Tilbake til huben", [
      ["Tilbyder", [
        "Dette nettstedet drives under navnet consolecheat. Navn og postadresse står ikke her.",
        "Spørsmål går til support@consolecheat.com.",
      ]],
      ["Hva det er", [
        "consolecheat tilbyr gratis verktøy for PlayStation Network. Nettstedet er ikke Sony og tar ikke betalt her.",
        "PlayStation kutter den samme avataren ulikt etter region. Den inndelingen er deres, ikke vår.",
      ]],
      ["Andre sider", [
        "Verktøy som forlater denne siden, kjører på sin egen adresse. Sony driver dem ikke.",
      ]],
      ["Spørsmål", [
        "Det som er uklart, går til support@consolecheat.com.",
      ]],
    ],
  ),
  fi: doc(
    "Oikeudelliset tiedot", "consolecheat.com", "Takaisin hubiin", [
      ["Ylläpitäjä", [
        "Tätä sivustoa ylläpidetään nimellä consolecheat. Nimeä ja postiosoitetta ei julkaista tässä.",
        "Kysymykset osoitteeseen support@consolecheat.com.",
      ]],
      ["Mistä on kyse", [
        "consolecheat tarjoaa ilmaisia työkaluja PlayStation Networkille. Sivusto ei ole Sony eikä peri täällä maksua.",
        "PlayStation leikkaa saman avatarin alueen mukaan. Se jako on heidän, ei meidän.",
      ]],
      ["Muut sivut", [
        "Työkalut, jotka lähtevät tältä sivulta, toimivat omassa osoitteessaan. Sony ei ylläpidä niitä.",
      ]],
      ["Kysymykset", [
        "Epäselvä asia menee osoitteeseen support@consolecheat.com.",
      ]],
    ],
  ),
  cs: doc(
    "Právní údaje", "consolecheat.com", "Zpět na hub", [
      ["Provozovatel", [
        "Tato stránka běží pod jménem consolecheat. Jméno a poštovní adresa se tu neuvádějí.",
        "Dotazy jdou na support@consolecheat.com.",
      ]],
      ["O co jde", [
        "consolecheat nabízí bezplatné nástroje pro PlayStation Network. Stránka není Sony a tady nevybírá peníze.",
        "PlayStation řeže stejný avatar podle regionu. To dělení je jejich, ne naše.",
      ]],
      ["Jiné stránky", [
        "Nástroje, které odtud odcházejí, běží na vlastní adrese. Sony je neprovozuje.",
      ]],
      ["Dotazy", [
        "Co není jasné, jde na support@consolecheat.com.",
      ]],
    ],
  ),
  sk: doc(
    "Právne údaje", "consolecheat.com", "Späť na hub", [
      ["Prevádzkovateľ", [
        "Táto stránka beží pod menom consolecheat. Meno a poštová adresa sa tu neuvádzajú.",
        "Otázky idú na support@consolecheat.com.",
      ]],
      ["O čo ide", [
        "consolecheat ponúka bezplatné nástroje pre PlayStation Network. Stránka nie je Sony a tu neberie peniaze.",
        "PlayStation reže rovnaký avatar podľa regiónu. To delenie je ich, nie naše.",
      ]],
      ["Iné stránky", [
        "Nástroje, ktoré odtiaľto odchádzajú, bežia na vlastnej adrese. Sony ich neprevádzkuje.",
      ]],
      ["Otázky", [
        "Čo nie je jasné, ide na support@consolecheat.com.",
      ]],
    ],
  ),
  hu: doc(
    "Jogi adatok", "consolecheat.com", "Vissza a hubra", [
      ["Üzemeltető", [
        "Ez az oldal consolecheat néven működik. Név és postacím itt nincs megadva.",
        "A kérdések a support@consolecheat.com címre mennek.",
      ]],
      ["Miről van szó", [
        "A consolecheat ingyenes eszközöket ad a PlayStation Networkhöz. Az oldal nem a Sony, és itt nem kér pénzt.",
        "A PlayStation ugyanazt az avatart régiónként másképp vágja. Ez az ő beosztásuk, nem a miénk.",
      ]],
      ["Más oldalak", [
        "Az eszközök, amelyek elhagyják ezt az oldalt, saját címen futnak. A Sony nem üzemelteti őket.",
      ]],
      ["Kérdések", [
        "Ami nem világos, az a support@consolecheat.com címre megy.",
      ]],
    ],
  ),
  ro: doc(
    "Informații legale", "consolecheat.com", "Înapoi la hub", [
      ["Operator", [
        "Acest site este operat sub numele consolecheat. Nu sunt publicate nume și adresă poștală.",
        "Întrebările merg la support@consolecheat.com.",
      ]],
      ["Despre ce este", [
        "consolecheat oferă unelte gratuite pentru PlayStation Network. Site-ul nu este Sony și nu încasează aici.",
        "PlayStation taie același avatar după regiune. Împărțirea este a lor, nu a noastră.",
      ]],
      ["Alte site-uri", [
        "Uneltele care părăsesc această pagină rulează la adresa lor. Sony nu le operează.",
      ]],
      ["Întrebări", [
        "Ce nu este clar merge la support@consolecheat.com.",
      ]],
    ],
  ),
  bg: doc(
    "Правна информация", "consolecheat.com", "Обратно към хъба", [
      ["Оператор", [
        "Този сайт се води под името consolecheat. Име и пощенски адрес тук не се публикуват.",
        "Въпросите отиват на support@consolecheat.com.",
      ]],
      ["За какво става дума", [
        "consolecheat дава безплатни инструменти за PlayStation Network. Сайтът не е Sony и тук не взема пари.",
        "PlayStation реже един и същ аватар според региона. Това деление е тяхно, не наше.",
      ]],
      ["Други сайтове", [
        "Инструментите, които напускат тази страница, работят на свой адрес. Sony не ги управлява.",
      ]],
      ["Въпроси", [
        "Което не е ясно, отива на support@consolecheat.com.",
      ]],
    ],
  ),
  hr: doc(
    "Pravne informacije", "consolecheat.com", "Natrag na hub", [
      ["Voditelj", [
        "Ova stranica radi pod imenom consolecheat. Ime i poštanska adresa se ovdje ne objavljuju.",
        "Pitanja idu na support@consolecheat.com.",
      ]],
      ["O čemu je riječ", [
        "consolecheat nudi besplatne alate za PlayStation Network. Stranica nije Sony i ovdje ne naplaćuje.",
        "PlayStation reže isti avatar prema regiji. Ta podjela je njihova, ne naša.",
      ]],
      ["Druge stranice", [
        "Alati koji napuštaju ovu stranicu rade na vlastitoj adresi. Sony ih ne vodi.",
      ]],
      ["Pitanja", [
        "Što nije jasno, ide na support@consolecheat.com.",
      ]],
    ],
  ),
  el: doc(
    "Νομικές πληροφορίες", "consolecheat.com", "Πίσω στο hub", [
      ["Υπεύθυνος", [
        "Αυτό το site λειτουργεί με το όνομα consolecheat. Όνομα και ταχυδρομική διεύθυνση δεν δημοσιεύονται εδώ.",
        "Οι ερωτήσεις πάνε στο support@consolecheat.com.",
      ]],
      ["Περί τίνος πρόκειται", [
        "Το consolecheat προσφέρει δωρεάν εργαλεία για το PlayStation Network. Το site δεν είναι η Sony και δεν εισπράττει εδώ.",
        "Η PlayStation κόβει το ίδιο avatar ανάλογα με την περιοχή. Αυτός ο τεμαχισμός είναι δικός τους, όχι δικός μας.",
      ]],
      ["Άλλα site", [
        "Τα εργαλεία που φεύγουν από αυτή τη σελίδα τρέχουν στη δική τους διεύθυνση. Η Sony δεν τα λειτουργεί.",
      ]],
      ["Ερωτήσεις", [
        "Ό,τι δεν είναι σαφές πάει στο support@consolecheat.com.",
      ]],
    ],
  ),
  tr: doc(
    "Yasal bilgiler", "consolecheat.com", "Hub’a dön", [
      ["İşleten", [
        "Bu site consolecheat adıyla işletilir. Burada ad ve posta adresi yayımlanmaz.",
        "Sorular support@consolecheat.com adresine gider.",
      ]],
      ["Ne olduğu", [
        "consolecheat, PlayStation Network için ücretsiz araçlar sunar. Site Sony değildir ve burada ödeme almaz.",
        "PlayStation aynı avatarı bölgeye göre farklı keser. Bu ayrım onların, bizim değil.",
      ]],
      ["Diğer siteler", [
        "Bu sayfadan çıkan araçlar kendi adresinde çalışır. Onları Sony işletmez.",
      ]],
      ["Sorular", [
        "Açık olmayan her şey support@consolecheat.com adresine gider.",
      ]],
    ],
  ),
  ru: doc(
    "Правовые сведения", "consolecheat.com", "Назад к хабу", [
      ["Оператор", [
        "Этот сайт ведётся под именем consolecheat. Имя и почтовый адрес здесь не публикуются.",
        "Вопросы идут на support@consolecheat.com.",
      ]],
      ["О чём это", [
        "consolecheat даёт бесплатные инструменты для PlayStation Network. Сайт не Sony и здесь не берёт денег.",
        "PlayStation режет один и тот же аватар по региону. Это их нарезка, не наша.",
      ]],
      ["Другие сайты", [
        "Инструменты, которые уходят с этой страницы, работают по своему адресу. Sony их не ведёт.",
      ]],
      ["Вопросы", [
        "Что неясно, отправляется на support@consolecheat.com.",
      ]],
    ],
  ),
  uk: doc(
    "Правові відомості", "consolecheat.com", "Назад до хабу", [
      ["Оператор", [
        "Цей сайт ведеться під ім’ям consolecheat. Ім’я та поштова адреса тут не публікуються.",
        "Питання йдуть на support@consolecheat.com.",
      ]],
      ["Про що це", [
        "consolecheat дає безкоштовні інструменти для PlayStation Network. Сайт не Sony і тут не бере грошей.",
        "PlayStation ріже той самий аватар за регіоном. Цей поділ їхній, не наш.",
      ]],
      ["Інші сайти", [
        "Інструменти, які залишають цю сторінку, працюють за своєю адресою. Sony їх не веде.",
      ]],
      ["Питання", [
        "Що незрозуміло, іде на support@consolecheat.com.",
      ]],
    ],
  ),
  ar: doc(
    "بيانات قانونية", "consolecheat.com", "العودة إلى الصفحة", [
      ["المشغّل", [
        "يُدار هذا الموقع تحت اسم consolecheat. لا يُنشر هنا اسم ولا عنوان بريدي.",
        "الأسئلة تذهب إلى support@consolecheat.com.",
      ]],
      ["ما هذا", [
        "يقدّم consolecheat أدوات مجانية لشبكة PlayStation. الموقع ليس سوني ولا يقبض مالًا هنا.",
        "تقطع PlayStation الأفاتار نفسه حسب المنطقة. هذا التقسيم لها، وليس لنا.",
      ]],
      ["مواقع أخرى", [
        "الأدوات التي تغادر هذه الصفحة تعمل على عنوانها. سوني لا تشغّلها.",
      ]],
      ["أسئلة", [
        "ما ليس واضحًا يذهب إلى support@consolecheat.com.",
      ]],
    ],
  ),
  he: doc(
    "מידע משפטי", "consolecheat.com", "חזרה לדף הראשי", [
      ["מפעיל", [
        "האתר הזה פועל בשם consolecheat. שם וכתובת דואר לא מתפרסמים כאן.",
        "שאלות הולכות אל support@consolecheat.com.",
      ]],
      ["על מה מדובר", [
        "consolecheat נותן כלים חינם ל-PlayStation Network. האתר אינו סוני ולא גובה כאן כסף.",
        "פלייסטיישן חותכת את אותו אווטאר לפי אזור. החלוקה הזאת שלהם, לא שלנו.",
      ]],
      ["אתרים אחרים", [
        "כלים שעוזבים את העמוד הזה רצים בכתובת שלהם. סוני לא מפעילה אותם.",
      ]],
      ["שאלות", [
        "מה שלא ברור הולך אל support@consolecheat.com.",
      ]],
    ],
  ),
  ja: doc(
    "法的情報", "consolecheat.com", "ハブに戻る", [
      ["運営者", [
        "このサイトは consolecheat の名で運営しています。氏名と住所はここに出しません。",
        "質問は support@consolecheat.com へ。",
      ]],
      ["何のサイトか", [
        "consolecheat は PlayStation Network 向けの無料ツールです。ソニーではなく、ここでは代金を受け取りません。",
        "PlayStation は同じアバターを地域ごとに切り分けます。その線引きは向こうのもので、こちらのものではありません。",
      ]],
      ["ほかのサイト", [
        "このページを離れるツールは、それぞれのアドレスで動きます。ソニーは運営していません。",
      ]],
      ["質問", [
        "不明な点は support@consolecheat.com へ。",
      ]],
    ],
  ),
  ko: doc(
    "법적 고지", "consolecheat.com", "허브로", [
      ["운영자", [
        "이 사이트는 consolecheat라는 이름으로 운영됩니다. 이름과 우편 주소는 여기 적지 않습니다.",
        "질문은 support@consolecheat.com 으로 보냅니다.",
      ]],
      ["무엇인지", [
        "consolecheat는 PlayStation Network용 무료 도구를 제공합니다. 소니가 아니고, 여기서 돈을 받지 않습니다.",
        "PlayStation은 같은 아바타를 지역마다 다르게 자릅니다. 그 구분은 그들의 것이고, 우리 것이 아닙니다.",
      ]],
      ["다른 사이트", [
        "이 페이지를 떠나는 도구는 자기 주소에서 돕니다. 소니가 운영하지 않습니다.",
      ]],
      ["질문", [
        "분명하지 않은 것은 support@consolecheat.com 으로 갑니다.",
      ]],
    ],
  ),
  zh: doc(
    "法律信息", "consolecheat.com", "回到首页", [
      ["运营者", [
        "本站以 consolecheat 的名义运营。这里不公布姓名和通信地址。",
        "问题发到 support@consolecheat.com。",
      ]],
      ["这是什么", [
        "consolecheat 为 PlayStation Network 提供免费工具。本站不是索尼，也不在这里收款。",
        "PlayStation 按地区切分同一个头像。那条线是他们划的，不是我们划的。",
      ]],
      ["其他网站", [
        "离开本页的工具在各自的地址上运行。索尼不运营它们。",
      ]],
      ["问题", [
        "不清楚的事发到 support@consolecheat.com。",
      ]],
    ],
  ),
  "zh-Hant": doc(
    "法律資訊", "consolecheat.com", "回到首頁", [
      ["營運者", [
        "本站以 consolecheat 的名義營運。這裡不公布姓名和通訊地址。",
        "問題寄到 support@consolecheat.com。",
      ]],
      ["這是什麼", [
        "consolecheat 為 PlayStation Network 提供免費工具。本站不是索尼，也不在這裡收款。",
        "PlayStation 按地區切分同一個頭像。那條線是他們劃的，不是我們劃的。",
      ]],
      ["其他網站", [
        "離開本頁的工具在各自的地址上運行。索尼不營運它們。",
      ]],
      ["問題", [
        "不清楚的事寄到 support@consolecheat.com。",
      ]],
    ],
  ),
  th: doc(
    "ข้อมูลทางกฎหมาย", "consolecheat.com", "กลับไปหน้าหลัก", [
      ["ผู้ดูแล", [
        "ไซต์นี้ดำเนินการในชื่อ consolecheat ไม่ได้ลงชื่อและที่อยู่ไปรษณีย์ที่นี่",
        "คำถามส่งถึง support@consolecheat.com",
      ]],
      ["เรื่องอะไร", [
        "consolecheat ให้เครื่องมือฟรีสำหรับ PlayStation Network ไซต์นี้ไม่ใช่ Sony และไม่รับเงินที่นี่",
        "PlayStation ตัดอวตารเดียวกันตามภูมิภาค การแบ่งนั้นเป็นของพวกเขา ไม่ใช่ของเรา",
      ]],
      ["ไซต์อื่น", [
        "เครื่องมือที่ออกจากหน้านี้ทำงานบนที่อยู่ของตัวเอง Sony ไม่ได้เป็นผู้ดูแล",
      ]],
      ["คำถาม", [
        "สิ่งที่ไม่ชัดส่งถึง support@consolecheat.com",
      ]],
    ],
  ),
  id: doc(
    "Informasi hukum", "consolecheat.com", "Kembali ke hub", [
      ["Penyelenggara", [
        "Situs ini dijalankan dengan nama consolecheat. Nama dan alamat pos tidak dimuat di sini.",
        "Pertanyaan ke support@consolecheat.com.",
      ]],
      ["Tentang apa", [
        "consolecheat menyediakan alat gratis untuk PlayStation Network. Situs ini bukan Sony dan tidak menerima uang di sini.",
        "PlayStation memotong avatar yang sama menurut wilayah. Pembagian itu milik mereka, bukan milik kami.",
      ]],
      ["Situs lain", [
        "Alat yang meninggalkan halaman ini berjalan di alamatnya sendiri. Sony tidak menjalankannya.",
      ]],
      ["Pertanyaan", [
        "Yang belum jelas dikirim ke support@consolecheat.com.",
      ]],
    ],
  ),
  ms: doc(
    "Maklumat undang-undang", "consolecheat.com", "Kembali ke hub", [
      ["Pengendali", [
        "Laman ini dikendalikan di bawah nama consolecheat. Nama dan alamat pos tidak disiarkan di sini.",
        "Soalan pergi ke support@consolecheat.com.",
      ]],
      ["Perihalnya", [
        "consolecheat menyediakan alat percuma untuk PlayStation Network. Laman ini bukan Sony dan tidak menerima bayaran di sini.",
        "PlayStation memotong avatar yang sama mengikut rantau. Pembahagian itu milik mereka, bukan milik kami.",
      ]],
      ["Laman lain", [
        "Alat yang meninggalkan halaman ini berjalan di alamat sendiri. Sony tidak mengendalikannya.",
      ]],
      ["Soalan", [
        "Yang tidak jelas dihantar ke support@consolecheat.com.",
      ]],
    ],
  ),
  vi: doc(
    "Thông tin pháp lý", "consolecheat.com", "Về trang chính", [
      ["Người vận hành", [
        "Trang này chạy dưới tên consolecheat. Không công bố tên và địa chỉ bưu điện ở đây.",
        "Câu hỏi gửi tới support@consolecheat.com.",
      ]],
      ["Đây là gì", [
        "consolecheat cung cấp công cụ miễn phí cho PlayStation Network. Trang không phải Sony và không nhận tiền ở đây.",
        "PlayStation cắt cùng một avatar theo khu vực. Đường cắt đó là của họ, không phải của chúng tôi.",
      ]],
      ["Trang khác", [
        "Công cụ rời trang này chạy ở địa chỉ riêng. Sony không vận hành chúng.",
      ]],
      ["Câu hỏi", [
        "Điều chưa rõ gửi tới support@consolecheat.com.",
      ]],
    ],
  ),
};

export const agbDocs: Record<Lang, TosDoc> = {
  en: doc(
    "Terms of use", "consolecheat.com", "Back to the hub", [
      ["Scope", [
        "These terms apply when you use consolecheat.com and the tools linked from it. Using the site means you accept them.",
      ]],
      ["Not Sony", [
        "consolecheat is not operated by Sony. An account, a purchase, and a payment are handled by PlayStation.",
        "Sony can reject a code because the region does not match. Sony drew those regions. We do not sell them.",
      ]],
      ["Price", [
        "The tools here are free. This site takes no money. If an avatar or a game costs something, you pay PlayStation.",
      ]],
      ["Codes", [
        "A code may already have been used, or it may never have been valid. There is no promise that it still works.",
      ]],
      ["Use", [
        "You use the site within the law. You do not disrupt it, and you do not sign in with credentials that are not yours.",
      ]],
      ["Liability", [
        "Liability exists where the law requires it, including intent, gross negligence, and injury to life, body, or health. There is no further liability for a rejected code or a decision by Sony.",
      ]],
      ["Applicable law", [
        "German law applies, without taking away mandatory consumer rights of the country where you live.",
      ]],
      ["Contact", [
        "Questions about these terms go to support@consolecheat.com.",
      ]],
    ],
  ),
  de: doc(
    "AGB", "consolecheat.com", "Zurück zum Hub", [
      ["Geltung", [
        "Diese Bedingungen gelten für die Nutzung von consolecheat.com und der Werkzeuge, die von hier verlinkt sind. Wer die Seite nutzt, akzeptiert sie.",
      ]],
      ["Nicht Sony", [
        "consolecheat wird nicht von Sony betrieben. Konto, Kauf und Zahlung laufen bei PlayStation.",
        "Sony kann einen Code ablehnen, weil die Region nicht passt. Die Regionen hat Sony gezogen. Wir verkaufen sie nicht.",
      ]],
      ["Kosten", [
        "Die Werkzeuge hier sind kostenlos. Diese Seite nimmt kein Geld an. Kostet etwas im Store, bezahlst du PlayStation.",
      ]],
      ["Codes", [
        "Ein Code kann schon benutzt sein oder nie gegolten haben. Es gibt keine Zusage, dass er noch geht.",
      ]],
      ["Nutzung", [
        "Du benutzt die Seite im Rahmen des geltenden Rechts. Du störst den Betrieb nicht und meldest dich nicht mit Zugangsdaten an, die dir nicht gehören.",
      ]],
      ["Haftung", [
        "Gehaftet wird, soweit das Gesetz es verlangt, auch bei Vorsatz, grober Fahrlässigkeit und bei Verletzung von Leben, Körper oder Gesundheit. Eine weitergehende Haftung für einen abgelehnten Code oder eine Entscheidung von Sony besteht nicht.",
      ]],
      ["Recht", [
        "Es gilt das Recht der Bundesrepublik Deutschland, ohne dass dir zwingende Verbraucherrechte deines Wohnsitzstaats genommen werden.",
      ]],
      ["Kontakt", [
        "Fragen zu diesen Bedingungen gehen an support@consolecheat.com.",
      ]],
    ],
  ),
  fr: doc(
    "Conditions", "consolecheat.com", "Retour au hub", [
      ["Champ", [
        "Ces conditions valent pour l’usage de consolecheat.com et des outils liés depuis ici. Utiliser le site, c’est les accepter.",
      ]],
      ["Pas Sony", [
        "consolecheat n’est pas exploité par Sony. Un compte, un achat et un paiement sont traités par PlayStation.",
        "Sony peut refuser un code parce que la région ne correspond pas. Ces régions, Sony les a tracées. Nous ne les vendons pas.",
      ]],
      ["Prix", [
        "Les outils ici sont gratuits. Ce site n’encaisse rien. Si un avatar ou un jeu coûte, tu paies PlayStation.",
      ]],
      ["Codes", [
        "Un code peut déjà avoir été utilisé, ou n’avoir jamais été valable. Rien ne promet qu’il fonctionne encore.",
      ]],
      ["Usage", [
        "Tu utilises le site dans le cadre de la loi. Tu n’en perturbes pas le fonctionnement et tu ne te connectes pas avec des identifiants qui ne sont pas les tiens.",
      ]],
      ["Responsabilité", [
        "La responsabilité existe là où la loi l’exige, notamment en cas de dol, de faute lourde et d’atteinte à la vie, au corps ou à la santé. Il n’y a pas de responsabilité plus large pour un code refusé ou une décision de Sony.",
      ]],
      ["Droit applicable", [
        "Le droit allemand s’applique, sans retirer les droits impératifs de consommateur du pays où tu vis.",
      ]],
      ["Contact", [
        "Les questions sur ces conditions vont à support@consolecheat.com.",
      ]],
    ],
  ),
  es: doc(
    "Condiciones", "consolecheat.com", "Volver al hub", [
      ["Ámbito", [
        "Estas condiciones valen para el uso de consolecheat.com y de las herramientas enlazadas desde aquí. Usar el sitio es aceptarlas.",
      ]],
      ["No es Sony", [
        "consolecheat no está operado por Sony. Una cuenta, una compra y un pago los gestiona PlayStation.",
        "Sony puede rechazar un código porque la región no coincide. Esas regiones las trazó Sony. Nosotros no las vendemos.",
      ]],
      ["Precio", [
        "Las herramientas de aquí son gratis. Este sitio no cobra. Si un avatar o un juego cuesta, pagas a PlayStation.",
      ]],
      ["Códigos", [
        "Un código puede estar ya usado o no haber sido válido nunca. No hay promesa de que todavía funcione.",
      ]],
      ["Uso", [
        "Usas el sitio dentro de la ley. No interrumpes el servicio y no entras con credenciales que no son tuyas.",
      ]],
      ["Responsabilidad", [
        "Hay responsabilidad donde la ley la exige, también por dolo, negligencia grave y daño a la vida, el cuerpo o la salud. No hay más responsabilidad por un código rechazado o una decisión de Sony.",
      ]],
      ["Ley aplicable", [
        "Se aplica el derecho alemán, sin quitarte los derechos imperativos de consumidor de tu país de residencia.",
      ]],
      ["Contacto", [
        "Las preguntas sobre estas condiciones van a support@consolecheat.com.",
      ]],
    ],
  ),
  pt: doc(
    "Condições", "consolecheat.com", "Voltar ao hub", [
      ["Âmbito", [
        "Estas condições valem para o uso de consolecheat.com e das ferramentas ligadas a partir daqui. Usar o site é aceitá-las.",
      ]],
      ["Não é a Sony", [
        "O consolecheat não é operado pela Sony. Uma conta, uma compra e um pagamento são tratados pela PlayStation.",
        "A Sony pode recusar um código porque a região não coincide. Essas regiões foram desenhadas pela Sony. Nós não as vendemos.",
      ]],
      ["Preço", [
        "As ferramentas daqui são grátis. Este site não cobra. Se um avatar ou um jogo custar, pagas à PlayStation.",
      ]],
      ["Códigos", [
        "Um código pode já ter sido usado ou nunca ter sido válido. Não há promessa de que ainda funcione.",
      ]],
      ["Uso", [
        "Usas o site dentro da lei. Não perturbas o serviço e não entras com credenciais que não são tuas.",
      ]],
      ["Responsabilidade", [
        "Há responsabilidade onde a lei a exige, incluindo dolo, negligência grave e dano à vida, ao corpo ou à saúde. Não há responsabilidade adicional por um código recusado ou uma decisão da Sony.",
      ]],
      ["Lei aplicável", [
        "Aplica-se o direito alemão, sem retirar os direitos imperativos de consumidor do país onde vives.",
      ]],
      ["Contacto", [
        "Perguntas sobre estas condições vão para support@consolecheat.com.",
      ]],
    ],
  ),
  it: doc(
    "Condizioni", "consolecheat.com", "Torna al hub", [
      ["Ambito", [
        "Queste condizioni valgono per l’uso di consolecheat.com e degli strumenti collegati da qui. Usare il sito significa accettarle.",
      ]],
      ["Non è Sony", [
        "consolecheat non è gestito da Sony. Un account, un acquisto e un pagamento li gestisce PlayStation.",
        "Sony può rifiutare un codice perché la regione non coincide. Quelle regioni le ha tracciate Sony. Non le vendiamo noi.",
      ]],
      ["Prezzo", [
        "Gli strumenti qui sono gratuiti. Questo sito non incassa. Se un avatar o un gioco costa, paghi PlayStation.",
      ]],
      ["Codici", [
        "Un codice può essere già stato usato o non essere mai stato valido. Non c’è promessa che funzioni ancora.",
      ]],
      ["Uso", [
        "Usi il sito nei limiti della legge. Non ne disturbi il funzionamento e non accedi con credenziali che non sono tue.",
      ]],
      ["Responsabilità", [
        "La responsabilità c’è dove la legge la impone, anche per dolo, colpa grave e lesioni a vita, corpo o salute. Non c’è ulteriore responsabilità per un codice rifiutato o una decisione di Sony.",
      ]],
      ["Legge applicabile", [
        "Si applica il diritto tedesco, senza togliere i diritti imperativi del consumatore del paese in cui vivi.",
      ]],
      ["Contatto", [
        "Le domande su queste condizioni vanno a support@consolecheat.com.",
      ]],
    ],
  ),
  nl: doc(
    "Voorwaarden", "consolecheat.com", "Terug naar de hub", [
      ["Geldigheid", [
        "Deze voorwaarden gelden voor het gebruik van consolecheat.com en de tools die vanaf hier gelinkt zijn. Wie de site gebruikt, aanvaardt ze.",
      ]],
      ["Niet Sony", [
        "consolecheat wordt niet door Sony beheerd. Een account, een aankoop en een betaling lopen via PlayStation.",
        "Sony kan een code weigeren omdat de regio niet klopt. Die regio’s heeft Sony getrokken. Wij verkopen ze niet.",
      ]],
      ["Prijs", [
        "De tools hier zijn gratis. Deze site ontvangt geen geld. Kost iets in de winkel, dan betaal je PlayStation.",
      ]],
      ["Codes", [
        "Een code kan al gebruikt zijn of nooit geldig zijn geweest. Er is geen belofte dat hij nog werkt.",
      ]],
      ["Gebruik", [
        "Je gebruikt de site binnen de wet. Je verstoort de werking niet en je meldt je niet aan met gegevens die niet van jou zijn.",
      ]],
      ["Aansprakelijkheid", [
        "Aansprakelijkheid bestaat waar de wet die eist, ook bij opzet, grove nalatigheid en schade aan leven, lichaam of gezondheid. Er is geen verdere aansprakelijkheid voor een geweigerde code of een beslissing van Sony.",
      ]],
      ["Toepasselijk recht", [
        "Duits recht is van toepassing, zonder dwingende consumentenrechten van het land waar je woont weg te nemen.",
      ]],
      ["Contact", [
        "Vragen over deze voorwaarden gaan naar support@consolecheat.com.",
      ]],
    ],
  ),
  pl: doc(
    "Regulamin", "consolecheat.com", "Wróć do huba", [
      ["Zakres", [
        "Te warunki dotyczą korzystania z consolecheat.com i narzędzi, do których prowadzi ta strona. Korzystanie ze strony oznacza ich przyjęcie.",
      ]],
      ["To nie Sony", [
        "consolecheat nie jest prowadzone przez Sony. Konto, zakup i płatność obsługuje PlayStation.",
        "Sony może odrzucić kod, bo region się nie zgadza. Te regiony wytyczyło Sony. My ich nie sprzedajemy.",
      ]],
      ["Cena", [
        "Narzędzia tutaj są darmowe. Ta strona nie pobiera pieniędzy. Jeśli coś kosztuje w sklepie, płacisz PlayStation.",
      ]],
      ["Kody", [
        "Kod może być już użyty albo nigdy nie był ważny. Nie ma obietnicy, że nadal działa.",
      ]],
      ["Użycie", [
        "Korzystasz ze strony w granicach prawa. Nie zakłócasz działania i nie logujesz się danymi, które nie należą do ciebie.",
      ]],
      ["Odpowiedzialność", [
        "Odpowiedzialność jest tam, gdzie wymaga jej ustawa, także przy winie umyślnej, rażącym niedbalstwie i naruszeniu życia, ciała lub zdrowia. Nie ma dalszej odpowiedzialności za odrzucony kod albo decyzję Sony.",
      ]],
      ["Prawo", [
        "Obowiązuje prawo niemieckie, bez odbierania bezwzględnie obowiązujących praw konsumenta w kraju, w którym mieszkasz.",
      ]],
      ["Kontakt", [
        "Pytania o te warunki idą na support@consolecheat.com.",
      ]],
    ],
  ),
  sv: doc(
    "Villkor", "consolecheat.com", "Tillbaka till hubben", [
      ["Omfattning", [
        "Dessa villkor gäller när du använder consolecheat.com och verktygen som länkas härifrån. Att använda sidan är att godta dem.",
      ]],
      ["Inte Sony", [
        "consolecheat drivs inte av Sony. Ett konto, ett köp och en betalning hanteras av PlayStation.",
        "Sony kan neka en kod för att regionen inte stämmer. De regionerna har Sony ritat. Vi säljer dem inte.",
      ]],
      ["Pris", [
        "Verktygen här är gratis. Den här sidan tar inte betalt. Kostar något i butiken betalar du PlayStation.",
      ]],
      ["Koder", [
        "En kod kan redan vara använd, eller aldrig ha varit giltig. Det finns inget löfte om att den fortfarande fungerar.",
      ]],
      ["Användning", [
        "Du använder sidan inom lagen. Du stör inte driften och loggar inte in med uppgifter som inte är dina.",
      ]],
      ["Ansvar", [
        "Ansvar finns där lagen kräver det, även vid uppsåt, grov vårdslöshet och skada på liv, kropp eller hälsa. Det finns inget vidare ansvar för en nekad kod eller ett beslut av Sony.",
      ]],
      ["Tillämplig lag", [
        "Tysk lag gäller, utan att ta bort tvingande konsumenträttigheter i det land där du bor.",
      ]],
      ["Kontakt", [
        "Frågor om dessa villkor går till support@consolecheat.com.",
      ]],
    ],
  ),
  da: doc(
    "Vilkår", "consolecheat.com", "Tilbage til hubben", [
      ["Omfang", [
        "Disse vilkår gælder for brugen af consolecheat.com og de værktøjer, der linkes herfra. At bruge siden er at acceptere dem.",
      ]],
      ["Ikke Sony", [
        "consolecheat drives ikke af Sony. En konto, et køb og en betaling håndteres af PlayStation.",
        "Sony kan afvise en kode, fordi regionen ikke passer. De regioner har Sony tegnet. Vi sælger dem ikke.",
      ]],
      ["Pris", [
        "Værktøjerne her er gratis. Dette site tager ikke penge. Koster noget i butikken, betaler du PlayStation.",
      ]],
      ["Koder", [
        "En kode kan allerede være brugt eller aldrig have været gyldig. Der loves ikke, at den stadig virker.",
      ]],
      ["Brug", [
        "Du bruger siden inden for loven. Du forstyrrer ikke driften og logger ikke ind med oplysninger, der ikke er dine.",
      ]],
      ["Ansvar", [
        "Ansvar findes, hvor loven kræver det, også ved forsæt, grov uagtsomhed og skade på liv, legeme eller helbred. Der er ikke yderligere ansvar for en afvist kode eller en beslutning fra Sony.",
      ]],
      ["Lovvalg", [
        "Tysk ret gælder, uden at fjerne ufravigelige forbrugerrettigheder i det land, hvor du bor.",
      ]],
      ["Kontakt", [
        "Spørgsmål om disse vilkår går til support@consolecheat.com.",
      ]],
    ],
  ),
  no: doc(
    "Vilkår", "consolecheat.com", "Tilbake til huben", [
      ["Virkeområde", [
        "Disse vilkårene gjelder bruken av consolecheat.com og verktøyene som lenkes herfra. Å bruke nettstedet er å godta dem.",
      ]],
      ["Ikke Sony", [
        "consolecheat drives ikke av Sony. En konto, et kjøp og en betaling håndteres av PlayStation.",
        "Sony kan avslå en kode fordi regionen ikke stemmer. De regionene har Sony tegnet. Vi selger dem ikke.",
      ]],
      ["Pris", [
        "Verktøyene her er gratis. Dette nettstedet tar ikke betalt. Koster noe i butikken, betaler du PlayStation.",
      ]],
      ["Koder", [
        "En kode kan allerede være brukt, eller aldri ha vært gyldig. Det loves ikke at den fortsatt virker.",
      ]],
      ["Bruk", [
        "Du bruker nettstedet innenfor loven. Du forstyrrer ikke driften og logger ikke inn med opplysninger som ikke er dine.",
      ]],
      ["Ansvar", [
        "Ansvar finnes der loven krever det, også ved forsett, grov uaktsomhet og skade på liv, kropp eller helse. Det er ikke videre ansvar for en avslått kode eller en avgjørelse fra Sony.",
      ]],
      ["Lovvalg", [
        "Tysk rett gjelder, uten å ta bort ufravikelige forbrukerrettigheter i landet der du bor.",
      ]],
      ["Kontakt", [
        "Spørsmål om disse vilkårene går til support@consolecheat.com.",
      ]],
    ],
  ),
  fi: doc(
    "Ehdot", "consolecheat.com", "Takaisin hubiin", [
      ["Soveltaminen", [
        "Nämä ehdot koskevat sivuston consolecheat.com ja siitä linkitettyjen työkalujen käyttöä. Sivuston käyttö on ehtojen hyväksymistä.",
      ]],
      ["Ei Sony", [
        "Sony ei ylläpidä consolecheatia. Tilin, oston ja maksun hoitaa PlayStation.",
        "Sony voi hylätä koodin, koska alue ei täsmää. Ne alueet on piirtänyt Sony. Me emme myy niitä.",
      ]],
      ["Hinta", [
        "Työkalut täällä ovat ilmaisia. Tämä sivusto ei peri maksua. Jos jotain maksaa kaupassa, maksat PlayStationille.",
      ]],
      ["Koodit", [
        "Koodi voi olla jo käytetty tai ei ole koskaan ollut voimassa. Ei luvata, että se vielä toimii.",
      ]],
      ["Käyttö", [
        "Käytät sivustoa lain rajoissa. Et häiritse toimintaa etkä kirjaudu tiedoilla, jotka eivät ole sinun.",
      ]],
      ["Vastuu", [
        "Vastuu on siellä, missä laki sitä vaatii, myös tahallisuudessa, törkeässä huolimattomuudessa ja hengelle, keholle tai terveydelle aiheutuvassa vahingossa. Hylätystä koodista tai Sonyn päätöksestä ei ole laajempaa vastuuta.",
      ]],
      ["Sovellettava laki", [
        "Sovelletaan Saksan lakia, ilman että asuinmaasi pakottavat kuluttajanoikeudet poistuvat.",
      ]],
      ["Yhteys", [
        "Kysymykset näistä ehdoista osoitteeseen support@consolecheat.com.",
      ]],
    ],
  ),
  cs: doc(
    "Podmínky", "consolecheat.com", "Zpět na hub", [
      ["Platnost", [
        "Tyto podmínky platí pro používání consolecheat.com a nástrojů, na které se odsud odkazuje. Použití stránky znamená jejich přijetí.",
      ]],
      ["Není to Sony", [
        "consolecheat neprovozuje Sony. Účet, nákup a platbu vyřizuje PlayStation.",
        "Sony může kód odmítnout, protože region nesedí. Ty regiony nakreslila Sony. My je neprodáváme.",
      ]],
      ["Cena", [
        "Nástroje zde jsou zdarma. Tahle stránka peníze nevybírá. Stojí-li něco v obchodě, platíš PlayStation.",
      ]],
      ["Kódy", [
        "Kód může být už použitý, nebo nikdy neplatil. Není slib, že ještě funguje.",
      ]],
      ["Použití", [
        "Stránku používáš v mezích zákona. Nenarušuješ provoz a nepřihlašuješ se údaji, které ti nepatří.",
      ]],
      ["Odpovědnost", [
        "Odpovědnost je tam, kde ji zákon vyžaduje, i při úmyslu, hrubé nedbalosti a újmě na životě, těle nebo zdraví. Další odpovědnost za odmítnutý kód nebo rozhodnutí Sony není.",
      ]],
      ["Rozhodné právo", [
        "Platí německé právo, aniž by ti byly odňaty kogentní spotřebitelské práva státu, kde žiješ.",
      ]],
      ["Kontakt", [
        "Dotazy k těmto podmínkám jdou na support@consolecheat.com.",
      ]],
    ],
  ),
  sk: doc(
    "Podmienky", "consolecheat.com", "Späť na hub", [
      ["Platnosť", [
        "Tieto podmienky platia pre používanie consolecheat.com a nástrojov, na ktoré sa odtiaľto odkazuje. Použitie stránky znamená ich prijatie.",
      ]],
      ["Nie je to Sony", [
        "consolecheat neprevádzkuje Sony. Účet, nákup a platbu vybavuje PlayStation.",
        "Sony môže kód odmietnuť, pretože región nesedí. Tie regióny nakreslila Sony. My ich nepredávame.",
      ]],
      ["Cena", [
        "Nástroje tu sú zadarmo. Táto stránka peniaze nevyberá. Ak niečo stojí v obchode, platíš PlayStation.",
      ]],
      ["Kódy", [
        "Kód môže byť už použitý alebo nikdy neplatil. Nie je sľub, že ešte funguje.",
      ]],
      ["Použitie", [
        "Stránku používaš v medziach zákona. Nenarúšaš prevádzku a neprihlasuješ sa údajmi, ktoré ti nepatria.",
      ]],
      ["Zodpovednosť", [
        "Zodpovednosť je tam, kde ju zákon vyžaduje, aj pri úmysle, hrubej nedbanlivosti a ujme na živote, tele alebo zdraví. Ďalšia zodpovednosť za odmietnutý kód alebo rozhodnutie Sony nie je.",
      ]],
      ["Rozhodné právo", [
        "Platí nemecké právo, bez toho, aby ti boli odňaté kogentné práva spotrebiteľa štátu, kde žiješ.",
      ]],
      ["Kontakt", [
        "Otázky k týmto podmienkam idú na support@consolecheat.com.",
      ]],
    ],
  ),
  hu: doc(
    "Feltételek", "consolecheat.com", "Vissza a hubra", [
      ["Hatály", [
        "Ezek a feltételek a consolecheat.com és az innen hivatkozott eszközök használatára vonatkoznak. Az oldal használata a feltételek elfogadása.",
      ]],
      ["Nem a Sony", [
        "A consolecheat oldalt nem a Sony üzemelteti. A fiókot, a vásárlást és a fizetést a PlayStation intézi.",
        "A Sony elutasíthat egy kódot, mert a régió nem stimmel. Ezeket a régiókat a Sony húzta meg. Mi nem áruljuk őket.",
      ]],
      ["Ár", [
        "Az itteni eszközök ingyenesek. Ez az oldal nem kér pénzt. Ha a boltban valami pénzbe kerül, a PlayStationnek fizetsz.",
      ]],
      ["Kódok", [
        "Egy kód lehet, hogy már felhasználták, vagy soha nem volt érvényes. Nincs ígéret arra, hogy még működik.",
      ]],
      ["Használat", [
        "Az oldalt a törvény keretein belül használod. Nem zavarod a működést, és nem lépsz be olyan adatokkal, amelyek nem a tieid.",
      ]],
      ["Felelősség", [
        "Felelősség ott van, ahol a törvény megköveteli, szándékosság, súlyos gondatlanság, valamint élet, testi épség vagy egészség sérelme esetén is. Elutasított kódért vagy a Sony döntéséért további felelősség nincs.",
      ]],
      ["Alkalmazandó jog", [
        "A német jog az irányadó, anélkül hogy elvenné a lakóhelyed államának kógens fogyasztói jogait.",
      ]],
      ["Kapcsolat", [
        "A feltételekkel kapcsolatos kérdések a support@consolecheat.com címre mennek.",
      ]],
    ],
  ),
  ro: doc(
    "Condiții", "consolecheat.com", "Înapoi la hub", [
      ["Aplicare", [
        "Aceste condiții se aplică folosirii consolecheat.com și uneltelor legate de aici. Folosirea site-ului înseamnă că le accepți.",
      ]],
      ["Nu este Sony", [
        "consolecheat nu este operat de Sony. Un cont, o cumpărare și o plată sunt gestionate de PlayStation.",
        "Sony poate respinge un cod pentru că regiunea nu se potrivește. Regiunile acelea le-a trasat Sony. Noi nu le vindem.",
      ]],
      ["Preț", [
        "Uneltele de aici sunt gratuite. Acest site nu încasează bani. Dacă ceva costă în magazin, plătești PlayStation.",
      ]],
      ["Coduri", [
        "Un cod poate fi deja folosit sau să nu fi fost niciodată valid. Nu există o promisiune că mai funcționează.",
      ]],
      ["Folosire", [
        "Folosești site-ul în limitele legii. Nu perturbi funcționarea și nu te autentifici cu date care nu sunt ale tale.",
      ]],
      ["Răspundere", [
        "Răspunderea există unde o cere legea, inclusiv pentru intenție, neglijență gravă și vătămarea vieții, corpului sau sănătății. Nu există răspundere suplimentară pentru un cod respins sau o decizie a Sony.",
      ]],
      ["Legea aplicabilă", [
        "Se aplică dreptul german, fără a elimina drepturile imperative de consumator din țara în care locuiești.",
      ]],
      ["Contact", [
        "Întrebările despre aceste condiții merg la support@consolecheat.com.",
      ]],
    ],
  ),
  bg: doc(
    "Условия", "consolecheat.com", "Обратно към хъба", [
      ["Прилагане", [
        "Тези условия важат за ползването на consolecheat.com и инструментите, към които се сочи оттук. Ползването на сайта означава, че ги приемаш.",
      ]],
      ["Не е Sony", [
        "consolecheat не се управлява от Sony. Профил, покупка и плащане се обработват от PlayStation.",
        "Sony може да отхвърли код, защото регионът не съвпада. Тези региони ги е очертала Sony. Ние не ги продаваме.",
      ]],
      ["Цена", [
        "Инструментите тук са безплатни. Този сайт не взема пари. Ако нещо струва в магазина, плащаш на PlayStation.",
      ]],
      ["Кодове", [
        "Код може вече да е използван или никога да не е бил валиден. Няма обещание, че още работи.",
      ]],
      ["Ползване", [
        "Ползваш сайта в рамките на закона. Не пречиш на работата и не влизаш с данни, които не са твои.",
      ]],
      ["Отговорност", [
        "Отговорност има, където законът я изисква, включително при умисъл, груба небрежност и увреждане на живот, тяло или здраве. Няма допълнителна отговорност за отхвърлен код или решение на Sony.",
      ]],
      ["Приложимо право", [
        "Прилага се германското право, без да се отнемат задължителните потребителски права на държавата, в която живееш.",
      ]],
      ["Контакт", [
        "Въпросите по тези условия отиват на support@consolecheat.com.",
      ]],
    ],
  ),
  hr: doc(
    "Uvjeti", "consolecheat.com", "Natrag na hub", [
      ["Primjena", [
        "Ovi uvjeti vrijede za korištenje consolecheat.com i alata na koje se odavde vodi. Korištenje stranice znači da ih prihvaćaš.",
      ]],
      ["Nije Sony", [
        "consolecheat ne vodi Sony. Račun, kupnju i plaćanje obrađuje PlayStation.",
        "Sony može odbiti kod jer regija ne odgovara. Te je regije povukao Sony. Mi ih ne prodajemo.",
      ]],
      ["Cijena", [
        "Alati ovdje su besplatni. Ova stranica ne naplaćuje. Ako nešto stoji u trgovini, plaćaš PlayStation.",
      ]],
      ["Kodovi", [
        "Kod može već biti iskorišten ili nikad nije vrijedio. Nema obećanja da još radi.",
      ]],
      ["Korištenje", [
        "Stranicu koristiš u okviru zakona. Ne ometaš rad i ne prijavljuješ se podacima koji nisu tvoji.",
      ]],
      ["Odgovornost", [
        "Odgovornost postoji gdje je zakon traži, i kod namjere, grube nepažnje te povrede života, tijela ili zdravlja. Nema daljnje odgovornosti za odbijen kod ili odluku Sonyja.",
      ]],
      ["Mjerodavno pravo", [
        "Primjenjuje se njemačko pravo, bez oduzimanja prisilnih potrošačkih prava države u kojoj živiš.",
      ]],
      ["Kontakt", [
        "Pitanja o ovim uvjetima idu na support@consolecheat.com.",
      ]],
    ],
  ),
  el: doc(
    "Όροι", "consolecheat.com", "Πίσω στο hub", [
      ["Ισχύς", [
        "Αυτοί οι όροι ισχύουν για τη χρήση του consolecheat.com και των εργαλείων που συνδέονται από εδώ. Η χρήση του site σημαίνει ότι τους αποδέχεσαι.",
      ]],
      ["Δεν είναι η Sony", [
        "Το consolecheat δεν λειτουργεί από τη Sony. Λογαριασμό, αγορά και πληρωμή τα χειρίζεται η PlayStation.",
        "Η Sony μπορεί να απορρίψει έναν κωδικό επειδή η περιοχή δεν ταιριάζει. Αυτές τις περιοχές τις χάραξε η Sony. Εμείς δεν τις πουλάμε.",
      ]],
      ["Τιμή", [
        "Τα εργαλεία εδώ είναι δωρεάν. Αυτό το site δεν εισπράττει. Αν κάτι κοστίζει στο κατάστημα, πληρώνεις την PlayStation.",
      ]],
      ["Κωδικοί", [
        "Ένας κωδικός μπορεί να έχει ήδη χρησιμοποιηθεί ή να μην ήταν ποτέ έγκυρος. Δεν υπάρχει υπόσχεση ότι λειτουργεί ακόμη.",
      ]],
      ["Χρήση", [
        "Χρησιμοποιείς το site μέσα στο νόμο. Δεν διαταράσσεις τη λειτουργία και δεν συνδέεσαι με στοιχεία που δεν είναι δικά σου.",
      ]],
      ["Ευθύνη", [
        "Ευθύνη υπάρχει όπου το απαιτεί ο νόμος, και για δόλο, βαριά αμέλεια και βλάβη ζωής, σώματος ή υγείας. Δεν υπάρχει περαιτέρω ευθύνη για απορριφθέντα κωδικό ή απόφαση της Sony.",
      ]],
      ["Εφαρμοστέο δίκαιο", [
        "Ισχύει το γερμανικό δίκαιο, χωρίς να αφαιρούνται τα αναγκαστικού δικαίου δικαιώματα καταναλωτή της χώρας όπου ζεις.",
      ]],
      ["Επικοινωνία", [
        "Ερωτήσεις για αυτούς τους όρους στο support@consolecheat.com.",
      ]],
    ],
  ),
  tr: doc(
    "Koşullar", "consolecheat.com", "Hub’a dön", [
      ["Kapsam", [
        "Bu koşullar consolecheat.com ve buradan bağlanan araçların kullanımı için geçerlidir. Siteyi kullanmak bunları kabul etmektir.",
      ]],
      ["Sony değil", [
        "consolecheat Sony tarafından işletilmez. Hesap, satın alma ve ödeme PlayStation tarafından yapılır.",
        "Sony, bölge uymadığı için bir kodu reddedebilir. Bu bölgeleri Sony çizdi. Biz satmıyoruz.",
      ]],
      ["Ücret", [
        "Buradaki araçlar ücretsizdir. Bu site ödeme almaz. Mağazada bir şey ücretliyse PlayStation’a ödersin.",
      ]],
      ["Kodlar", [
        "Bir kod kullanılmış olabilir ya da hiç geçerli olmamış olabilir. Hâlâ çalışacağına dair söz yoktur.",
      ]],
      ["Kullanım", [
        "Siteyi yasa çerçevesinde kullanırsın. Çalışmayı bozmazsın ve sana ait olmayan bilgilerle girmezsin.",
      ]],
      ["Sorumluluk", [
        "Sorumluluk, yasanın gerektirdiği yerde vardır; kasıt, ağır ihmal ve yaşam, vücut veya sağlığa verilen zarar dahil. Reddedilen bir kod veya Sony’nin kararı için bunun ötesinde sorumluluk yoktur.",
      ]],
      ["Uygulanan hukuk", [
        "Alman hukuku geçerlidir; yaşadığın ülkenin emredici tüketici hakları kalkmaz.",
      ]],
      ["İletişim", [
        "Bu koşullarla ilgili sorular support@consolecheat.com adresine gider.",
      ]],
    ],
  ),
  ru: doc(
    "Условия", "consolecheat.com", "Назад к хабу", [
      ["Действие", [
        "Эти условия действуют для пользования consolecheat.com и инструментами, на которые ведут ссылки отсюда. Пользование сайтом означает их принятие.",
      ]],
      ["Это не Sony", [
        "consolecheat не управляется Sony. Аккаунт, покупку и оплату обрабатывает PlayStation.",
        "Sony может отклонить код, потому что регион не совпадает. Эти регионы нарисовала Sony. Мы их не продаём.",
      ]],
      ["Цена", [
        "Инструменты здесь бесплатны. Этот сайт денег не берёт. Если что-то стоит в магазине, платишь PlayStation.",
      ]],
      ["Коды", [
        "Код может быть уже использован или никогда не быть действительным. Обещания, что он ещё работает, нет.",
      ]],
      ["Пользование", [
        "Ты пользуешься сайтом в рамках закона. Ты не мешаешь работе и не входишь чужими данными.",
      ]],
      ["Ответственность", [
        "Ответственность есть там, где её требует закон, в том числе при умысле, грубой неосторожности и вреде жизни, телу или здоровью. Дальнейшей ответственности за отклонённый код или решение Sony нет.",
      ]],
      ["Право", [
        "Применяется право Германии, без отмены обязательных прав потребителя страны, где ты живёшь.",
      ]],
      ["Контакт", [
        "Вопросы по этим условиям идут на support@consolecheat.com.",
      ]],
    ],
  ),
  uk: doc(
    "Умови", "consolecheat.com", "Назад до хабу", [
      ["Дія", [
        "Ці умови діють для користування consolecheat.com і інструментами, на які ведуть посилання звідси. Користування сайтом означає їх прийняття.",
      ]],
      ["Це не Sony", [
        "consolecheat не керується Sony. Обліковий запис, покупку й оплату обробляє PlayStation.",
        "Sony може відхилити код, бо регіон не збігається. Ці регіони намалювала Sony. Ми їх не продаємо.",
      ]],
      ["Ціна", [
        "Інструменти тут безкоштовні. Цей сайт грошей не бере. Якщо щось коштує в магазині, платиш PlayStation.",
      ]],
      ["Коди", [
        "Код може бути вже використаний або ніколи не бути дійсним. Обіцянки, що він ще працює, немає.",
      ]],
      ["Користування", [
        "Ти користуєшся сайтом у межах закону. Ти не заважаєш роботі і не входиш чужими даними.",
      ]],
      ["Відповідальність", [
        "Відповідальність є там, де її вимагає закон, зокрема при умислі, грубій необережності та шкоді життю, тілу чи здоров’ю. Подальшої відповідальності за відхилений код або рішення Sony немає.",
      ]],
      ["Право", [
        "Застосовується право Німеччини, без скасування обов’язкових прав споживача країни, де ти живеш.",
      ]],
      ["Контакт", [
        "Питання щодо цих умов ідуть на support@consolecheat.com.",
      ]],
    ],
  ),
  ar: doc(
    "الشروط", "consolecheat.com", "العودة إلى الصفحة", [
      ["النطاق", [
        "تسري هذه الشروط على استخدام consolecheat.com والأدوات المربوطة من هنا. استخدام الموقع يعني قبولها.",
      ]],
      ["ليست سوني", [
        "لا تدير سوني موقع consolecheat. الحساب والشراء والدفع تتم عند PlayStation.",
        "قد ترفض سوني رمزًا لأن المنطقة لا تطابق. هذه المناطق رسمتها سوني. نحن لا نبيعها.",
      ]],
      ["السعر", [
        "الأدوات هنا مجانية. هذا الموقع لا يقبض مالًا. إذا كان شيء بمقابل في المتجر، تدفع لـ PlayStation.",
      ]],
      ["الرموز", [
        "قد يكون الرمز مستخدمًا من قبل أو لم يكن صالحًا أصلًا. لا وعد بأنه ما زال يعمل.",
      ]],
      ["الاستخدام", [
        "تستخدم الموقع في حدود القانون. لا تعطّل التشغيل ولا تدخل ببيانات ليست لك.",
      ]],
      ["المسؤولية", [
        "المسؤولية قائمة حيث يوجبها القانون، بما في ذلك العمد والإهمال الجسيم والإضرار بالحياة أو الجسم أو الصحة. لا مسؤولية أبعد عن رمز مرفوض أو قرار من سوني.",
      ]],
      ["القانون", [
        "يُطبَّق القانون الألماني من دون إسقاط حقوق المستهلك الآمرة في بلد إقامتك.",
      ]],
      ["التواصل", [
        "أسئلة هذه الشروط تذهب إلى support@consolecheat.com.",
      ]],
    ],
  ),
  he: doc(
    "תנאים", "consolecheat.com", "חזרה לדף הראשי", [
      ["תחולה", [
        "התנאים האלה חלים על השימוש ב-consolecheat.com ובכלים שמקושרים מכאן. שימוש באתר הוא קבלה שלהם.",
      ]],
      ["זו לא סוני", [
        "consolecheat אינו מופעל על ידי סוני. חשבון, רכישה ותשלום מטופלים על ידי פלייסטיישן.",
        "סוני יכולה לדחות קוד כי האזור לא תואם. את האזורים האלה שרטטה סוני. אנחנו לא מוכרים אותם.",
      ]],
      ["מחיר", [
        "הכלים כאן חינם. האתר הזה לא גובה כסף. אם משהו עולה בחנות, משלמים לפלייסטיישן.",
      ]],
      ["קודים", [
        "קוד יכול להיות כבר בשימוש, או שמעולם לא היה תקף. אין הבטחה שהוא עדיין עובד.",
      ]],
      ["שימוש", [
        "אתה משתמש באתר במסגרת החוק. אתה לא משבש את הפעולה ולא נכנס עם פרטים שאינם שלך.",
      ]],
      ["אחריות", [
        "אחריות קיימת היכן שהחוק דורש אותה, גם בכוונה, ברשלנות חמורה ובפגיעה בחיים, בגוף או בבריאות. אין אחריות נוספת לקוד שנדחה או להחלטה של סוני.",
      ]],
      ["הדין", [
        "חל הדין הגרמני, בלי ליטול זכויות צרכן קוגנטיות של המדינה שבה אתה גר.",
      ]],
      ["קשר", [
        "שאלות על התנאים האלה אל support@consolecheat.com.",
      ]],
    ],
  ),
  ja: doc(
    "利用条件", "consolecheat.com", "ハブに戻る", [
      ["適用", [
        "この条件は consolecheat.com と、そこからリンクされるツールの利用に適用されます。サイトを使うことで、条件を受け入れたものとします。",
      ]],
      ["ソニーではない", [
        "consolecheat はソニーが運営していません。アカウント、購入、支払いは PlayStation が扱います。",
        "地域が合わないという理由で、ソニーはコードを拒否できます。その地域分けはソニーが引いたものです。こちらは売っていません。",
      ]],
      ["料金", [
        "ここにあるツールは無料です。このサイトは代金を受け取りません。ストアで有料なら、支払いは PlayStation です。",
      ]],
      ["コード", [
        "コードは使用済みのことも、もともと無効なこともあります。まだ使える約束はありません。",
      ]],
      ["利用", [
        "法令の範囲でサイトを使います。運営を妨げず、自分のものでない認証情報では入りません。",
      ]],
      ["責任", [
        "責任は、法律が求める範囲にあります。故意、重過失、生命・身体・健康の侵害を含みます。拒否されたコードやソニーの判断について、それを超える責任はありません。",
      ]],
      ["準拠法", [
        "ドイツ法が適用されます。お住まいの国の強行的な消費者の権利は奪いません。",
      ]],
      ["連絡", [
        "この条件についての質問は support@consolecheat.com へ。",
      ]],
    ],
  ),
  ko: doc(
    "이용약관", "consolecheat.com", "허브로", [
      ["적용", [
        "이 약관은 consolecheat.com과 여기서 연결되는 도구의 이용에 적용됩니다. 사이트를 쓰면 약관에 동의한 것입니다.",
      ]],
      ["소니가 아님", [
        "consolecheat는 소니가 운영하지 않습니다. 계정, 구매, 결제는 PlayStation이 처리합니다.",
        "지역이 맞지 않는다는 이유로 소니는 코드를 거절할 수 있습니다. 그 지역은 소니가 그었습니다. 우리는 팔지 않습니다.",
      ]],
      ["요금", [
        "여기 도구는 무료입니다. 이 사이트는 돈을 받지 않습니다. 스토어에서 유료이면 PlayStation에 냅니다.",
      ]],
      ["코드", [
        "코드는 이미 쓰였거나 처음부터 유효하지 않았을 수 있습니다. 아직 된다는 약속은 없습니다.",
      ]],
      ["이용", [
        "법은 지키면서 사이트를 씁니다. 운영을 방해하지 않고, 내 것이 아닌 정보로 로그인하지 않습니다.",
      ]],
      ["책임", [
        "책임은 법이 요구하는 범위에 있습니다. 고의, 중과실, 생명·신체·건강의 침해를 포함합니다. 거절된 코드나 소니의 결정에 그 이상의 책임은 없습니다.",
      ]],
      ["준거법", [
        "독일법이 적용됩니다. 사는 나라의 강행 소비자 권리는 빼지 않습니다.",
      ]],
      ["문의", [
        "이 약관에 대한 질문은 support@consolecheat.com 으로 갑니다.",
      ]],
    ],
  ),
  zh: doc(
    "使用条款", "consolecheat.com", "回到首页", [
      ["适用范围", [
        "本条款适用于 consolecheat.com 以及从这里链接的工具。使用本站即表示接受这些条款。",
      ]],
      ["不是索尼", [
        "consolecheat 不由索尼运营。账户、购买和付款由 PlayStation 处理。",
        "索尼可以因为地区不符而拒绝兑换码。那些地区是索尼划的。我们不卖地区。",
      ]],
      ["费用", [
        "这里的工具是免费的。本站不收款。如果商店里的东西收费，你付给 PlayStation。",
      ]],
      ["兑换码", [
        "兑换码可能已经用过，也可能从来无效。不保证它还能用。",
      ]],
      ["使用", [
        "你在法律允许的范围内使用本站。你不干扰运行，也不用不属于你的凭证登录。",
      ]],
      ["责任", [
        "责任以法律要求为限，包括故意、重大过失以及对生命、身体或健康的伤害。对被拒绝的兑换码或索尼的决定，没有超出该范围的责任。",
      ]],
      ["适用法律", [
        "适用德国法律，不剥夺你居住国的强制性消费者权利。",
      ]],
      ["联系", [
        "关于这些条款的问题发到 support@consolecheat.com。",
      ]],
    ],
  ),
  "zh-Hant": doc(
    "使用條款", "consolecheat.com", "回到首頁", [
      ["適用範圍", [
        "本條款適用於 consolecheat.com 以及從這裡連結的工具。使用本站即表示接受這些條款。",
      ]],
      ["不是索尼", [
        "consolecheat 不由索尼營運。帳戶、購買和付款由 PlayStation 處理。",
        "索尼可以因為地區不符而拒絕兌換碼。那些地區是索尼劃的。我們不賣地區。",
      ]],
      ["費用", [
        "這裡的工具是免費的。本站不收款。如果商店裡的東西收費，你付給 PlayStation。",
      ]],
      ["兌換碼", [
        "兌換碼可能已經用過，也可能從來無效。不保證它還能用。",
      ]],
      ["使用", [
        "你在法律允許的範圍內使用本站。你不干擾運行，也不用不屬於你的憑證登入。",
      ]],
      ["責任", [
        "責任以法律要求為限，包括故意、重大過失以及對生命、身體或健康的傷害。對被拒絕的兌換碼或索尼的決定，沒有超出該範圍的責任。",
      ]],
      ["適用法律", [
        "適用德國法律，不剝奪你居住地的強制性消費者權利。",
      ]],
      ["聯絡", [
        "關於這些條款的問題寄到 support@consolecheat.com。",
      ]],
    ],
  ),
  th: doc(
    "ข้อกำหนดการใช้", "consolecheat.com", "กลับไปหน้าหลัก", [
      ["ขอบเขต", [
        "ข้อกำหนดนี้ใช้กับการใช้ consolecheat.com และเครื่องมือที่ลิงก์จากที่นี่ การใช้ไซต์คือการยอมรับข้อกำหนด",
      ]],
      ["ไม่ใช่ Sony", [
        "consolecheat ไม่ได้ดำเนินการโดย Sony บัญชี การซื้อ และการชำระเงินเป็นเรื่องของ PlayStation",
        "Sony ปฏิเสธโค้ดได้เพราะภูมิภาคไม่ตรง ภูมิภาคเหล่านั้น Sony เป็นผู้ขีด เราไม่ได้ขายมัน",
      ]],
      ["ราคา", [
        "เครื่องมือที่นี่ฟรี ไซต์นี้ไม่รับเงิน ถ้าของในร้านมีราคา คุณจ่ายให้ PlayStation",
      ]],
      ["โค้ด", [
        "โค้ดอาจถูกใช้ไปแล้ว หรือไม่เคยใช้ได้ ไม่มีคำมั่นว่ายังใช้ได้",
      ]],
      ["การใช้", [
        "คุณใช้ไซต์ภายในกฎหมาย คุณไม่รบกวนการทำงาน และไม่เข้าด้วยข้อมูลที่ไม่ใช่ของคุณ",
      ]],
      ["ความรับผิด", [
        "ความรับผิดมีเท่าที่กฎหมายกำหนด รวมถึงเจตนา ประมาทเลินเล่ออย่างร้ายแรง และการบาดเจ็บต่อชีวิต ร่างกาย หรือสุขภาพ ไม่มีความรับผิดเพิ่มสำหรับโค้ดที่ถูกปฏิเสธหรือการตัดสินใจของ Sony",
      ]],
      ["กฎหมายที่ใช้", [
        "ใช้กฎหมายเยอรมนี โดยไม่ตัดสิทธิผู้บริโภคที่บังคับในประเทศที่คุณอยู่",
      ]],
      ["ติดต่อ", [
        "คำถามเกี่ยวกับข้อกำหนดนี้ส่งถึง support@consolecheat.com",
      ]],
    ],
  ),
  id: doc(
    "Ketentuan penggunaan", "consolecheat.com", "Kembali ke hub", [
      ["Cakupan", [
        "Ketentuan ini berlaku untuk penggunaan consolecheat.com dan alat yang ditautkan dari sini. Memakai situs berarti menerimanya.",
      ]],
      ["Bukan Sony", [
        "consolecheat tidak dijalankan oleh Sony. Akun, pembelian, dan pembayaran ditangani PlayStation.",
        "Sony dapat menolak kode karena wilayahnya tidak cocok. Wilayah itu digambar Sony. Kami tidak menjualnya.",
      ]],
      ["Harga", [
        "Alat di sini gratis. Situs ini tidak menerima uang. Jika sesuatu berbayar di toko, kamu membayar PlayStation.",
      ]],
      ["Kode", [
        "Kode mungkin sudah dipakai, atau memang tidak pernah berlaku. Tidak ada janji bahwa kode itu masih berfungsi.",
      ]],
      ["Penggunaan", [
        "Kamu memakai situs dalam batas hukum. Kamu tidak mengganggu layanan dan tidak masuk dengan data yang bukan milikmu.",
      ]],
      ["Tanggung jawab", [
        "Tanggung jawab ada di tempat hukum mewajibkannya, termasuk kesengajaan, kelalaian berat, dan cedera pada nyawa, tubuh, atau kesehatan. Tidak ada tanggung jawab lebih jauh atas kode yang ditolak atau keputusan Sony.",
      ]],
      ["Hukum yang berlaku", [
        "Hukum Jerman berlaku, tanpa menghapus hak konsumen yang memaksa di negara tempat kamu tinggal.",
      ]],
      ["Kontak", [
        "Pertanyaan tentang ketentuan ini ke support@consolecheat.com.",
      ]],
    ],
  ),
  ms: doc(
    "Terma penggunaan", "consolecheat.com", "Kembali ke hub", [
      ["Skop", [
        "Terma ini terpakai untuk penggunaan consolecheat.com dan alat yang dipaut dari sini. Menggunakan laman bermaksud menerimanya.",
      ]],
      ["Bukan Sony", [
        "consolecheat tidak dikendalikan oleh Sony. Akaun, pembelian dan bayaran diurus oleh PlayStation.",
        "Sony boleh menolak kod kerana rantau tidak sepadan. Rantau itu dilukis oleh Sony. Kami tidak menjualnya.",
      ]],
      ["Harga", [
        "Alat di sini percuma. Laman ini tidak menerima wang. Jika sesuatu berbayar di kedai, anda bayar kepada PlayStation.",
      ]],
      ["Kod", [
        "Kod mungkin sudah digunakan, atau tidak pernah sah. Tiada janji bahawa ia masih berfungsi.",
      ]],
      ["Penggunaan", [
        "Anda menggunakan laman dalam batas undang-undang. Anda tidak mengganggu operasi dan tidak log masuk dengan butiran yang bukan milik anda.",
      ]],
      ["Liabiliti", [
        "Liabiliti wujud di mana undang-undang memerlukannya, termasuk niat, kecuaian berat dan kecederaan pada nyawa, badan atau kesihatan. Tiada liabiliti lanjut untuk kod yang ditolak atau keputusan Sony.",
      ]],
      ["Undang-undang", [
        "Undang-undang Jerman terpakai, tanpa menghapuskan hak pengguna yang wajib di negara tempat anda tinggal.",
      ]],
      ["Hubungan", [
        "Soalan tentang terma ini dihantar ke support@consolecheat.com.",
      ]],
    ],
  ),
  vi: doc(
    "Điều khoản sử dụng", "consolecheat.com", "Về trang chính", [
      ["Phạm vi", [
        "Điều khoản này áp dụng cho việc dùng consolecheat.com và các công cụ được liên kết từ đây. Dùng trang là chấp nhận điều khoản.",
      ]],
      ["Không phải Sony", [
        "consolecheat không do Sony vận hành. Tài khoản, mua hàng và thanh toán do PlayStation xử lý.",
        "Sony có thể từ chối mã vì khu vực không khớp. Những khu vực đó do Sony vạch. Chúng tôi không bán chúng.",
      ]],
      ["Giá", [
        "Công cụ ở đây miễn phí. Trang này không nhận tiền. Nếu thứ gì trong cửa hàng có giá, bạn trả cho PlayStation.",
      ]],
      ["Mã", [
        "Mã có thể đã được dùng, hoặc chưa bao giờ hợp lệ. Không có cam kết rằng mã vẫn dùng được.",
      ]],
      ["Sử dụng", [
        "Bạn dùng trang trong khuôn khổ pháp luật. Bạn không làm gián đoạn hoạt động và không đăng nhập bằng thông tin không phải của mình.",
      ]],
      ["Trách nhiệm", [
        "Trách nhiệm tồn tại ở nơi luật yêu cầu, gồm cố ý, sơ suất nghiêm trọng và tổn hại tính mạng, thân thể hoặc sức khỏe. Không có trách nhiệm thêm đối với mã bị từ chối hoặc quyết định của Sony.",
      ]],
      ["Luật áp dụng", [
        "Áp dụng luật Đức, không lấy đi quyền người tiêu dùng bắt buộc của nước bạn đang sống.",
      ]],
      ["Liên hệ", [
        "Câu hỏi về điều khoản này gửi tới support@consolecheat.com.",
      ]],
    ],
  ),
};

export const privacyDocs: Record<Lang, TosDoc> = {
  en: doc(
    "Privacy", "consolecheat.com", "Back to the hub", [
      ["Controller", [
        "The controller is the operator of consolecheat. No name and no postal address are published here.",
        "Requests and questions go to support@consolecheat.com.",
      ]],
      ["What is not stored", [
        "There is no user account and no tracking. No profile is built.",
        "PlayStation keeps an account. This site does not.",
      ]],
      ["In the browser", [
        "Language and the light or dark setting stay in your browser. They are not tied to an account.",
      ]],
      ["Webmail", [
        "If you open webmail, the address and password are used only for that one check at Purelymail and are then discarded. They are not stored here. The message is shown and not saved.",
        "The legal basis is Art. 6(1)(b) GDPR, because you ask for the check.",
      ]],
      ["Newsletter", [
        "A code newsletter is planned and not active yet. If it starts, only an email address and a continent are stored. A message is sent only when a new avatar code exists for that region. The legal basis would be Art. 6(1)(a) GDPR. Deletion goes through support@consolecheat.com.",
      ]],
      ["Host and fonts", [
        "The site is delivered by the host Vercel. The host sees technical connection data, such as IP address, time, and the page you open. That is used to run and protect the site, not to build a profile. The legal basis is Art. 6(1)(f) GDPR. Vercel may process this data in the United States.",
        "Fonts are loaded from Google (fonts.googleapis.com and fonts.gstatic.com). Your browser then sends its IP address to Google. The legal basis is Art. 6(1)(f) GDPR. Google may process this data in the United States.",
      ]],
      ["Recipients", [
        "Recipients are the host, Purelymail if you use webmail, Google for the fonts, and whoever reads the support mail. Data is not sold.",
      ]],
      ["Your rights", [
        "You can request access, correction, deletion, restriction, or a copy, and you can object, where the law gives that right. You can withdraw consent for the future. You can also complain to a supervisory authority.",
        "Because almost nothing is kept here, the way to do that is support@consolecheat.com. Webmail data is not stored. A later newsletter address stays until you ask for deletion. The host keeps connection data only as long as it needs it to run and protect the site.",
      ]],
    ],
  ),
  de: doc(
    "Datenschutz", "consolecheat.com", "Zurück zum Hub", [
      ["Verantwortlicher", [
        "Verantwortlich ist der Betreiber von consolecheat. Ein Name und eine Anschrift werden hier nicht genannt.",
        "Auskunft und Fragen gehen an support@consolecheat.com.",
      ]],
      ["Was nicht gespeichert wird", [
        "Es gibt kein Nutzerkonto und kein Tracking. Es wird kein Profil angelegt.",
        "PlayStation führt über ein Konto Buch. Diese Seite tut das nicht.",
      ]],
      ["Im Browser", [
        "Sprache und die Einstellung Hell oder Dunkel bleiben im Browser. Sie werden nicht an ein Konto gebunden.",
      ]],
      ["Webmail", [
        "Wenn du die Webmail öffnest, werden Adresse und Passwort nur für diese eine Abfrage bei Purelymail genutzt und danach verworfen. Sie werden hier nicht gespeichert. Die Mail wird angezeigt und nicht abgelegt.",
        "Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, weil du die Abfrage verlangst.",
      ]],
      ["Newsletter", [
        "Ein Code-Newsletter ist geplant und noch nicht aktiv. Wenn er kommt, werden nur E-Mail-Adresse und Kontinent gespeichert. Eine Nachricht geht nur, wenn in dieser Region ein neuer Avatar-Code vorliegt. Rechtsgrundlage wäre Art. 6 Abs. 1 lit. a DSGVO. Löschen geht über support@consolecheat.com.",
      ]],
      ["Host und Schriften", [
        "Die Seite wird vom Hoster Vercel ausgeliefert. Der Hoster sieht technische Verbindungsdaten, etwa IP-Adresse, Zeitpunkt und aufgerufene Seite. Das dient dem Betrieb und der Absicherung, nicht einem Profil. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Vercel kann diese Daten in den USA verarbeiten.",
        "Schriften werden von Google geladen (fonts.googleapis.com und fonts.gstatic.com). Dein Browser sendet dabei seine IP-Adresse an Google. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Google kann diese Daten in den USA verarbeiten.",
      ]],
      ["Empfänger", [
        "Empfänger sind der Hoster, bei der Webmail Purelymail, bei den Schriften Google und wer die Support-Mail liest. Daten werden nicht verkauft.",
      ]],
      ["Deine Rechte", [
        "Du kannst Auskunft, Berichtigung, Löschung, Einschränkung oder eine Kopie verlangen und widersprechen, soweit das Gesetz das gibt. Eine Einwilligung kannst du für die Zukunft widerrufen. Du kannst dich auch bei einer Aufsichtsbehörde beschweren.",
        "Weil hier fast nichts liegt, ist der Weg dafür support@consolecheat.com. Webmail-Daten werden nicht gespeichert. Eine spätere Newsletter-Adresse bleibt, bis du die Löschung verlangst. Verbindungsdaten behält der Hoster nur, solange er sie für Betrieb und Sicherheit braucht.",
      ]],
    ],
  ),
  fr: doc(
    "Confidentialité", "consolecheat.com", "Retour au hub", [
      ["Responsable", [
        "Le responsable est l’exploitant de consolecheat. Aucun nom et aucune adresse postale ne sont indiqués ici.",
        "Les demandes et questions vont à support@consolecheat.com.",
      ]],
      ["Ce qui n’est pas enregistré", [
        "Il n’y a pas de compte utilisateur et pas de suivi. Aucun profil n’est constitué.",
        "PlayStation tient un compte. Ce site ne le fait pas.",
      ]],
      ["Dans le navigateur", [
        "La langue et le réglage clair ou sombre restent dans le navigateur. Ils ne sont pas liés à un compte.",
      ]],
      ["Webmail", [
        "Si tu ouvres le webmail, l’adresse et le mot de passe ne servent qu’à cette vérification chez Purelymail, puis ils sont effacés. Ils ne sont pas enregistrés ici. Le message est affiché et n’est pas conservé.",
        "La base juridique est l’art. 6, par. 1, point b, du RGPD, parce que tu demandes la vérification.",
      ]],
      ["Newsletter", [
        "Une newsletter de codes est prévue et pas encore active. Si elle démarre, seules une adresse e-mail et un continent sont enregistrés. Un message n’est envoyé que lorsqu’un nouveau code d’avatar existe pour cette région. La base serait l’art. 6, par. 1, point a, du RGPD. La suppression passe par support@consolecheat.com.",
      ]],
      ["Hébergeur et polices", [
        "Le site est délivré par l’hébergeur Vercel. L’hébergeur voit des données de connexion techniques, comme l’adresse IP, l’heure et la page ouverte. Cela sert à faire fonctionner et à protéger le site, pas à constituer un profil. La base est l’art. 6, par. 1, point f, du RGPD. Vercel peut traiter ces données aux États-Unis.",
        "Les polices sont chargées depuis Google (fonts.googleapis.com et fonts.gstatic.com). Ton navigateur envoie alors son adresse IP à Google. La base est l’art. 6, par. 1, point f, du RGPD. Google peut traiter ces données aux États-Unis.",
      ]],
      ["Destinataires", [
        "Les destinataires sont l’hébergeur, Purelymail si tu utilises le webmail, Google pour les polices, et la personne qui lit le courrier de support. Les données ne sont pas vendues.",
      ]],
      ["Tes droits", [
        "Tu peux demander l’accès, la rectification, l’effacement, la limitation ou une copie, et t’opposer, lorsque la loi le prévoit. Tu peux retirer un consentement pour l’avenir. Tu peux aussi saisir une autorité de contrôle.",
        "Comme presque rien n’est conservé ici, le chemin est support@consolecheat.com. Les données du webmail ne sont pas enregistrées. Une adresse de newsletter ultérieure reste jusqu’à ta demande de suppression. L’hébergeur ne garde les données de connexion que le temps nécessaire au fonctionnement et à la sécurité.",
      ]],
    ],
  ),
  es: doc(
    "Privacidad", "consolecheat.com", "Volver al hub", [
      ["Responsable", [
        "El responsable es quien opera consolecheat. Aquí no se indican nombre ni dirección postal.",
        "Las solicitudes y preguntas van a support@consolecheat.com.",
      ]],
      ["Lo que no se guarda", [
        "No hay cuenta de usuario ni seguimiento. No se crea un perfil.",
        "PlayStation lleva una cuenta. Este sitio no.",
      ]],
      ["En el navegador", [
        "El idioma y el ajuste claro u oscuro se quedan en el navegador. No se vinculan a una cuenta.",
      ]],
      ["Webmail", [
        "Si abres el webmail, la dirección y la contraseña solo se usan para esa consulta en Purelymail y después se descartan. No se guardan aquí. El mensaje se muestra y no se archiva.",
        "La base jurídica es el art. 6, ap. 1, letra b, del RGPD, porque tú pides la consulta.",
      ]],
      ["Boletín", [
        "Un boletín de códigos está previsto y aún no está activo. Si empieza, solo se guardan un correo y un continente. Un mensaje se envía solo cuando hay un código de avatar nuevo para esa región. La base sería el art. 6, ap. 1, letra a, del RGPD. El borrado se pide en support@consolecheat.com.",
      ]],
      ["Alojamiento y fuentes", [
        "El sitio lo entrega el alojamiento Vercel. El alojamiento ve datos técnicos de conexión, como la IP, la hora y la página abierta. Sirven para operar y proteger el sitio, no para un perfil. La base es el art. 6, ap. 1, letra f, del RGPD. Vercel puede tratar estos datos en Estados Unidos.",
        "Las fuentes se cargan desde Google (fonts.googleapis.com y fonts.gstatic.com). Tu navegador envía entonces su IP a Google. La base es el art. 6, ap. 1, letra f, del RGPD. Google puede tratar estos datos en Estados Unidos.",
      ]],
      ["Destinatarios", [
        "Los destinatarios son el alojamiento, Purelymail si usas el webmail, Google para las fuentes y quien lee el correo de soporte. Los datos no se venden.",
      ]],
      ["Tus derechos", [
        "Puedes pedir acceso, rectificación, supresión, limitación o una copia, y oponerte, cuando la ley lo da. Puedes retirar un consentimiento para el futuro. También puedes reclamar ante una autoridad de control.",
        "Como aquí casi no se guarda nada, el camino es support@consolecheat.com. Los datos del webmail no se almacenan. Una dirección posterior del boletín permanece hasta que pidas el borrado. El alojamiento conserva los datos de conexión solo el tiempo que necesita para operar y proteger el sitio.",
      ]],
    ],
  ),
  pt: doc(
    "Privacidade", "consolecheat.com", "Voltar ao hub", [
      ["Responsável", [
        "O responsável é quem opera o consolecheat. Aqui não se indicam nome nem morada.",
        "Pedidos e perguntas vão para support@consolecheat.com.",
      ]],
      ["O que não é guardado", [
        "Não há conta de utilizador nem rastreio. Não se cria um perfil.",
        "A PlayStation mantém uma conta. Este site não.",
      ]],
      ["No navegador", [
        "A língua e a definição clara ou escura ficam no navegador. Não ficam ligadas a uma conta.",
      ]],
      ["Webmail", [
        "Se abres o webmail, o endereço e a palavra-passe só servem para essa consulta na Purelymail e depois são descartados. Não ficam guardados aqui. A mensagem é mostrada e não é arquivada.",
        "A base jurídica é o art. 6.º, n.º 1, alínea b, do RGPD, porque pedes a consulta.",
      ]],
      ["Newsletter", [
        "Uma newsletter de códigos está prevista e ainda não está ativa. Se começar, só se guardam um e-mail e um continente. Uma mensagem só é enviada quando existir um código de avatar novo para essa região. A base seria o art. 6.º, n.º 1, alínea a, do RGPD. O apagamento faz-se por support@consolecheat.com.",
      ]],
      ["Alojamento e tipos de letra", [
        "O site é entregue pelo alojamento Vercel. O alojamento vê dados técnicos de ligação, como IP, hora e página aberta. Servem para operar e proteger o site, não para um perfil. A base é o art. 6.º, n.º 1, alínea f, do RGPD. A Vercel pode tratar estes dados nos Estados Unidos.",
        "Os tipos de letra são carregados a partir da Google (fonts.googleapis.com e fonts.gstatic.com). O teu navegador envia então o IP à Google. A base é o art. 6.º, n.º 1, alínea f, do RGPD. A Google pode tratar estes dados nos Estados Unidos.",
      ]],
      ["Destinatários", [
        "Os destinatários são o alojamento, a Purelymail se usas o webmail, a Google para os tipos de letra e quem lê o correio de suporte. Os dados não são vendidos.",
      ]],
      ["Os teus direitos", [
        "Podes pedir acesso, retificação, apagamento, limitação ou uma cópia, e opor-te, quando a lei o prevê. Podes retirar um consentimento para o futuro. Também podes queixar-te a uma autoridade de controlo.",
        "Como aqui quase nada é guardado, o caminho é support@consolecheat.com. Os dados do webmail não são guardados. Um endereço posterior da newsletter fica até pedires o apagamento. O alojamento conserva os dados de ligação só enquanto precisar deles para operar e proteger o site.",
      ]],
    ],
  ),
  it: doc(
    "Privacy", "consolecheat.com", "Torna al hub", [
      ["Titolare", [
        "Il titolare è chi gestisce consolecheat. Qui non sono indicati nome né indirizzo.",
        "Richieste e domande vanno a support@consolecheat.com.",
      ]],
      ["Cosa non viene salvato", [
        "Non c’è un account utente e non c’è tracciamento. Non viene creato un profilo.",
        "PlayStation tiene un account. Questo sito no.",
      ]],
      ["Nel browser", [
        "Lingua e impostazione chiara o scura restano nel browser. Non sono legate a un account.",
      ]],
      ["Webmail", [
        "Se apri la webmail, indirizzo e password servono solo per quel controllo su Purelymail e poi vengono eliminati. Non sono salvati qui. Il messaggio viene mostrato e non archiviato.",
        "La base giuridica è l’art. 6, par. 1, lett. b, del GDPR, perché chiedi il controllo.",
      ]],
      ["Newsletter", [
        "Una newsletter dei codici è prevista e non è ancora attiva. Se parte, si salvano solo un indirizzo email e un continente. Un messaggio viene inviato solo quando per quella regione esiste un nuovo codice avatar. La base sarebbe l’art. 6, par. 1, lett. a, del GDPR. La cancellazione passa da support@consolecheat.com.",
      ]],
      ["Host e caratteri", [
        "Il sito è consegnato dall’host Vercel. L’host vede dati tecnici di connessione, come IP, orario e pagina aperta. Servono a far funzionare e proteggere il sito, non a un profilo. La base è l’art. 6, par. 1, lett. f, del GDPR. Vercel può trattare questi dati negli Stati Uniti.",
        "I caratteri sono caricati da Google (fonts.googleapis.com e fonts.gstatic.com). Il browser invia allora il proprio IP a Google. La base è l’art. 6, par. 1, lett. f, del GDPR. Google può trattare questi dati negli Stati Uniti.",
      ]],
      ["Destinatari", [
        "I destinatari sono l’host, Purelymail se usi la webmail, Google per i caratteri e chi legge la posta di supporto. I dati non sono venduti.",
      ]],
      ["I tuoi diritti", [
        "Puoi chiedere accesso, rettifica, cancellazione, limitazione o una copia, e opporti, quando la legge lo prevede. Puoi revocare un consenso per il futuro. Puoi anche reclamare a un’autorità di controllo.",
        "Poiché qui non si conserva quasi nulla, la strada è support@consolecheat.com. I dati della webmail non sono salvati. Un indirizzo successivo della newsletter resta finché non chiedi la cancellazione. L’host conserva i dati di connessione solo per il tempo necessario a far funzionare e proteggere il sito.",
      ]],
    ],
  ),
  nl: doc(
    "Privacy", "consolecheat.com", "Terug naar de hub", [
      ["Verantwoordelijke", [
        "De verantwoordelijke is de beheerder van consolecheat. Een naam en een postadres staan hier niet.",
        "Verzoeken en vragen gaan naar support@consolecheat.com.",
      ]],
      ["Wat niet wordt bewaard", [
        "Er is geen gebruikersaccount en geen tracking. Er wordt geen profiel opgebouwd.",
        "PlayStation houdt een account bij. Deze site niet.",
      ]],
      ["In de browser", [
        "Taal en de lichte of donkere weergave blijven in de browser. Ze zijn niet aan een account gebonden.",
      ]],
      ["Webmail", [
        "Als je de webmail opent, worden adres en wachtwoord alleen voor die ene controle bij Purelymail gebruikt en daarna verwijderd. Ze worden hier niet opgeslagen. Het bericht wordt getoond en niet bewaard.",
        "De grondslag is art. 6 lid 1 onder b AVG, omdat jij de controle vraagt.",
      ]],
      ["Nieuwsbrief", [
        "Een code-nieuwsbrief is gepland en nog niet actief. Als die start, worden alleen een e-mailadres en een continent bewaard. Een bericht gaat alleen als er voor die regio een nieuwe avatarcode is. De grondslag zou art. 6 lid 1 onder a AVG zijn. Wissen loopt via support@consolecheat.com.",
      ]],
      ["Host en lettertypen", [
        "De site wordt geleverd door host Vercel. De host ziet technische verbindingsgegevens, zoals IP-adres, tijdstip en geopende pagina. Die dienen om de site te laten werken en te beveiligen, niet voor een profiel. De grondslag is art. 6 lid 1 onder f AVG. Vercel kan deze gegevens in de Verenigde Staten verwerken.",
        "Lettertypen worden geladen van Google (fonts.googleapis.com en fonts.gstatic.com). Je browser stuurt dan zijn IP-adres naar Google. De grondslag is art. 6 lid 1 onder f AVG. Google kan deze gegevens in de Verenigde Staten verwerken.",
      ]],
      ["Ontvangers", [
        "Ontvangers zijn de host, Purelymail als je webmail gebruikt, Google voor de lettertypen, en wie de supportmail leest. Gegevens worden niet verkocht.",
      ]],
      ["Je rechten", [
        "Je kunt inzage, rectificatie, wissing, beperking of een kopie vragen en bezwaar maken, waar de wet dat geeft. Een toestemming kun je voor de toekomst intrekken. Je kunt ook een klacht indienen bij een toezichthouder.",
        "Omdat hier bijna niets ligt, is de weg support@consolecheat.com. Webmailgegevens worden niet opgeslagen. Een later nieuwsbriefadres blijft tot je om wissing vraagt. De host bewaart verbindingsgegevens alleen zolang hij die nodig heeft om de site te laten werken en te beveiligen.",
      ]],
    ],
  ),
  pl: doc(
    "Prywatność", "consolecheat.com", "Wróć do huba", [
      ["Administrator", [
        "Administratorem jest operator consolecheat. Imienia i adresu pocztowego tu nie podano.",
        "Wnioski i pytania idą na support@consolecheat.com.",
      ]],
      ["Czego się nie zapisuje", [
        "Nie ma konta użytkownika ani śledzenia. Nie powstaje profil.",
        "PlayStation prowadzi konto. Ta strona nie.",
      ]],
      ["W przeglądarce", [
        "Język oraz jasny lub ciemny wygląd zostają w przeglądarce. Nie są powiązane z kontem.",
      ]],
      ["Webmail", [
        "Gdy otwierasz webmail, adres i hasło służą tylko do tego jednego sprawdzenia w Purelymail, a potem są usuwane. Nie są tu zapisywane. Wiadomość jest pokazywana i nie jest przechowywana.",
        "Podstawą jest art. 6 ust. 1 lit. b RODO, bo sam prosisz o sprawdzenie.",
      ]],
      ["Newsletter", [
        "Newsletter z kodami jest planowany i jeszcze nie działa. Gdy ruszy, zapisuje się tylko adres e-mail i kontynent. Wiadomość idzie tylko wtedy, gdy dla tego regionu jest nowy kod awatara. Podstawą byłby art. 6 ust. 1 lit. a RODO. Usunięcie przez support@consolecheat.com.",
      ]],
      ["Host i czcionki", [
        "Stronę dostarcza host Vercel. Host widzi techniczne dane połączenia, takie jak IP, czas i otwarta strona. Służą do działania i ochrony strony, nie do profilu. Podstawą jest art. 6 ust. 1 lit. f RODO. Vercel może przetwarzać te dane w USA.",
        "Czcionki są ładowane z Google (fonts.googleapis.com i fonts.gstatic.com). Przeglądarka wysyła wtedy swoje IP do Google. Podstawą jest art. 6 ust. 1 lit. f RODO. Google może przetwarzać te dane w USA.",
      ]],
      ["Odbiorcy", [
        "Odbiorcami są host, Purelymail przy webmailu, Google przy czcionkach i osoba, która czyta pocztę wsparcia. Danych się nie sprzedaje.",
      ]],
      ["Twoje prawa", [
        "Możesz żądać dostępu, sprostowania, usunięcia, ograniczenia lub kopii i wnieść sprzeciw, gdy daje to ustawa. Zgodę możesz wycofać na przyszłość. Możesz też złożyć skargę do organu nadzorczego.",
        "Ponieważ tutaj prawie nic nie leży, drogą jest support@consolecheat.com. Dane webmaila nie są zapisywane. Późniejszy adres newslettera zostaje, aż poprosisz o usunięcie. Host trzyma dane połączenia tylko tak długo, jak potrzebuje ich do działania i ochrony strony.",
      ]],
    ],
  ),
  sv: doc(
    "Integritet", "consolecheat.com", "Tillbaka till hubben", [
      ["Personuppgiftsansvarig", [
        "Ansvarig är den som driver consolecheat. Namn och postadress anges inte här.",
        "Begäran och frågor går till support@consolecheat.com.",
      ]],
      ["Vad som inte sparas", [
        "Det finns inget användarkonto och ingen spårning. Ingen profil byggs.",
        "PlayStation för ett konto. Den här sidan gör det inte.",
      ]],
      ["I webbläsaren", [
        "Språk och ljust eller mörkt läge stannar i webbläsaren. De kopplas inte till ett konto.",
      ]],
      ["Webbmejl", [
        "Om du öppnar webbmejlen används adressen och lösenordet bara för den kontrollen hos Purelymail och raderas sedan. De sparas inte här. Meddelandet visas och sparas inte.",
        "Rättslig grund är art. 6.1 b i dataskyddsförordningen, eftersom du ber om kontrollen.",
      ]],
      ["Nyhetsbrev", [
        "Ett kodnyhetsbrev är planerat och inte aktivt än. Om det startar sparas bara en e-postadress och en kontinent. Ett meddelande skickas bara när en ny avatarkod finns för den regionen. Grunden skulle vara art. 6.1 a. Radering går via support@consolecheat.com.",
      ]],
      ["Värd och typsnitt", [
        "Sidan levereras av värden Vercel. Värden ser tekniska anslutningsuppgifter, som IP-adress, tid och öppnad sida. De används för att driva och skydda sidan, inte för en profil. Grunden är art. 6.1 f. Vercel kan behandla uppgifterna i USA.",
        "Typsnitt hämtas från Google (fonts.googleapis.com och fonts.gstatic.com). Webbläsaren skickar då sin IP-adress till Google. Grunden är art. 6.1 f. Google kan behandla uppgifterna i USA.",
      ]],
      ["Mottagare", [
        "Mottagare är värden, Purelymail om du använder webbmejl, Google för typsnitten och den som läser supportmejlen. Uppgifter säljs inte.",
      ]],
      ["Dina rättigheter", [
        "Du kan begära tillgång, rättelse, radering, begränsning eller en kopia, och invända, där lagen ger den rätten. Du kan återkalla ett samtycke för framtiden. Du kan också klaga hos en tillsynsmyndighet.",
        "Eftersom nästan inget sparas här är vägen support@consolecheat.com. Webbmejldata sparas inte. En senare nyhetsbrevsadress finns kvar tills du ber om radering. Värden behåller anslutningsuppgifter bara så länge de behövs för drift och skydd.",
      ]],
    ],
  ),
  da: doc(
    "Privatliv", "consolecheat.com", "Tilbage til hubben", [
      ["Ansvarlig", [
        "Den ansvarlige er den, der driver consolecheat. Navn og postadresse står ikke her.",
        "Forespørgsler og spørgsmål går til support@consolecheat.com.",
      ]],
      ["Hvad der ikke gemmes", [
        "Der er ingen brugerkonto og ingen sporing. Der opbygges ingen profil.",
        "PlayStation fører en konto. Dette site gør ikke.",
      ]],
      ["I browseren", [
        "Sprog og lys eller mørk visning bliver i browseren. De er ikke knyttet til en konto.",
      ]],
      ["Webmail", [
        "Hvis du åbner webmailen, bruges adresse og adgangskode kun til det ene tjek hos Purelymail og slettes derefter. De gemmes ikke her. Beskeden vises og gemmes ikke.",
        "Retsgrundlaget er art. 6, stk. 1, litra b, i databeskyttelsesforordningen, fordi du beder om tjekket.",
      ]],
      ["Nyhedsbrev", [
        "Et kodenyhedsbrev er planlagt og endnu ikke aktivt. Hvis det starter, gemmes kun en e-mailadresse og et kontinent. En besked sendes kun, når der er en ny avatarkode til den region. Grundlaget ville være art. 6, stk. 1, litra a. Sletning sker via support@consolecheat.com.",
      ]],
      ["Vært og skrifttyper", [
        "Sitet leveres af værten Vercel. Værten ser tekniske forbindelsesdata, som IP-adresse, tidspunkt og åbnet side. De bruges til at drive og beskytte sitet, ikke til en profil. Grundlaget er art. 6, stk. 1, litra f. Vercel kan behandle disse data i USA.",
        "Skrifttyper hentes fra Google (fonts.googleapis.com og fonts.gstatic.com). Din browser sender så sin IP-adresse til Google. Grundlaget er art. 6, stk. 1, litra f. Google kan behandle disse data i USA.",
      ]],
      ["Modtagere", [
        "Modtagere er værten, Purelymail hvis du bruger webmail, Google for skrifttyperne, og den der læser supportmailen. Data sælges ikke.",
      ]],
      ["Dine rettigheder", [
        "Du kan bede om indsigt, rettelse, sletning, begrænsning eller en kopi og gøre indsigelse, hvor loven giver retten. Du kan trække et samtykke tilbage for fremtiden. Du kan også klage til en tilsynsmyndighed.",
        "Fordi der næsten intet gemmes her, er vejen support@consolecheat.com. Webmaildata gemmes ikke. En senere nyhedsbrevsadresse bliver, indtil du beder om sletning. Værten beholder forbindelsesdata kun så længe, de skal bruges til drift og sikkerhed.",
      ]],
    ],
  ),
  no: doc(
    "Personvern", "consolecheat.com", "Tilbake til huben", [
      ["Behandlingsansvarlig", [
        "Ansvarlig er den som driver consolecheat. Navn og postadresse står ikke her.",
        "Forespørsler og spørsmål går til support@consolecheat.com.",
      ]],
      ["Hva som ikke lagres", [
        "Det finnes ingen brukerkonto og ingen sporing. Ingen profil bygges.",
        "PlayStation fører en konto. Dette nettstedet gjør det ikke.",
      ]],
      ["I nettleseren", [
        "Språk og lys eller mørk visning blir i nettleseren. De knyttes ikke til en konto.",
      ]],
      ["Nettpost", [
        "Hvis du åpner nettposten, brukes adressen og passordet bare til den ene sjekken hos Purelymail og slettes deretter. De lagres ikke her. Meldingen vises og lagres ikke.",
        "Grunnlaget er art. 6 nr. 1 bokstav b i personvernforordningen, fordi du ber om sjekken.",
      ]],
      ["Nyhetsbrev", [
        "Et kodenyhetsbrev er planlagt og ikke aktivt ennå. Hvis det starter, lagres bare en e-postadresse og et kontinent. En melding sendes bare når en ny avatarkode finnes for den regionen. Grunnlaget ville være art. 6 nr. 1 bokstav a. Sletting går via support@consolecheat.com.",
      ]],
      ["Vert og skrifter", [
        "Nettstedet leveres av verten Vercel. Verten ser tekniske tilkoblingsdata, som IP-adresse, tidspunkt og åpnet side. De brukes til å drive og beskytte nettstedet, ikke til en profil. Grunnlaget er art. 6 nr. 1 bokstav f. Vercel kan behandle disse dataene i USA.",
        "Skrifter lastes fra Google (fonts.googleapis.com og fonts.gstatic.com). Nettleseren sender da IP-adressen sin til Google. Grunnlaget er art. 6 nr. 1 bokstav f. Google kan behandle disse dataene i USA.",
      ]],
      ["Mottakere", [
        "Mottakere er verten, Purelymail hvis du bruker nettpost, Google for skriftene, og den som leser supportposten. Data selges ikke.",
      ]],
      ["Dine rettigheter", [
        "Du kan be om innsyn, retting, sletting, begrensning eller en kopi, og protestere, der loven gir retten. Du kan trekke tilbake et samtykke for fremtiden. Du kan også klage til et tilsyn.",
        "Fordi nesten ingenting lagres her, er veien support@consolecheat.com. Nettpostdata lagres ikke. En senere nyhetsbrevadresse blir til du ber om sletting. Verten beholder tilkoblingsdata bare så lenge de trengs for drift og sikkerhet.",
      ]],
    ],
  ),
  fi: doc(
    "Tietosuoja", "consolecheat.com", "Takaisin hubiin", [
      ["Rekisterinpitäjä", [
        "Rekisterinpitäjä on consolecheatin ylläpitäjä. Nimeä ja postiosoitetta ei mainita tässä.",
        "Pyynnöt ja kysymykset osoitteeseen support@consolecheat.com.",
      ]],
      ["Mitä ei tallenneta", [
        "Käyttäjätiliä ei ole eikä seurantaa. Profiilia ei rakenneta.",
        "PlayStation pitää tiliä. Tämä sivusto ei.",
      ]],
      ["Selaimessa", [
        "Kieli sekä vaalea tai tumma asetus jäävät selaimeen. Niitä ei sidota tiliin.",
      ]],
      ["Webmail", [
        "Jos avaat webmailin, osoitetta ja salasanaa käytetään vain siihen yhteen tarkistukseen Purelymailissa, ja sen jälkeen ne hylätään. Niitä ei tallenneta tänne. Viesti näytetään eikä sitä tallenneta.",
        "Oikeusperuste on tietosuoja-asetuksen 6 artiklan 1 kohdan b alakohta, koska pyydät tarkistusta.",
      ]],
      ["Uutiskirje", [
        "Koodiuutiskirje on suunnitteilla eikä vielä käytössä. Jos se alkaa, tallennetaan vain sähköpostiosoite ja maanosa. Viesti lähtee vain, kun kyseiselle alueelle on uusi avatar-koodi. Peruste olisi 6 artiklan 1 kohdan a alakohta. Poisto osoitteesta support@consolecheat.com.",
      ]],
      ["Palvelin ja fontit", [
        "Sivuston toimittaa palvelin Vercel. Palvelin näkee teknisiä yhteystietoja, kuten IP-osoitteen, ajan ja avatun sivun. Niitä käytetään sivuston pyörittämiseen ja suojaamiseen, ei profiiliin. Peruste on 6 artiklan 1 kohdan f alakohta. Vercel voi käsitellä näitä tietoja Yhdysvalloissa.",
        "Fontit ladataan Googlelta (fonts.googleapis.com ja fonts.gstatic.com). Selaimesi lähettää silloin IP-osoitteensa Googlelle. Peruste on 6 artiklan 1 kohdan f alakohta. Google voi käsitellä näitä tietoja Yhdysvalloissa.",
      ]],
      ["Vastaanottajat", [
        "Vastaanottajia ovat palvelin, Purelymail jos käytät webmailia, Google fonteille ja se, joka lukee tukipostin. Tietoja ei myydä.",
      ]],
      ["Oikeutesi", [
        "Voit pyytää pääsyä, oikaisua, poistoa, rajoitusta tai kopiota ja vastustaa, kun laki sen antaa. Suostumuksen voit peruuttaa tulevaisuutta varten. Voit myös valittaa valvontaviranomaiselle.",
        "Koska täällä ei juuri säilytetä mitään, tie on support@consolecheat.com. Webmail-tietoja ei tallenneta. Myöhempi uutiskirjeosoite säilyy, kunnes pyydät poistoa. Palvelin pitää yhteystietoja vain niin kauan kuin niitä tarvitaan toimintaan ja suojaamiseen.",
      ]],
    ],
  ),
  cs: doc(
    "Soukromí", "consolecheat.com", "Zpět na hub", [
      ["Správce", [
        "Správcem je provozovatel consolecheat. Jméno a poštovní adresa se tu neuvádějí.",
        "Žádosti a dotazy jdou na support@consolecheat.com.",
      ]],
      ["Co se neukládá", [
        "Není tu uživatelský účet ani sledování. Profil se nevytváří.",
        "PlayStation vede účet. Tahle stránka ne.",
      ]],
      ["V prohlížeči", [
        "Jazyk a světlé nebo tmavé zobrazení zůstanou v prohlížeči. Nejsou vázané na účet.",
      ]],
      ["Webmail", [
        "Když otevřeš webmail, adresa a heslo slouží jen k té jedné kontrole u Purelymail a potom se zahodí. Tady se neukládají. Zpráva se zobrazí a neukládá se.",
        "Právním základem je čl. 6 odst. 1 písm. b GDPR, protože o kontrolu žádáš ty.",
      ]],
      ["Newsletter", [
        "Newsletter s kódy je plánovaný a ještě není aktivní. Až začne, uloží se jen e-mail a kontinent. Zpráva odejde jen tehdy, když je pro tento region nový kód avataru. Základem by byl čl. 6 odst. 1 písm. a GDPR. Smazání přes support@consolecheat.com.",
      ]],
      ["Hosting a písma", [
        "Stránku dodává hostitel Vercel. Hostitel vidí technické údaje o spojení, třeba IP, čas a otevřenou stránku. Slouží k provozu a zabezpečení, ne k profilu. Základem je čl. 6 odst. 1 písm. f GDPR. Vercel může tyto údaje zpracovávat v USA.",
        "Písma se načítají od Googlu (fonts.googleapis.com a fonts.gstatic.com). Prohlížeč přitom pošle svou IP Googlu. Základem je čl. 6 odst. 1 písm. f GDPR. Google může tyto údaje zpracovávat v USA.",
      ]],
      ["Příjemci", [
        "Příjemci jsou hostitel, u webmailu Purelymail, u písem Google a ten, kdo čte podporu. Data se neprodávají.",
      ]],
      ["Tvá práva", [
        "Můžeš žádat přístup, opravu, výmaz, omezení nebo kopii a vznést námitku, kde to zákon dává. Souhlas můžeš do budoucna odvolat. Můžeš si také stěžovat u dozorového úřadu.",
        "Protože se tu skoro nic neuchovává, cesta je support@consolecheat.com. Data webmailu se neukládají. Pozdější adresa newsletteru zůstane, dokud nepožádáš o výmaz. Údaje o spojení si hostitel nechá jen tak dlouho, jak je potřebuje k provozu a zabezpečení.",
      ]],
    ],
  ),
  sk: doc(
    "Súkromie", "consolecheat.com", "Späť na hub", [
      ["Prevádzkovateľ", [
        "Prevádzkovateľom je ten, kto vedie consolecheat. Meno a poštová adresa sa tu neuvádzajú.",
        "Žiadosti a otázky idú na support@consolecheat.com.",
      ]],
      ["Čo sa neukladá", [
        "Nie je tu používateľský účet ani sledovanie. Profil sa nevytvára.",
        "PlayStation vedie účet. Táto stránka nie.",
      ]],
      ["V prehliadači", [
        "Jazyk a svetlé alebo tmavé zobrazenie ostanú v prehliadači. Nie sú viazané na účet.",
      ]],
      ["Webmail", [
        "Keď otvoríš webmail, adresa a heslo slúžia len na tú jednu kontrolu v Purelymail a potom sa zahodia. Tu sa neukladajú. Správa sa zobrazí a neukladá sa.",
        "Právnym základom je čl. 6 ods. 1 písm. b GDPR, pretože o kontrolu žiadaš ty.",
      ]],
      ["Newsletter", [
        "Newsletter s kódmi je plánovaný a ešte nie je aktívny. Keď začne, uloží sa len e-mail a kontinent. Správa odíde len vtedy, keď je pre tento región nový kód avataru. Základom by bol čl. 6 ods. 1 písm. a GDPR. Vymazanie cez support@consolecheat.com.",
      ]],
      ["Hosting a písma", [
        "Stránku dodáva hostiteľ Vercel. Hostiteľ vidí technické údaje o spojení, napríklad IP, čas a otvorenú stránku. Slúžia na prevádzku a zabezpečenie, nie na profil. Základom je čl. 6 ods. 1 písm. f GDPR. Vercel môže tieto údaje spracúvať v USA.",
        "Písma sa načítavajú od Googlu (fonts.googleapis.com a fonts.gstatic.com). Prehliadač pritom pošle svoju IP Googlu. Základom je čl. 6 ods. 1 písm. f GDPR. Google môže tieto údaje spracúvať v USA.",
      ]],
      ["Príjemcovia", [
        "Príjemcami sú hostiteľ, pri webmaile Purelymail, pri písmach Google a ten, kto číta podporu. Údaje sa nepredávajú.",
      ]],
      ["Tvoje práva", [
        "Môžeš žiadať prístup, opravu, vymazanie, obmedzenie alebo kópiu a namietať, kde to zákon dáva. Súhlas môžeš do budúcna odvolať. Môžeš si aj sťažovať u dozorného orgánu.",
        "Pretože sa tu takmer nič neuchováva, cesta je support@consolecheat.com. Údaje webmailu sa neukladajú. Neskoršia adresa newsletteru ostane, kým nepožiadaš o vymazanie. Údaje o spojení si hostiteľ nechá len tak dlho, ako ich potrebuje na prevádzku a zabezpečenie.",
      ]],
    ],
  ),
  hu: doc(
    "Adatvédelem", "consolecheat.com", "Vissza a hubra", [
      ["Adatkezelő", [
        "Az adatkezelő a consolecheat üzemeltetője. Név és postacím itt nincs megadva.",
        "Kérelmek és kérdések a support@consolecheat.com címre mennek.",
      ]],
      ["Amit nem tárolunk", [
        "Nincs felhasználói fiók és nincs követés. Profil nem készül.",
        "A PlayStation fiókot vezet. Ez az oldal nem.",
      ]],
      ["A böngészőben", [
        "A nyelv és a világos vagy sötét beállítás a böngészőben marad. Nincs fiókhoz kötve.",
      ]],
      ["Webmail", [
        "Ha megnyitod a webmailt, a cím és a jelszó csak arra az egy ellenőrzésre kell a Purelymailnél, utána törlődik. Itt nem kerül mentésre. Az üzenet megjelenik, és nem tároljuk.",
        "A jogalap a GDPR 6. cikk (1) b) pontja, mert te kéred az ellenőrzést.",
      ]],
      ["Hírlevél", [
        "A kódos hírlevél tervezett, és még nincs meg. Ha elindul, csak e-mail-cím és kontinens kerül tárolásra. Üzenet csak akkor megy, ha arra a régióra van új avatarkód. A jogalap a 6. cikk (1) a) pontja lenne. Törlés a support@consolecheat.com címen.",
      ]],
      ["Tárhely és betűk", [
        "Az oldalt a Vercel tárhely adja ki. A tárhely technikai kapcsolati adatokat lát, például IP-címet, időpontot és a megnyitott oldalt. Ezek az üzemhez és a védelemhez kellenek, nem profilhoz. A jogalap a 6. cikk (1) f) pontja. A Vercel ezeket az adatokat az Egyesült Államokban is kezelheti.",
        "A betűket a Google tölti (fonts.googleapis.com és fonts.gstatic.com). A böngésződ ekkor elküldi az IP-címét a Google-nak. A jogalap a 6. cikk (1) f) pontja. A Google ezeket az adatokat az Egyesült Államokban is kezelheti.",
      ]],
      ["Címzettek", [
        "Címzett a tárhely, webmailnél a Purelymail, a betűknél a Google, és aki a támogatási levelet olvassa. Az adatokat nem adjuk el.",
      ]],
      ["A jogaid", [
        "Kérhetsz hozzáférést, helyesbítést, törlést, korlátozást vagy másolatot, és tiltakozhatsz, ahol a törvény ezt adja. A hozzájárulást a jövőre nézve visszavonhatod. Panaszt tehetsz egy felügyeleti hatóságnál is.",
        "Mivel itt szinte semmi nem marad, az út a support@consolecheat.com. A webmail adatait nem tároljuk. Egy későbbi hírlevélcím addig marad, amíg nem kéred a törlést. A kapcsolati adatokat a tárhely csak addig tartja, amíg az üzemhez és a védelemhez kell.",
      ]],
    ],
  ),
  ro: doc(
    "Confidențialitate", "consolecheat.com", "Înapoi la hub", [
      ["Operator", [
        "Operatorul este cel care conduce consolecheat. Numele și adresa poștală nu sunt indicate aici.",
        "Cererile și întrebările merg la support@consolecheat.com.",
      ]],
      ["Ce nu se păstrează", [
        "Nu există cont de utilizator și nu există urmărire. Nu se construiește un profil.",
        "PlayStation ține un cont. Acest site nu.",
      ]],
      ["În browser", [
        "Limba și setarea deschisă sau închisă rămân în browser. Nu sunt legate de un cont.",
      ]],
      ["Webmail", [
        "Dacă deschizi webmailul, adresa și parola sunt folosite doar pentru acea verificare la Purelymail și apoi sunt șterse. Nu sunt salvate aici. Mesajul este arătat și nu este păstrat.",
        "Temeiul este art. 6 alin. 1 lit. b din RGPD, pentru că tu ceri verificarea.",
      ]],
      ["Newsletter", [
        "Un newsletter de coduri este planificat și nu este încă activ. Dacă pornește, se păstrează doar o adresă de e-mail și un continent. Un mesaj este trimis doar când există un cod nou de avatar pentru acea regiune. Temeiul ar fi art. 6 alin. 1 lit. a. Ștergerea se face prin support@consolecheat.com.",
      ]],
      ["Gazdă și fonturi", [
        "Site-ul este livrat de gazda Vercel. Gazda vede date tehnice de conexiune, cum ar fi IP, ora și pagina deschisă. Ele servesc la funcționare și protecție, nu la un profil. Temeiul este art. 6 alin. 1 lit. f. Vercel poate prelucra aceste date în Statele Unite.",
        "Fonturile sunt încărcate de la Google (fonts.googleapis.com și fonts.gstatic.com). Browserul trimite atunci adresa IP către Google. Temeiul este art. 6 alin. 1 lit. f. Google poate prelucra aceste date în Statele Unite.",
      ]],
      ["Destinatari", [
        "Destinatarii sunt gazda, Purelymail dacă folosești webmailul, Google pentru fonturi și cine citește poșta de suport. Datele nu sunt vândute.",
      ]],
      ["Drepturile tale", [
        "Poți cere acces, rectificare, ștergere, restricționare sau o copie și te poți opune, unde legea dă dreptul. Poți retrage un consimțământ pentru viitor. Poți reclama și la o autoritate de supraveghere.",
        "Pentru că aici nu se păstrează aproape nimic, calea este support@consolecheat.com. Datele de webmail nu sunt salvate. O adresă ulterioară de newsletter rămâne până ceri ștergerea. Gazda păstrează datele de conexiune doar cât are nevoie pentru funcționare și protecție.",
      ]],
    ],
  ),
  bg: doc(
    "Поверителност", "consolecheat.com", "Обратно към хъба", [
      ["Администратор", [
        "Администратор е операторът на consolecheat. Име и пощенски адрес тук не се посочват.",
        "Искания и въпроси отиват на support@consolecheat.com.",
      ]],
      ["Какво не се пази", [
        "Няма потребителски профил и няма проследяване. Не се изгражда профил.",
        "PlayStation води профил. Този сайт не.",
      ]],
      ["В браузъра", [
        "Езикът и светлата или тъмната настройка остават в браузъра. Не са вързани към профил.",
      ]],
      ["Уеб поща", [
        "Ако отвориш уеб пощата, адресът и паролата се използват само за тази проверка в Purelymail и после се изтриват. Тук не се записват. Съобщението се показва и не се пази.",
        "Основанието е чл. 6, ал. 1, б. б от ОРЗД, защото ти искаш проверката.",
      ]],
      ["Бюлетин", [
        "Бюлетин с кодове е планиран и още не е активен. Ако започне, пазят се само имейл и континент. Съобщение се праща само когато за този регион има нов код за аватар. Основанието би било чл. 6, ал. 1, б. а. Изтриването минава през support@consolecheat.com.",
      ]],
      ["Хост и шрифтове", [
        "Сайтът се доставя от хоста Vercel. Хостът вижда технически данни за връзката, като IP, час и отворена страница. Те служат за работа и защита, не за профил. Основанието е чл. 6, ал. 1, б. е. Vercel може да обработва тези данни в САЩ.",
        "Шрифтовете се зареждат от Google (fonts.googleapis.com и fonts.gstatic.com). Браузърът тогава праща IP адреса си на Google. Основанието е чл. 6, ал. 1, б. е. Google може да обработва тези данни в САЩ.",
      ]],
      ["Получатели", [
        "Получатели са хостът, Purelymail при уеб поща, Google за шрифтовете и който чете пощата за поддръжка. Данните не се продават.",
      ]],
      ["Твоите права", [
        "Можеш да поискаш достъп, поправка, изтриване, ограничаване или копие и да възразиш, където законът дава това право. Съгласие можеш да оттеглиш за в бъдеще. Можеш и да се оплачеш на надзорен орган.",
        "Понеже тук почти нищо не се пази, пътят е support@consolecheat.com. Данните от уеб пощата не се записват. По-късен адрес за бюлетин остава, докато не поискаш изтриване. Хостът пази данните за връзката само докато му трябват за работа и защита.",
      ]],
    ],
  ),
  hr: doc(
    "Privatnost", "consolecheat.com", "Natrag na hub", [
      ["Voditelj obrade", [
        "Voditelj je onaj tko vodi consolecheat. Ime i poštanska adresa ovdje se ne navode.",
        "Zahtjevi i pitanja idu na support@consolecheat.com.",
      ]],
      ["Što se ne sprema", [
        "Nema korisničkog računa i nema praćenja. Profil se ne gradi.",
        "PlayStation vodi račun. Ova stranica ne.",
      ]],
      ["U pregledniku", [
        "Jezik i svijetli ili tamni prikaz ostaju u pregledniku. Nisu vezani uz račun.",
      ]],
      ["Webmail", [
        "Ako otvoriš webmail, adresa i lozinka služe samo za tu jednu provjeru na Purelymailu i zatim se brišu. Ovdje se ne spremaju. Poruka se prikaže i ne pohranjuje.",
        "Osnova je čl. 6. st. 1. t. b GDPR-a, jer ti tražiš provjeru.",
      ]],
      ["Newsletter", [
        "Newsletter s kodovima je planiran i još nije aktivan. Ako krene, spremaju se samo e-mail i kontinent. Poruka ide samo kad za tu regiju postoji novi kod avatara. Osnova bi bila čl. 6. st. 1. t. a. Brisanje ide preko support@consolecheat.com.",
      ]],
      ["Host i fontovi", [
        "Stranicu isporučuje host Vercel. Host vidi tehničke podatke o vezi, poput IP-a, vremena i otvorene stranice. Služe radu i zaštiti, ne profilu. Osnova je čl. 6. st. 1. t. f. Vercel te podatke može obrađivati u SAD-u.",
        "Fontovi se učitavaju s Googlea (fonts.googleapis.com i fonts.gstatic.com). Preglednik tada šalje svoju IP adresu Googleu. Osnova je čl. 6. st. 1. t. f. Google te podatke može obrađivati u SAD-u.",
      ]],
      ["Primatelji", [
        "Primatelji su host, Purelymail ako koristiš webmail, Google za fontove i tko čita poštu podrške. Podaci se ne prodaju.",
      ]],
      ["Tvoja prava", [
        "Možeš tražiti pristup, ispravak, brisanje, ograničenje ili kopiju i uložiti prigovor, gdje zakon to daje. Privolu možeš povući za budućnost. Možeš se i žaliti nadzornom tijelu.",
        "Budući da se ovdje gotovo ništa ne čuva, put je support@consolecheat.com. Podaci webmaila se ne spremaju. Kasnija adresa newslettera ostaje dok ne zatražiš brisanje. Host čuva podatke o vezi samo dok mu trebaju za rad i zaštitu.",
      ]],
    ],
  ),
  el: doc(
    "Απόρρητο", "consolecheat.com", "Πίσω στο hub", [
      ["Υπεύθυνος", [
        "Υπεύθυνος είναι όποιος λειτουργεί το consolecheat. Όνομα και ταχυδρομική διεύθυνση δεν αναφέρονται εδώ.",
        "Αιτήματα και ερωτήσεις στο support@consolecheat.com.",
      ]],
      ["Τι δεν αποθηκεύεται", [
        "Δεν υπάρχει λογαριασμός χρήστη ούτε παρακολούθηση. Δεν φτιάχνεται προφίλ.",
        "Η PlayStation κρατά λογαριασμό. Αυτό το site όχι.",
      ]],
      ["Στον browser", [
        "Η γλώσσα και η ανοιχτή ή σκούρα εμφάνιση μένουν στον browser. Δεν δένονται σε λογαριασμό.",
      ]],
      ["Webmail", [
        "Αν ανοίξεις το webmail, η διεύθυνση και ο κωδικός χρησιμοποιούνται μόνο για αυτόν τον έλεγχο στην Purelymail και μετά διαγράφονται. Δεν αποθηκεύονται εδώ. Το μήνυμα εμφανίζεται και δεν φυλάσσεται.",
        "Η βάση είναι το άρθρο 6 παρ. 1 στοιχ. β του ΓΚΠΔ, επειδή εσύ ζητάς τον έλεγχο.",
      ]],
      ["Newsletter", [
        "Ένα newsletter κωδικών έχει προβλεφθεί και δεν είναι ακόμη ενεργό. Αν ξεκινήσει, αποθηκεύονται μόνο email και ήπειρος. Μήνυμα στέλνεται μόνο όταν υπάρχει νέος κωδικός avatar για αυτή την περιοχή. Η βάση θα ήταν το άρθρο 6 παρ. 1 στοιχ. α. Η διαγραφή γίνεται μέσω support@consolecheat.com.",
      ]],
      ["Φιλοξενία και γραμματοσειρές", [
        "Το site το παραδίδει ο host Vercel. Ο host βλέπει τεχνικά δεδομένα σύνδεσης, όπως IP, ώρα και ανοιχτή σελίδα. Χρησιμεύουν στη λειτουργία και την προστασία, όχι σε προφίλ. Η βάση είναι το άρθρο 6 παρ. 1 στοιχ. στ. Η Vercel μπορεί να επεξεργάζεται αυτά τα δεδομένα στις ΗΠΑ.",
        "Οι γραμματοσειρές φορτώνονται από την Google (fonts.googleapis.com και fonts.gstatic.com). Ο browser στέλνει τότε την IP του στην Google. Η βάση είναι το άρθρο 6 παρ. 1 στοιχ. στ. Η Google μπορεί να επεξεργάζεται αυτά τα δεδομένα στις ΗΠΑ.",
      ]],
      ["Αποδέκτες", [
        "Αποδέκτες είναι ο host, η Purelymail αν χρησιμοποιείς webmail, η Google για τις γραμματοσειρές και όποιος διαβάζει την αλληλογραφία υποστήριξης. Τα δεδομένα δεν πωλούνται.",
      ]],
      ["Τα δικαιώματά σου", [
        "Μπορείς να ζητήσεις πρόσβαση, διόρθωση, διαγραφή, περιορισμό ή αντίγραφο και να εναντιωθείς, όπου το δίνει ο νόμος. Μια συγκατάθεση μπορείς να την ανακαλέσεις για το μέλλον. Μπορείς επίσης να καταγγελίες σε εποπτική αρχή.",
        "Επειδή εδώ δεν κρατιέται σχεδόν τίποτα, ο δρόμος είναι το support@consolecheat.com. Τα δεδομένα του webmail δεν αποθηκεύονται. Μια μεταγενέστερη διεύθυνση newsletter μένει ώσπου να ζητήσεις διαγραφή. Ο host κρατά δεδομένα σύνδεσης μόνο όσο τα χρειάζεται για λειτουργία και προστασία.",
      ]],
    ],
  ),
  tr: doc(
    "Gizlilik", "consolecheat.com", "Hub’a dön", [
      ["Sorumlu", [
        "Sorumlu, consolecheat’i işleten kişidir. Burada ad ve posta adresi belirtilmez.",
        "Talepler ve sorular support@consolecheat.com adresine gider.",
      ]],
      ["Ne saklanmaz", [
        "Kullanıcı hesabı yoktur ve izleme yoktur. Profil oluşturulmaz.",
        "PlayStation bir hesap tutar. Bu site tutmaz.",
      ]],
      ["Tarayıcıda", [
        "Dil ile açık veya koyu ayar tarayıcıda kalır. Bir hesaba bağlanmaz.",
      ]],
      ["Webmail", [
        "Webmail’i açarsan adres ve şifre yalnızca Purelymail’deki o kontrol için kullanılır ve sonra silinir. Burada saklanmaz. İleti gösterilir ve kaydedilmez.",
        "Hukuki dayanak GDPR madde 6 fıkra 1 bent b’dir, çünkü kontrolü sen istersin.",
      ]],
      ["Bülten", [
        "Bir kod bülteni planlanmıştır ve henüz aktif değildir. Başlarsa yalnızca e-posta ve kıta saklanır. İleti yalnızca o bölge için yeni bir avatar kodu olduğunda gider. Dayanak madde 6 fıkra 1 bent a olur. Silme support@consolecheat.com üzerinden yapılır.",
      ]],
      ["Barındırma ve yazı tipleri", [
        "Siteyi barındırıcı Vercel sunar. Barındırıcı IP, zaman ve açılan sayfa gibi teknik bağlantı verilerini görür. Bunlar siteyi çalıştırmak ve korumak içindir, profil için değil. Dayanak madde 6 fıkra 1 bent f’dir. Vercel bu verileri ABD’de işleyebilir.",
        "Yazı tipleri Google’dan yüklenir (fonts.googleapis.com ve fonts.gstatic.com). Tarayıcın o sırada IP adresini Google’a gönderir. Dayanak madde 6 fıkra 1 bent f’dir. Google bu verileri ABD’de işleyebilir.",
      ]],
      ["Alıcılar", [
        "Alıcılar barındırıcı, webmail kullanırsan Purelymail, yazı tipleri için Google ve destek postasını okuyandır. Veri satılmaz.",
      ]],
      ["Hakların", [
        "Yasanın verdiği yerde erişim, düzeltme, silme, kısıtlama veya kopya isteyebilir ve itiraz edebilirsin. Bir rızayı gelecek için geri çekebilirsin. Bir denetim makamına da şikâyet edebilirsin.",
        "Burada neredeyse hiçbir şey tutulmadığı için yol support@consolecheat.com adresidir. Webmail verisi saklanmaz. Daha sonraki bir bülten adresi, silme isteyene kadar kalır. Barındırıcı bağlantı verisini yalnızca siteyi çalıştırmak ve korumak için gerektiği süre tutar.",
      ]],
    ],
  ),
  ru: doc(
    "Конфиденциальность", "consolecheat.com", "Назад к хабу", [
      ["Оператор", [
        "Оператор — тот, кто ведёт consolecheat. Имя и почтовый адрес здесь не указаны.",
        "Запросы и вопросы идут на support@consolecheat.com.",
      ]],
      ["Что не хранится", [
        "Нет учётной записи и нет отслеживания. Профиль не создаётся.",
        "PlayStation ведёт аккаунт. Этот сайт — нет.",
      ]],
      ["В браузере", [
        "Язык и светлая или тёмная тема остаются в браузере. Они не привязаны к аккаунту.",
      ]],
      ["Веб-почта", [
        "Если открываешь веб-почту, адрес и пароль используются только для этой проверки в Purelymail и затем удаляются. Здесь они не сохраняются. Письмо показывается и не хранится.",
        "Основание — ст. 6 ч. 1 п. b GDPR, потому что проверку запрашиваешь ты.",
      ]],
      ["Рассылка", [
        "Рассылка кодов запланирована и ещё не работает. Если она начнётся, сохраняются только адрес почты и континент. Письмо уходит только когда для этого региона есть новый код аватара. Основанием была бы ст. 6 ч. 1 п. a. Удаление через support@consolecheat.com.",
      ]],
      ["Хостинг и шрифты", [
        "Сайт отдаёт хостинг Vercel. Хостинг видит технические данные соединения, например IP, время и открытую страницу. Они нужны для работы и защиты, не для профиля. Основание — ст. 6 ч. 1 п. f. Vercel может обрабатывать эти данные в США.",
        "Шрифты загружаются с Google (fonts.googleapis.com и fonts.gstatic.com). Браузер при этом отправляет свой IP в Google. Основание — ст. 6 ч. 1 п. f. Google может обрабатывать эти данные в США.",
      ]],
      ["Получатели", [
        "Получатели — хостинг, Purelymail при веб-почте, Google для шрифтов и тот, кто читает почту поддержки. Данные не продаются.",
      ]],
      ["Твои права", [
        "Ты можешь запросить доступ, исправление, удаление, ограничение или копию и возразить, где это даёт закон. Согласие можно отозвать на будущее. Можно также пожаловаться в надзорный орган.",
        "Поскольку здесь почти ничего не хранится, путь — support@consolecheat.com. Данные веб-почты не сохраняются. Поздний адрес рассылки остаётся, пока не попросишь удаление. Данные соединения хостинг хранит только пока они нужны для работы и защиты.",
      ]],
    ],
  ),
  uk: doc(
    "Конфіденційність", "consolecheat.com", "Назад до хабу", [
      ["Оператор", [
        "Оператор — той, хто веде consolecheat. Ім’я та поштова адреса тут не вказані.",
        "Запити й питання йдуть на support@consolecheat.com.",
      ]],
      ["Що не зберігається", [
        "Немає облікового запису і немає відстеження. Профіль не створюється.",
        "PlayStation веде акаунт. Цей сайт — ні.",
      ]],
      ["У браузері", [
        "Мова і світла чи темна тема лишаються в браузері. Вони не прив’язані до акаунта.",
      ]],
      ["Вебпошта", [
        "Якщо відкриваєш вебпошту, адреса і пароль використовуються лише для цієї перевірки в Purelymail і потім видаляються. Тут вони не зберігаються. Лист показується і не зберігається.",
        "Підстава — ст. 6 ч. 1 п. b GDPR, бо перевірку запитуєш ти.",
      ]],
      ["Розсилка", [
        "Розсилка кодів запланована і ще не працює. Якщо вона почнеться, зберігаються лише адреса пошти і континент. Лист іде лише коли для цього регіону є новий код аватара. Підставою була б ст. 6 ч. 1 п. a. Видалення через support@consolecheat.com.",
      ]],
      ["Хостинг і шрифти", [
        "Сайт віддає хостинг Vercel. Хостинг бачить технічні дані з’єднання, наприклад IP, час і відкриту сторінку. Вони потрібні для роботи і захисту, не для профілю. Підстава — ст. 6 ч. 1 п. f. Vercel може обробляти ці дані в США.",
        "Шрифти завантажуються з Google (fonts.googleapis.com і fonts.gstatic.com). Браузер при цьому надсилає свій IP до Google. Підстава — ст. 6 ч. 1 п. f. Google може обробляти ці дані в США.",
      ]],
      ["Отримувачі", [
        "Отримувачі — хостинг, Purelymail при вебпошті, Google для шрифтів і той, хто читає пошту підтримки. Дані не продаються.",
      ]],
      ["Твої права", [
        "Ти можеш запитати доступ, виправлення, видалення, обмеження або копію і заперечити, де це дає закон. Згоду можна відкликати на майбутнє. Можна також поскаржитися до наглядового органу.",
        "Оскільки тут майже нічого не зберігається, шлях — support@consolecheat.com. Дані вебпошти не зберігаються. Пізніша адреса розсилки лишається, доки не попросиш видалення. Дані з’єднання хостинг зберігає лише поки вони потрібні для роботи і захисту.",
      ]],
    ],
  ),
  ar: doc(
    "الخصوصية", "consolecheat.com", "العودة إلى الصفحة", [
      ["المسؤول", [
        "المسؤول هو من يشغّل consolecheat. لا يُذكر هنا اسم ولا عنوان بريدي.",
        "الطلبات والأسئلة تذهب إلى support@consolecheat.com.",
      ]],
      ["ما لا يُحفظ", [
        "لا يوجد حساب مستخدم ولا تتبّع. لا يُبنى ملف شخصي.",
        "تُبقي PlayStation حسابًا. هذا الموقع لا يفعل ذلك.",
      ]],
      ["في المتصفح", [
        "تبقى اللغة وإعداد الفاتح أو الداكن في المتصفح. لا يُربطان بحساب.",
      ]],
      ["البريد", [
        "إذا فتحت البريد، تُستخدم العنوان وكلمة المرور فقط لهذا الفحص عند Purelymail ثم تُحذفان. لا تُحفظان هنا. تُعرض الرسالة ولا تُخزَّن.",
        "الأساس هو المادة 6 فقرة 1 حرف ب من اللائحة، لأنك تطلب الفحص.",
      ]],
      ["النشرة", [
        "نشرة الأكواد مخططة وليست نشطة بعد. إذا بدأت، يُحفظ فقط بريد وقارة. تُرسل رسالة فقط عندما يتوفر كود أفاتار جديد لتلك المنطقة. الأساس سيكون المادة 6 فقرة 1 حرف أ. الحذف عبر support@consolecheat.com.",
      ]],
      ["الاستضافة والخطوط", [
        "يسلّم الموقع مضيف Vercel. يرى المضيف بيانات اتصال تقنية، مثل عنوان IP والوقت والصفحة المفتوحة. تُستخدم للتشغيل والحماية، لا لملف شخصي. الأساس المادة 6 فقرة 1 حرف و. قد تعالج Vercel هذه البيانات في الولايات المتحدة.",
        "تُحمَّل الخطوط من Google ‏(fonts.googleapis.com وfonts.gstatic.com). يرسل متصفحك عندها عنوان IP إلى Google. الأساس المادة 6 فقرة 1 حرف و. قد تعالج Google هذه البيانات في الولايات المتحدة.",
      ]],
      ["المستلمون", [
        "المستلمون هم المضيف، وPurelymail إذا استخدمت البريد، وGoogle للخطوط، ومن يقرأ بريد الدعم. لا تُباع البيانات.",
      ]],
      ["حقوقك", [
        "يمكنك طلب الوصول أو التصحيح أو الحذف أو التقييد أو نسخة، والاعتراض حيث يعطي القانون ذلك. يمكنك سحب الموافقة للمستقبل. يمكنك أيضًا الشكوى لدى هيئة إشراف.",
        "لأن شيئًا تقريبًا لا يُحفظ هنا، الطريق هو support@consolecheat.com. بيانات البريد لا تُخزَّن. عنوان نشرة لاحق يبقى إلى أن تطلب الحذف. يُبقي المضيف بيانات الاتصال فقط ما دام يحتاجها للتشغيل والحماية.",
      ]],
    ],
  ),
  he: doc(
    "פרטיות", "consolecheat.com", "חזרה לדף הראשי", [
      ["אחראי", [
        "האחראי הוא מי שמפעיל את consolecheat. שם וכתובת דואר לא מצוינים כאן.",
        "בקשות ושאלות אל support@consolecheat.com.",
      ]],
      ["מה לא נשמר", [
        "אין חשבון משתמש ואין מעקב. לא נבנה פרופיל.",
        "פלייסטיישן מנהלת חשבון. האתר הזה לא.",
      ]],
      ["בדפדפן", [
        "שפה והגדרת בהיר או כהה נשארות בדפדפן. הן לא קשורות לחשבון.",
      ]],
      ["וובמייל", [
        "אם פותחים את הוובמייל, הכתובת והסיסמה משמשות רק לבדיקה הזאת ב-Purelymail ואחר כך נמחקות. הן לא נשמרות כאן. ההודעה מוצגת ולא נשמרת.",
        "הבסיס הוא סעיף 6(1)(ב) ל-GDPR, כי אתה מבקש את הבדיקה.",
      ]],
      ["ניוזלטר", [
        "ניוזלטר לקודים מתוכנן ועדיין לא פעיל. אם יתחיל, נשמרים רק דוא״ל ויבשת. הודעה נשלחת רק כאשר יש קוד אווטאר חדש לאזור הזה. הבסיס יהיה סעיף 6(1)(א). מחיקה דרך support@consolecheat.com.",
      ]],
      ["אחסון וגופנים", [
        "האתר מסופק על ידי המארח Vercel. המארח רואה נתוני חיבור טכניים, כמו IP, זמן והעמוד שנפתח. הם משמשים להפעלה ולהגנה, לא לפרופיל. הבסיס הוא סעיף 6(1)(ו). Vercel עשויה לעבד את הנתונים בארצות הברית.",
        "גופנים נטענים מגוגל (fonts.googleapis.com ו-fonts.gstatic.com). הדפדפן שולח אז את כתובת ה-IP לגוגל. הבסיס הוא סעיף 6(1)(ו). גוגל עשויה לעבד את הנתונים בארצות הברית.",
      ]],
      ["נמענים", [
        "הנמענים הם המארח, Purelymail אם משתמשים בוובמייל, גוגל לגופנים, ומי שקורא את דואר התמיכה. הנתונים לא נמכרים.",
      ]],
      ["הזכויות שלך", [
        "אפשר לבקש גישה, תיקון, מחיקה, הגבלה או עותק, ולהתנגד, במקום שהחוק נותן את זה. אפשר למשוך הסכמה לעתיד. אפשר גם להתלונן לרשות פיקוח.",
        "מכיוון שכאן כמעט שום דבר לא נשמר, הדרך היא support@consolecheat.com. נתוני וובמייל לא נשמרים. כתובת ניוזלטר מאוחרת נשארת עד שמבקשים מחיקה. המארח שומר נתוני חיבור רק כל עוד הם נדרשים להפעלה ולהגנה.",
      ]],
    ],
  ),
  ja: doc(
    "プライバシー", "consolecheat.com", "ハブに戻る", [
      ["管理者", [
        "管理者は consolecheat の運営者です。氏名と住所はここに書きません。",
        "請求と質問は support@consolecheat.com へ。",
      ]],
      ["保存しないもの", [
        "利用者アカウントはなく、追跡もありません。プロフィールは作りません。",
        "PlayStation はアカウントを持ちます。このサイトは持ちません。",
      ]],
      ["ブラウザ内", [
        "言語と明るい暗いはブラウザに残ります。アカウントには結びません。",
      ]],
      ["ウェブメール", [
        "ウェブメールを開くと、アドレスとパスワードはその一回の Purelymail での確認にだけ使い、そのあと破棄します。ここでは保存しません。メールは表示し、保存しません。",
        "根拠は GDPR 第6条1項bです。確認を求めるのはあなたです。",
      ]],
      ["案内メール", [
        "コード案内は予定しており、まだ始まっていません。始まるときは、メールアドレスと大陸だけを保存します。その地域に新しいアバターコードがあるときだけ送ります。根拠は第6条1項aになります。削除は support@consolecheat.com へ。",
      ]],
      ["ホストと文字", [
        "サイトはホストの Vercel が届けます。ホストは IP、時刻、開いたページなどの接続データを見ます。サイトの提供と保護のためで、プロフィールのためではありません。根拠は第6条1項fです。Vercel はこのデータを米国で扱うことがあります。",
        "文字は Google（fonts.googleapis.com と fonts.gstatic.com）から読み込みます。ブラウザはそのとき IP を Google に送ります。根拠は第6条1項fです。Google はこのデータを米国で扱うことがあります。",
      ]],
      ["受け手", [
        "受け手はホスト、ウェブメールを使うときの Purelymail、文字の Google、サポートのメールを読む人です。データは売りません。",
      ]],
      ["あなたの権利", [
        "法律が認める範囲で、開示、訂正、削除、制限、写しを求め、異議を述べられます。同意は将来に向けて撤回できます。監督機関に苦情を出すこともできます。",
        "ここにはほとんど残らないので、窓口は support@consolecheat.com です。ウェブメールのデータは保存しません。後から始める案内のアドレスは、削除を求めるまで残します。接続データは、提供と保護に必要な間だけホストが保持します。",
      ]],
    ],
  ),
  ko: doc(
    "개인정보", "consolecheat.com", "허브로", [
      ["책임자", [
        "책임자는 consolecheat를 운영하는 사람입니다. 이름과 우편 주소는 여기 적지 않습니다.",
        "요청과 질문은 support@consolecheat.com 으로 보냅니다.",
      ]],
      ["저장하지 않는 것", [
        "이용자 계정도 없고 추적도 없습니다. 프로필을 만들지 않습니다.",
        "PlayStation은 계정을 둡니다. 이 사이트는 두지 않습니다.",
      ]],
      ["브라우저", [
        "언어와 밝기 설정은 브라우저에 남습니다. 계정에 묶지 않습니다.",
      ]],
      ["웹메일", [
        "웹메일을 열면 주소와 비밀번호는 Purelymail에서 그 한 번 확인하는 데만 쓰고 그다음 버립니다. 여기에는 저장하지 않습니다. 메일은 보여주고 저장하지 않습니다.",
        "근거는 GDPR 제6조 1항 b입니다. 확인을 요청하는 사람은 당신입니다.",
      ]],
      ["소식", [
        "코드 소식은 예정되어 있고 아직 시작하지 않았습니다. 시작하면 이메일과 대륙만 저장합니다. 그 지역에 새 아바타 코드가 있을 때만 보냅니다. 근거는 제6조 1항 a가 됩니다. 삭제는 support@consolecheat.com 으로 합니다.",
      ]],
      ["호스트와 글꼴", [
        "사이트는 호스트 Vercel이 전달합니다. 호스트는 IP, 시각, 연 페이지 같은 접속 데이터를 봅니다. 사이트를 운영하고 보호하기 위한 것이지 프로필을 위한 것이 아닙니다. 근거는 제6조 1항 f입니다. Vercel은 이 데이터를 미국에서 처리할 수 있습니다.",
        "글꼴은 Google(fonts.googleapis.com, fonts.gstatic.com)에서 불러옵니다. 그때 브라우저가 IP를 Google에 보냅니다. 근거는 제6조 1항 f입니다. Google은 이 데이터를 미국에서 처리할 수 있습니다.",
      ]],
      ["받는 곳", [
        "받는 곳은 호스트, 웹메일을 쓸 때의 Purelymail, 글꼴의 Google, 지원 메일을 읽는 사람입니다. 데이터는 팔지 않습니다.",
      ]],
      ["권리", [
        "법이 주는 범위에서 열람, 정정, 삭제, 제한 또는 사본을 요구하고 반대할 수 있습니다. 동의는 앞으로에 대해 철회할 수 있습니다. 감독 기관에 불만을 낼 수도 있습니다.",
        "여기에는 거의 남지 않으므로 창구는 support@consolecheat.com 입니다. 웹메일 데이터는 저장하지 않습니다. 나중에 생기는 소식 주소는 삭제를 요청할 때까지 남습니다. 접속 데이터는 운영과 보호에 필요한 동안만 호스트가 둡니다.",
      ]],
    ],
  ),
  zh: doc(
    "隐私", "consolecheat.com", "回到首页", [
      ["责任人", [
        "责任人是运营 consolecheat 的人。这里不写姓名和通信地址。",
        "请求和问题发到 support@consolecheat.com。",
      ]],
      ["不保存的内容", [
        "没有用户账户，也没有跟踪。不建立档案。",
        "PlayStation 保有账户。本站不保有。",
      ]],
      ["在浏览器里", [
        "语言和明暗设置留在浏览器中。它们不绑定账户。",
      ]],
      ["网页邮箱", [
        "如果你打开网页邮箱，地址和密码只用于在 Purelymail 做这一次检查，然后丢弃。不在这里保存。邮件只显示，不留存。",
        "法律依据是 GDPR 第6条第1款b项，因为检查是你要求的。",
      ]],
      ["邮件通知", [
        "兑换码邮件已计划，尚未开始。开始后只保存邮箱和一个洲。只有该地区出现新的头像兑换码时才发信。依据将是第6条第1款a项。删除请发到 support@consolecheat.com。",
      ]],
      ["托管和字体", [
        "本站由托管方 Vercel 提供。托管方会看到技术性连接数据，例如 IP、时间和打开的页面。这些用于运行和保护网站，不用于建立档案。依据是第6条第1款f项。Vercel 可能在美国处理这些数据。",
        "字体从 Google 加载（fonts.googleapis.com 和 fonts.gstatic.com）。此时浏览器会把 IP 发给 Google。依据是第6条第1款f项。Google 可能在美国处理这些数据。",
      ]],
      ["接收方", [
        "接收方是托管方、使用网页邮箱时的 Purelymail、字体的 Google，以及阅读支持邮件的人。数据不出售。",
      ]],
      ["你的权利", [
        "在法律给予的范围内，你可以要求查阅、更正、删除、限制或副本，并可以反对。同意可以面向未来撤回。你也可以向监管机构投诉。",
        "因为这里几乎不留存什么，途径是 support@consolecheat.com。网页邮箱的数据不保存。以后的通知邮箱会保留到你要求删除。连接数据只在托管方运行和保护网站所需的时间内保留。",
      ]],
    ],
  ),
  "zh-Hant": doc(
    "隱私", "consolecheat.com", "回到首頁", [
      ["責任人", [
        "責任人是營運 consolecheat 的人。這裡不寫姓名和通訊地址。",
        "請求和問題寄到 support@consolecheat.com。",
      ]],
      ["不保存的內容", [
        "沒有使用者帳戶，也沒有追蹤。不建立檔案。",
        "PlayStation 保有帳戶。本站不保有。",
      ]],
      ["在瀏覽器裡", [
        "語言和明暗設定留在瀏覽器中。它們不綁定帳戶。",
      ]],
      ["網頁郵箱", [
        "如果你打開網頁郵箱，地址和密碼只用於在 Purelymail 做這一次檢查，然後丟棄。不在這裡保存。郵件只顯示，不留存。",
        "法律依據是 GDPR 第6條第1款b項，因為檢查是你要求的。",
      ]],
      ["郵件通知", [
        "兌換碼郵件已計畫，尚未開始。開始後只保存郵箱和一個洲。只有該地區出現新的頭像兌換碼時才發信。依據將是第6條第1款a項。刪除請寄到 support@consolecheat.com。",
      ]],
      ["託管和字型", [
        "本站由託管方 Vercel 提供。託管方會看到技術性連線資料，例如 IP、時間和打開的頁面。這些用於運行和保護網站，不用於建立檔案。依據是第6條第1款f項。Vercel 可能在美國處理這些資料。",
        "字型從 Google 載入（fonts.googleapis.com 和 fonts.gstatic.com）。此時瀏覽器會把 IP 發給 Google。依據是第6條第1款f項。Google 可能在美國處理這些資料。",
      ]],
      ["接收方", [
        "接收方是託管方、使用網頁郵箱時的 Purelymail、字型的 Google，以及閱讀支援郵件的人。資料不出售。",
      ]],
      ["你的權利", [
        "在法律給予的範圍內，你可以要求查閱、更正、刪除、限制或副本，並可以反對。同意可以面向未來撤回。你也可以向監管機構投訴。",
        "因為這裡幾乎不留存什麼，途徑是 support@consolecheat.com。網頁郵箱的資料不保存。以後的通知郵箱會保留到你要求刪除。連線資料只在託管方運行和保護網站所需的時間內保留。",
      ]],
    ],
  ),
  th: doc(
    "ความเป็นส่วนตัว", "consolecheat.com", "กลับไปหน้าหลัก", [
      ["ผู้ควบคุม", [
        "ผู้ควบคุมคือผู้ดำเนินการ consolecheat ไม่ได้ระบุชื่อและที่อยู่ไปรษณีย์ที่นี่",
        "คำขอและคำถามส่งถึง support@consolecheat.com",
      ]],
      ["สิ่งที่ไม่เก็บ", [
        "ไม่มีบัญชีผู้ใช้และไม่มีการติดตาม ไม่ได้สร้างโปรไฟล์",
        "PlayStation เก็บบัญชี ไซต์นี้ไม่เก็บ",
      ]],
      ["ในเบราว์เซอร์", [
        "ภาษาและธีมสว่างหรือมืดอยู่ในเบราว์เซอร์ ไม่ได้ผูกกับบัญชี",
      ]],
      ["เว็บเมล", [
        "ถ้าคุณเปิดเว็บเมล ที่อยู่และรหัสผ่านใช้แค่การตรวจครั้งนั้นที่ Purelymail แล้วทิ้ง ไม่ได้บันทึกที่นี่ จดหมายถูกแสดงและไม่ถูกเก็บ",
        "ฐานคือมาตรา 6 (1) (b) ของ GDPR เพราะคุณขอให้ตรวจ",
      ]],
      ["จดหมายข่าว", [
        "จดหมายโค้ดอยู่ในแผนและยังไม่เริ่ม ถ้าเริ่ม จะเก็บแค่อีเมลกับทวีป จะส่งก็ต่อเมื่อภูมิภาคนั้นมีโค้ดอวตารใหม่ ฐานจะเป็นมาตรา 6 (1) (a) การลบทำผ่าน support@consolecheat.com",
      ]],
      ["โฮสต์และฟอนต์", [
        "ไซต์ส่งโดยโฮสต์ Vercel โฮสต์เห็นข้อมูลการเชื่อมต่อทางเทคนิค เช่น IP เวลา และหน้าที่เปิด ใช้เพื่อให้ไซต์ทำงานและปลอดภัย ไม่ใช่เพื่อโปรไฟล์ ฐานคือมาตรา 6 (1) (f) Vercel อาจประมวลผลข้อมูลนี้ในสหรัฐฯ",
        "ฟอนต์โหลดจาก Google (fonts.googleapis.com และ fonts.gstatic.com) เบราว์เซอร์จะส่ง IP ไปยัง Google ฐานคือมาตรา 6 (1) (f) Google อาจประมวลผลข้อมูลนี้ในสหรัฐฯ",
      ]],
      ["ผู้รับ", [
        "ผู้รับคือโฮสต์ Purelymail ถ้าคุณใช้เว็บเมล Google สำหรับฟอนต์ และผู้ที่อ่านจดหมายสนับสนุน ไม่มีการขายข้อมูล",
      ]],
      ["สิทธิของคุณ", [
        "คุณขอเข้าถึง แก้ไข ลบ จำกัด หรือสำเนา และคัดค้านได้ตามที่กฎหมายให้ คุณถอนความยินยอมสำหรับอนาคตได้ คุณร้องเรียนต่อหน่วยงานกำกับได้ด้วย",
        "เพราะที่นี่แทบไม่เก็บอะไร ทางคือ support@consolecheat.com ข้อมูลเว็บเมลไม่ถูกบันทึก ที่อยู่อีเมลของจดหมายข่าวในภายหลังอยู่จนกว่าคุณจะขอให้ลบ โฮสต์เก็บข้อมูลการเชื่อมต่อเพียงเท่าที่ต้องใช้ให้ไซต์ทำงานและปลอดภัย",
      ]],
    ],
  ),
  id: doc(
    "Privasi", "consolecheat.com", "Kembali ke hub", [
      ["Pengendali", [
        "Pengendali adalah penyelenggara consolecheat. Nama dan alamat pos tidak disebutkan di sini.",
        "Permintaan dan pertanyaan ke support@consolecheat.com.",
      ]],
      ["Yang tidak disimpan", [
        "Tidak ada akun pengguna dan tidak ada pelacakan. Tidak ada profil yang dibuat.",
        "PlayStation menyimpan akun. Situs ini tidak.",
      ]],
      ["Di browser", [
        "Bahasa serta tampilan terang atau gelap tetap di browser. Tidak diikat ke akun.",
      ]],
      ["Webmail", [
        "Jika kamu membuka webmail, alamat dan kata sandi hanya dipakai untuk pemeriksaan itu di Purelymail lalu dibuang. Tidak disimpan di sini. Pesan ditampilkan dan tidak disimpan.",
        "Dasarnya Pasal 6 ayat 1 huruf b GDPR, karena kamu yang meminta pemeriksaan.",
      ]],
      ["Newsletter", [
        "Newsletter kode direncanakan dan belum aktif. Jika mulai, yang disimpan hanya email dan benua. Pesan dikirim hanya ketika ada kode avatar baru untuk wilayah itu. Dasarnya akan menjadi Pasal 6 ayat 1 huruf a. Penghapusan lewat support@consolecheat.com.",
      ]],
      ["Host dan huruf", [
        "Situs disediakan oleh host Vercel. Host melihat data koneksi teknis, seperti IP, waktu, dan halaman yang dibuka. Itu untuk menjalankan dan melindungi situs, bukan untuk profil. Dasarnya Pasal 6 ayat 1 huruf f. Vercel dapat memproses data ini di Amerika Serikat.",
        "Huruf dimuat dari Google (fonts.googleapis.com dan fonts.gstatic.com). Browser lalu mengirim IP-nya ke Google. Dasarnya Pasal 6 ayat 1 huruf f. Google dapat memproses data ini di Amerika Serikat.",
      ]],
      ["Penerima", [
        "Penerima adalah host, Purelymail jika kamu memakai webmail, Google untuk huruf, dan siapa yang membaca surat dukungan. Data tidak dijual.",
      ]],
      ["Hakmu", [
        "Kamu dapat meminta akses, perbaikan, penghapusan, pembatasan, atau salinan, dan menolak, jika hukum memberinya. Persetujuan dapat ditarik untuk masa depan. Kamu juga dapat mengadu ke otoritas pengawas.",
        "Karena di sini hampir tidak ada yang disimpan, jalannya support@consolecheat.com. Data webmail tidak disimpan. Alamat newsletter yang belakangan tetap ada sampai kamu meminta penghapusan. Data koneksi disimpan host hanya selama diperlukan untuk menjalankan dan melindungi situs.",
      ]],
    ],
  ),
  ms: doc(
    "Privasi", "consolecheat.com", "Kembali ke hub", [
      ["Pengawal", [
        "Pengawal ialah orang yang mengendalikan consolecheat. Nama dan alamat pos tidak dinyatakan di sini.",
        "Permintaan dan soalan dihantar ke support@consolecheat.com.",
      ]],
      ["Apa yang tidak disimpan", [
        "Tiada akaun pengguna dan tiada penjejakan. Tiada profil dibina.",
        "PlayStation menyimpan akaun. Laman ini tidak.",
      ]],
      ["Dalam pelayar", [
        "Bahasa serta paparan cerah atau gelap kekal dalam pelayar. Ia tidak diikat pada akaun.",
      ]],
      ["Webmail", [
        "Jika anda membuka webmail, alamat dan kata laluan hanya digunakan untuk semakan itu di Purelymail, kemudian dibuang. Ia tidak disimpan di sini. Mesej dipaparkan dan tidak disimpan.",
        "Asasnya Perkara 6(1)(b) GDPR, kerana anda yang meminta semakan.",
      ]],
      ["Surat berita", [
        "Surat berita kod dirancang dan belum aktif. Jika bermula, yang disimpan hanya e-mel dan benua. Mesej dihantar hanya apabila ada kod avatar baharu untuk rantau itu. Asasnya akan menjadi Perkara 6(1)(a). Pemadaman melalui support@consolecheat.com.",
      ]],
      ["Hos dan fon", [
        "Laman disampaikan oleh hos Vercel. Hos melihat data sambungan teknikal, seperti IP, masa dan halaman yang dibuka. Ia untuk menjalankan dan melindungi laman, bukan untuk profil. Asasnya Perkara 6(1)(f). Vercel boleh memproses data ini di Amerika Syarikat.",
        "Fon dimuatkan dari Google (fonts.googleapis.com dan fonts.gstatic.com). Pelayar anda kemudian menghantar IP kepada Google. Asasnya Perkara 6(1)(f). Google boleh memproses data ini di Amerika Syarikat.",
      ]],
      ["Penerima", [
        "Penerima ialah hos, Purelymail jika anda menggunakan webmail, Google untuk fon, dan sesiapa yang membaca mel sokongan. Data tidak dijual.",
      ]],
      ["Hak anda", [
        "Anda boleh meminta akses, pembetulan, pemadaman, sekatan atau salinan, dan membantah, jika undang-undang memberinya. Persetujuan boleh ditarik balik untuk masa depan. Anda juga boleh mengadu kepada pihak berkuasa penyeliaan.",
        "Kerana hampir tiada apa-apa disimpan di sini, jalannya support@consolecheat.com. Data webmail tidak disimpan. Alamat surat berita yang kemudian kekal sehingga anda meminta pemadaman. Data sambungan disimpan hos hanya selama diperlukan untuk menjalankan dan melindungi laman.",
      ]],
    ],
  ),
  vi: doc(
    "Quyền riêng tư", "consolecheat.com", "Về trang chính", [
      ["Bên kiểm soát", [
        "Bên kiểm soát là người vận hành consolecheat. Không nêu tên và địa chỉ bưu điện ở đây.",
        "Yêu cầu và câu hỏi gửi tới support@consolecheat.com.",
      ]],
      ["Cái không lưu", [
        "Không có tài khoản người dùng và không theo dõi. Không lập hồ sơ.",
        "PlayStation giữ tài khoản. Trang này không.",
      ]],
      ["Trong trình duyệt", [
        "Ngôn ngữ và giao diện sáng hoặc tối nằm trong trình duyệt. Không gắn với tài khoản.",
      ]],
      ["Webmail", [
        "Nếu bạn mở webmail, địa chỉ và mật khẩu chỉ dùng cho lần kiểm tra đó ở Purelymail rồi bị hủy. Không được lưu ở đây. Thư được hiện và không được lưu.",
        "Cơ sở là Điều 6 khoản 1 điểm b GDPR, vì bạn yêu cầu lần kiểm tra.",
      ]],
      ["Thư mã", [
        "Thư mã đã được dự kiến và chưa hoạt động. Nếu bắt đầu, chỉ lưu email và một châu lục. Thư chỉ được gửi khi vùng đó có mã avatar mới. Cơ sở sẽ là Điều 6 khoản 1 điểm a. Việc xóa qua support@consolecheat.com.",
      ]],
      ["Máy chủ và phông chữ", [
        "Trang do máy chủ Vercel cung cấp. Máy chủ thấy dữ liệu kết nối kỹ thuật, như IP, thời điểm và trang được mở. Việc đó để chạy và bảo vệ trang, không để lập hồ sơ. Cơ sở là Điều 6 khoản 1 điểm f. Vercel có thể xử lý dữ liệu này tại Hoa Kỳ.",
        "Phông chữ được tải từ Google (fonts.googleapis.com và fonts.gstatic.com). Trình duyệt khi đó gửi IP cho Google. Cơ sở là Điều 6 khoản 1 điểm f. Google có thể xử lý dữ liệu này tại Hoa Kỳ.",
      ]],
      ["Bên nhận", [
        "Bên nhận là máy chủ, Purelymail nếu bạn dùng webmail, Google cho phông chữ, và người đọc thư hỗ trợ. Dữ liệu không bị bán.",
      ]],
      ["Quyền của bạn", [
        "Bạn có thể yêu cầu truy cập, sửa, xóa, hạn chế hoặc một bản sao, và phản đối, ở nơi luật cho phép. Bạn có thể rút sự đồng ý cho tương lai. Bạn cũng có thể khiếu nại với cơ quan giám sát.",
        "Vì ở đây hầu như không giữ gì, đường đi là support@consolecheat.com. Dữ liệu webmail không được lưu. Địa chỉ thư mã sau này ở lại đến khi bạn yêu cầu xóa. Dữ liệu kết nối máy chủ chỉ giữ trong thời gian cần để chạy và bảo vệ trang.",
      ]],
    ],
  ),
};

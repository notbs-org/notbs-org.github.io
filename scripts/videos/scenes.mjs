// The scenes. Each shows one task on the demo data; `prepare` is not recorded.
export const words = {
  de: {
    locale: "de-DE",
    company: "Musterwerk",
    note: "Kurz gezeigt · mit erfundenen Beispieldaten",
    end: {
      title: "Hilf uns, besser zu werden, und gib uns einen Stern auf GitHub",
      url: "★ github.com/notbs-org/core",
      note: "notbs.org · Open Source. Kostenlos, auch für Unternehmen.",
    },
  },
  en: {
    locale: "en-US",
    company: "Example Machine",
    note: "A short walkthrough with made-up sample data",
    end: {
      title: "Help us improve and leave us a star on GitHub",
      url: "★ github.com/notbs-org/core",
      note: "notbs.org · Open source. Free, also for businesses.",
    },
  },
};

/** The part of the window that holds a record or a list, without the sidebar. */
const RECORD = { x: 240, y: 56, width: 1296, height: 729 };

/** The search dialog. */
const SEARCH = { x: 338, y: 40, width: 860, height: 480 };

/** The customer's inquiry that the assistant reads. */
export const inquiry = (lang) =>
  lang === "de"
    ? {
        name: "Anfrage-Sevsella.pdf",
        mimeType: "application/pdf",
        buffer: pdf([
          "Sevsella Logistiksysteme AG",
          "Anfrage",
          "Bitte senden Sie uns ein Angebot für folgende Teile:",
          "4 x SPR-2001",
          "2 x SPR-2003",
        ]),
      }
    : {
        name: "Inquiry-Lumtarn.pdf",
        mimeType: "application/pdf",
        buffer: pdf([
          "Lumtarn Holzbearbeitung GmbH & Co KG",
          "Inquiry",
          "Please quote the following parts:",
          "4 x SPR-2001",
          "2 x SPR-2003",
        ]),
      };

/** A bank statement (CAMT.053): one line per payment that came in. */
const statement = (lang, payments) => {
  const day = new Date().toISOString().slice(0, 10);
  const entries = payments.map(
    ({ amount, text, from }, i) =>
      `<Ntry><Amt Ccy="EUR">${amount}</Amt><CdtDbtInd>CRDT</CdtDbtInd><Sts><Cd>BOOK</Cd></Sts><BookgDt><Dt>${day}</Dt></BookgDt><AcctSvcrRef>V${i + 1}</AcctSvcrRef><NtryDtls><TxDtls><RltdPties><Dbtr><Pty><Nm>${from.replaceAll("&", "&amp;")}</Nm></Pty></Dbtr></RltdPties><RmtInf><Ustrd>${text}</Ustrd></RmtInf></TxDtls></NtryDtls></Ntry>`,
  );
  return {
    name: lang === "de" ? "Kontoauszug.xml" : "Statement.xml",
    mimeType: "application/xml",
    buffer: Buffer.from(
      `<?xml version="1.0" encoding="UTF-8"?><Document xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.08"><BkToCstmrStmt><Stmt><Acct><Id><IBAN>DE02120300000000202051</IBAN></Id></Acct>${entries.join("")}</Stmt></BkToCstmrStmt></Document>`,
    ),
  };
};

/** A day as the date field of that language takes it. */
const inDays = (days, lang) => {
  const day = new Date(Date.now() + days * 86_400_000)
    .toISOString()
    .slice(0, 10);
  return lang === "de" ? day.split("-").reverse().join(".") : day;
};

/** A one-page PDF with a readable text layer. */
function pdf(lines) {
  const text = lines
    .map((line) => `(${line.replace(/[\\()]/g, "\\$&")}) Tj T*`)
    .join(" ");
  const stream = `BT /F1 12 Tf 18 TL 56 780 Td ${text} ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  ];
  let file = "%PDF-1.4\n";
  const offsets = objects.map((body, i) => {
    const at = file.length;
    file += `${i + 1} 0 obj\n${body}\nendobj\n`;
    return String(at).padStart(10, "0");
  });
  const table = file.length;
  file += `xref\n0 6\n0000000000 65535 f \n${offsets.map((at) => `${at} 00000 n \n`).join("")}`;
  file += `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${table}\n%%EOF\n`;
  return Buffer.from(file, "latin1");
}

export const scenes = {
  calculation: {
    title: {
      de: "Kalkulieren und Angebot erstellen",
      en: "Calculate a job and quote it",
    },
    async prepare({ page, open, lang }) {
      const de = lang === "de";
      const source = de
        ? "Entladung einer Drehmaschine, erste Schätzung"
        : "Unloading a lathe, first estimate";
      await open("/sales/calculations");
      await page
        .getByRole("button", {
          name: de ? `${source} kopieren` : `Copy ${source}`,
        })
        .click();
      const dialog = page.getByRole("dialog");
      await dialog
        .locator("input")
        .nth(1)
        .fill(
          de
            ? "Entladung einer Drehmaschine, Halle 2"
            : "Unloading a lathe, hall 2",
        );
      await dialog
        .getByRole("button", {
          name: de ? "Angebot anlegen" : "Create quotation",
        })
        .click();
      await page.waitForURL(/calculations\/[0-9a-f-]{36}/);
      await open("/sales/calculations");
    },
    async play(r, { page, name, lang }, caption) {
      caption(
        "Kalkulieren geht, bevor der Kunde feststeht.",
        "You can calculate before the customer is known.",
      );
      r.pause(1500);
      await r.click(
        name(
          "link",
          "Entladung einer Drehmaschine, Halle 2",
          "Unloading a lathe, hall 2",
        ),
      );
      caption(
        "Pakete mit Material und Stunden. Rechts entsteht der Preis.",
        "Packages with material and hours. The price builds up on the right.",
      );
      await r.zoom(RECORD);
      await r.click(
        page.getByRole("button", { name: /Greifer|ripper/ }).first(),
        { after: 1500 },
      );
      const markup = page.locator("#calculation-markup");
      await r.scroll(markup, 400);
      caption(
        "Aufschlag ändern: Preis und Marge rechnen mit.",
        "Change the markup: price and margin follow.",
      );
      const price = page
        .getByRole("heading", { name: /Vom Einkauf|From cost/ })
        .locator("xpath=ancestor::*[.//input][1]");
      await r.zoom(price, 30);
      await r.fill(markup, "20", { delay: 220 });
      await r.click(name("button", "Speichern", "Save"), { after: 600 });
      const margin = page.getByText(/Marge|Margin/).last();
      await r.mark(margin, 1800);
      await r.zoom(RECORD);
      caption("Jetzt den Kunden wählen …", "Now choose the customer …");
      const customer = page.locator("#calculation-customer");
      await r.scroll(customer, 300);
      await r.click(customer, { after: 150 });
      await r.type(lang === "de" ? "Sevs" : "Lumt");
      await r.click(page.getByRole("option", { name: /Sevsella|Lumtarn/ }), {
        after: 700,
      });
      caption("… und das Angebot erzeugen.", "… and create the offer.");
      await r.click(name("button", "Angebot erzeugen", "Write the offer"), {
        after: 900,
      });
      await r.click(
        name("tab", "Angebot für den Kunden", "Offer for the customer"),
      );
      caption(
        "Der Kunde sieht Pakete, Texte und Preise. Die Kalkulation bleibt intern.",
        "The customer sees packages, texts and prices. The calculation stays internal.",
      );
      r.pause(2000);
      await r.click(name("button", "Angebot ausgeben", "Issue quotation"));
      caption(
        "Gültigkeit setzen und ausgeben: Das Angebot bekommt seine Nummer.",
        "Set the validity and issue it: the offer gets its number.",
      );
      await r.fill(page.locator("#quotation-valid-through"), inDays(40, lang), {
        delay: 60,
      });
      await r.press("Tab", 300);
      await r.click(
        page.getByRole("button", {
          name: /Mit dieser Gültigkeit|with this validity/i,
        }),
        {
          after: 1800,
        },
      );
      caption(
        "Der Kunde will etwas anderes? Neue Version, gleiche Nummer.",
        "The customer wants a change? New version, same number.",
      );
      await r.click(
        name("button", "Neue Version beginnen", "Start new version"),
        {
          after: 400,
        },
      );
      caption(
        "Version 1 gilt weiter, bis du Version 2 ausgibst.",
        "Version 1 stays valid until you issue version 2.",
      );
      await r.zoom(
        page
          .locator("main")
          .getByText(/Version 2/)
          .first(),
        240,
      );
      r.pause(2400);
      r.poster = 5000;
    },
  },

  files: {
    title: {
      de: "Auftragsakte und Kundenakte",
      en: "Order file and customer file",
    },
    async play(r, { page, name, lang }, caption) {
      caption(
        "Die Startseite zeigt, welcher Auftrag hängt.",
        "The start page shows which order is stuck.",
      );
      r.pause(1300);
      await r.click(
        page
          .getByRole("link", {
            name: /(Akte öffnen|Open order file).*SO-00000005/,
          })
          .first(),
      );
      caption(
        "In der Auftragsakte steht alles zu diesem Auftrag.",
        "The order file holds everything about this order.",
      );
      await r.zoom(RECORD);
      r.pause(700);
      const next = page
        .locator("main")
        .getByRole("heading", { name: /^(Blockiert|Blocked)$/ })
        .locator("xpath=../..");
      caption(
        "Warum er hängt und was als Nächstes zu tun ist.",
        "Why it is stuck and what to do next.",
      );
      await r.zoom(next, 130);
      await r.mark(next, 2200, 4);
      await r.zoom(RECORD);
      caption(
        "Die Chronik: wer hat wann was gemacht, mit Belegen.",
        "The timeline: who did what and when, with the documents.",
      );
      await r.move(page.getByRole("button", { name: /SO-00000005.*\.pdf/ }));
      caption(
        "Dasselbe gibt es für jeden Kunden. Such ihn einfach.",
        "The same exists for every customer. Just search.",
      );
      await r.zoom();
      await r.click(
        page
          .getByRole("button", { name: /Strg K|Ctrl K|Suchen|Search/ })
          .first(),
      );
      await r.zoom(SEARCH);
      await r.type(lang === "de" ? "Zarwenko" : "Torlith");
      await r.click(page.getByRole("option", { name: /K-10001/ }).first());
      await r.zoom(RECORD);
      await r.click(name("link", "Akte", "File"));
      caption(
        "Kundenakte: Angebote, Aufträge, Lieferungen, Rechnungen.",
        "Customer file: quotations, orders, deliveries, invoices.",
      );
      r.pause(1200);
      const figures = page.locator("nabs-figure-tiles").first();
      caption(
        "Oben stehen Umsatz und offene Posten.",
        "Revenue and open items are at the top.",
      );
      await r.mark(figures, 2200);
      r.poster = 4500;
    },
  },

  board: {
    title: {
      de: "Auftragsdurchlauf auf dem Board",
      en: "Follow orders on the board",
    },
    async play(r, { page, name }, caption) {
      caption("Wo steht welcher Auftrag?", "Where does each order stand?");
      r.pause(700);
      await r.click(name("link", "Auftragsdurchlauf", "Order flow"));
      caption(
        "Jede Spalte ist eine Phase, jede Karte ein Auftrag.",
        "Each column is a stage, each card an order.",
      );
      r.pause(1200);
      await r.zoom({ x: 270, y: 80, width: 1080, height: 608 });
      r.pause(1200);
      const card = page.getByRole("link", { name: /SO-00000004/ }).first();
      caption(
        "Die Karte nennt Teile, Termin und was klemmt.",
        "The card shows parts, date and what holds it up.",
      );
      await r.zoom(card, 110);
      await r.mark(card, 2200, 4);
      await r.zoom({ x: 270, y: 80, width: 1240, height: 698 });
      caption(
        "Ein Klick zeigt nur die gefährdeten Aufträge.",
        "One click shows only the orders at risk.",
      );
      await r.click(
        page.getByRole("button", { name: /gefährdet|at risk/ }).first(),
        { after: 600 },
      );
      await r.move(card);
      r.pause(1500);
      caption(
        "Als Liste steht der Grund daneben.",
        "The list gives the reason next to each.",
      );
      await r.click(name("button", "Liste", "List"), { after: 600 });
      await r.move(page.getByText(/PO-\d+/).first());
      r.pause(1500);
      caption(
        "Von dort öffnest du die Auftragsakte.",
        "Open the order file from there.",
      );
      await r.click(page.getByRole("link", { name: "SO-00000004" }).first(), {
        after: 600,
      });
      await r.zoom(RECORD);
      caption(
        "Niemand schiebt Karten: Die Phase folgt aus dem, was erledigt ist.",
        "Nobody moves cards: the stage follows from what has been done.",
      );
      r.pause(2600);
      r.poster = 5500;
    },
  },

  assistant: {
    title: {
      de: "Aus einer Anfrage wird ein Angebot",
      en: "From an inquiry to a quotation",
    },
    async play(r, { page, name, lang }, caption) {
      caption(
        "Eine Kundenanfrage ist als PDF gekommen.",
        "A customer sent an inquiry as a PDF.",
      );
      r.pause(900);
      await r.click(name("button", "Assistent fragen", "Ask the assistant"));
      const panel = page.locator(".assistant-sheet");
      caption(
        "Zieh die Datei in den Assistenten und sag, was du brauchst.",
        "Drop the file on the assistant and say what you need.",
      );
      await r.drop(panel, inquiry(lang));
      await r.zoom({ x: 1000, y: 424, width: 536, height: 440 });
      await r.type(
        lang === "de"
          ? "Mach daraus ein Angebot"
          : "Make a quotation from this",
      );
      await r.click(panel.locator("button[type=submit]").last());
      const apply = name("button", "Übernehmen", "Apply");
      await apply.waitFor();
      await r.settle(400);
      caption(
        "Er findet Kunde, Artikel und Mengen und nimmt deine Preise.",
        "It finds customer, articles and quantities and uses your prices.",
      );
      await r.zoom({ x: 1000, y: 60, width: 536, height: 440 });
      r.pause(3200);
      caption(
        "Prüfen. Noch ist kein Angebot angelegt.",
        "Check it. No quotation has been created yet.",
      );
      await r.scroll(apply, 640);
      await r.zoom({ x: 1000, y: 400, width: 536, height: 440 });
      r.pause(1500);
      caption(
        "Erst du übernimmst den Vorschlag.",
        "Only you apply the proposal.",
      );
      await r.click(apply, { after: 1400 });
      await r.click(name("link", "Angebot öffnen", "Open the quotation"));
      await r.zoom(RECORD);
      caption(
        "Der Angebotsentwurf ist fertig zum Weiterbearbeiten.",
        "The draft quotation is ready to work on.",
      );
      await r.move(
        page.getByRole("link", { name: /Sevsella|Lumtarn/ }).first(),
      );
      r.pause(1800);
      r.poster = 9000;
    },
  },

  article: {
    title: {
      de: "Artikel anlegen und taggen",
      en: "Create and tag an article",
    },
    async prepare({ open }) {
      await open("/products");
    },
    async play(r, { page, name, lang }, caption) {
      const de = lang === "de";
      caption(
        "Ein neuer Artikel in vier kurzen Schritten.",
        "A new article in four short steps.",
      );
      r.pause(700);
      await r.click(name("link", "Artikel anlegen", "Register article"));
      await r.zoom(RECORD);
      caption(
        "Name eintippen, die Artikelnummer wird vorgeschlagen.",
        "Type the name; an article number is suggested.",
      );
      await r.fill(
        page.locator("#name"),
        de ? "Servomotor 48 V, 750 W" : "Servo motor 48 V, 750 W",
      );
      await r.mark(page.locator("#sku"), 1500);
      const next = page.getByRole("button", { name: /^(Weiter|Next): / });
      caption("Verkaufspreis dazu.", "Add the sales price.");
      await r.click(next);
      await r.fill(
        page.locator("#new-article-sales-price"),
        de ? "249,00" : "249.00",
        { delay: 90 },
      );
      caption(
        "Die Klasse bringt ihre Merkmale mit.",
        "The class brings its attributes along.",
      );
      await r.click(next);
      await r.choose(
        page.locator("#article-new-class"),
        de ? "Motoren" : "Motors",
      );
      await r.fill(
        page.getByLabel(/Nennleistung|Rated power/).first(),
        de ? "0,75" : "0.75",
        { delay: 120 },
      );
      await r.fill(
        page.getByLabel(/Nennspannung|Rated voltage/).first(),
        "48",
        { delay: 120 },
      );
      caption(
        "Mit einem Tag findest du ihn später schnell wieder.",
        "A tag helps you find it again later.",
      );
      await r.click(name("button", "Tag hinzufügen", "Add tag"), {
        after: 200,
      });
      await r.type(de ? "Schn" : "Fast");
      await r.click(
        page.getByRole("option", { name: /Schnelldreher|Fast mover/ }),
      );
      await r.click(name("button", "Artikel anlegen", "Create article"), {
        after: 1800,
      });
      caption(
        "Fertig. Über den Tag kommst du später wieder hin.",
        "Done. The tag leads you back to it later.",
      );
      await r.click(
        page.getByRole("button", { name: /Suchen oder Ziel|Search or enter/ }),
      );
      await r.zoom(SEARCH);
      await r.type(de ? "#Schnelldreher" : "#Fast mover");
      r.pause(2800);
      r.poster = 6500;
    },
  },

  search: {
    title: {
      de: "Eine Suche für alles",
      en: "One search for everything",
    },
    async play(r, { page, lang }, caption) {
      const de = lang === "de";
      caption(
        "Ein Feld für Kunden, Aufträge und Artikel.",
        "One field for customers, orders and articles.",
      );
      r.pause(600);
      await r.click(
        page
          .locator("main")
          .getByRole("button", { name: /Suchen oder Ziel|Search or enter/ })
          .first(),
        { after: 500 },
      );
      const clear = async () => {
        await r.press("ControlOrMeta+A", 100);
      };
      await r.zoom(SEARCH);
      caption("Ein Name …", "A name …");
      await r.type(de ? "Zarwenko" : "Torlith");
      r.pause(1500);
      await clear();
      caption("… eine kurze Auftragsnummer …", "… a short order number …");
      await r.type("SO-4", { delay: 130 });
      r.pause(1700);
      await clear();
      caption("… ein Teil des Artikelnamens …", "… part of an article name …");
      await r.type(de ? "Zahnriemen" : "Filter cartridge");
      r.pause(1700);
      await clear();
      caption("… oder ein Tag.", "… or a tag.");
      await r.type(de ? "#Schnelldreher" : "#Fast mover");
      r.pause(1500);
      caption("Enter öffnet den Treffer.", "Enter opens the hit.");
      await r.press("ArrowDown", 900);
      await r.press("Enter", 500);
      await r.zoom(RECORD);
      r.pause(1800);
      r.poster = 5000;
    },
  },

  bom: {
    title: {
      de: "Die Stückliste am Artikel",
      en: "The bill of materials on the article",
    },
    async prepare({ page, open }) {
      await open("/products");
      await page
        .getByRole("button", { name: /suchen|search/i })
        .first()
        .click();
      await page.getByRole("dialog").locator("input").first().fill("MCH-1001");
      await page
        .getByRole("option", { name: /MCH-1001/ })
        .first()
        .waitFor();
      await page.keyboard.press("Enter");
      await page.waitForFunction(
        () => !document.querySelector("[role=dialog]"),
      );
      await page.waitForLoadState("networkidle");
    },
    async play(r, { page, name }, caption) {
      caption(
        "Baugruppen tragen ein Symbol. Es führt zur Stückliste.",
        "Assemblies carry an icon. It leads to the bill of materials.",
      );
      r.pause(900);
      await r.click(
        page
          .getByRole("link", {
            name: /(Stückliste öffnen|Open the bill of materials) · MCH-1001/,
          })
          .first(),
      );
      caption(
        "Alle Ebenen als Baum, mit Menge und Bestand.",
        "Every level as a tree, with quantity and stock.",
      );
      await r.zoom({ x: 325, y: 260, width: 1068, height: 600 });
      r.pause(1200);
      const pieces = page.locator("#article-bom-pieces");
      caption(
        "Drei Stück bauen? Die Mengen rechnen mit.",
        "Building three? The quantities follow.",
      );
      await r.fill(pieces, "3", { delay: 250 });
      await r.click(name("button", "Berechnen", "Calculate"), { after: 1200 });
      const part = page.getByRole("link", { name: /PRT-/ }).nth(1);
      await r.mark(
        part.locator("xpath=ancestor::*[@role='treeitem'][1]"),
        2000,
        2,
      );
      caption(
        "Ein Klick öffnet die Baugruppe darunter …",
        "One click opens the subassembly …",
      );
      await r.click(page.getByRole("link", { name: "BG-4002" }).first(), {
        after: 2400,
      });
      caption("… und wieder zurück nach oben.", "… and back up again.");
      await r.click(page.locator(".ways a").first(), { after: 2200 });
      r.poster = 4500;
    },
  },

  planning: {
    title: {
      de: "Auslastung durchspielen",
      en: "Try out the workload",
    },
    async prepare({ open }) {
      await open("/manufacturing/workload");
    },
    async play(r, { page, name }, caption) {
      const main = page.locator("main");
      caption(
        "Passt der nächste Auftrag noch in die Werkstatt?",
        "Does the next order still fit into the workshop?",
      );
      r.pause(1500);
      await r.zoom(RECORD);
      caption(
        "Jede Zeile eine Maschinengruppe, jede Spalte eine Woche. Rot ist zu voll.",
        "One row per machine group, one column per week. Red is too full.",
      );
      await r.move(main.getByText(/^\s*160\s*%/).first());
      r.pause(1800);
      caption(
        "Und gleich ein Vorschlag, was helfen würde.",
        "And a suggestion for what would help.",
      );
      const help = main
        .getByRole("heading", { name: /Was helfen würde|What would help/ })
        .locator("xpath=../..");
      await r.mark(help, 2000, 2);
      caption(
        "„Durchspielen“ zeigt die Aufträge als Karten. Gespeichert wird noch nichts.",
        "“Try out” shows the orders as cards. Nothing is saved yet.",
      );
      await r.click(
        main.getByRole("link", { name: /Durchspielen|Try out/ }).first(),
        {
          after: 1500,
        },
      );
      const card = (number) =>
        main.locator("button.card:not(.goes-on)", { hasText: number }).first();
      const late = main.locator("button.card.late").first();
      await r.mark(late, 1500, 4);
      caption(
        "Zieh einen Auftrag in eine andere Woche …",
        "Drag an order into another week …",
      );
      const box = await card("SO-00000021").boundingBox();
      await r.drag(card("SO-00000021"), card("SQ-00000032"), {
        x: box.width / 2,
      });
      const way = main.getByRole("button", { name: /^(Möglichkeit|Way) A/ });
      caption(
        "… und sieh sofort, was es heißt: Jetzt wären zwei zu spät.",
        "… and see at once what it means: now two would be late.",
      );
      await r.mark(way, 2000, 4);
      caption(
        "Also lieber der Vorschlag: samstags arbeiten.",
        "Then rather the suggestion: work on Saturdays.",
      );
      await r.click(
        main
          .getByRole("link", { name: /^\s*(Auslastung|Workload)\s*$/ })
          .first(),
        { after: 1000 },
      );
      await r.click(
        main.getByRole("link", { name: /Durchspielen|Try out/ }).nth(1),
        { after: 1400 },
      );
      caption("Kein Auftrag mehr zu spät.", "No order is late any more.");
      await r.mark(way, 2200, 4);
      caption(
        "Übernehmen entscheidest du.",
        "Taking it over is your decision.",
      );
      await r.move(name("button", "Übernehmen", "Take over"));
      r.pause(2200);
      r.poster = 6000;
    },
  },

  time: {
    title: {
      de: "Arbeitszeit ohne Zettel",
      en: "Working time without paper",
    },
    async play(r, { page, name }, caption) {
      const clock = page
        .getByRole("button", {
          name: /Woran arbeitest du|What are you working on/,
        })
        .first();
      caption("Woran arbeitest du gerade?", "What are you working on?");
      r.pause(700);
      await r.click(clock);
      await r.zoom({ x: 890, y: 0, width: 646, height: 430 });
      caption(
        "Ein Klick auf den Auftrag, und die Uhr läuft.",
        "One click on the order and the clock runs.",
      );
      r.pause(900);
      await r.click(page.getByRole("button", { name: /SO-00000006/ }).first(), {
        after: 1400,
      });
      caption(
        "Fängst du etwas anderes an, endet das Alte von selbst.",
        "Start something else and the old one ends by itself.",
      );
      await r.click(page.getByRole("button", { name: /SO-6\s/ }).first());
      await r.click(page.getByRole("button", { name: /SO-00000003/ }).first(), {
        after: 1400,
      });
      await r.zoom();
      await r.click(name("link", "Arbeitszeit", "Working time"));
      await r.zoom(RECORD);
      caption(
        "Vergessen? Zieh den Auftrag auf den Tag.",
        "Forgot something? Drag the order onto the day.",
      );
      const days = page.locator(
        "main section .day, main section [cdkdroplist]",
      );
      await r.drag(
        page
          .locator("aside.cards")
          .getByText(/^\s*SO-7/)
          .first(),
        days.nth(5),
      );
      const dialog = page.getByRole("dialog");
      if (await dialog.count()) {
        caption("Dauer eintragen, fertig.", "Enter the time, done.");
        r.pause(1200);
        await r.click(
          dialog.getByRole("button", { name: /^\s*4\s*h\s*$/ }).first(),
          { after: 900 },
        );
      }
      r.pause(1200);
      caption(
        "Die Stunden stehen danach in der Auftragsakte bei den Kosten.",
        "The hours then show in the order file, next to the costs.",
      );
      r.pause(2400);
      r.poster = 4000;
    },
  },

  bank: {
    title: {
      de: "Zahlungen aus dem Kontoauszug",
      en: "Payments from the bank statement",
    },
    async prepare(stage) {
      const { page, open, lang } = stage;
      await open("/finance/open-items");
      const rows = await page
        .locator("main tbody tr")
        .evaluateAll((list) =>
          list.map((row) =>
            [...row.cells].map((cell) => cell.innerText.trim()),
          ),
        );
      const open_ = new Map(
        rows.map(([from, number, , , amount]) => [
          number.match(/INV-\d+/)?.[0],
          {
            from,
            amount: amount
              .replace(/[^\d.,]/g, "")
              .replace(/[.,](?=\d{3})/g, "")
              .replace(",", "."),
          },
        ]),
      );
      const de = lang === "de";
      const pay = (number, text) => ({ ...open_.get(number), text });
      stage.file = statement(lang, [
        pay(
          "INV-00000003",
          de ? "Rechnung INV-00000003" : "Invoice INV-00000003",
        ),
        pay("INV-00000004", "INV-00000004"),
        pay(
          "INV-00000006",
          de ? "Ihre Rechnung INV-00000006" : "Your invoice INV-00000006",
        ),
        pay("INV-00000005", de ? "Vielen Dank" : "Thank you"),
      ]);
      await open("/finance/bank-statement");
    },
    async play(r, { page, file }, caption) {
      const main = page.locator("main");
      caption(
        "Zahlungen abtippen? Lade die Datei deiner Bank.",
        "Typing in payments? Open the file from your bank.",
      );
      r.pause(1300);
      await r.zoom(RECORD);
      await r.move(
        main.getByRole("button", {
          name: /Kontoauszug öffnen|Open bank statement/,
        }),
      );
      r.clicks.push(r.now);
      await main.locator("input[type=file]").first().setInputFiles(file);
      await r.settle(1200);
      caption(
        "Jede Zahlung findet ihre Rechnung. Eindeutige sind schon ausgewählt.",
        "Every payment finds its invoice. Clear ones are already selected.",
      );
      r.pause(3000);
      caption(
        "Nennt jemand keine Nummer, kommt ein Vorschlag nach Betrag und Kunde.",
        "If someone names no number, you get a proposal by amount and customer.",
      );
      const open = main.getByText(/Vielen Dank|Thank you/).first();
      await r.scroll(open, 420);
      await r.move(open);
      r.pause(2400);
      caption("Prüfen …", "Check …");
      await r.click(
        main.getByRole("button", { name: /^(Weiter mit|Next with)/ }),
        {
          after: 1500,
        },
      );
      caption(
        "… und alle mit einem Klick buchen.",
        "… and record them all with one click.",
      );
      await r.click(
        main.getByRole("button", {
          name: /(Zahlungen buchen|^Record \d+ payments)/,
        }),
        { after: 2200 },
      );
      caption(
        "Gebucht wird nur, was du bestätigst.",
        "Only what you confirm is recorded.",
      );
      r.pause(2600);
      r.poster = 7000;
    },
  },

  service: {
    title: {
      de: "Servicefall und Produktakte",
      en: "Service case and product file",
    },
    async prepare({ open }) {
      await open("/service-cases");
    },
    async play(r, { page, name, lang }, caption) {
      const de = lang === "de";
      caption(
        "Beim Kunden steht eine Maschine. Hier stehen alle offenen Fälle.",
        "A customer's machine is down. All open cases are listed here.",
      );
      r.pause(1500);
      await r.click(page.getByRole("link", { name: "SF-00000003" }));
      await r.zoom(RECORD);
      caption(
        "Die Produktakte kennt die Maschine: Lebenslauf, verbaute Teile, Gewährleistung.",
        "The product file knows the machine: history, installed parts, warranty.",
      );
      await r.move(
        page.getByRole("heading", { name: /Jetzt verbaut|Installed now/ }),
      );
      r.pause(2600);
      caption("Arbeit erfassen …", "Record the work …");
      await r.click(
        page
          .getByRole("button", {
            name: /Arbeit erfassen und abschließen|Record work and close/,
          })
          .first(),
      );
      const dialog = page.getByRole("dialog");
      await r.zoom(dialog, 40);
      await r.choose(
        page.locator("#unit-service-kind"),
        de ? "Teil getauscht" : "Part replaced",
      );
      await r.fill(
        page.locator("#unit-service-text"),
        de
          ? "Antriebsmodul getauscht, Band läuft"
          : "Worn part replaced, belt runs",
        { delay: 45 },
      );
      caption(
        "… und sagen, welches Teil raus und welches rein kam.",
        "… and say which part came out and which went in.",
      );
      const removed = page.locator("#unit-service-remove");
      await r.move(removed);
      r.clicks.push(r.now);
      await removed.selectOption({ index: 1 });
      await r.settle(600);
      await r.fill(page.locator("#unit-service-serial"), "DC-2027-0107", {
        delay: 60,
      });
      await r.click(
        dialog.getByRole("button", { name: /^\s*(Erfassen|Record)\s*$/ }),
        { after: 1600 },
      );
      await r.zoom(RECORD);
      caption(
        "Der Fall ist erledigt. Die Akte weiß, was jetzt verbaut ist.",
        "The case is done. The file knows what is installed now.",
      );
      r.pause(3000);
      r.poster = 5000;
    },
  },

  reorder: {
    title: {
      de: "Nachbestellen mit zwei Klicks",
      en: "Reorder with two clicks",
    },
    async prepare({ open }) {
      await open("/purchasing/reorder");
    },
    async play(r, { page, name }, caption) {
      const main = page.locator("main");
      caption("Was wird knapp?", "What is running low?");
      r.pause(1000);
      await r.zoom(RECORD);
      caption(
        "Alles unter Mindestbestand, und was noch unterwegs ist, zählt mit.",
        "Everything below minimum stock; what is on its way counts too.",
      );
      await r.move(main.getByRole("link", { name: /PRT-3906/ }).first());
      r.pause(1800);
      const orders = main.getByRole("heading", {
        name: /Vorgeschlagene Bestellungen|Proposed/,
      });
      caption(
        "Je Lieferant ein Vorschlag, schon in Kartons gerechnet.",
        "One proposal per supplier, already counted in boxes.",
      );
      await r.scroll(orders, 130);
      r.pause(2400);
      const create = main.getByRole("button", {
        name: /^\s*(Bestellentwürfe anlegen|Create .*drafts)\s*$/,
      });
      caption("Entwürfe anlegen …", "Create the drafts …");
      await r.click(create, { after: 1800 });
      caption("… prüfen und auslösen.", "… check and issue them.");
      await r.click(
        main.getByRole("button", { name: /^\s*(Auslösen|Issue)\s*$/ }).first(),
        { after: 900 },
      );
      const sure = page.getByRole("dialog").getByRole("button", {
        name: /auslösen|issue/i,
      });
      if (await sure.count()) await r.click(sure.last(), { after: 1400 });
      caption(
        "Jede Bestellung bekommt Nummer und PDF. Jetzt fehlt nur die Ware.",
        "Each order gets its number and PDF. Now only the goods are missing.",
      );
      const number = main.getByText(/^\s*PO-\d{8}/).first();
      await r.mark(number, 2600);
      r.poster = 7000;
    },
  },

  invoice: {
    title: {
      de: "Vom Auftrag zur Rechnung",
      en: "From order to invoice",
    },
    async prepare({ page, open }) {
      await open("/order-flow");
      await page
        .getByRole("link", { name: /SO-00000018/ })
        .first()
        .click();
      await page.waitForLoadState("networkidle");
    },
    async play(r, { page, name }, caption) {
      const main = page.locator("main");
      caption("Alle Teile sind da.", "All parts are in.");
      await r.zoom(RECORD);
      r.pause(1300);
      await r.click(name("link", "Auftrag", "Order"), { after: 900 });
      caption("Ausliefern …", "Ship the goods …");
      await r.click(
        main
          .getByRole("button", { name: /^\s*(Ausliefern|Ship|Deliver)…?/ })
          .first(),
        { after: 1100 },
      );
      await r.click(
        main.getByRole("button", {
          name: /(Jetzt ausliefern|(Ship|Deliver).* now)/,
        }),
        { after: 1800 },
      );
      caption(
        "… der Lieferschein entsteht, der Bestand geht raus.",
        "… the delivery note is made and the stock goes out.",
      );
      r.pause(1800);
      const done = main.getByRole("button", {
        name: /Als erledigt markieren|Mark done/,
      });
      caption("Die Anfahrt ist auch erledigt.", "The travel is done as well.");
      await r.scroll(done.first(), 420);
      await r.click(done.first(), { after: 1200 });
      const sure = page.getByRole("dialog").getByRole("button");
      if (await sure.count()) await r.click(sure.last(), { after: 900 });
      caption(
        "Rechnung erstellen: Positionen, Preise und Steuer stehen schon drin.",
        "Create the invoice: lines, prices and tax are already there.",
      );
      await r.click(
        main
          .getByRole("button", {
            name: /^\s*(Rechnung erstellen|Create invoice)/,
          })
          .first(),
        { after: 1200 },
      );
      const issue = main.getByRole("button", {
        name: /Rechnung ausstellen|Issue invoice/,
      });
      r.pause(1200);
      await r.click(issue, { after: 2000 });
      caption(
        "Fertig: als PDF, als E-Rechnung oder direkt per Mail an den Kunden.",
        "Done: as a PDF, as an e-invoice or by mail straight to the customer.",
      );
      await r.move(
        main
          .getByRole("button", { name: /E-Rechnung herunterladen|e-invoice/i })
          .first(),
      );
      r.pause(3000);
      r.poster = 8000;
    },
  },
};

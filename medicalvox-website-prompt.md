# Build the official MedicalVox website

You are the design lead and senior front-end engineer for this project. Build a complete, production-ready, bilingual (German and English) website that introduces MedicalVox, shows what it does and what sets it apart, makes European hospitals want a demo, and leads existing customers to the MedicalVox portal. Be ambitious with the set pieces in section 7 and strict with the rules in section 4.

**Product facts in this file are as of 27 December 2026.** They were checked against the code, the tests and the internal review of the product.

## 1. Goal and readers

**Goal:** a hospital decision-maker understands the product in ten seconds, trusts it within three minutes and books a demo.

| Reader | What they need to leave with |
|---|---|
| Clinicians, chief physicians | "I talk to my patient, I check the draft, I sign it." |
| Hospital IT, HIS/ERP owners | "It connects to the system we already run, and I can see how." |
| Data protection officer, security | "Patient data stays on infrastructure we control, and they tell me exactly what is still open." |
| Hospital management | "Consistent records and a full audit trail, without replacing our hospital system. And nobody can switch us off." |
| Hospital IT providers, HIS/ERP vendors | "I can run this for my hospitals, beside what I host today." |
| Existing customers | "The portal is one click away." |

First market is Germany, then the rest of the EU.

| Action | Where | Rank |
|---|---|---|
| **Book a demo** / **Demo vereinbaren** | Header, hero, end of every page | The one primary button |
| Contact / Kontakt | Footer, demo page | Text link |
| Portal | Header, footer | Text link, never a second button. See section 5 |

## 2. Files you have

- `brand/medicalvox-logo.png` (594 × 110 px): the official logo. An SVG, if the owner has one, is better. Never redraw, recolour, crop or stretch it. Show the PNG at 297 px wide or less so it stays sharp on 2x screens.
- `reference/medicalvox-design-reference.html`: a working hero, the colour theme and the core components. **If it exists, this is the approved look.** Open it in a browser, use it in both languages and at 390 px and 1440 px, and read its code before you design anything. Its content may be older than this file: **take the look from the reference and every fact and sentence from here.**

**The logo is there. On 27 December 2026 the reference was not in the repository.**

- **No reference:** design from sections 5 to 7, which describe the hero in words, and tell the owner that you did.

When you port the hero, keep its look and behaviour and improve the engineering. The reference builds its content in JavaScript; the site must ship it as real HTML and only enhance it with script.

**To look up a fact**, two repositories may lie beside this one. Read them, never change them, and never copy an address, route, setting, password or internal document name from them onto the site: `../MedicalVox_Backend` (`README.md`, `MedicalVox-Connector.md`, `medicalvox-site/docs/licence.md`) and `../MedicalVox_AI_Engine` (`MASTER.md`, `review/claims-to-correct.md`). They are technical documents, not approved copy: a fact that is there but not in section 4 goes to `docs/OWNER-INPUTS.md`.

## 3. How to work

1. **Plan.** Read this file and the reference. Copy this file to `docs/SPEC.md`. Write `docs/PLAN.md` with the page list, component list, content model and open owner questions. Don't wait for approval; continue to step 2.
2. **Foundation and hero.** Set up the project, tokens, header, footer, claims system (section 4), checks (section 10) and the finished hero in both languages. **Stop here.** Show screenshots at 390, 768, 1440 and 1920 px in both languages and wait for approval.
3. **Home page.** The remaining sections and set pieces.
4. **Other pages**, the demo and contact forms, and the way to the portal.
5. **Hardening.** Accessibility, performance, SEO, security headers, deployment.
6. **Review.** Start a subagent with a fresh context and have it compare the running site with `docs/SPEC.md`: every requirement built, every rule kept. It reports gaps that matter and skips style opinions. Fix the gaps and report what remains.

After each step, run the checks, show their output and commit. Ask before you push. Look at your own screenshots before you call something finished. Fix what is weak, then continue.

Create a `CLAUDE.md` of under 60 lines holding only the commands, the claims rule, and pointers to `docs/SPEC.md` and the tokens file. Once `npm run check` exists, enforce it in `.claude/settings.json`:

```json
{ "hooks": { "Stop": [ { "hooks": [ { "type": "command", "command": "npm run -s check 1>&2 || exit 2" } ] } ] } }
```

If a fact is missing, never invent it. Write `[OWNER: what is needed]`, add it to `docs/OWNER-INPUTS.md` and carry on. Section 11 lists the ones already known.

## 4. What the site may say

These rules have no exceptions. MedicalVox is not certified yet, no hospital uses it yet, and under the EU Medical Device Regulation a product's promotional material helps define its intended purpose. A careless sentence on this website can change the product's legal status.

### Product facts you may use

**State** decides how a fact is written:

- **Built**: present tense. `approved` once the regulatory lead has signed the copy.
- **Part built**: the server side works, the app screen for it does not exist yet. `needs-signoff` until the owner confirms that it ships.
- **Planned**: on the Partners and Portal pages. Always labelled "In development".

**The consultation**

| Fact | State |
|---|---|
| MedicalVox turns a spoken doctor–patient consultation into a structured draft note. A doctor reviews, corrects and signs it | Built |
| A tablet records on the ward. The words appear while people talk | Built |
| The note has six sections: history, examination, tests, diagnosis, treatment, summary (German: Anamnese, Untersuchung, Befunde, Diagnose, Therapie, Epikrise). The diagnosis section records what the doctor said. MedicalVox does not propose one | Built |
| Each statement links to the spoken lines it rests on, and the recording plays from that moment | Built |
| AI may word a section in clinical language. Words that nobody said are highlighted until a doctor accepts or changes the section | Built |
| It works out who is speaking and leaves small talk out of the note. The doctor can correct a speaker | Built |
| Before signing, the doctor sees what to check: gaps, a medicine name that may have been misheard, a treatment that was said and is missing in the note | Built |
| Before the visit, a nurse can record a structured assessment with vital signs. The doctor sees it, and the signed record carries the vital signs | Part built |
| Earlier visits can be summarised before the consultation | Built |
| From the signed note the doctor creates letters, such as a referral or a letter to the GP, and signs them too | Built |
| A photo or a PDF can be added, and goes to the hospital's system with the signature | Part built |

**Documents.** One of the main features (owner, 27 December 2026). It has its own section on the home page.

| Fact | State |
|---|---|
| From the signed note the doctor drafts a referral, a letter to the GP, a sick certificate, patient information, a request for tests, a discharge summary and, in German only, the Arztbrief | Built |
| What a conversation cannot supply, such as addressee or dates, is entered by the doctor. Each document is signed by a doctor, versioned, and goes to the hospital's system | Built |
| The sick certificate is not Germany's electronic sick note (eAU). Say so beside it | Built |
| The hospital's own design (its letter paper as PDF, or logo, address, footer and one colour), our documents adapted and documents of its own. Tested with two invented hospitals, not yet with a real one's letter paper. One design per hospital | Built |
| A page in the browser, at the hospital, where IT prepares these documents. The AI drafts one from a description or an old letter and tries it with invented patients. Nothing is used before a doctor, never the person who prepared it, has approved it. Tested with invented data and a played AI, not yet with a real hospital | Built |

**Languages.** Be exact here, because this is easy to overstate:

| Spoken | Record | State |
|---|---|---|
| German | German | Built |
| English | English | Built |
| Arabic, Urdu | **English only.** Each line is translated and checked for changed numbers and lost negations; a line that fails is marked for the doctor. The original words are kept | Built |

**There is no German record from Arabic or Urdu.** Never say or show one. The engine also translates Hindi, but the site does not mention it (owner, 27 December 2026).

**In the hospital**

| Fact | State |
|---|---|
| Visits come from the hospital's own system. The doctor picks the patient from today's list and does not type the patient's data again | Built |
| After the signature, the note goes to the hospital's system by itself, as PDF and, where the system takes it, as FHIR | Built |
| Three ways to connect: an HTTP interface (REST), FHIR with the German ISiK profiles, and HL7 v2. Or the hospital's provider builds its own connector with our guide | Built. Tested only with hospital systems that we built ourselves |
| The hospital's system can open MedicalVox at the right patient (REST only) | Part built |
| Staff sign in with their hospital account (OpenID Connect) | Part built |
| Each hospital has its own database, sign-in, keys and storage. Nothing is shared with another hospital | Built |
| MedicalVox works alongside the hospital's existing system. It does not replace a hospital information system, billing or pharmacy software | Built |

**When something fails**

| Fact | State |
|---|---|
| The connection drops: the tablet keeps recording and hands the recording over afterwards | Built |
| The AI server is away: the consultation is still recorded, and the note is written once the server is back | Built |
| The hospital's system is down: people work on with the last list, and signed notes wait and arrive later, once | Built |

**Control**

| Fact | State |
|---|---|
| Only a doctor can approve a note. Nothing reaches the hospital's system unsigned | Built |
| A signed note is never overwritten. A correction is a new version | Built |
| A doctor sees only the notes of their own visits and of visits they joined. A colleague joins with a reason | Built |
| Approvals, corrections and deletions are in an audit log with person, time and reason | Built |
| A doctor or the hospital's IT can delete after signing in again. The copy in the hospital's system is withdrawn | Part built |
| No outside AI provider is used. The AI runs on a server that the hospital or its operator controls | Built |
| Speech and text are processed on that AI server. It is set up not to store them | `needs-signoff` until verified on the server |
| Connections are encrypted. Recordings lie encrypted in the hospital's own storage | Built |

**The licence** (Integration and Partners pages only; `needs-signoff`, because contracts decide it)

| Fact | State |
|---|---|
| Each hospital has one licence: a signed file that the installation checks by itself, without asking us | Built |
| There is no remote off switch | Built |
| When a contract ends, a consultation that has started is finished, and records can always be read, corrected, signed, exported and deleted. Only new consultations stop, after a transition period | Built |

### Approved phrases

"Designed for EU data protection." "Runs on hospital-controlled infrastructure." "Every statement traceable to its source."

### Figures

**No performance figure about MedicalVox may be published at the moment.** Earlier drafts of this site named five: 40 to 52 seconds to the draft, 2.5 to 3.6 seconds delay, 0 lost negations, 100% / 97% correct speaker, 0 of 20 noise clips. They were measured on an older set-up with other AI models. **They are withdrawn.** Do not use them, not even "about" or in a mock-up.

Build the place for them all the same: `claims.ts` takes a figure only with `value`, `what`, `conditions`, `sampleSize`, `measuredOn` and `release`, and its note sits directly beside it, never in a footnote or tooltip: *"Measured on our own test consultations (recorded, role-played and synthetic), [dates]. Not a clinical trial."* / *„Gemessen an eigenen Testgesprächen (aufgezeichnet, nachgestellt und synthetisch), [Zeitraum]. Keine klinische Studie."* As long as no figure is approved, the pages must look finished without one: no empty boxes, no "coming soon".

One outside statistic is allowed: employed doctors in Germany report about three hours a day of administrative work (Marburger Bund, MB-Monitor 2024, 9,649 respondents). Link the source: `https://www.marburger-bund.de/sites/default/files/files/2025-02/MB-Monitor%202024_Zusammenfassung_Ergebnisse_0.pdf`. Never suggest that MedicalVox removes these hours.

### Never on the public site

- Any claim of certification, conformity or validation: GDPR, MDR, AI Act, CE, ISO, ISiK, "clinically validated". No compliance badges.
- Any promise of time saved, money saved, fewer errors or better outcomes.
- "It invents nothing", "what was not said is not written", "never wrong". AI wording can be wrong. Say what is true: every statement shows its source, added words are highlighted, a doctor checks.
- "Works offline". Say that the tablet keeps recording if the connection drops.
- "Audio never leaves the tablet" or "stays on the ward". Speech goes to the AI server in the hospital's or operator's data centre.
- "Connects to any hospital system", or the name of a hospital system or its maker. Say which three interfaces exist, and that they were tested with systems we built ourselves.
- These features, until the regulatory lead signs them off: medical question advisor, medicine or allergy checks, suggested orders, diagnosis coding, emergency checks, patient prioritisation. The mark on a possibly misheard medicine name is a spelling check of the transcript; never present it as a medicine check.
- PIN sign-in, and a web editor. The first was removed, the second is not finished.
- Customers, hospitals, pilots, partners, testimonials, reviews, press logos or awards, unless the owner supplies them with written permission.
- Competitor names or comparisons, AI model names, hardware brand names, prices, licence sizes, fundraising.
- Stock photos of doctors, or AI-generated people.

### Enforce it in code

- Keep every factual claim and figure in one typed file, `src/content/claims.ts`, with `id`, `en`, `de`, `source`, `state: 'built' | 'part-built' | 'planned'` and `status: 'approved' | 'needs-signoff'`. Start every claim as `needs-signoff`; only the owner sets `approved`, after the regulatory lead has signed. Pages reference claims by id. Production builds leave out anything marked `needs-signoff`, and fail if that empties a section. Staging shows them with a visible mark.
- `scripts/check-claims.mjs` reads the text of the **built** HTML, including meta tags, alt text and JSON-LD, and fails on any match of these patterns (case-insensitive):

```json
["(GDPR|DSGVO|MDR|AI[ -]Act|KI-Verordnung|EU|ISiK)[ -]?(compliant|compliance|konform\\w*|certif\\w*|zertifi\\w*|bestätigt)",
 "\\bCE[ -]?(mark\\w*|certif\\w*|zertifi\\w*|kennzeich\\w*|gekennzeich\\w*)",
 "\\bcertif(ied|ication)\\b", "zertifizier\\w*",
 "clinically (validated|proven)", "klinisch (validiert|geprüft|erprobt)",
 "decision support", "Entscheidungsunterstützung",
 "works? offline", "offline[ -]?fähig", "funktioniert offline",
 "error[ -]?free", "fehlerfrei", "invents? nothing", "erfindet nichts",
 "trusted by", "vertrauen (uns|auf MedicalVox)",
 "sav(e|es|ing) .{0,20}(minutes|hours|time)", "spart .{0,20}(Minuten|Stunden|Zeit)",
 "audio (never leaves|stays)", "Audio (bleibt|verlässt)",
 "\\b(any|every) (HIS|ERP|EHR|hospital (information )?system)\\b", "\\bjede[ms]? (KIS|ERP|Krankenhausinformationssystem)",
 "\\bPIN\\b", "40 (to|bis) 52", "2[.,]5 (to|bis) 3[.,]6",
 "\\b(Heidi|Nabla|Tandem Health|Abridge|Corti|Suki|Dragon Copilot|DeepScribe)\\b",
 "\\b(Qwen\\w*|Gemma|MedGemma|Whisper|Mistral|Ministral|NVIDIA|ASUS|GX10|Tailscale)\\b"]
```

- The status table on the patient data page has to use some of these words to say what is **not** done yet. Wrap those cells in `data-claim-exempt="reason"`. The script skips them and prints each one, so a person can review the list.
- A second check compares languages: no page may show a German record beside Arabic or Urdu speech.

## 5. Pages

Every page exists in both languages with translated URLs. Write from the reader's side, in plain words and sentence case. German uses formal "Sie", paired forms ("Ärztinnen und Ärzte", no asterisks) and German number format (38,2 °C).

| Page | English | German | Job |
|---|---|---|---|
| Home | `/en/` | `/de/` | See below |
| Product | `/en/product` | `/de/produkt` | All features, in the order of a visit. See below |
| Integration | `/en/integration` | `/de/integration` | For hospital IT: how it connects to what they run. See below |
| Patient data | `/en/patient-data` | `/de/patientendaten` | For data protection officers. See below |
| How we test | `/en/testing` | `/de/pruefung` | What we test, how, and what has not been tested yet. Figures appear here once approved |
| Partners | `/en/partners` | `/de/partner` | For hospital IT providers and HIS/ERP vendors. See below |
| Book a demo | `/en/demo` | `/de/demo` | The demo form and what happens after sending it. See below |
| Contact | `/en/contact` | `/de/kontakt` | Everything that is not a demo. See below |
| Portal | `/en/portal` | `/de/portal` | The way in for customers. See below |
| About | `/en/about` | `/de/ueber-uns` | Who builds it and why. Team from `[OWNER]` |
| Legal notice | `/en/legal-notice` | `/de/impressum` | Section 9 |
| Privacy notice | `/en/privacy` | `/de/datenschutz` | Section 9 |
| Accessibility | `/en/accessibility` | `/de/barrierefreiheit` | Section 9 |

Also build a 404 page in both languages that links to the four main pages.

**Header:** logo, Product, Integration, Patient data, Partners; then, set apart on the right, Portal as a text link, the DE/EN switch and the button Book a demo. The switch goes to the same page in the other language. On small screens, put the links and Portal in a menu button and keep the language switch and Book a demo visible. **Footer:** light background with all pages, contact, portal and legal links. No newsletter, no empty social icons.

### Home page, in order

| # | Section | English headline and message | German |
|---|---|---|---|
| 1 | **Hero** | "Talk to your patient. Sign a note you can trace back." MedicalVox drafts the note from the conversation. You check it and sign it, and it goes to your hospital's system. | „Sprechen Sie mit Ihren Patienten. Unterschreiben Sie, was sich belegen lässt." MedicalVox entwirft die Dokumentation aus dem Gespräch. Sie prüfen und unterschreiben, danach geht sie in Ihr Krankenhaussystem. |
| 2 | **The problem** | "Employed doctors in Germany report about three hours of administrative work a day." Then: MedicalVox drafts the note from the conversation that takes place anyway. | „Angestellte Ärztinnen und Ärzte in Deutschland berichten von rund drei Stunden Verwaltungsarbeit am Tag." |
| 3 | **The note takes shape** | "The note takes shape while you talk." It works out who is speaking, leaves small talk out and files each statement in one of six sections. A section nobody spoke about stays empty, and you see that. | „Die Dokumentation entsteht, während Sie sprechen." |
| 4 | **Who decides** | "The AI drafts. The doctor decides." Words the AI added are highlighted until you accept them. Only a doctor can sign. | „Die KI entwirft. Ärztinnen und Ärzte entscheiden." |
| 4a | **Documents** | "The signed note becomes the letter, the certificate, the handout." Choose a document and see which lines of the note go into it and what the doctor enters. | „Aus dem Unterschriebenen werden Brief, Bescheinigung und Patienteninformation." |
| 5 | **Why MedicalVox** | "Six reasons hospitals can check for themselves." See the list below. | „Sechs Gründe, die Sie selbst prüfen können." |
| 6 | **Into your hospital system** | "Signed here. Filed in your system." Today's visits come in, signed notes go out, through REST, FHIR (ISiK) or HL7 v2. If your system is down, notes wait and arrive later. | „Hier unterschrieben. In Ihrem System abgelegt." |
| 7 | **Where it runs** | "It runs on infrastructure your hospital controls." No outside AI provider. Each hospital has its own database, keys and storage. | „Es läuft auf Infrastruktur unter der Kontrolle Ihres Krankenhauses." |
| 8 | **Languages** | "One small word changes everything." English and German are written as spoken. Arabic and Urdu become an English record, and every line is checked for lost negations. | „Ein kleines Wort ändert alles." Deutsch und Englisch werden dokumentiert, wie gesprochen. Aus Arabisch und Urdu entsteht eine **englische** Dokumentation; jede Zeile wird auf verlorene Verneinungen geprüft. |
| 9 | **What we tested, what is open** | "We say what is not finished." Three things we test, three things still open, linking to How we test and the status table. Approved figures join here later. | „Wir sagen, was noch nicht fertig ist." |
| 10 | **Questions hospitals ask** | Eight real questions with short, direct answers: Where is the recording stored? Who can read a note? What happens if the AI is wrong? Does it replace our hospital system? Which systems can it connect to? What if the network, the AI server or our system fails? What happens to our records when the contract ends? What is not finished yet? | Same questions |
| 11 | **Close** | "See it with a consultation of your own specialty." Book a demo. | „Sehen Sie es an einem Gespräch aus Ihrem Fachgebiet." |

**The six reasons** (the USPs). Set them as tiles of different widths that always fill their rows, each with a small piece of interface that proves the reason and that the visitor can use without script (owner's decision, 27 December 2026; it replaces the earlier ledger). Not six equal cards with icons. Each links to the page with the detail. Never compare with others. Reasons 5 and 6 appear only once their claims are approved, so take the number in the headline from the content.

| # | Reason | German | Proof beside it |
|---|---|---|---|
| 1 | Every statement shows its source | Jede Aussage zeigt ihre Quelle | A line in the note with the spoken words and the time |
| 2 | A doctor signs, always | Unterschrieben wird immer ärztlich | The highlighted AI words and the review list before signing |
| 3 | Your data centre, your data | Ihr Rechenzentrum, Ihre Daten | A small plan: tablet, MedicalVox, AI server, hospital system, one border around all |
| 4 | It speaks your system's language | Es spricht die Sprache Ihres Systems | Choose REST, FHIR (ISiK) or HL7 v2 and see what arrives, with what goes in and out |
| 5 | A failure does not cost a consultation | Ein Ausfall kostet kein Gespräch | Choose what fails: connection, AI server, hospital system. The broken link and what happens then |
| 6 | No remote off switch | Kein Ausschalter von außen | "The licence is a file in your hospital. Records stay readable after the contract ends." Two bars pass the end of the contract: records go on, new consultations end |

### Product page

The whole visit in order, as one continuous thread. At each step show what the AI does, who decides, and the real screen: **1.** patient from today's list, **2.** nurse assessment, **3.** consent and conversation, **4.** draft in six sections, **5.** check, with sources, highlighted words and open points, **6.** signature, **7.** letters, **8.** filed in the hospital's system. Close with "What MedicalVox does not do": no diagnosis, no treatment suggestion, no signature without a doctor, no replacement for the hospital's system.

### Integration page

Write it for the person who has to connect it. Include:

- A diagram: hospital sign-in, hospital system, MedicalVox, AI server, storage. The hospital's system never talks to the AI directly, and MedicalVox never reaches into the hospital system's database.
- **What goes in:** visits, patients (number, name, birth date, gender), merged numbers. **What goes out, only after a signature:** notes, letters, corrections, withdrawals. **What stays inside MedicalVox:** sound, transcript, drafts.
- A comparison of the three connectors, for the visitor to pick theirs: what each can do and what it cannot. `rest`: everything, including FHIR and opening MedicalVox from the hospital's system. FHIR ISiK: visits, merged numbers, documents as PDF; configuration only. HL7 v2: the same, but the hospital's system cannot be asked afterwards whether a document arrived.
- What the hospital provides: OpenID Connect sign-in (SAML is not supported yet), a server, PostgreSQL, S3-compatible storage, a GPU server. No sizes or brands: `[OWNER: hardware requirements]`.
- How a link is made: configure, check every connection, file an invented document, look at it in the hospital's system, go live.
- The state, in plain sight: "Tested with hospital systems that we built ourselves. We are looking for the first hospital to connect."

### Patient data page

Write it for someone whose job is to find the gap in it. Include:

- **One** data flow diagram, the set-up a hospital gets: everything inside the infrastructure of the hospital or its operator. Tablet to MedicalVox: sound. MedicalVox to the AI server: **sound and text**, encrypted. MedicalVox to the hospital's system: signed documents only. Nothing goes to MedicalVox the company. (An older version of this page showed a pilot in which "only text" went to the AI server. That is no longer true. Do not build it.)
- What is stored, where and who can see it. Nothing expires by itself today. How erasure works: a doctor of the visit or the hospital's IT signs in again and gives a reason; the copy in the hospital's system is withdrawn; records under legal hold cannot be erased.
- The audit log: opening a record, signing, correcting and deleting, with person and time. A report about one patient or one member of staff can be made for the data protection officer.
- The safety controls: each statement with its source, highlighted words, a review list before signing, and a feature that stops and says so if the AI is unavailable. Say plainly that AI wording can be wrong and that this is why a doctor signs.
- A status table headed "Where we are today" with a date, marked `needs-signoff`:

| Topic | Where it stands |
|---|---|
| Use with real patients | Not yet. Tested with invented data only |
| Data protection impact assessment | Outline drafted, awaiting a hospital's data protection officer |
| Regulatory classification of the documentation assistant | To be confirmed |
| Clinical validation | Not done yet |
| Connection to a real hospital's system | Not done yet |
| Retention period | No automatic expiry. To be agreed with each hospital's data protection officer |
| Independent security review | `[OWNER: state]` |

- A print stylesheet that turns the page into a clean A4 document, with a "Print or save as PDF" button.

### Partners page

Mark the whole page `needs-signoff` and label the model "In development. We are looking for first integration partners." The design is as follows:

- **For IT providers that run hospitals' systems:** the partner supplies the servers, database, storage and GPUs. MedicalVox supplies the software and a portal for licences and settings. The portal holds no patient data.
- **For makers of hospital systems:** connect through REST, FHIR or HL7 v2, or build a connector with our guide and check it with our test tool. A "Start MedicalVox" button in the partner's system opens the consultation with the patient and visit already filled in. The signed note comes back as PDF or FHIR.
- **What a partner can rely on:** one licence per hospital, checked on site; no remote off switch; hospitals kept fully apart. No prices, no sizes, no discounts: "Ask us" leads to Contact with the subject set.

### Book a demo page

- The form (section 8) on the left, on the right what happens next in three steps: we answer within `[OWNER: time]`, a call of `[OWNER: length]`, a demonstration with an invented patient. Name what the visitor will see and what they will not: no real patient data, no features that are still open.
- Topics to choose from, none preselected: for clinicians, for IT and integration, for data protection, for partners. The choice only sorts the email.
- Every "Book a demo" button leads here. A link such as `/en/demo?topic=integration` sets the topic.

### Contact page

- Three clear ways: a demo (to the demo page), a question (short form: name, email, subject, message), and help for customers (to the portal, plus the support address from `[OWNER]`).
- Address, email and phone as real text. How to report a security problem, with the address of `security.txt`. No map.

### Portal page and link

**What the portal is.** The MedicalVox portal is a **separate application at its own address** (`PORTAL_URL`, for example `portal.<domain>`), built in the project "MedicalVox Cloud". It does not exist yet. This website only leads to it.

**The page** answers three questions, then shows one button "Go to the portal" / „Zum Portal":

- **Who is it for?** IT providers and administrators of hospitals. **Doctors and nurses do not sign in here.** They use MedicalVox in their own hospital, with their hospital account. Put this line first, because clinicians will click "Portal" by mistake.
- **What can I do there?** See licences and their end dates, order, manage hospitals and settings, see whether an installation is healthy, approve a support session. Mark each `planned`.
- **What is never there?** Patient data, recordings, notes.

**Rules**

- No sign-in form, no password field and no embedded portal on this site, ever. The link is a plain link in the same tab, over HTTPS, without tokens or personal data in the address. Pass the language on.
- The address comes from the environment setting `PORTAL_URL`. **While it is empty**, production leaves out the header and footer link, and the page and its `sitemap` entry too. Staging shows all of it with "In development". No dead link and no "coming soon" in production.
- The portal shares this site's tokens and type, so the step across feels like one product. Export the tokens as a plain CSS file, `tokens.css`, that the portal can use.
- An outage of the portal or this website never touches a hospital. Say so on the page: "Your hospital's installation does not depend on the portal." (`needs-signoff`)

## 6. Visual system

**The idea.** The logo's stethoscope tube runs under the name and ends in a chest-piece, and its colour runs from teal to blue. The site uses that directly. **Teal is what was said. Blue is what was written and signed.** One line, the **thread**, connects them and ends in the logo's ring-and-dot. Nothing else on the site uses the gradient.

This also sets MedicalVox apart from other European products in this field, which rely on full-screen clinic photography, dark green centred heroes or soft lifestyle images with a serif headline. Avoid all three.

### Colour tokens

Sampled from the logo, with darker steps so that text passes WCAG AA.

| Token | Hex | Use | On white |
|---|---|---|---|
| `voice` | `#08C4BE` | Voice end of the thread, waveform. Never text or small icons | 2.2 |
| `thread-mid` | `#369BB3` | Middle of the thread only | 3.2 |
| `record` | `#5D77AA` | Record end of the thread. Graphics only | 4.5 |
| `voice-text` | `#08706E` | Text and icons about what was said | 5.9 |
| `record-text` | `#3F5A91` | Links, text about the written record | 6.8 |
| `action` / hover | `#34508A` / `#273F70` | Primary buttons, focus ring | 7.9 |
| `voice-tint` / `voice-mark` | `#DDF5F3` / `#A6E9E5` | Field behind speech / highlighted words | background |
| `record-tint` | `#E8EDF6` | Field behind the note, selected line | background |
| `ink` | `#14213D` | Headlines, body text, dark sections | 16.0 |
| `muted` | `#51607C` | Secondary text | 6.3 |
| `control` / `hairline` | `#7688A8` / `#CFD9E6` | Input borders / dividers | 3.6 |
| `paper` / `sheet` | `#F3F8FA` / `#FFFFFF` | Quiet bands / page and note | background |
| `draft` / `draft-tint` | `#7A4E00` / `#FFF1D2` | "AI draft" label only | 7.2 |
| `error` | `#A8261C` | Form errors only | 7.1 |

Proportions: about 70% white and paper, 20% the two tints, 8% ink, 2% saturated colour. Use one dark `ink` section on the home page (section 7, "Where it runs"). On `ink`, text is white, `voice` may be used for graphics and large text, and buttons are white with `ink` text. The logo never sits on `ink`. The site has no dark mode (owner, 27 December 2026): set `color-scheme: only light`, so that browsers do not darken it by themselves either.

### Type

- **Atkinson Hyperlegible Next** (variable, OFL) for everything in Latin script. The Braille Institute designed it so that similar characters cannot be confused, which suits a product where a misread digit matters. Headlines at weight 640 with -0.028em tracking; body 400 at 17 px or more.
- **IBM Plex Sans Arabic** for Arabic, **Noto Nastaliq Urdu** for Urdu. Set `lang` and `dir` on every passage. Urdu needs a line height of about 2.3.
- Self-host all fonts from Fontsource. The full Urdu file is about 240 KB, so subset it to the sentences used. Preload only the Latin file.
- Lines of 66 characters or fewer. Check every headline in German first, because it is longer.

### Layout and shape

- 1280 px content width on a 12-column grid, left aligned, with 112–160 px between sections on desktop and 72–88 px on phones.
- The two tinted fields bleed off opposite edges of the screen. Repeat that said-and-written split where a section shows both sides. Give the other sections their own layout.
- Radii mean something: 28 px for fields, 12 px for buttons, 6 px for the note, which is paper. No drop shadows. Divide with hairlines or space.
- Avoid: rows of identical icon cards, small labels above headings, all-caps text, single coloured words in headlines, gradient text, glass effects, glows, arrows after link text, decorative icons, badges.
- Show the real interface, drawn in HTML and CSS, in place of photos and illustrations. If the owner supplies tablet screenshots, use those.

## 7. Motion

Spend the effort on the pieces below and keep everything else still. Each one demonstrates a product fact.

| Set piece | What happens | What it proves |
|---|---|---|
| **The trace** (hero) | Choosing a line in the note swings the thread to the words and the moment in the recording. On load the AI is seen listening, once, in 4.6 s: the sound moves, the words appear with their speaker, small talk pales, each line of the note follows its words, then the thread is drawn. Choosing a line ends this at once; "Play again" repeats it. After that the thread moves in 380 ms. The summary line fans out into several threads | Every line has a source |
| **The filing** (section 3) | While the reader scrolls, spoken lines leave the conversation and settle into the six sections. Small talk stays behind and fades. The tests section stays empty and says so | It structures speech and shows gaps |
| **The signature** (section 4) | First the highlighted words: accept or change them. Then signing pulls the thread into a signature line. The label changes from "AI draft" to "Signed by a doctor. Drafted with AI." and an audit entry appears. Signing is not possible while a section is still an unaccepted AI draft | The doctor decides, and AI use stays visible |
| **Cut the connection** (section 6) | Two real switches. **Network** off: the link breaks, the tablet says so and the waveform keeps growing; on: the backlog flows through and the note completes. **Hospital system** off: the signed note waits at the border; on: it is filed, once | A failure does not cost a consultation |
| **The word "no"** (section 8) | Picking the patient's language changes the sentence and its script while the English record line stays the same. The negation is marked in every script. German is shown as its own pair, German speech to a German record. Use a view transition | Negations are checked |
| **The data map** (section 7, Integration, Patient data) | Once when seen: sound travels from the tablet through MedicalVox to the AI server, text comes back, a signed sheet goes on to the hospital system. Nothing crosses the border. Numbers on the lines belong to three sentences below. "Play again" repeats it | The AI runs inside the hospital |
| **The visit** (Product page) | The thread grows with the scrolling, its tip three fifths down the window, and lights each step as it passes. Every step is marked "The AI works", "A person decides" or "Runs by itself" | Who acts at each step |

Colours keep their meaning in all of them: teal for speech and the AI's work on it, blue for the record and for people, amber only for "AI draft".

**The hero's content.** A fictional visit, the same in every part of the site. Left, on the voice field: four spoken lines with speaker and time. Right, on the record field: the note as a sheet of paper. Between them the thread. On phones the note comes first and the chosen line's words open below it.

| Time | Who | English page | German page | Goes to |
|---|---|---|---|---|
| 00:04 | Doctor | "Did you find a parking space all right?" | „Haben Sie gut einen Parkplatz gefunden?" | Nowhere: small talk |
| 00:12 | Patient | "I've had this cough for three days." | „Ich habe seit drei Tagen diesen Husten." | History: "Cough for three days." / „Husten seit drei Tagen." |
| 00:19 | Patient | "No, no chest pain." | „Nein, keine Brustschmerzen." | History: "No chest pain." / „Keine Brustschmerzen." |
| 01:26 | Doctor | "Your lungs sound clear on both sides." | „Die Lunge klingt auf beiden Seiten frei." | Examination: "Lungs clear on both sides." / „Lunge beidseits frei." |
| 02:03 | Doctor | "Please rest, and come back on Friday if it isn't better." | „Schonen Sie sich, und kommen Sie am Freitag wieder, wenn es nicht besser ist." | Treatment: "Rest. Return on Friday if no better." / „Schonung. Wiedervorstellung am Freitag, falls keine Besserung." |

Tests and diagnosis stay empty: nobody spoke about them. If the reference has other lines, use its layout and these lines.

Sentences for the language piece, all beside the English record line `No chest pain`: Arabic `لا يوجد ألم في الصدر`, Urdu `سینے میں درد نہیں ہے`. The German pair: `Keine Brustschmerzen` beside `Keine Brustschmerzen`.

Rules:

- The thread always runs beneath text, never through it. Its ends curve like the logo's tube.
- Use platform features first. CSS scroll-driven animations should work in current versions of all major browsers since Firefox 159 (October 2026); check that first, wrap them in `@supports` and show the finished state elsewhere. Check browser support for `animation-range` before you rely on it. Use View Transitions for the language switch and a 200 ms cross-fade between pages. Use the Web Animations API or a small `requestAnimationFrame` loop for the thread. Add an animation library only if you can show why the platform is not enough.
- With `prefers-reduced-motion`, every piece shows its end state at once and stays fully usable.
- Nothing loops, nothing plays longer than five seconds without a pause control, and nothing takes over scrolling.
- Do not add: sections that fade or slide in, counting numbers, parallax, custom cursors, particles, WebGL scenes, autoplaying video.
- Interface feedback (hover, press, open, validation) takes 120–200 ms.
- **Sound:** if `public/audio/demo-*.mp3` exists, add a "Listen" button to the hero that plays the role-played consultation and moves the thread in time with it. Never autoplay. Without the files, leave the button out.

## 8. Engineering

**Stack (decided by the owner on 27 December 2026: React):** React 19 with TypeScript, built by Vite 8. Every page is rendered to real HTML at build time; in the browser, React runs only in the set pieces. Plain CSS with custom properties and `@layer`, a small Node server for the files, the security headers and the two form endpoints. No router, no CSS framework, no component library. The site must load fast, and hospital security teams will inspect it. Exact versions are pinned in `package.json`.

- **Languages:** locales `en` and `de`, both prefixed. `/` redirects by `Accept-Language`, falling back to English, with no location lookup and no cookie. Add `hreflang` for both plus `x-default`. Structure the content so a third language needs only new files.
- **No tracking:** no cookies, no local storage, no analytics, no third-party requests of any kind, including fonts, maps, video and CAPTCHAs. The site then needs no consent banner, and that is itself a trust signal. Say so in the footer once the tests prove it.
- **Forms.** Demo: name, work email, organisation, role, country, topic, message (optional). Contact: name, email, subject, message. State above both: "Please don't include any patient information." Validate on the server with zod. Limit spam with a honeypot, a minimum fill time and a rate limit. Send by SMTP to the addresses in the environment settings (one for demos, one for contact), and store nothing. Never put what was typed into a log. Design the sending, success, validation and failure states. On failure, keep the entered text and show the email address.
- **Security:** a strict content security policy without `unsafe-inline`, HSTS, `nosniff`, a strict referrer policy, `frame-ancestors 'none'`, and a permissions policy that denies the microphone, camera and location. `form-action 'self'`, so that no form can send anywhere else; the portal is only a link. Add `/.well-known/security.txt`.
- **Search and AI engines:** unique titles and descriptions, canonical URLs, a sitemap, and one Open Graph image per page and language built from the tokens. JSON-LD for `Organization`, `WebSite`, `SoftwareApplication` and `BreadcrumbList`, without ratings, prices or medical-device types. All content must be readable without JavaScript.
- **Deployment:** a small Docker image that runs on any EU host, plus a README covering local start, environment settings (`PORTAL_URL` among them), deployment, adding a language and approving a claim. The staging build sends `noindex`.

**Budgets**, on a mid-range phone profile: LCP 2.0 s or less, CLS 0.05 or less, INP 200 ms or less, 60 KB or less of compressed JavaScript on the home page, and Lighthouse 95+ for performance and 100 for accessibility, best practices and SEO.

**Accessibility:** WCAG 2.2 level AA. EN 301 549 V4.1.1 (September 2026) uses it; check whether the EU has listed that version officially before the accessibility statement names it, because the version before it asks for WCAG 2.1. Beyond the automated checks:

- Every set piece works by keyboard and touch, and its result is announced in words ("No chest pain. Said by the patient at 00:19, in Arabic").
- Touch targets are at least 44 px. Focus is always visible and never hidden behind the header.
- Meaning never depends on colour alone, so "said" and "written" are always labelled.
- Everything works at 320 px wide and at 200% text size.

## 9. Legal pages

Build the pages and structure. Do not write legal text as if it were final: put `[OWNER: ...]` wherever a fact or a lawyer's wording is needed, and add a visible "Draft, not legally reviewed" banner that shows on every build except production.

- **Impressum / legal notice** (§ 5 DDG): company name and legal form, full address, authorised representative, email and a second fast contact route, register entry, VAT ID or business ID if there is one. Reachable from every page.
- **Privacy notice:** describe only what this site really does: server logs, the two forms, the email provider, the host. The portal has a privacy notice of its own. If the operator is outside the EU, include its EU representative.
- **Accessibility statement:** the standard targeted, the test date, known gaps and a contact address.

The hero demo must keep the line "Fictional consultation, shown for illustration." No chatbot in this version.

## 10. Checks and definition of done

- `npm run check`: type check, build, claims check, language check, internal links, and a comparison of German and English keys. In production mode it also fails if any `[OWNER:` text or draft banner remains.
- `npm run test`: Playwright on every page in both languages at 390 and 1440 px, covering:
  - axe finds no WCAG A or AA violations;
  - no horizontal scrolling at 320, 390, 768, 1024, 1440 and 1920 px;
  - no cookies, no storage and no request to another origin;
  - the hero works with the keyboard alone, with reduced motion, and its content is present with JavaScript off;
  - every state of both forms;
  - the portal with `PORTAL_URL` set and empty: link, page and sitemap appear or are gone together, and no password field exists anywhere.
- `npm run lighthouse`: the budgets above, on the home, integration and patient data pages.
- `npm run shots`: full-page screenshots of every page into `review/`.

The work is done when all four pass, you have looked at every screenshot and fixed what looked weak, and the subagent review has no open gaps. Finish with a short report: the check output, the list of exempted claims and the contents of `docs/OWNER-INPUTS.md`.

## 11. What the owner still has to supply

Create `docs/OWNER-INPUTS.md` from this list. The first three hold up the start, the next five the launch.

1. **Logo**, as SVG if there is one, into `brand/`
2. **The approved design reference**, into `reference/`, or the word that the hero may be designed new
3. **Domain**, and whether the portal will be `portal.<domain>`
4. Demo inbox, contact and support addresses, SMTP access, EU host
5. Operator details for the Impressum, and an EU representative if one is needed. Internal papers name "Perception Tech" as the maker: confirm the legal name and how it may be shown
6. Regulatory lead: sign-off of every claim in `claims.ts`, the status table, and the integration, partners and portal pages
7. Which of the "Part built" features ship with the first release
8. What happens after a demo request, how quickly, and how long the call is

Then, in any order:

- New measurements on the release set-up, before any figure is published: time to the draft, delay of the live text, speaker, translation and noise, each with sample size and date
- Whether a German record from Arabic or Urdu is planned. It would matter for German hospitals; today the site must not suggest it
- Contract wording about the end of a licence, before reason 6 is shown
- Hardware requirements for the Integration page
- Team names, roles, photos and each person's consent
- Confirmation that the product itself shows the "AI draft" label, as the demo does
- Native-speaker review of the German, Arabic and Urdu text
- Optional: tablet screenshots with fictional patients, and a role-played demo recording with the speakers' consent

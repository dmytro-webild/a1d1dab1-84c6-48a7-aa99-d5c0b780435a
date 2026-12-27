import { useEffect, useRef, useState, type MouseEvent } from "react";

type Item = { n: string; g: number; q?: string; b?: string };
type Product = { g: number; img: string; name: string; note: string; words: string; cut?: boolean };

const wa = (m: string) => "https://wa.me/919533113030?text=" + encodeURIComponent(m);
const GROUPS = ["Electrical", "Plumbing", "Sanitary", "Made by us"];
const BRANDS: [string, string][][] = [
  [["legrand", "Legrand"], ["goldmedal", "Goldmedal"], ["polycab", "Polycab"], ["norisys", "Norisys"], ["marley", "Marley"]],
  [["sudhakar", "Sudhakar"], ["astral", "Astral Pipes"], ["supreme", "Supreme"], ["prince", "Prince"], ["waterflo", "Waterflo"], ["aquatech", "Aquatech"], ["sintex", "Sintex"], ["avonplast", "Avonplast"], ["raksha", "Raksha"], ["thermodrain", "Thermodrain"]],
  [["parryware", "Parryware"], ["hindware", "Hindware"], ["jaquar", "Jaquar"], ["johnson", "Johnson Bathware"], ["sanituf", "Sanituf"]],
];
const PRODUCTS: Product[] = [
  { g: 0, img: "switch", name: "Switches and sockets", note: "Modular ranges and cover plates", words: "switch board plug plate modular" },
  { g: 0, img: "board", name: "MCBs and distribution boards", note: "Protection for homes and shops", words: "mcb db trip fuse breaker rccb power" },
  { g: 0, img: "wires", name: "Wires and cables", note: "For homes and industry", words: "wire cable wiring" },
  { g: 0, img: "fan", name: "Fans", note: "Ceiling, wall, table and exhaust", words: "fan ceiling exhaust hot" },
  { g: 0, img: "conduitfit", name: "Conduits", note: "Pipes, bends and junction boxes", words: "conduit pipe bend junction box" },
  { g: 1, img: "cpvc", name: "CPVC and uPVC pipes", note: "Hot, cold and drinking water", words: "pipe cpvc upvc pvc leak joint elbow tee fitting", cut: true },
  { g: 1, img: "tanks", name: "Water tanks", note: "Multi-layer, 300 to 10,000 litres", words: "tank overhead loft underground sintex storage", cut: true },
  { g: 1, img: "swr", name: "SWR and HDPE pipes", note: "Drainage and underground lines", words: "swr hdpe drain drainage pipe sewage soil", cut: true },
  { g: 1, img: "drain", name: "Gully covers and gratings", note: "Keep rainwater moving", words: "drain gully grating cover jali rain block" },
  { g: 1, img: "hose", name: "Hoses", note: "Garden, braided and suction", words: "hose garden pipe suction braided" },
  { g: 2, img: "bathroom", name: "Toilets and basins", note: "Flush tanks and seat covers too", words: "toilet commode wc basin wash sink flush tank seat cover bathroom" },
  { g: 2, img: "tap", name: "Taps and connectors", note: "PTMT and CP fittings", words: "tap taps cock faucet connector ptmt cp drip", cut: true },
  { g: 2, img: "shower", name: "Showers and water heaters", note: "For a hot bath every day", words: "shower geyser water heater hot bathroom" },
  { g: 2, img: "manhole", name: "FRP manhole covers", note: "Load classes up to E600", words: "manhole chamber cover frp" },
  { g: 3, img: "centralizers", name: "Pipe centralizers", note: "Hold the casing in the middle of the bore, with even space all round. Made in custom sizes for borewell and utility work.", words: "centralizer centraliser borewell casing", cut: true },
  { g: 3, img: "chamfer", name: "PVC chamfer strips", note: "Fixed inside the shuttering for clean, bevelled concrete edges.", words: "chamfer strip concrete shuttering column", cut: true },
  { g: 3, img: "perforated", name: "Perforated and slotted pipes", note: "Perforation and slotting as job work, and PVC pipes in customised diameters.", words: "perforated slotted slot pipe borewell filter" },
];
const PROBLEMS: [string, string, string][][] = [
  [["board", "Power trips again and again", "MCBs and distribution boards to replace worn-out protection."], ["switch", "Old switches, loose sockets", "Modular switches, sockets and cover plates for every room."], ["fan", "Rooms stay hot all summer", "Ceiling, wall, table and exhaust fans for homes and shops."]],
  [["leak", "Damp walls and dripping joints", "CPVC and uPVC pipes do not rust. Matching fittings for every joint."], ["hero", "Water runs out before evening", "Overhead, loft and underground tanks from 300 to 10,000 litres."], ["drain", "Drains back up in the rain", "SWR drainage pipes, gully covers and gratings for soil, waste and rainwater."]],
  [["drip", "The tap never stops dripping", "New taps, cocks and connectors in PTMT and CP finish."], ["oldbath", "The bathroom looks old and stained", "Toilets, basins, flush tanks and seat covers for a full change."], ["shower", "No hot water for the morning bath", "Water heaters and showers, with CPVC lines that carry hot and cold water."]],
];
const FAQS: [string, string][] = [
  ["Do you deliver outside Visakhapatnam?", "Yes. Tell us your town and what you need on WhatsApp. We arrange delivery for sites all over India."],
  ["Can I send a handwritten list or a photo?", "Yes. Send a clear photo of your list or the problem at your site on WhatsApp and we will suggest the right material and price."],
  ["Can I compare brands before ordering?", "Yes. We stock 20 brands across electrical, plumbing and sanitary so you can compare options and buy everything from one contact."],
  ["Do you make custom pipe centralizers and slotted pipes?", "Yes. In our own workshop we make pipe centralizers in custom sizes, PVC chamfer strips, and perforation or slotting job work on pipes."],
  ["How do I get a price?", "Add items to your list below or write what you need, then press Send on WhatsApp. WhatsApp opens with your message ready for K. Surya."],
];

function loadList(): Item[] {
  try {
    const v: unknown = JSON.parse(localStorage.getItem("bp-list") || "[]");
    return Array.isArray(v) ? (v as Item[]) : [];
  } catch {
    return [];
  }
}
const go = (id: string) => document.getElementById(id)?.scrollIntoView();

export default function HomePage() {
  const [list, setList] = useState<Item[]>(loadList);
  const [cat, setCat] = useState(-1);
  const [q, setQ] = useState("");
  const [heroQ, setHeroQ] = useState("");
  const [prob, setProb] = useState(1);
  const [need, setNeed] = useState("");
  const [who, setWho] = useState("");
  const [town, setTown] = useState("");
  const [err, setErr] = useState("");
  const [dock, setDock] = useState(false);
  const needRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem("bp-list", JSON.stringify(list));
    } catch {
      // storage is off: the list still works on this page
    }
  }, [list]);
  useEffect(() => {
    const f = () => {
      const r = document.getElementById("quote")?.getBoundingClientRect();
      setDock(scrollY > 500 && !!r && r.top > innerHeight * 0.7);
    };
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  const has = (n: string) => list.some((i) => i.n === n);
  const toggle = (n: string, g: number) => {
    setErr("");
    setList((l) => (l.some((i) => i.n === n) ? l.filter((i) => i.n !== n) : [...l, { n, g }]));
  };
  const edit = (k: number, v: Partial<Item>) => setList((l) => l.map((i, x) => (x === k ? { ...i, ...v } : i)));
  const find = (s: string) => {
    setCat(-1);
    setQ(s);
    go("products");
  };

  const text = q.trim();
  const words = text
    .toLowerCase()
    .split(/\s+/)
    .filter((x) => x && !["and", "for", "the", "a"].includes(x))
    .map((x) => (x.length > 3 ? x.replace(/s$/, "") : x));
  const plain = cat < 0 && !words.length;
  const shown = PRODUCTS.filter(
    (p) =>
      (cat < 0 ? !plain || p.g < 3 : p.g === cat) &&
      words.every((x) => `${p.name} ${p.note} ${p.words} ${GROUPS[p.g]}`.toLowerCase().includes(x)),
  );
  const message = [
    `Hello, I am ${who.trim() || "a customer"}${town.trim() ? " from " + town.trim() : ""}.`,
    "Please give me a price for:",
    ...list.map((i, k) => `${k + 1}. ${i.n}${i.q?.trim() ? ", " + i.q.trim() : ""}${i.b ? ", " + i.b : ""}`),
    need.trim(),
  ]
    .filter(Boolean)
    .join(String.fromCharCode(10));
  const send = (e: MouseEvent) => {
    if (list.length || need.trim()) return;
    e.preventDefault();
    setErr("Add a product or write what you need first.");
    needRef.current?.focus();
  };
  const addButton = (p: Product) => (
    <button type="button" className="add" aria-pressed={has(p.name)} onClick={() => toggle(p.name, p.g)}>
      {has(p.name) ? "In your list" : "Add to list"}
    </button>
  );
  const n = list.length;

  return (
    <>
      <header className="top" data-webild-section="Header">
        <div className="in">
          <a href="#top" aria-label="Murthy Industries, home">
            <img src="https://img.b2bpic.net/free-photo/man-electrical-technician-working-switchboard-with-fuses_169016-24062.jpg" alt="Man an electrical technician working in a switchboard with fuses" />
          </a>
          <nav aria-label="Main">
            <a href="#products">Products</a>
            <a href="#problems">Fix a problem</a>
            <a href="#brands">Brands</a>
            <a href="#made">Made by us</a>
            <a href="#questions">Questions</a>
          </nav>
          <a className="tel" href="tel:+919533113030">95331 13030</a>
          <a className="btn wa" href="#quote">My list{n ? ` (${n})` : ""}</a>
        </div>
      </header>
      <div className="flag" aria-hidden="true" />
      <main id="top">
        <section className="hero" data-webild-section="Hero">
          <div className="t">
            <h1>Electrical, plumbing and sanitary for every site, all over India</h1>
            <p>Tell us what your site needs. We suggest the right material, give you the price on WhatsApp and deliver.</p>
            <form
              className="find"
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                find(heroQ);
              }}
            >
              <input
                type="search"
                aria-label="Search products"
                placeholder="Search pipes, MCB, taps, tanks"
                value={heroQ}
                onChange={(e) => setHeroQ(e.target.value)}
              />
              <button className="btn" type="submit">Search</button>
            </form>
            <div className="quick">
              <span>Popular:</span>
              {["Pipes", "MCB", "Taps", "Water tanks", "Geyser"].map((x) => (
                <button key={x} type="button" onClick={() => find(x)}>{x}</button>
              ))}
            </div>
          </div>
          <div className="tri">
            <a className="k0" href="#products" onClick={() => { setCat(0); setQ(""); }}>
              <img src="/img/switch.svg" alt="Switch board in a living room" />
              <b>Electrical</b>
            </a>
            <a className="k1" href="#products" onClick={() => { setCat(1); setQ(""); }}>
              <img src="https://img.b2bpic.net/free-photo/metal-chimney-sky_1150-12608.jpg" alt="metal chimney and sky" />
              <b>Plumbing</b>
            </a>
            <a className="k2" href="#products" onClick={() => { setCat(2); setQ(""); }}>
              <img src="https://img.b2bpic.net/free-photo/bathroom-with-two-bars-fine-soap-near-washbasin-hygiene-care_169016-15611.jpg" alt="Bathroom with two bars of fine soap near the washbasin. Hygiene and care" />
              <b>Sanitary</b>
            </a>
          </div>
        </section>

        <section className="facts" aria-label="Why buy from us" data-webild-section="Facts">
          <ul>
            <li><b>Since 1994</b><span>Serving builders and families</span></li>
            <li><b>All over India</b><span>We deliver to your site</span></li>
            <li><b>20 brands</b><span>Compare them in one place</span></li>
            <li><b>One contact</b><span>For electrical, plumbing and sanitary</span></li>
          </ul>
        </section>

        <section className="band" id="products" data-webild-section="Products">
          <div className="in">
            <h2>Find what your site needs</h2>
            <p className="lead">Add items to your list, then send the whole list to us for a price.</p>
            <div className="bar">
              <div className="tabs" role="group" aria-label="Product type">
                {["All", ...GROUPS].map((g, i) => (
                  <button key={g} type="button" aria-pressed={cat === i - 1} onClick={() => setCat(i - 1)}>
                    {g}
                  </button>
                ))}
              </div>
              <input
                type="search"
                aria-label="Filter products"
                placeholder="Search products"
                value={q}
                onChange={(e) => setQ(e.target.value)}
              />
            </div>
            <div className="pg" aria-live="polite">
              {shown.map((p) => (
                <article key={p.name}>
                  <div className={p.cut ? "ph c" : "ph"}>
                    <img src={`/img/${p.img}.svg`} alt={p.name} loading="lazy" />
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.g === 3 ? "Made in our own workshop" : p.note}</p>
                  {addButton(p)}
                </article>
              ))}
              {plain && (
                <div className="more">
                  <h3>Not in the pictures?</h3>
                  <p>Write what you need, or send a photo. We will check for you.</p>
                  <a className="btn" href="#need">Write it in my list</a>
                </div>
              )}
            </div>
            {!shown.length && (
              <div className="none">
                <p>"{text}" is not shown here{cat < 0 ? "" : ` under ${GROUPS[cat]}`}. Add it to your list and we will check for you.</p>
                <button
                  className="btn wa"
                  type="button"
                  onClick={() => {
                    if (text && !has(text)) toggle(text, cat);
                    setQ("");
                    go("quote");
                  }}
                >
                  Add it to my list
                </button>
              </div>
            )}
          </div>
        </section>

        <section className="band" id="how" style={{ paddingTop: 0 }} data-webild-section="Steps">
          <div className="in">
            <h2>From your list to your site</h2>
            <ol className="steps">
              <li><h3>Send your list</h3><p>Pick items here, or send us a photo of your handwritten list or the problem.</p></li>
              <li><h3>Get the right material and price</h3><p>We suggest what fits your work and your choice of brand, and tell you the price on WhatsApp.</p></li>
              <li><h3>We deliver</h3><p>Tell us your town. We send the material anywhere in India.</p></li>
            </ol>
          </div>
        </section>

        <section className="band hl" id="problems" data-webild-section="Problems">
          <div className="in">
            <h2>Something wrong at home or on site?</h2>
            <p className="lead">Pick the picture that looks like your problem. WhatsApp opens with the message ready.</p>
            <div className="bar">
              <div className="tabs" role="group" aria-label="Problem type">
                {GROUPS.slice(0, 3).map((g, i) => (
                  <button key={g} type="button" aria-pressed={prob === i} onClick={() => setProb(i)}>
                    {g}
                  </button>
                ))}
              </div>
            </div>
            <div className="pr">
              {PROBLEMS[prob].map(([img, title, note]) => (
                <article key={title}>
                  <div className="ph">
                    <img src={`/img/${img}.svg`} alt={title} loading="lazy" />
                  </div>
                  <div className="body">
                    <h3>{title}</h3>
                    <p>{note}</p>
                    <a
                      className="ask"
                      href={wa(`Hello, I need help with this ${GROUPS[prob].toLowerCase()} problem: ${title}. Please suggest what to buy.`)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ask about this &rarr;
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="brands" data-webild-section="Brands">
          <div className="in">
            <h2>The brands you already trust</h2>
            <p className="lead">Compare them side by side and buy your electrical, plumbing and sanitary material together.</p>
            <div className="br">
              {BRANDS.map((row, idx) => (
                <div className="row" key={GROUPS[idx]}>
                  <div className={`lbl c${idx}`}>{GROUPS[idx]}</div>
                  <div className="lg">
                    {row.map(([id, label]) => (
                      <div className="logo" key={id}>
                        <img src={`/logos/${id}.svg`} alt={label} loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="note">Brand names and logos belong to their owners and are shown to identify the products we sell.</p>
          </div>
        </section>

        <section className="band warm" id="made" data-webild-section="Made">
          <div className="in">
            <h2>Made in India, in our own workshop</h2>
            <p className="lead">For builders and borewell teams: when the standard size does not fit, we make it.</p>
            <div className="mg">
              {PRODUCTS.filter((p) => p.g === 3).map((p) => (
                <article key={p.name}>
                  <div className={p.cut ? "ph c" : "ph"}>
                    <img src={`/img/${p.img}.svg`} alt={p.name} loading="lazy" />
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.note}</p>
                  {addButton(p)}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band" id="questions" data-webild-section="Questions">
          <div className="in">
            <h2>Questions</h2>
            <p className="lead">Quick answers before you send your list.</p>
            <div className="faq">
              {FAQS.map(([qText, aText]) => (
                <details key={qText}>
                  <summary>{qText}</summary>
                  <p>{aText}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="band hl" id="quote" data-webild-section="Quote">
          <div className="in qt">
            <div className="info">
              <h2>Tell us what you need</h2>
              <p className="lead" style={{ marginBottom: 0 }}>
                Send your list or a photo of the problem. You will talk to K. Surya.
              </p>
              <dl>
                <div>
                  <dt>Phone and WhatsApp</dt>
                  <dd><a href="tel:+919533113030">+91 95331 13030</a></dd>
                </div>
                <div>
                  <dt>Second number</dt>
                  <dd><a href="tel:+919393102792">+91 93931 02792</a></dd>
                </div>
                <div>
                  <dt>Electrical, Murthy Sales Corporation</dt>
                  <dd><a href="mailto:murthysalescorp@gmail.com">murthysalescorp@gmail.com</a></dd>
                </div>
                <div>
                  <dt>Plumbing and sanitary, Murthy Industries</dt>
                  <dd><a href="mailto:murthyindustries.murthy@gmail.com">murthyindustries.murthy@gmail.com</a></dd>
                </div>
                <div>
                  <dt>Delivery</dt>
                  <dd>We deliver all over India. Tell us your town and what you need.</dd>
                </div>
                <div>
                  <dt>Shop</dt>
                  <dd>
                    Plot F-6, D-Block, Autonagar APIE, near Old Gajuwaka, Visakhapatnam 530012{" "}
                    <a
                      href="https://maps.google.com/?q=Plot+F-6,+D-Block,+Autonagar+APIE,+Old+Gajuwaka,+Visakhapatnam+530012"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Open in Google Maps
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="card">
              <h3>Your enquiry list{n ? ` (${n})` : ""}</h3>
              {n > 0 ? (
                <div className="list">
                  {list.map((item, k) => {
                    const brands = item.g >= 0 && item.g < 3 ? BRANDS[item.g] : [];
                    return (
                      <div className="row-item" key={item.n}>
                        <div className="row-head">
                          <b>{item.n}</b>
                          <button type="button" className="rm" onClick={() => toggle(item.n, item.g)}>
                            Remove
                          </button>
                        </div>
                        <div className="row-opts">
                          <input
                            type="text"
                            aria-label={`Quantity or size for ${item.n}`}
                            placeholder="Size or qty (optional)"
                            value={item.q || ""}
                            onChange={(e) => edit(k, { q: e.target.value })}
                          />
                          {brands.length > 0 ? (
                            <select
                              aria-label={`Preferred brand for ${item.n}`}
                              value={item.b || ""}
                              onChange={(e) => edit(k, { b: e.target.value })}
                            >
                              <option value="">Any brand</option>
                              {brands.map(([, label]) => (
                                <option key={label} value={label}>{label}</option>
                              ))}
                            </select>
                          ) : (
                            <input
                              type="text"
                              aria-label={`Brand or note for ${item.n}`}
                              placeholder="Note (optional)"
                              value={item.b || ""}
                              onChange={(e) => edit(k, { b: e.target.value })}
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="empty-list">No products selected yet. Add items from above or write what you need below.</p>
              )}

              <div className="field">
                <label htmlFor="need">Items, sizes and quantity</label>
                <textarea
                  id="need"
                  ref={needRef}
                  placeholder="Write what you need, e.g. 10 lengths 1 inch CPVC pipe, 2 overhead tanks 1000L"
                  value={need}
                  onChange={(e) => {
                    setErr("");
                    setNeed(e.target.value);
                  }}
                />
              </div>

              <div className="two">
                <div className="field">
                  <label htmlFor="who">Your name</label>
                  <input
                    id="who"
                    type="text"
                    placeholder="Your name"
                    value={who}
                    onChange={(e) => setWho(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label htmlFor="town">Your town</label>
                  <input
                    id="town"
                    type="text"
                    placeholder="City or town"
                    value={town}
                    onChange={(e) => setTown(e.target.value)}
                  />
                </div>
              </div>

              {err && <p className="err" role="alert">{err}</p>}

              <a
                className="btn wa wa-send"
                href={wa(message)}
                target="_blank"
                rel="noreferrer"
                onClick={send}
              >
                Send on WhatsApp
              </a>
              <p className="fine">WhatsApp opens with your message ready. Press send there.</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="foot" data-webild-section="Footer" data-section="footer">
        <div className="in">
          <div className="cols">
            <div>
              <b>Murthy Sales Corporation</b>
              <span>Electrical</span>
            </div>
            <div>
              <b>Murthy Industries, since 1994</b>
              <span>Plumbing and sanitary</span>
            </div>
          </div>
          <div className="meta">
            <span>
              Instagram:{" "}
              <a href="https://instagram.com/bestplumb.in" target="_blank" rel="noreferrer">
                bestplumb.in
              </a>
            </span>
            <span>Plot F-6, D-Block, Autonagar APIE, Visakhapatnam 530012</span>
          </div>
        </div>
      </footer>

      {dock && n > 0 && (
        <div className="dock" role="region" aria-label="Your enquiry list">
          <span>{n} item{n === 1 ? "" : "s"} in your list</span>
          <a className="btn wa" href="#quote">Send on WhatsApp</a>
        </div>
      )}
    </>
  );
}

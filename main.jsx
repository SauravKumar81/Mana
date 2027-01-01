import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const flavors = [
  [
    "Grapefruit",
    "Pamplemousse",
    "#ffd372",
    "#f15b40",
    "man girl boy fruit",
    "Bitter grapefruit meets yerba maté. A light sweetness balances the bright citrus finish.",
    "Le pamplemousse rencontre le yerba maté. Une touche sucrée équilibre la fraîcheur des agrumes.",
  ],
  [
    "Blackberry & Hibiscus",
    "Mûre et hibiscus",
    "#87bef5",
    "#293968",
    "flower rocket berry world",
    "Ripe blackberry and tart hibiscus petals give this sparkling maté a floral finish.",
    "La mûre et les pétales d’hibiscus apportent une note florale à ce maté pétillant.",
  ],
  [
    "Tropical",
    "Punch tropical",
    "#f6afce",
    "#e52960",
    "dolphin bird cat splash",
    "A cold-brewed papaya and mango infusion with a hint of tropical spice.",
    "Une infusion froide de papaye et de mangue aux notes d’épices tropicales.",
  ],
];
const benefits = [
  [
    "Without the crash",
    "Sans coup de fatigue",
    "A lightly sparkling alternative to your afternoon coffee.",
    "Une alternative pétillante au café de l’après-midi.",
  ],
  [
    "Natural caffeine",
    "Caféine naturelle",
    "The caffeine comes from brewed yerba maté leaves.",
    "La caféine provient des feuilles de yerba maté infusées.",
  ],
  [
    "Antioxidants",
    "Antioxydants",
    "Yerba maté leaves naturally contain polyphenols.",
    "Les feuilles de maté contiennent naturellement des polyphénols.",
  ],
  [
    "Vegan",
    "Végane",
    "Plant-based ingredients, from the first leaf to the last sip.",
    "Des ingrédients végétaux de la première feuille à la dernière gorgée.",
  ],
];
function Icon({ type }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "user" ? (
        <>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="9" r="3" />
          <path d="M5 19Q12 12 19 19" />
        </>
      ) : (
        <path
          d={
            {
              cart: "M2 3h3l2 12h12l3-9H8 M11 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0 M20 19a2 2 0 1 1-4 0 2 2 0 0 1 4 0",
              menu: "M3 9h18M3 15h18",
              left: "M19 12H5m5-5-5 5 5 5",
              right: "M5 12h14m-5-5 5 5-5 5",
              down: "M5 9l7 7 7-7",
              close: "M5 5l14 14M19 5 5 19",
            }[type]
          }
        />
      )}
    </svg>
  );
}
function Mark({ i }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="8">
      {i === 2 ? (
        Array.from({ length: 8 }, (_, j) => (
          <circle
            key={j}
            cx="32"
            cy="9"
            r="4"
            transform={"rotate(" + j * 45 + " 32 32)"}
            fill="currentColor"
          />
        ))
      ) : (
        <path
          d={
            [
              "M1 45C15 45 17 20 32 20S49 45 63 45",
              "M32 10C13 -4 -4 13 10 32C-4 51 13 68 32 54C51 68 68 51 54 32C68 13 51 -4 32 10ZM36 32a4 4 0 1 1-8 0 4 4 0 0 1 8 0",
              "",
              "M32 52C10 52 12 24 32 6C52 24 54 52 32 52M32 36V64",
            ][i]
          }
        />
      )}
    </svg>
  );
}
function Game({ t }) {
  const [play, set] = useState(false),
    [score, points] = useState(0),
    [jump, up] = useState(false),
    ob = useRef(),
    hero = useRef(),
    timer = useRef();
  function leap() {
    if (jump) return;
    if (!play) {
      set(true);
      points(0);
    }
    up(true);
    timer.current = setTimeout(() => up(false), 780);
  }
  useEffect(() => {
    const key = (e) => {
      if (e.code === "Space" && document.activeElement === hero.current) {
        e.preventDefault();
        if (!e.repeat) leap();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });
  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (!play) return;
    let id = setInterval(() => {
      let b = ob.current.getBoundingClientRect(),
        a = hero.current.querySelector(".runner").getBoundingClientRect();
      if (
        b.left < a.right - a.width * 0.32 &&
        b.right > a.left + a.width * 0.32 &&
        b.top < a.bottom - 6
      )
        set(false);
    }, 25);
    return () => clearInterval(id);
  }, [play]);
  return (
    <button
      className={"game " + (play ? "playing" : "")}
      ref={hero}
      onClick={leap}
    >
      <span className="cloud">☁︎</span>
      <span className="cloud second">☁︎</span>
      <b>{score}</b>
      <span className={"runner " + (jump ? "up" : "")}>
        {jump ? (
          <img src="/jump.webp" />
        ) : (
          <>
            <img src="/walk.webp" />
            <img src="/stride.webp" />
          </>
        )}
      </span>
      {play ? (
        <img
          ref={ob}
          onAnimationIteration={() => points((n) => n + 1)}
          className="obstacle"
          src="/can0.webp"
        />
      ) : (
        <span className="prompt">
          {t("Tap or press Space to jump", "Touchez ou appuyez sur Espace")}
        </span>
      )}
    </button>
  );
}
function read(k, f) {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? f;
  } catch {
    return f;
  }
}
function App() {
  const [fr, F] = useState(false),
    [i, I] = useState(0),
    [detail, D] = useState(false),
    [panel, P] = useState(""),
    [qty, Q] = useState(1),
    [pack, K] = useState(4),
    [freq, S] = useState(0),
    [cart, C] = useState(() => read("manaCart", [])),
    [name, N] = useState(() => read("manaName", "")),
    [pastHero, setPastHero] = useState(false),
    [view, V] = useState(0);
  const touch = useRef(),
    story = useRef(),
    dialog = useRef(),
    hero = useRef();
  const t = (a, b) => (fr ? b : a),
    title = (n) => flavors[n][+fr],
    f = flavors[i],
    price = (k) => (k == 4 ? 19.99 : 36.99);
  function change(d) {
    I((n) => (n + 3 + d) % 3);
    V(0);
  }
  function go(id = "", n = i, sub = 0) {
    P("");
    D(id === "product");
    I(n);
    V(0);
    Q(1);
    K(4);
    S(sub);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        if (id && id !== "product")
          document
            .getElementById(id)
            ?.scrollIntoView({
              behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            });
        else window.scrollTo(0, 0);
      }),
    );
  }
  function add(n = i, k = pack, q = qty, s = freq) {
    let key = [n, k, s].join("-");
    C((c) =>
      c.some((x) => x.key === key)
        ? c.map((x) => (x.key === key ? { ...x, q: x.q + q } : x))
        : [...c, { key, n, k, q, s }],
    );
    P("cart");
  }
  const count = cart.reduce((a, x) => a + x.q, 0);
  useEffect(() => {
    try {
      localStorage.setItem("manaCart", JSON.stringify(cart));
      localStorage.setItem("manaName", JSON.stringify(name));
    } catch {}
  }, [cart, name]);
  useEffect(() => {
    document.documentElement.lang = fr ? "fr" : "en";
  }, [fr]);
  useEffect(() => {
    if (["user", "cart", "review"].includes(panel)) {
      dialog.current.showModal();
      document.body.style.overflow = "hidden";
    } else {
      dialog.current.close();
      document.body.style.overflow = "";
    }
  }, [panel]);
  useEffect(() => {
    if (detail) return;
    const intro = hero.current;
    const section = story.current;
    const track = section.querySelector(".track");
    const peek = section.querySelector(".peek");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const native =
      CSS.supports("animation-timeline: scroll(root)") &&
      CSS.supports("animation-range: 0px 100px");
    let frame = 0,
      height,
      travel,
      lastDark;
    const clamp = (n) => Math.min(1, Math.max(0, n));
    function paint() {
      frame = 0;
      const y = window.scrollY;
      const dark = y > height * 0.84;
      if (dark !== lastDark) {
        setPastHero(dark);
        lastDark = dark;
      }
      if (native || reduced.matches) return;
      const p = clamp((y - height) / travel);
      intro.style.setProperty("--scroll", clamp(y / height));
      track.style.transform = "translate3d(" + -400 * p + "%,0,0)";
      peek.style.rotate = 12 - 24 * p + "deg";
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function measure() {
      height = intro.offsetHeight;
      travel = Math.max(
        1,
        section.offsetHeight - section.firstElementChild.offsetHeight,
      );
      queue();
    }
    const resize = new ResizeObserver(measure);
    resize.observe(intro);
    resize.observe(section);
    measure();
    window.addEventListener("scroll", queue, { passive: true });
    reduced.addEventListener("change", measure);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", queue);
      reduced.removeEventListener("change", measure);
      cancelAnimationFrame(frame);
    };
  }, [detail]);
  useEffect(() => {
    function key(e) {
      if (e.key === "Escape") P("");
      if (!panel && !detail && scrollY < innerHeight * 0.7) {
        if (e.key === "ArrowRight") change(1);
        if (e.key === "ArrowLeft") change(-1);
      }
    }

    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
    };
  }, [panel, detail]);
  const icon = (type, fn, label = type) => (
    <button aria-label={label} className={"round " + type} onClick={fn}>
      <Icon type={type} />
      {type === "cart" && count > 0 && <small>{count}</small>}
    </button>
  );
  const language = (
    <button className="lang" onClick={() => F(!fr)}>
      {t("Fr", "En")}
    </button>
  );
  const sub = (
    <button onClick={() => go("product", i, 4)}>
      {t("Subscription", "Abonnement")}
    </button>
  );
  const menus = ["shop", "learn"].map((k, j) => (
    <button
      key={k}
      aria-expanded={panel === k}
      onClick={() => P(panel === k ? "" : k)}
    >
      {j ? t("Learn", "Apprendre") : t("Shop", "Boutique")}
      <Icon type="down" />
    </button>
  ));
  const step = (q, fn) => (
    <div className="step">
      <button aria-label="Decrease" onClick={() => fn(q - 1)}>
        −
      </button>
      {q}
      <button aria-label="Increase" onClick={() => fn(q + 1)}>
        +
      </button>
    </div>
  );
  return (
    <main style={{ "--bg": f[2], "--accent": f[3] }}>
      {["shop", "learn", "menu"].includes(panel) && (
        <div className="dismiss" onClick={() => P("")} />
      )}
      <header className={detail || pastHero ? "dark" : ""}>
        <button className="logo" aria-label="MANA home" onClick={() => go()}>
          <img src="/logo.png" />
        </button>
        <nav>
          {menus}
          {sub}
          {language}
          {icon("user", () => P("user"), t("Profile", "Profil"))}
          {icon("cart", () => P("cart"), t("Cart", "Panier"))}
          {icon("menu", () => P(panel === "menu" ? "" : "menu"))}
        </nav>
        {["shop", "learn", "menu"].includes(panel) && (
          <div className="dropdown">
            {panel !== "learn" && (
              <>
                <button onClick={() => go("shop")}>
                  {t("Shop all", "Tout voir")} ↘
                </button>
                {flavors.map((x, n) => (
                  <button key={n} onClick={() => go("product", n)}>
                    <i style={{ background: x[2] }} />
                    {title(n)}
                  </button>
                ))}
              </>
            )}
            {panel !== "shop" && (
              <>
                <button onClick={() => go("learn")}>
                  {t("What is yerba maté?", "Le yerba maté, c’est quoi ?")}
                </button>
                <button onClick={() => go("play")}>
                  {t("Play the game", "Jouer")} ↘
                </button>
              </>
            )}
            {panel === "menu" && (
              <>
                {sub}
                {language}
              </>
            )}
          </div>
        )}
      </header>
      {!detail ? (
        <>
          <section
            ref={hero}
            className={"hero f" + i}
            onTouchStart={(e) => (touch.current = e.touches[0])}
            onTouchEnd={(e) => {
              let a = touch.current,
                b = e.changedTouches[0],
                dx = b.clientX - a.clientX;
              if (
                Math.abs(dx) > 45 &&
                Math.abs(dx) > Math.abs(b.clientY - a.clientY)
              )
                change(dx < 0 ? 1 : -1);
            }}
          >
            <div className="scene" key={i}>
              {f[4].split(" ").map((x) => (
                <img
                  key={x}
                  className={"art " + x}
                  alt=""
                  src={"/" + x + (x === "splash" ? ".svg" : ".webp")}
                />
              ))}
              {i === 1 && <span className="stars">✦</span>}
              <div className="flight">
                <button className="can" onClick={() => go("product")}>
                  <img alt={title(i)} src={"/can" + i + ".webp"} />
                </button>
              </div>
            </div>
            <div className="switch">
              {icon("left", () => change(-1), "Previous")}
              <button
                aria-live="polite"
                className="cta"
                onClick={() => go("product")}
              >
                {title(i)}
              </button>
              {icon("right", () => change(1), "Next")}
            </div>
          </section>
          <section ref={story} id="learn">
            <div className="sticky">
              <div className="track">
                <article>
                  <h1>
                    {t("MANA ? YERBA MATÉ ?", "MANA ? YERBA MATÉ ?")}
                    <br />
                    {t("WHAT ARE WE TALKING ABOUT?", "DE QUOI ON PARLE ?")}
                  </h1>
                  <p>
                    {t(
                      "A sparkling infusion of yerba maté leaves and fruit.",
                      "Une infusion pétillante de feuilles de maté et de fruits.",
                    )}
                  </p>
                </article>
                {benefits.map((b, n) => (
                  <article key={n}>
                    <div className="card">
                      <strong>{b[+fr]}</strong>
                      <p>{b[2 + +fr]}</p>
                      <Mark i={n} />
                    </div>
                  </article>
                ))}
              </div>
              <img className="peek" src={"/can" + i + ".webp"} alt="" />
            </div>
          </section>
        </>
      ) : (
        <section className="detail" key={i}>
          <div
            className="gallery"
            style={{
              backgroundImage: view ? "none" : "url(/photo" + i + ".webp)",
            }}
          >
            {view === 1 && (
              <img
                className={"angle c" + i}
                src={"/can" + i + ".webp"}
                alt={title(i)}
              />
            )}
            {icon("left", () => V(1 - view), "Previous photo")}
            {icon("right", () => V(1 - view), "Next photo")}
          </div>
          <div className="info">
            <h1>{title(i)}</h1>
            <div className="price">
              ${price(pack)}{" "}
              <span>{t("Energizing Infusion", "Infusion énergisante")}</span>
            </div>
            <p>{f[5 + +fr]}</p>
            <div className="control">
              <select
                aria-label="Pack"
                value={pack}
                onChange={(e) => K(+e.target.value)}
              >
                <option value="4">4 × 355ml</option>
                <option value="12">12 × 355ml</option>
              </select>
              {step(qty, (q) => Q(Math.max(1, q)))}
            </div>
            {freq > 0 && (
              <select
                aria-label="Frequency"
                value={freq}
                onChange={(e) => S(+e.target.value)}
              >
                {[2, 4, 6].map((w) => (
                  <option key={w} value={w}>
                    {t(
                      "Every " + w + " weeks",
                      "Toutes les " + w + " semaines",
                    )}
                  </option>
                ))}
                <option value="0">{t("One time", "Achat unique")}</option>
              </select>
            )}
            <button className="buy" onClick={() => add()}>
              {t("Add to cart", "Ajouter au panier")}
            </button>
            <div className="marks">
              {benefits.map((b, n) => (
                <div key={n}>
                  <Mark i={n} />
                  {b[+fr]}
                </div>
              ))}
            </div>
          </div>
          <div className="faq">
            {benefits.map((b, n) => (
              <details key={n}>
                <summary>{b[+fr]}</summary>
                <p>{b[2 + +fr]}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      <section id="shop">
        <h2>{t("Only the best", "Le meilleur")}</h2>
        <p>
          {t(
            "Get your dose of energy in just a few clicks.",
            "Votre dose d’énergie en quelques clics.",
          )}
        </p>
        <div className="grid">
          {flavors.map((x, n) => (
            <div
              key={n}
              style={{
                "--color": x[2],
                backgroundImage: "url(/photo" + n + ".webp)",
              }}
            >
              <button className="item" onClick={() => go("product", n)}>
                <span>{title(n)}</span>4 × 355ml　　 $19.99
                <em>{t("Discover this product", "Découvrir")}</em>
              </button>
              <button
                className="round quick"
                aria-label={"Add " + title(n)}
                onClick={() => add(n, 4, 1, 0)}
              >
                ＋
              </button>
            </div>
          ))}
        </div>
      </section>
      <footer id="play">
        <Game t={t} />
        <div>
          © MANA Yerba Maté
          <button onClick={() => go()}>
            {t("Back to top", "Retour en haut")} ↑
          </button>
        </div>
      </footer>
      <dialog
        ref={dialog}
        onCancel={() => P("")}
        onClick={(e) => {
          if (e.target === dialog.current) P("");
        }}
      >
        <section>
          {icon("close", () => P(""))}
          {panel === "user" ? (
            <>
              <h2>{t("Your profile", "Votre profil")}</h2>
              <p>{t("Saved on this device", "Enregistré sur cet appareil")}</p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  N(e.target.elements.nickname.value.trim());
                  P("");
                }}
              >
                <input
                  name="nickname"
                  aria-label="Name"
                  placeholder={t("Your name", "Votre nom")}
                  defaultValue={name}
                  maxLength="35"
                />
                <button className="buy">{t("Save", "Enregistrer")}</button>
              </form>
            </>
          ) : (
            <>
              <h2>
                {panel === "review"
                  ? t("Order preview", "Aperçu")
                  : t("Your cart", "Panier")}
              </h2>
              {name && (
                <p>
                  {t("Hi", "Bonjour")} {name}!
                </p>
              )}
              {cart.map(({ key, n, q, k, s }) => (
                <div className="line" key={key}>
                  <img src={"/can" + n + ".webp"} alt="" />
                  <div>
                    {title(n)}
                    <p>
                      {k} × 355ml{" "}
                      {s > 0 &&
                        t(
                          "every " + s + " weeks",
                          "toutes les " + s + " semaines",
                        )}
                    </p>
                    {panel === "cart"
                      ? step(q, (v) =>
                          C(
                            cart
                              .map((x) => (x.key === key ? { ...x, q: v } : x))
                              .filter((x) => x.q),
                          ),
                        )
                      : "× " + q}
                  </div>
                  ${(price(k) * q).toFixed(2)}
                </div>
              ))}
              {count ? (
                <>
                  <p>
                    Total　$
                    {cart.reduce(
                      (v, x) => v + Math.round(price(x.k) * 100) * x.q,
                      0,
                    ) / 100}
                  </p>
                  {panel === "cart" ? (
                    <button className="buy" onClick={() => P("review")}>
                      {t("Review order", "Vérifier")}
                    </button>
                  ) : (
                    <>
                      <p>
                        {t(
                          "Demo store. Payments are disabled.",
                          "Boutique démo. Paiement désactivé.",
                        )}
                      </p>
                      <button className="buy" onClick={() => P("cart")}>
                        {t("Edit cart", "Modifier")}
                      </button>
                    </>
                  )}
                </>
              ) : (
                <>
                  <p>{t("Your cart is empty.", "Votre panier est vide.")}</p>
                  <button className="buy" onClick={() => go("shop")}>
                    {t("Shop all", "Tout voir")}
                  </button>
                </>
              )}
            </>
          )}
        </section>
      </dialog>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);

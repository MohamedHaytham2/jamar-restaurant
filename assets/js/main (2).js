/* Jamar — Fire Kitchen & Grill */
(() => {
  "use strict";

  const EGP = (n) => "EGP " + n.toLocaleString("en-EG");
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------------- Menu data ---------------- */
  const MENU = [
    { id: "p1", cat: "pizza", catLabel: "Wood-fired pizza", name: "Margherita", price: 140,
      desc: "Tomato sauce, mozzarella and fresh basil on a 48-hour dough.",
      img: "assets/img/pizza-margherita.jpg", alt: "Margherita pizza",
      specs: ["San Marzano tomato", "Fior di latte mozzarella", "Fresh basil", "48h dough"],
      meta: "Wood-fired · 12 min", hot: true },
    { id: "p2", cat: "pizza", catLabel: "Wood-fired pizza", name: "Pepperoni", price: 180,
      desc: "Beef pepperoni, mozzarella and a little chilli honey on the edge.",
      img: "assets/img/pizza-pepperoni.jpg", alt: "Pepperoni pizza",
      specs: ["Beef pepperoni", "Mozzarella", "Chilli honey", "Oregano"],
      meta: "Wood-fired · 12 min", hot: true },
    { id: "p3", cat: "pizza", catLabel: "Wood-fired pizza", name: "BBQ Chicken", price: 190,
      desc: "Grilled chicken, red onion and smoky BBQ sauce over melted mozzarella.",
      img: "assets/img/pizza-bbq-chicken.jpg", alt: "BBQ chicken pizza",
      specs: ["Grilled chicken", "Smoky BBQ sauce", "Red onion", "Mozzarella"],
      meta: "Wood-fired · 14 min" },

    { id: "b1", cat: "burger", catLabel: "Smashed burgers", name: "Classic", price: 130,
      desc: "Beef patty, cheddar, lettuce, tomato and house sauce in a toasted bun.",
      img: "assets/img/burger-classic.jpg", alt: "Classic cheeseburger",
      specs: ["120g beef patty", "Cheddar", "Lettuce & tomato", "House sauce"],
      meta: "Griddled · 9 min" },
    { id: "b2", cat: "burger", catLabel: "Smashed burgers", name: "Double Smash", price: 175,
      desc: "Two smashed patties, double cheddar, pickles and onion.",
      img: "assets/img/burger-double-smash.jpg", alt: "Double smash burger",
      specs: ["2 × 90g patties", "Double cheddar", "Pickles", "Caramelised onion"],
      meta: "Griddled · 11 min", hot: true },
    { id: "b3", cat: "burger", catLabel: "Smashed burgers", name: "Jalapeño", price: 160,
      desc: "Beef, cheese and a heap of jalapeños with a smoky mayo.",
      img: "assets/img/burger-jalapeno.jpg", alt: "Jalapeño burger",
      specs: ["Beef patty", "Cheese", "Jalapeños", "Smoky mayo"],
      meta: "Griddled · 10 min" },

    { id: "s1", cat: "shawarma", catLabel: "Charcoal shawarma", name: "Chicken Shawarma", price: 90,
      desc: "Charcoal chicken, garlic sauce and pickles rolled in warm bread.",
      img: "assets/img/shawarma-chicken.jpg", alt: "Chicken shawarma wrap",
      specs: ["Charcoal chicken", "Garlic sauce", "Pickles", "Saj bread"],
      meta: "Carved to order · 6 min", hot: true },
    { id: "s2", cat: "shawarma", catLabel: "Charcoal shawarma", name: "Beef Shawarma", price: 120,
      desc: "Beef shawarma with tahini, onion and parsley.",
      img: "assets/img/shawarma-beef.jpg", alt: "Beef shawarma wrap",
      specs: ["Beef shawarma", "Tahini", "Onion & parsley", "Saj bread"],
      meta: "Carved to order · 6 min" },

    { id: "c1", cat: "crepe", catLabel: "Crepes", name: "Zinger Crepe", price: 115,
      desc: "Crispy chicken, mozzarella and a drizzle of house sauce, folded hot.",
      img: "assets/img/crepe-zinger.jpg", alt: "Crispy chicken crepe",
      specs: ["Crispy chicken", "Mozzarella", "House sauce", "Folded to order"],
      meta: "Pressed · 8 min" },
    { id: "c2", cat: "crepe", catLabel: "Crepes", name: "Nutella & Banana", price: 80,
      desc: "Nutella, banana slices and a dust of sugar. The sweet one.",
      img: "assets/img/crepe-nutella.jpg", alt: "Nutella and banana crepe",
      specs: ["Nutella", "Banana", "Icing sugar", "Warm crepe"],
      meta: "Pressed · 7 min" },

    { id: "j1", cat: "juice", catLabel: "Fresh juices", name: "Lemon & Mint", price: 45,
      desc: "Fresh lemon, mint and crushed ice. Cold, sharp, endless.",
      img: "assets/img/juice-lemon-mint.jpg", alt: "Lemon and mint juice",
      specs: ["Fresh lemon", "Mint", "Crushed ice", "No added sugar"],
      meta: "Fresh bar · 3 min" },
    { id: "j2", cat: "juice", catLabel: "Fresh juices", name: "Mango", price: 60,
      desc: "Ripe mango blended thick with a little ice. Nothing from a carton.",
      img: "assets/img/juice-mango.jpg", alt: "Fresh mango juice",
      specs: ["Ripe mango", "Ice", "No syrup", "Served cold"],
      meta: "Fresh bar · 3 min" }
  ];

  const ICON = {
    all: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c2.4 3 4.6 4.6 4.6 8.2a4.6 4.6 0 0 1-9.2 0c0-2.3 1.4-3.1 2.3-5.3.8 1.5 1.5 1.7 1.5 3.1.8-1.5.8-3 .8-6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    pizza: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5 20 9l-8.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="10" cy="10" r="1" fill="currentColor"/><circle cx="13.5" cy="12.5" r="1" fill="currentColor"/></svg>',
    burger: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10.5h16M4 14h16M6 17.5h12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M5 10.5c0-3 3-5 7-5s7 2 7 5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>',
    shawarma: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 6.5 18 9.5l-4 10-8.5-4Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 9.5 15 11" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
    crepe: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M8 14c2.5 1.6 5.5 1.6 8 0" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    juice: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.5 4.5h9L15 20h-6Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M8.2 9.5h7.6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>'
  };
  const CATS = [
    { id: "all", label: "All", icon: ICON.all },
    { id: "pizza", label: "Pizza", icon: ICON.pizza },
    { id: "burger", label: "Burgers", icon: ICON.burger },
    { id: "shawarma", label: "Shawarma", icon: ICON.shawarma },
    { id: "crepe", label: "Crepes", icon: ICON.crepe },
    { id: "juice", label: "Juices", icon: ICON.juice }
  ];

  const DELIVERY_FEE = 25;
  const FREE_DELIVERY_FROM = 250;

  /* ---------------- Cart ---------------- */
  const CART_KEY = "jamar-cart-v1";
  let cart = [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) cart = JSON.parse(raw).filter((l) => MENU.some((m) => m.id === l.id) && l.q > 0);
  } catch (e) { cart = []; }

  const saveCart = () => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) {}
  };
  const itemById = (id) => MENU.find((m) => m.id === id);
  const cartCount = () => cart.reduce((s, l) => s + l.q, 0);
  const subtotal = () => cart.reduce((s, l) => s + l.q * itemById(l.id).price, 0);
  const deliveryFee = () => (subtotal() === 0 || subtotal() >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE);
  const grandTotal = () => subtotal() + deliveryFee();

  /* ---------------- Menu render ---------------- */
  const pillsEl = $("#pills");
  const gridEl = $("#menuGrid");
  let activeCat = "all";

  const renderPills = () => {
    pillsEl.innerHTML = CATS.map((c) => {
      const n = c.id === "all" ? MENU.length : MENU.filter((m) => m.cat === c.id).length;
      return `<button class="pill-btn" type="button" role="tab" data-cat="${c.id}" aria-selected="${c.id === activeCat}">
        <span class="pill-ico">${c.icon}</span>${c.label}<span class="n">(${n})</span>
      </button>`;
    }).join("");
  };

  const renderGrid = () => {
    const items = activeCat === "all" ? MENU : MENU.filter((m) => m.cat === activeCat);
    if (!items.length) {
      gridEl.innerHTML = `<p class="empty">Nothing in this category yet.</p>`;
      return;
    }
    gridEl.innerHTML = items.map((m) => `
      <article class="card" data-id="${m.id}">
        <div class="card-media">
          <img src="${m.img}" alt="${m.alt}" width="1000" height="750" loading="lazy">
          <span class="price-badge">${EGP(m.price)}</span>
        </div>
        <div class="card-body">
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div class="card-meta"><span>${m.meta}</span></div>
          <div class="card-foot">
            <button class="link-btn" type="button" data-open="${m.id}">View &amp; order
              <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true"><path d="M5 12h13M13 6.5 18.5 12 13 17.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button class="add-btn" type="button" data-add="${m.id}" aria-label="Add ${m.name} to cart">+</button>
          </div>
        </div>
      </article>`).join("");
  };

  pillsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    activeCat = b.dataset.cat;
    renderPills();
    renderGrid();
  });

  gridEl.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { addToCart(add.dataset.add, 1); return; }
    const open = e.target.closest("[data-open]");
    if (open) openItem(open.dataset.open);
    else {
      const card = e.target.closest(".card");
      if (card) openItem(card.dataset.id);
    }
  });

  /* ---------------- Item dialog ---------------- */
  const dlg = $("#itemDialog");
  let current = null;
  const qtyInput = $("#qtyInput");

  function openItem(id) {
    const m = itemById(id);
    if (!m) return;
    current = m;
    $("#itemImg").src = m.img;
    $("#itemImg").alt = m.alt;
    $("#itemName").textContent = m.name;
    $("#itemCat").textContent = m.catLabel;
    $("#itemDesc").textContent = m.desc;
    $("#itemPrice").textContent = EGP(m.price);
    $("#itemSpecs").innerHTML = m.specs.map((s) => `<li>${s}</li>`).join("");
    qtyInput.value = 1;
    syncAddTotal();
    if (typeof dlg.showModal === "function") dlg.showModal();
    else dlg.setAttribute("open", "");
  }
  const closeDialog = () => { if (dlg.open) dlg.close(); };
  $("#itemClose").addEventListener("click", closeDialog);
  dlg.addEventListener("click", (e) => { if (e.target === dlg) closeDialog(); });

  const syncAddTotal = () => {
    if (!current) return;
    const q = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1));
    $("#addTotal").textContent = EGP(current.price * q);
  };
  qtyInput.addEventListener("input", syncAddTotal);
  $("#qtyPlus").addEventListener("click", () => { qtyInput.value = Math.min(20, (parseInt(qtyInput.value, 10) || 1) + 1); syncAddTotal(); });
  $("#qtyMinus").addEventListener("click", () => { qtyInput.value = Math.max(1, (parseInt(qtyInput.value, 10) || 1) - 1); syncAddTotal(); });

  $("#addToCart").addEventListener("click", () => {
    if (!current) return;
    const q = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1));
    addToCart(current.id, q);
    closeDialog();
    openDrawer();
  });

  $("#orderNow").addEventListener("click", () => {
    if (!current) return;
    const q = Math.min(20, Math.max(1, parseInt(qtyInput.value, 10) || 1));
    addToCart(current.id, q);
    closeDialog();
    closeDrawer();
    document.getElementById("order").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => { const n = document.querySelector('#orderForm [name="name"]'); if (n) n.focus({ preventScroll: true }); }, 600);
  });

  /* ---------------- Cart ops ---------------- */
  function addToCart(id, q) {
    const line = cart.find((l) => l.id === id);
    if (line) line.q = Math.min(20, line.q + q);
    else cart.push({ id, q });
    saveCart(); renderCart();
    toast(`${itemById(id).name} added to your cart`);
  }
  function setQty(id, q) {
    const line = cart.find((l) => l.id === id);
    if (!line) return;
    line.q = q;
    if (line.q <= 0) cart = cart.filter((l) => l.id !== id);
    saveCart(); renderCart();
  }
  function removeLine(id) {
    cart = cart.filter((l) => l.id !== id);
    saveCart(); renderCart();
  }

  const drawer = $("#cartDrawer");
  const backdrop = $("#drawerBackdrop");

  // the cart drawer says aria-modal, so the page behind it must not be reachable
  const pageBehind = () => document.querySelectorAll("header, main, footer");
  let drawerToken = 0;
  function openDrawer() {
    const token = ++drawerToken;
    drawer.hidden = false;
    backdrop.hidden = false;
    document.body.style.overflow = "hidden";
    pageBehind().forEach((el) => { el.inert = true; });
    requestAnimationFrame(() => {
      if (token !== drawerToken) return; // closed again before the frame landed
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      $("#drawerClose").focus({ preventScroll: true });
    });
  }
  function closeDrawer() {
    drawerToken++;
    drawer.classList.remove("is-open");
    backdrop.classList.remove("is-open");
    document.body.style.overflow = "";
    pageBehind().forEach((el) => { el.inert = false; });
    const back = $("#cartBtn");
    if (back) back.focus({ preventScroll: true });
    setTimeout(() => { if (!drawer.classList.contains("is-open")) { drawer.hidden = true; backdrop.hidden = true; } }, 280);
  }
  $("#cartBtn").addEventListener("click", openDrawer);
  $("#drawerClose").addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });

  function renderCart() {
    $("#cartCount").textContent = cartCount();
    const body = $("#cartLines");
    if (!cart.length) {
      body.innerHTML = `<p class="cart-empty">Your cart is empty.<br>Pick something from the menu.</p>`;
    } else {
      body.innerHTML = cart.map((l) => {
        const m = itemById(l.id);
        return `<div class="line">
          <img src="${m.img}" alt="" width="52" height="52">
          <div class="line-main"><b>${m.name}</b><span>${EGP(m.price)} each</span></div>
          <div class="line-qty">
            <button type="button" data-dec="${l.id}" aria-label="One less ${m.name}">−</button>
            <span>${l.q}</span>
            <button type="button" data-inc="${l.id}" aria-label="One more ${m.name}">+</button>
          </div>
          <button class="line-remove" type="button" data-del="${l.id}" aria-label="Remove ${m.name}">×</button>
        </div>`;
      }).join("");
    }
    const fee = deliveryFee();
    $("#cartTotals").innerHTML = `
      <div class="row"><span>Subtotal</span><span>${EGP(subtotal())}</span></div>
      <div class="row"><span>Delivery</span><span>${fee === 0 ? "Free" : EGP(fee)}</span></div>
      <div class="grand"><span>Total</span><span>${EGP(grandTotal())}</span></div>`;
    renderPreview();
  }

  $("#cartLines").addEventListener("click", (e) => {
    const inc = e.target.closest("[data-inc]");
    const dec = e.target.closest("[data-dec]");
    const del = e.target.closest("[data-del]");
    if (inc) { const l = cart.find((x) => x.id === inc.dataset.inc); setQty(l.id, Math.min(20, l.q + 1)); }
    if (dec) { const l = cart.find((x) => x.id === dec.dataset.dec); setQty(l.id, l.q - 1); }
    if (del) removeLine(del.dataset.del);
  });

  $("#clearCart").addEventListener("click", () => {
    cart = []; saveCart(); renderCart();
    toast("Cart cleared");
  });

  $("#checkoutBtn").addEventListener("click", () => {
    closeDrawer();
    document.getElementById("order").scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => { const n = document.querySelector('#orderForm [name="name"]'); if (n) n.focus({ preventScroll: true }); }, 600);
  });

  function renderPreview() {
    const box = $("#cartPreview");
    if (!box) return;
    if (!cart.length) {
      box.innerHTML = `<p class="muted">Your cart is empty — add something from the menu.</p>`;
      return;
    }
    box.innerHTML = `<ul>${cart.map((l) => {
      const m = itemById(l.id);
      return `<li><span><b>${l.q} ×</b> ${m.name}</span><span>${EGP(l.q * m.price)}</span></li>`;
    }).join("")}</ul>
    <div class="sum"><span>Total with delivery</span><span>${EGP(grandTotal())}</span></div>`;
  }

  /* ---------------- Toast ---------------- */
  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------------- Hero slider ---------------- */
  const SLIDES = [
    { img: "assets/img/hero-pizza.jpg", alt: "A wood-fired pizza fresh out of the oven", badge: "Chef's special #1",
      title: "Signature wood-fired pizza", desc: "48-hour dough, crushed tomato and mozzarella, blistered in a 400°C oven." },
    { img: "assets/img/hero-grill.jpg", alt: "Meat searing over open charcoal", badge: "Straight off the grill",
      title: "Charcoal, every night", desc: "Kofta, chicken and vegetables over live coals, turned by hand until they're just right." },
    { img: "assets/img/hero-shawarma.jpg", alt: "Shawarma spit turning", badge: "Carved to order",
      title: "Shawarma, stacked fresh", desc: "Marinated overnight, stacked each morning and carved into warm bread as you order." }
  ];
  let slideIx = 0, slideTimer = null, progressTimer = null, progress = 0;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const SLIDE_MS = 6000;

  function showSlide(i) {
    slideIx = (i + SLIDES.length) % SLIDES.length;
    const s = SLIDES[slideIx];
    const img = $("#slideImg");
    img.src = s.img; img.alt = s.alt;
    $("#slideBadge").textContent = s.badge;
    $("#slideTitle").textContent = s.title;
    $("#slideDesc").textContent = s.desc;
    progress = 0;
    const bar = $("#progressBar");
    if (bar) bar.style.width = "0%";
    restartTimer();
  }
  function restartTimer() {
    clearInterval(slideTimer); clearInterval(progressTimer);
    if (reduceMotion) return;
    progress = 0;
    progressTimer = setInterval(() => {
      progress += 100 / (SLIDE_MS / 100);
      const bar = $("#progressBar");
      if (bar) bar.style.width = Math.min(100, progress) + "%";
    }, 100);
    slideTimer = setTimeout(() => showSlide(slideIx + 1), SLIDE_MS);
  }
  $("#slideNext").addEventListener("click", () => showSlide(slideIx + 1));
  $("#slidePrev").addEventListener("click", () => showSlide(slideIx - 1));

  /* ---------------- Nav ---------------- */
  const nav = $("#nav");
  const navToggle = $("#navToggle");
  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  $("#navLinks").addEventListener("click", (e) => {
    if (e.target.tagName === "A") { nav.classList.remove("is-open"); navToggle.setAttribute("aria-expanded", "false"); }
  });

  const sections = ["top", "menu", "place", "order"];
  const navLinks = $$("#navLinks a");
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });

  /* ---------------- Reveal on scroll ---------------- */
  document.documentElement.classList.add("reveal-ready");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); ro.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    $$(".reveal").forEach((el) => ro.observe(el));
  } else {
    $$(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ---------------- Forms (demo only) ---------------- */
  function handleDemo(form, label) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const note = form.querySelector("[data-note]");
      const required = $$("[required]", form);
      const missing = required.filter((f) => !f.value.trim());
      if (missing.length) {
        missing[0].focus();
        note.hidden = false;
        note.textContent = "Please fill in the highlighted fields first.";
        return;
      }

      // a phone number has to be a phone number, not "abc"
      const phoneField = form.querySelector('[name="phone"]');
      const digits = (phoneField.value || "").replace(/[^\d]/g, "");
      if (digits.length < 10 || digits.length > 15) {
        phoneField.focus();
        note.hidden = false;
        note.textContent = "Please enter a phone number we can call you on, like 01012345678.";
        return;
      }

      // a table cannot be booked in the past
      if (form.id === "bookForm") {
        const when = form.querySelector('[name="date"]');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const picked = new Date(when.value + "T00:00:00");
        if (!when.value || isNaN(picked) || picked < today) {
          when.focus();
          note.hidden = false;
          note.textContent = "Please pick today or a later date for the table.";
          return;
        }
      }
      const name = form.querySelector('[name="name"]').value.trim().split(" ")[0];
      note.hidden = false;
      if (form.id === "orderForm") {
        const n = cartCount();
        note.textContent = n
          ? `Thanks ${name} — this is a demo, so nothing was sent. Your order of ${n} item${n > 1 ? "s" : ""} (${EGP(grandTotal())}) would go straight to the kitchen.`
          : `Thanks ${name} — this is a demo, so nothing was sent. Add something from the menu to see the order summary here.`;
      } else {
        const guests = form.querySelector('[name="guests"]').value;
        const date = form.querySelector('[name="date"]').value;
        const time = form.querySelector('[name="time"]').value;
        note.textContent = `Thanks ${name} — this is a demo, so no table was booked. ${guests}, ${date || "your date"} at ${time} would be held for 20 minutes.`;
      }
      toast("Demo form — nothing was sent");
    });
  }
  handleDemo($("#orderForm"), "order");
  handleDemo($("#bookForm"), "book");

  // default the reservation date to today
  const dateField = document.querySelector('#bookForm [name="date"]');
  if (dateField) {
    const d = new Date();
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    dateField.value = iso;
    dateField.min = iso;
  }

  /* ---------------- Boot ---------------- */
  $("#year").textContent = new Date().getFullYear();
  renderPills();
  renderGrid();
  renderCart();
  showSlide(0);
})();

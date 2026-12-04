(() => {
  'use strict';

  const money = (value) => new Intl.NumberFormat('en-IN', {
    style: 'currency', currency: 'INR', maximumFractionDigits: 0
  }).format(value);

  const icons = {
    bowl: '<path d="M3 10h18c0 6-4 10-9 10S3 16 3 10Z"/><path d="M8 6c-2-2 2-2 0-4M12 6c-2-2 2-2 0-4M16 6c-2-2 2-2 0-4M5 21h14"/>',
    coffee: '<path d="M4 8h12v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8Zm12 1h2a3 3 0 1 1 0 6h-2M7 3v2M11 3v2M3 23h15"/>',
    salad: '<path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M7 12c-3-3-1-8 2-6 0-5 5-5 6-1 4-2 6 2 3 7M11 12V7M14 12l3-4"/>',
    wrap: '<path d="m6 6 12 1-3 14H9L6 6Z"/><path d="M6 6c-2-4 3-6 5-2 2-5 7-2 7 3M7 12l9 1M9 20l6-6"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    qr: '<path d="M3 3h6v6H3zM15 3h6v6h-6zM3 15h6v6H3zM15 15h2v2h-2zM19 15h2v6h-4v-2h-2M12 3v9H3M12 15v6M15 12h6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    receipt: '<path d="M6 3h12v19l-3-2-3 2-3-2-3 2V3ZM9 8h6M9 12h6M9 16h3"/>',
    chart: '<path d="M4 3v17h17M8 15v-4M13 15V7M18 15V4"/>',
    message: '<path d="M21 11a9 9 0 0 1-9 9 10 10 0 0 1-4-1l-5 2 2-5a9 9 0 1 1 16-5Z"/><path d="M8 10h8M8 14h5"/>',
    leaf: '<path d="M20 3c1 10-3 17-10 16-7-1-7-11 0-12 5 0 7-1 10-4ZM5 22 17 9"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    bag: '<path d="M5 7h14l2 14H3L5 7ZM8 7V5a4 4 0 0 1 8 0v2"/>'
  };
  const icon = (name, extraClass = '') => `<svg class="ui-icon ${extraClass}" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.bowl}</svg>`;

  const menu = [
    { id: 'bowl', name: 'Protein bowl', category: 'Kitchen favourite', price: 249, icon: 'bowl' },
    { id: 'wrap', name: 'Paneer wrap', category: 'Freshly prepared', price: 179, icon: 'wrap' },
    { id: 'salad', name: 'Garden salad', category: 'Fresh & colourful', price: 199, icon: 'salad' },
    { id: 'coffee', name: 'Iced coffee', category: 'Something to sip', price: 129, icon: 'coffee' }
  ];
  const modules = {
    pos: { title: 'Good food. Faster billing.', description: 'Keep your menu, orders and billing together. A simpler counter for your team, a smoother checkout for your guests.', role: 'Your billing buddy', icon: 'receipt', label: 'Billing & POS' },
    qr: { title: 'One scan. Order sorted.', description: 'Let guests explore the menu, choose their favourites and pay from their phone. Orders go straight to the kitchen.', role: 'Your ordering buddy', icon: 'qr', label: 'QR ordering' },
    kitchen: { title: 'A kitchen that stays in sync.', description: 'Bring incoming orders into one clear flow. Your team marks a meal prepared, and the guest knows it is ready to collect.', role: 'Your kitchen buddy', icon: 'bowl', label: 'Kitchen flow' },
    inventory: { title: 'Stock that keeps up with service.', description: 'Banana Box links ingredients to orders, tracks recipe and plate costs, raises vendor purchase orders and records waste.', role: 'Your stock buddy', icon: 'leaf', label: 'Inventory' },
    whatsapp: { title: 'Keep the conversation cooking.', description: 'Send menu links, collect feedback and share your latest offers through WhatsApp. Stay connected beyond the visit.', role: 'Your customer buddy', icon: 'message', label: 'WhatsApp' },
    reports: { title: 'Your business, at a glance.', description: 'Explore sales, staff performance, expenses, GST summaries and daily profit and loss in one view.', role: 'Your numbers buddy', icon: 'chart', label: 'Reports' }
  };
  const characterDetails = {
    pos: { file: 'pos-v2.webp', width: 1254, height: 1254, label: 'Consider it handled.', greeting: 'You focus on the guests. I’ll keep the counter moving.' },
    qr: { file: 'qr-v2.webp', width: 1254, height: 1254, label: 'One scan. Sorted.', greeting: 'Scan, choose, enjoy. I’ll show you the way.' },
    kitchen: { file: 'kitchen-v2.webp', width: 1254, height: 1254, label: 'Freshly in sync.', greeting: 'Order received. Apron on. Let’s get cooking!' },
    inventory: { file: 'inventory-v2.webp', width: 1254, height: 1254, label: 'Stock, in sight.', greeting: 'Let’s keep an eye on the kitchen essentials.' },
    whatsapp: { file: 'whatsapp-v2.webp', width: 1086, height: 1448, label: 'Keep in touch.', greeting: 'A great meal deserves a friendly follow-up.' },
    reports: { file: 'reports-v2.webp', width: 1254, height: 1254, label: 'The clearer picture.', greeting: 'Your numbers are here. Let’s see what’s cooking.' }
  };
  const ecosystemProducts = {
    boss: {
      name: 'Banana Boss', role: 'Owner command centre', image: 'manager-v2.webp', alt: 'Banana Boss owner character', label: 'Your business, in view.',
      description: 'See the whole business, manage every outlet and make decisions with your restaurant’s numbers in view.',
      features: [
        ['Live outlet dashboard', 'Revenue, orders and tables across your locations.'],
        ['Central menu control', 'Push menus, modifiers, images and prices across outlets.'],
        ['Customer insights', 'View guest history, preferences and spend.'],
        ['Reports you can use', 'Sales, staff, item and hourly reports, PDF export, expenses, GST summaries and daily profit and loss.'],
        ['Access & tax settings', 'Manage roles, permissions, CGST, SGST and VAT.'],
        ['Payments & cloud sync', 'Cash, UPI, cards, split or custom modes, with cloud sync.']
      ]
    },
    terminal: {
      name: 'Banana Terminal', role: 'Cashier POS', image: 'pos-v2.webp', alt: 'Banana Terminal cashier character with a point of sale terminal', label: 'Keep the counter moving.',
      description: 'Handle the bill, the table and the kitchen ticket from one connected cashier workspace.',
      features: [
        ['Flexible billing', 'Modify items and quantities mid-order; apply flat or percentage discounts to an item or bill.'],
        ['Printers & kitchen routing', 'Connect thermal receipt, kitchen and bar printers. Route KOTs by station.'],
        ['Visual table management', 'Assign, transfer and close tables from your floor view.'],
        ['Split & merge bills', 'Split by item, seat or amount, or bring bills together.'],
        ['Offline service', 'Keep billing, printing and sending KOTs without internet.'],
        ['Pending dues', 'Keep unpaid amounts in view for follow-up and settlement.']
      ]
    },
    serve: {
      name: 'Banana Serve', role: 'Captain app', image: 'qr-v2.webp', alt: 'Banana Serve captain character holding a digital menu', label: 'Right there at the table.',
      description: 'Give your floor team a clear view of tables and a direct connection to the kitchen and cashier.',
      features: [
        ['Tableside ordering', 'Take guest orders at the table using the captain app.'],
        ['Colour-coded floor map', 'See table status and choose where to serve next.'],
        ['Instant KOT confirmation', 'Know when the kitchen has received an order ticket.'],
        ['Whole-order transfers', 'Move a table and its entire order together.'],
        ['Offline order queue', 'Queue orders without internet and sync when connected.'],
        ['Bill requests', 'Notify the cashier when your guest is ready for the bill.']
      ]
    },
    box: {
      name: 'Banana Box', role: 'Inventory & food cost', image: 'inventory-v2.webp', alt: 'Banana Box inventory character carrying fresh ingredients', label: 'Every ingredient counts.',
      description: 'Connect ingredients, recipes and purchasing to see what is in stock and what each plate costs.',
      features: [
        ['Live ingredient stock', 'Automatically deduct recipe ingredients with each order.'],
        ['Recipe & plate costing', 'Track recipe cost, cost per plate and food cost percentage.'],
        ['Vendor purchase orders', 'Send threshold-based purchase orders to vendors through WhatsApp.'],
        ['Waste tracking', 'Record waste and keep ingredient losses in view.'],
        ['Food cost vs revenue', 'See ingredient costs alongside the revenue they support.'],
        ['Timely stock alerts', 'Keep up with low stock, expiry dates and cost spikes.']
      ]
    }
  };
  const state = {
    module: 'pos', cart: {}, qrCart: {}, qrPlaced: false, chat: 'menu', period: '7',
    orders: [{ id: '1042', name: 'Protein bowl × 2', type: 'Dine-in · Table 04', stage: 0 }, { id: '1041', name: 'Paneer wrap × 1', type: 'QR · Takeaway', stage: 1 }, { id: '1040', name: 'Garden salad × 2', type: 'Dine-in · Table 02', stage: 2 }],
    stock: [{ name: 'Paneer', quantity: 2, unit: 'kg', level: 22 }, { name: 'Brown rice', quantity: 12, unit: 'kg', level: 76 }, { name: 'Fresh vegetables', quantity: 8, unit: 'kg', level: 61 }]
  };
  const total = (cart) => menu.reduce((sum, item) => sum + item.price * (cart[item.id] || 0), 0);
  const count = (cart) => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);

  function topbar(name, badge) {
    return `<div class="demo-topbar"><span class="demo-brand">${icon(modules[state.module].icon)} ${name}</span><span class="demo-pill">${badge}</span></div>`;
  }

  function cartLines(cart) {
    return menu.filter((item) => cart[item.id]).map((item) => `<div class="cart-line"><span>${item.name}<small> × ${cart[item.id]}</small></span><strong>${money(item.price * cart[item.id])}</strong></div>`).join('');
  }

  function renderPos() {
    const amount = total(state.cart);
    return topbar('The Banana Kitchen', 'Counter 01') + `<div class="demo-body pos-layout"><div><div class="demo-section-heading"><strong>Today’s menu</strong><span class="demo-muted">4 items</span></div><div class="demo-menu">${menu.map((item) => `<button class="menu-item" data-add="${item.id}" aria-label="Add ${item.name} for ${money(item.price)}"><span class="menu-item-icon">${icon(item.icon)}</span><strong>${item.name}</strong><span class="demo-muted">${item.category}</span><span class="menu-item-bottom"><b>${money(item.price)}</b><span class="menu-item-plus">${icon('plus')}</span></span></button>`).join('')}</div></div><div class="demo-cart"><div class="demo-section-heading"><strong>Current order</strong><button class="demo-text-btn" data-clear-cart ${amount ? '' : 'disabled'}>Clear</button></div><span class="demo-muted">Table 04 · Dine-in</span><div class="cart-items" aria-live="polite">${amount ? cartLines(state.cart) : `<div class="cart-empty">${icon('bag')}<p>Something delicious?</p><span>Tap a menu item to start an order.</span></div>`}</div><div class="cart-total"><span>Total</span><strong>${money(amount)}</strong></div><button class="demo-btn" data-bill ${amount ? '' : 'disabled'}>Create sample bill</button><p class="demo-muted demo-inline-status" id="pos-status" role="status"></p></div></div>`;
  }

  function renderQr() {
    if (state.qrPlaced) {
      return topbar('QR ordering', 'Takeaway') + `<div class="demo-body qr-success"><span class="success-icon">${icon('check')}</span><span class="demo-pill">Sample order #1043</span><h3>You order. We get cooking.</h3><p>Your sample order has reached the kitchen.</p><div class="order-progress"><span class="completed">${icon('check')} Order received</span><span>${icon('clock')} Being prepared</span><span>${icon('bag')} Ready to collect</span></div><p class="demo-muted">${count(state.qrCart)} items · ${money(total(state.qrCart))} · Demo payment confirmed</p><button class="demo-btn" data-qr-reset>Try another order</button></div>`;
    }
    return topbar('Your menu, on their phone', 'Scan · Choose · Pay') + `<div class="demo-body qr-layout"><div class="qr-intro"><span class="menu-item-icon">${icon('qr')}</span><h3>Skip the queue.<br>Pick your favourites.</h3><p class="demo-muted">An example of what your guests see after scanning.</p><span class="demo-pill">The Banana Kitchen</span></div><div class="qr-menu">${menu.slice(0, 3).map((item) => `<div class="qr-menu-row"><span class="menu-item-icon">${icon(item.icon)}</span><span><strong>${item.name}</strong><small class="demo-muted">${money(item.price)}</small></span><button class="demo-btn-small" data-qr-add="${item.id}" aria-label="Add ${item.name}">${state.qrCart[item.id] ? `Added ${state.qrCart[item.id]}` : '+ Add'}</button></div>`).join('')}<div class="cart-total" aria-live="polite"><span>${count(state.qrCart)} items</span><strong>${money(total(state.qrCart))}</strong></div><button class="demo-btn" data-qr-order ${count(state.qrCart) ? '' : 'disabled'}>Place sample order</button><p class="demo-muted">Interactive preview · no payment is collected</p></div></div>`;
  }

  function renderKitchen() {
    const labels = ['New order', 'Preparing', 'Ready to collect'];
    const actions = ['Start preparing', 'Mark ready', 'Completed'];
    return topbar('Kitchen display', '3 sample orders') + `<div class="demo-body"><div class="demo-section-heading"><strong>A clear view of every order</strong><span class="demo-muted">Lunch service</span></div><div class="order-grid">${state.orders.map((order) => `<article class="order-card stage-${order.stage}"><div class="demo-section-heading"><strong>#${order.id}</strong>${icon(order.stage === 2 ? 'check' : 'clock')}</div><span class="order-status stage-${order.stage}">${labels[order.stage]}</span><h3>${order.name}</h3><p class="demo-muted">${order.type}</p><div class="order-card-foot"><span class="demo-muted">${order.stage === 2 ? 'Guest notified' : order.stage === 1 ? 'In the kitchen' : 'Just received'}</span><button class="demo-btn-small" data-advance-order="${order.id}" ${order.stage === 2 ? 'disabled' : ''}>${actions[order.stage]}</button></div></article>`).join('')}</div><p class="demo-muted demo-hint">${icon('check')} Try moving an order from the counter to ready.</p><p class="sr-only" role="status">${state.orders.map((order) => `Order ${order.id}: ${labels[order.stage]}`).join('. ')}</p></div>`;
  }

  function renderInventory() {
    const low = state.stock.filter((item) => item.level < 30).length;
    return topbar('Kitchen inventory', low ? `${low} item needs attention` : 'Stock updated') + `<div class="demo-body"><div class="demo-section-heading"><strong>Your everyday essentials</strong><span class="demo-muted">Sample stock</span></div><div class="stock-list">${state.stock.map((item, index) => `<div class="stock-row"><span class="menu-item-icon">${icon(index === 2 ? 'salad' : 'leaf')}</span><div class="stock-info"><strong>${item.name}</strong><div class="stock-meter"><span class="${item.level < 30 ? 'stock-low' : ''}" style="width:${item.level}%"></span></div></div><span class="stock-quantity"><strong>${item.quantity} ${item.unit}</strong><small class="${item.level < 30 ? 'stock-warning' : 'demo-muted'}">${item.level < 30 ? 'Running low' : 'In stock'}</small></span><button class="demo-btn-small" data-restock="${index}" ${item.level > 90 ? 'disabled' : ''}>${item.level > 90 ? 'Updated' : 'Restock'}</button></div>`).join('')}</div><div class="inventory-note">${icon('bowl')}<div><strong>Recipe-linked stock. Clearer food costs.</strong><p class="demo-muted">Illustrative stock only. Banana Box also covers recipe costs, vendor purchase orders and waste.</p></div></div><p class="sr-only" role="status">${low ? `${low} stock item running low.` : 'All sample stock levels updated.'}</p></div>`;
  }

  function renderWhatsapp() {
    const chats = {
      menu: '<div class="chat-bubble chat-sent">Hi, can I see the menu?<small>12:30 pm</small></div><div class="chat-bubble">Welcome to The Banana Kitchen!<br>Here’s your menu.<div class="chat-menu-card"><strong>Fresh picks. Your favourites.</strong><span>Explore our digital menu</span><span class="chat-link">View menu</span></div><small>12:30 pm</small></div>',
      feedback: '<div class="chat-bubble">Thanks for dining with us.<br>How was your visit today?<div class="chat-stars" aria-label="Five stars">★★★★★</div><small>2:30 pm</small></div><div class="chat-bubble chat-sent">Loved the food. See you again soon!<small>2:32 pm</small></div><div class="chat-bubble">That made our day. Thank you!<small>2:32 pm</small></div>',
      campaign: '<div class="chat-bubble"><span class="chat-offer-label">A little lunch inspiration</span><strong>Fresh bowls. Big flavours.</strong><p>Your next favourite is on the menu. Join us for lunch at The Banana Kitchen.</p><span class="chat-link">Explore the menu</span><small>11:00 am</small></div><div class="chat-bubble chat-sent">Lunch plans, sorted.<small>11:04 am</small></div>'
    };
    return topbar('WhatsApp, working for you', 'Customer connections') + `<div class="demo-body whatsapp-layout"><div class="chat-switch" role="tablist" aria-label="WhatsApp examples">${[['menu', 'Menu links'], ['feedback', 'Feedback'], ['campaign', 'Campaigns']].map(([key, text]) => `<button role="tab" aria-selected="${state.chat === key}" tabindex="${state.chat === key ? '0' : '-1'}" data-chat="${key}" class="${state.chat === key ? 'active' : ''}">${icon(key === 'menu' ? 'qr' : 'message')}<span>${text}</span></button>`).join('')}</div><div class="chat-phone"><div class="chat-phone-header"><span class="chat-avatar">B</span><span><strong>The Banana Kitchen</strong><small>Business account</small></span>${icon('message')}</div><div class="chat-content"><span class="chat-today">Today · Sample conversation</span>${chats[state.chat]}</div></div></div>`;
  }

  function renderReports() {
    const monthly = state.period === '30';
    const values = monthly ? [38, 57, 48, 70, 64, 88, 78] : [35, 50, 42, 69, 53, 85, 70];
    const days = monthly ? ['1–4', '5–8', '9–12', '13–16', '17–20', '21–24', '25–30'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    return topbar('Business overview', 'Sample report') + `<div class="demo-body"><div class="demo-section-heading"><strong>Your restaurant in numbers</strong><label class="report-period"><span class="sr-only">Report period</span><select data-report-period aria-label="Report period"><option value="7" ${monthly ? '' : 'selected'}>Last 7 days</option><option value="30" ${monthly ? 'selected' : ''}>Last 30 days</option></select></label></div><div class="report-stats"><div class="report-stat"><span class="demo-muted">Total sales</span><strong>${money(monthly ? 827400 : 192650)}</strong><span class="report-change">Illustrative sales</span></div><div class="report-stat"><span class="demo-muted">Orders</span><strong>${monthly ? '2,346' : '546'}</strong><span class="demo-muted">Across all channels</span></div><div class="report-stat"><span class="demo-muted">Average bill</span><strong>${money(353)}</strong><span class="demo-muted">Per order</span></div></div><div class="demo-section-heading chart-heading"><strong>Sales overview</strong><span class="chart-key"><i></i> Sales</span></div><div class="bar-chart" role="img" aria-label="Illustrative sales chart for the last ${state.period} days. ${days.map((day, i) => `${day}: ${values[i]} relative sales`).join('; ')}">${values.map((value, index) => `<div class="chart-column"><span class="chart-bar ${index === 5 ? 'chart-highlight' : ''}" style="height:${value}%"></span><span class="chart-label">${days[index]}</span></div>`).join('')}</div></div>`;
  }

  function renderModule(options = {}) {
    const data = modules[state.module];
    const title = document.getElementById('module-title');
    const description = document.getElementById('module-description');
    const role = document.getElementById('module-role');
    const character = document.getElementById('module-character');
    const demo = document.getElementById('module-demo');
    if (title) title.textContent = data.title;
    if (description) description.textContent = data.description;
    if (role) role.textContent = data.role;
    if (character) {
      character.dataset.module = state.module;
      if (character.tagName === 'IMG') {
        character.src = `assets/${characterDetails[state.module].file}`;
        character.width = characterDetails[state.module].width;
        character.height = characterDetails[state.module].height;
        character.alt = `Banana Billz character — ${data.role.toLowerCase()}`;
      }
    }
    const characterLabel = document.getElementById('module-character-label');
    if (characterLabel) characterLabel.textContent = characterDetails[state.module].label;
    document.getElementById('module-mascot-button')?.setAttribute('aria-label', `Say hello to ${data.role.toLowerCase()}`);
    document.getElementById('module-mascot-note')?.classList.remove('visible');
    document.querySelectorAll('#module-tabs [data-module]').forEach((button) => {
      const selected = button.dataset.module === state.module;
      button.classList.toggle('active', selected);
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      if (selected && button.id) document.getElementById('module-panel')?.setAttribute('aria-labelledby', button.id);
    });
    if (demo) {
      const renderers = { pos: renderPos, qr: renderQr, kitchen: renderKitchen, inventory: renderInventory, whatsapp: renderWhatsapp, reports: renderReports };
      demo.innerHTML = renderers[state.module]();
      demo.dataset.module = state.module;
      if (options.focusKey) {
        const target = demo.querySelector(options.focusKey);
        if (target) target.focus({ preventScroll: true });
      }
    }
  }

  const formats = {
    qsr: { description: 'Keep the queue moving. Let guests scan, order and pay while your kitchen gets straight to work.', features: ['QR ordering & payment', 'Kitchen order flow', 'Ready-to-collect updates'] },
    restaurant: { description: 'From the first table to the final bill, bring your floor, kitchen and counter into one connected workspace.', features: ['Multi-area table management', 'Menu & POS configuration', 'Business reports'] },
    cafe: { description: 'Spend more time with your regulars. Keep everyday billing simple and stay connected after their visit.', features: ['Quick menu & billing', 'WhatsApp menu links', 'Customer feedback'] },
    cloud: { description: 'Keep your kitchen focused. Manage incoming orders and the numbers behind your daily service.', features: ['Kitchen order flow', 'Menu management', 'Sales & order reports'] }
  };

  function setFormat(key) {
    const aliases = { restaurants: 'restaurant', cafes: 'cafe', 'cloud-kitchen': 'cloud', 'cloud-kitchens': 'cloud' };
    key = aliases[key] || key;
    const format = formats[key];
    if (!format) return;
    document.querySelectorAll('[data-format]').forEach((button) => {
      const selected = (aliases[button.dataset.format] || button.dataset.format) === key;
      button.classList.toggle('active', selected);
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
      button.removeAttribute('aria-selected');
      button.tabIndex = 0;
    });
    const description = document.getElementById('format-description');
    const features = document.getElementById('format-features');
    if (description) description.textContent = format.description;
    if (features) features.innerHTML = format.features.map((feature) => `<li>${feature}</li>`).join('');
  }

  function moveTab(event, selector) {
    if (!['ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return;
    const buttons = Array.from(event.currentTarget.querySelectorAll(selector));
    const currentIndex = buttons.indexOf(event.target);
    if (currentIndex < 0) return;
    event.preventDefault();
    let next = event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : (currentIndex + (['ArrowRight', 'ArrowDown'].includes(event.key) ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next].click();
    buttons[next].focus({ preventScroll: true });
  }

  function selectEcosystem(key) {
    const product = ecosystemProducts[key];
    if (!product) return;
    const setText = (id, value) => {
      const element = document.getElementById(id);
      if (element) element.textContent = value;
    };
    setText('ecosystem-role', product.role);
    setText('ecosystem-title', product.name);
    setText('ecosystem-description', product.description);
    setText('ecosystem-character-label', product.label);
    const character = document.getElementById('ecosystem-character');
    if (character) {
      character.src = `assets/${product.image}`;
      character.alt = product.alt;
      character.width = 1254;
      character.height = 1254;
    }
    const features = document.getElementById('ecosystem-features');
    if (features) {
      features.replaceChildren(...product.features.map(([title, description]) => {
        const item = document.createElement('li');
        const heading = document.createElement('strong');
        const copy = document.createElement('span');
        heading.textContent = title;
        copy.textContent = description;
        item.append(heading, copy);
        return item;
      }));
    }
    document.querySelectorAll('[data-ecosystem]').forEach((tab) => {
      const selected = tab.dataset.ecosystem === key;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected) document.getElementById('ecosystem-panel')?.setAttribute('aria-labelledby', tab.id);
    });
  }

  function init() {
    const demo = document.getElementById('module-demo');
    const moduleTabs = document.getElementById('module-tabs');
    if (moduleTabs) {
      moduleTabs.addEventListener('click', (event) => {
        const button = event.target.closest('[data-module]');
        if (!button || !modules[button.dataset.module]) return;
        state.module = button.dataset.module;
        renderModule();
      });
      moduleTabs.addEventListener('keydown', (event) => moveTab(event, '[data-module]'));
    }
    const ecosystemTabs = document.getElementById('ecosystem-tabs');
    ecosystemTabs?.addEventListener('click', (event) => {
      const tab = event.target.closest('[data-ecosystem]');
      if (tab) selectEcosystem(tab.dataset.ecosystem);
    });
    ecosystemTabs?.addEventListener('keydown', (event) => {
      const tab = event.target.closest('[data-ecosystem]');
      if (!tab) return;
      moveTab({ key: event.key, target: tab, currentTarget: ecosystemTabs, preventDefault: () => event.preventDefault() }, '[data-ecosystem]');
    });
    selectEcosystem('boss');
    if (demo) {
      demo.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button || button.disabled) return;
        if (button.dataset.add) {
          state.cart[button.dataset.add] = (state.cart[button.dataset.add] || 0) + 1;
          renderModule({ focusKey: `[data-add="${button.dataset.add}"]` });
        } else if (button.hasAttribute('data-clear-cart')) {
          state.cart = {};
          renderModule({ focusKey: '[data-add]' });
        } else if (button.hasAttribute('data-bill')) {
          const status = document.getElementById('pos-status');
          if (status) status.textContent = `Sample bill #1043 created · ${money(total(state.cart))}.`;
        } else if (button.dataset.qrAdd) {
          state.qrCart[button.dataset.qrAdd] = (state.qrCart[button.dataset.qrAdd] || 0) + 1;
          renderModule({ focusKey: `[data-qr-add="${button.dataset.qrAdd}"]` });
        } else if (button.hasAttribute('data-qr-order')) {
          state.qrPlaced = true;
          renderModule({ focusKey: '[data-qr-reset]' });
        } else if (button.hasAttribute('data-qr-reset')) {
          state.qrPlaced = false;
          state.qrCart = {};
          renderModule({ focusKey: '[data-qr-add]' });
        } else if (button.dataset.advanceOrder) {
          const order = state.orders.find((entry) => entry.id === button.dataset.advanceOrder);
          if (order) order.stage = Math.min(2, order.stage + 1);
          renderModule();
          const sameButton = demo.querySelector(`[data-advance-order="${button.dataset.advanceOrder}"]`);
          if (sameButton && !sameButton.disabled) sameButton.focus({ preventScroll: true });
          else (demo.querySelector('[data-advance-order]:not(:disabled)') || document.getElementById('module-panel'))?.focus({ preventScroll: true });
        } else if (button.hasAttribute('data-restock')) {
          const stock = state.stock[Number(button.dataset.restock)];
          if (stock) { stock.quantity += 10; stock.level = 100; }
          renderModule();
          (demo.querySelector('[data-restock]:not(:disabled)') || document.getElementById('module-panel'))?.focus({ preventScroll: true });
        } else if (button.dataset.chat) {
          state.chat = button.dataset.chat;
          renderModule({ focusKey: `[data-chat="${state.chat}"]` });
        }
      });
      demo.addEventListener('change', (event) => {
        if (event.target.matches('[data-report-period]')) {
          state.period = event.target.value === '30' ? '30' : '7';
          renderModule({ focusKey: '[data-report-period]' });
        }
      });
      demo.addEventListener('keydown', (event) => {
        if (event.target.closest('.chat-switch')) {
          const container = event.target.closest('.chat-switch');
          moveTab({ key: event.key, target: event.target, currentTarget: container, preventDefault: () => event.preventDefault() }, '[data-chat]');
        }
      });
    }

    const nav = document.getElementById('nav-links');
    const menuToggle = document.getElementById('menu-toggle');
    const closeNav = () => {
      nav?.classList.remove('open', 'is-open');
      menuToggle?.setAttribute('aria-expanded', 'false');
    };
    menuToggle?.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      menuToggle.setAttribute('aria-expanded', String(open));
      nav?.classList.toggle('open', open);
      nav?.classList.toggle('is-open', open);
    });
    nav?.addEventListener('click', (event) => { if (event.target.closest('a, button')) closeNav(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeNav(); });

    const dialog = document.getElementById('demo-dialog');
    document.querySelectorAll('[data-open-demo]').forEach((button) => button.addEventListener('click', () => {
      closeNav();
      if (dialog && !dialog.open) dialog.showModal();
    }));
    document.getElementById('dialog-close')?.addEventListener('click', () => dialog?.close());
    dialog?.addEventListener('click', (event) => {
      if (event.target === dialog) {
        const bounds = dialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
      }
    });
    document.querySelectorAll('[data-explore]').forEach((button) => button.addEventListener('click', () => {
      dialog?.close();
      document.getElementById('platform')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }));
    document.querySelectorAll('[data-jump-module]').forEach((button) => button.addEventListener('click', () => {
      const key = button.dataset.jumpModule;
      if (modules[key]) {
        state.module = key;
        renderModule();
        document.getElementById('platform')?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
      }
    }));

    const mascot = document.getElementById('mascot-button');
    const note = document.getElementById('mascot-note');
    const notes = ['Big appetite? Small admin. I’ve got you.', 'Try the tabs below. The whole team is here.', 'One scan. Fresh food. Happy guests.', 'Your kitchen called. It likes this flow.'];
    let noteIndex = 0;
    let noteTimer;
    mascot?.addEventListener('click', () => {
      if (note) {
        note.textContent = notes[noteIndex++ % notes.length];
        note.classList.add('visible', 'is-visible');
      }
      mascot.classList.remove('wave');
      requestAnimationFrame(() => mascot.classList.add('wave'));
      clearTimeout(noteTimer);
      noteTimer = setTimeout(() => { note?.classList.remove('visible', 'is-visible'); mascot.classList.remove('wave'); }, 4200);
    });

    const moduleMascot = document.getElementById('module-mascot-button');
    const moduleNote = document.getElementById('module-mascot-note');
    let moduleNoteTimer;
    moduleMascot?.addEventListener('click', () => {
      if (!moduleNote) return;
      moduleNote.textContent = characterDetails[state.module].greeting;
      moduleNote.classList.add('visible');
      moduleMascot.classList.remove('wave');
      requestAnimationFrame(() => moduleMascot.classList.add('wave'));
      clearTimeout(moduleNoteTimer);
      moduleNoteTimer = setTimeout(() => {
        moduleNote.classList.remove('visible');
        moduleMascot.classList.remove('wave');
      }, 4200);
    });

    document.querySelectorAll('[data-format]').forEach((button) => button.addEventListener('click', () => setFormat(button.dataset.format)));
    document.querySelectorAll('[role="tablist"]').forEach((list) => {
      if (list.querySelector('[data-format]')) list.addEventListener('keydown', (event) => moveTab(event, '[data-format]'));
    });
    setFormat(document.querySelector('[data-format].active, [data-format].is-active')?.dataset.format || 'qsr');
    renderModule();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();



const PRODUCTS_DATA = [
  
  { 
    id: 'og-1', 
    name: 'Esmalte Ojo de Gato - Pandora', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/foto_pandora1.jpg?v=1757470514&width=400', 
    desc: 'Morado galáctico con partículas magnéticas plateadas' 
  },
  { 
    id: 'og-2', 
    name: 'Esmalte Ojo de Gato - Destello', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Destello_Esmalte_5.png?v=1753925699&width=400', 
    desc: 'Azul cobalto con haz de luz zafiro' 
  },
  { 
    id: 'og-3', 
    name: 'Esmalte Ojo de Gato - Glam', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/glam_final.jpg?v=1771721876&width=400', 
    desc: 'Magenta intenso con reflejos dorados' 
  },
  { 
    id: 'og-4', 
    name: 'Esmalte Ojo de Gato - Nébula', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Nebulaesmalte1_4.png?v=1753926358&width=400', 
    desc: 'Verde esmeralda y turquesa cósmico' 
  },
  { 
    id: 'og-5', 
    name: 'Esmalte Ojo de Gato - Fulgor', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Fulgorfinal.jpg?v=1764130261&width=400', 
    desc: 'Dorado fiesta con micropartículas de alta atracción' 
  },
  { 
    id: 'og-6', 
    name: 'Esmalte Ojo de Gato - Sideral', 
    category: 'Ojo de Gato', 
    price: 18500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Sideral_esmalte_7.png?v=1753926322&width=400', 
    desc: 'Lavanda profundo con efecto seda magnética' 
  },
  { 
    id: 'og-7', 
    name: 'Esmalte Ojo de Gato - Quimera', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Quimerafinal.jpg?v=1764130593&width=400', 
    desc: 'Verde azul camaleón mutante' 
  },
  { 
    id: 'og-8', 
    name: 'Esmalte Ojo de Gato - Infinito', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Infinito_esmalte_4.png?v=1771901141&width=400', 
    desc: 'Negro con destellos magnéticos plateados' 
  },
  { 
    id: 'og-9', 
    name: 'Esmalte Ojo de Gato - Medianoche', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Medianochefinal.jpg?v=1764130650&width=400', 
    desc: 'Azul noche con haz de luz estelar' 
  },
  { 
    id: 'og-10', 
    name: 'Esmalte Ojo de Gato - Ultravioleta', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/fotoultravioleta.jpg?v=1757471728&width=400', 
    desc: 'Violeta cósmico multirreflejo' 
  },
  { 
    id: 'og-11', 
    name: 'Esmalte Ojo de Gato - Paraíso', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/paraiso_final.jpg?v=1771721856&width=400', 
    desc: 'Turquesa caribeño imantado' 
  },
  { 
    id: 'og-12', 
    name: 'Esmalte Ojo de Gato - Serenata', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/SerenataEsmalte_2.png?v=1753926012&width=400', 
    desc: 'Rosa mauve metalizado magnético' 
  },
  { 
    id: 'og-13', 
    name: 'Esmalte Ojo de Gato - Atlantis', 
    category: 'Ojo de Gato', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/foto_atlantis.jpg?v=1757471455&width=400', 
    desc: 'Azul océano profundo con halo brillante' 
  },

  { 
    id: 'tm-1', 
    name: 'Esmalte Térmico - Orquídea', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/esmalteorquidea.jpg?v=1756944595&width=400', 
    desc: 'Rosa cálido con calor · Púrpura orquídea con frío' 
  },
  { 
    id: 'tm-2', 
    name: 'Esmalte Térmico - Romance', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/romanceesmalte.jpg?v=1756828651&width=400', 
    desc: 'Coral vivo en calor · Burdeos oscuro en frío' 
  },
  { 
    id: 'tm-3', 
    name: 'Esmalte Térmico - Mar Profundo', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/esmalte_mar_profundo.jpg?v=1756828135&width=400', 
    desc: 'Celeste turquesa en calor · Azul marino con frío' 
  },
  { 
    id: 'tm-4', 
    name: 'Esmalte Térmico - Otoño', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Otonoesmalte.jpg?v=1757515747&width=400', 
    desc: 'Mostaza cálido · Marrón cobrizo con frío' 
  },
  { 
    id: 'tm-5', 
    name: 'Esmalte Térmico - Manifiesto', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/esmaltemanifiesto.jpg?v=1756828193&width=400', 
    desc: 'Lila suave en calor · Violeta intenso en frío' 
  },
  { 
    id: 'tm-6', 
    name: 'Esmalte Térmico - Acepto', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/esmalteacepto_c318147b-09c6-48c9-985c-8b92e8e3be2c.jpg?v=1756828392&width=400', 
    desc: 'Blanco perla en calor · Rosa pastel en frío' 
  },
  { 
    id: 'tm-7', 
    name: 'Esmalte Térmico - Lychee', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/1_64e626f8-8ce5-4515-a4b2-901b9bb63f96.jpg?v=1761431524&width=400', 
    desc: 'Doble efecto térmico y fotosensible' 
  },
  { 
    id: 'tm-8', 
    name: 'Esmalte Térmico - Tecnicolor', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/esmalte_tecnicolor_0e75c0d7-666d-4795-9284-5d8ddf244833.jpg?v=1757035132&width=400', 
    desc: 'Transición tricolor con temperatura y sol' 
  },
  { 
    id: 'tm-9', 
    name: 'Esmalte Térmico - Siento', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_termico_cambia_de_color_con_la_temperatura_rosado_3.jpg?v=1707512798&width=400', 
    desc: 'Rosa chicle en calor · Fucsia en frío' 
  },
  { 
    id: 'tm-10', 
    name: 'Esmalte Térmico - Sinfonía', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/EsmalteSinfoni_efdd3c38-198c-4ec1-a088-52d9bf14004d.jpg?v=1764725528&width=400', 
    desc: 'Melocotón en calor · Rojo carmín en frío' 
  },
  { 
    id: 'tm-11', 
    name: 'Esmalte Térmico - Sueño', 
    category: 'Térmico', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_termico_cambia_de_color_con_la_temperatura_morado_6.jpg?v=1707512773&width=400', 
    desc: 'Lavanda en calor · Púrpura noche en frío' 
  },

  { 
    id: 'fs-1', 
    name: 'Esmalte Fotosensible - Amor en Flor', 
    category: 'Fotosensible', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Amorenflor2.jpg?v=1728878007&width=400', 
    desc: 'Perla traslúcido bajo techo · Magenta vivo bajo el sol' 
  },
  { 
    id: 'fs-2', 
    name: 'Esmalte Fotosensible - Indomable', 
    category: 'Fotosensible', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/indomable_14367256-489d-4ed4-8815-90a9869e4c71.jpg?v=1761431078&width=400', 
    desc: 'Crema sutil en interiores · Naranja encendido con luz solar' 
  },
  { 
    id: 'fs-3', 
    name: 'Esmalte Fotosensible - Suerte', 
    category: 'Fotosensible', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/esmaltesuerte.jpg?v=1756828234&width=400', 
    desc: 'Verde pastel bajo techo · Esmeralda brillante al sol' 
  },

  { 
    id: 'rf-1', 
    name: 'Esmalte Reflectivo - Flash', 
    category: 'Reflectivo', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Flash_final.jpg?v=1771721900&width=400', 
    desc: 'Gris plata diamantado · Resplandor ultra reflectivo con flash' 
  },
  { 
    id: 'rf-2', 
    name: 'Esmalte Reflectivo - Diva', 
    category: 'Reflectivo', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/diva_final.jpg?v=1771721930&width=400', 
    desc: 'Fucsia con miles de microprismas refractarios' 
  },
  { 
    id: 'rf-3', 
    name: 'Esmalte Reflectivo - Paparazzi', 
    category: 'Reflectivo', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/paparazzi_final.jpg?v=1771721953&width=400', 
    desc: 'Azul noche con estallido de destellos de luz' 
  },

  { 
    id: 'fo-1', 
    name: 'Esmalte Fosforescente - Luz de Luna', 
    category: 'Fosforescente', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_fosforescente_blanco_3.jpg?v=1761062164&width=400', 
    desc: 'Blanco de día · Brilla verde esmeralda en la oscuridad' 
  },
  { 
    id: 'fo-2', 
    name: 'Esmalte Fosforescente - Atraigo', 
    category: 'Fosforescente', 
    price: 10000, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_fosforescente_amarillo_2.jpg?v=1761062258&width=400', 
    desc: 'Amarillo vivo · Glow neón nocturno' 
  },
  { 
    id: 'fo-3', 
    name: 'Esmalte Fosforescente - Fluyo', 
    category: 'Fosforescente', 
    price: 10000, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_fosforescente_azul_3.jpg?v=1782859545&width=400', 
    desc: 'Azul eléctrico · Resplandor aguamarina nocturno' 
  },
  { 
    id: 'fo-4', 
    name: 'Esmalte Fosforescente - Libero', 
    category: 'Fosforescente', 
    price: 10000, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_fosforescente_naranja.png?v=1761062237&width=400', 
    desc: 'Naranja radiante · Glow ámbar en la oscuridad' 
  },
  { 
    id: 'fo-5', 
    name: 'Esmalte Fosforescente - Merezco', 
    category: 'Fosforescente', 
    price: 10000, 
    img: 'https://duniversecolors.com/cdn/shop/files/Esmalte_fosforescente_verde.jpg?v=1761062226&width=400', 
    desc: 'Verde menta · Destello fosforescente intenso' 
  },

  { 
    id: 'fl-1', 
    name: 'Esmalte Flakes - Ópalo', 
    category: 'Flakes', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Opalofinal.jpg?v=1764131011&width=400', 
    desc: 'Hojuelas multitonales con reflejos oro, rosa y verde' 
  },
  { 
    id: 'fl-2', 
    name: 'Esmalte Flakes - Melodía', 
    category: 'Flakes', 
    price: 17500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Melodia_final.jpg?v=1764560048&width=400', 
    desc: 'Hojuelas holográficas celestes sobre base transparente' 
  },

  { 
    id: 'pg-1', 
    name: 'Pigmento Aurora - Solaris', 
    category: 'Pigmento', 
    price: 16500, 
    img: 'https://duniversecolors.com/cdn/shop/files/SolarisM_dd8333aa-b361-4b85-864d-9c942b61ecd6.jpg?v=1763515296&width=400', 
    desc: 'Polvo microfino efecto sirena perlado oro-rosa' 
  },
  { 
    id: 'pg-2', 
    name: 'Pigmento Metalizado - Cromo', 
    category: 'Pigmento', 
    price: 16500, 
    img: 'https://duniversecolors.com/cdn/shop/files/cromo1_d08e64c2-18f7-4309-b2ad-3f28aa38c516.jpg?v=1771820602&width=400', 
    desc: 'Efecto espejo plata de altísima pureza' 
  },
  { 
    id: 'pg-3', 
    name: 'Pigmento Aurora - Andrómeda', 
    category: 'Pigmento', 
    price: 16500, 
    img: 'https://duniversecolors.com/cdn/shop/files/AndromedaM_685a5fd9-890e-4b04-a740-444a2a71a572.jpg?v=1763515329&width=400', 
    desc: 'Reflejos violeta y cian tornasolado' 
  },
  { 
    id: 'pg-4', 
    name: 'Pigmento Aurora - Nyx', 
    category: 'Pigmento', 
    price: 16500, 
    img: 'https://duniversecolors.com/cdn/shop/files/NyxM_09452e46-dc3c-415e-af28-b72319f0e897.jpg?v=1763516347&width=400', 
    desc: 'Acabado perla cósmico sobre cualquier tono' 
  },
  { 
    id: 'pg-5', 
    name: 'Pigmento Metalizado - Prisma', 
    category: 'Pigmento', 
    price: 16500, 
    img: 'https://duniversecolors.com/cdn/shop/files/PrismaM_27f59b6b-5676-4641-af31-8a7a3d093a12.jpg?v=1763515538&width=400', 
    desc: 'Efecto holográfico arcoíris de alta refracción' 
  },
  { 
    id: 'pg-6', 
    name: 'Pigmento Metalizado - Frost', 
    category: 'Pigmento', 
    price: 16500, 
    img: 'https://duniversecolors.com/cdn/shop/files/Frost_055b69e1-dddf-47b2-b140-02b7c7b1a81b.jpg?v=1763910872&width=400', 
    desc: 'Brillo blanco escarchado metalizado' 
  }
];

let currentKit = [];
let cart = [];
let currentFilter = 'Todos';
let catalogLimit = 12;

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog('Todos');
  renderKitBuilder('all');
  initTabs();
  initHeroMagnet();
  initSearch();
  initCartDrawer();
});

function renderCatalog(filter) {
  const container = document.getElementById('mainCatalogGrid');
  if (!container) return;

  const filtered = filter === 'Todos' 
    ? PRODUCTS_DATA 
    : PRODUCTS_DATA.filter(p => p.category.toLowerCase().includes(filter.toLowerCase()));

  const isAll = filter === 'Todos';
  const displayedItems = isAll ? filtered.slice(0, catalogLimit) : filtered;

  let html = displayedItems.map(p => `
    <div class="catalog-card">
      <span class="card-badge-effect">${p.category}</span>
      <div class="card-image-box">
        <img src="${p.img}" alt="${p.name}" class="product-real-img" loading="lazy">
      </div>
      <h4 class="card-title">${p.name}</h4>
      <p class="card-effect-label">${p.desc}</p>
      <div class="card-price-row">
        <span class="card-price">$${p.price.toLocaleString('es-CO')} COP</span>
        <button class="btn-card-add" title="Agregar al carrito" onclick="quickAddProduct('${p.name}', ${p.price}, '${p.category}', '${p.img}')">
          +
        </button>
      </div>
    </div>
  `).join('');

  if (isAll && catalogLimit < filtered.length) {
    html += `
      <div class="catalog-load-more-box">
        <button class="btn-secondary" onclick="loadMoreCatalog()" id="loadMoreBtn">
          Ver más tonos (${filtered.length - catalogLimit} restantes) ↓
        </button>
      </div>
    `;
  }

  container.innerHTML = html;
}

function loadMoreCatalog() {
  catalogLimit += 12;
  renderCatalog('Todos');
}

function filterCatalog(category) {
  currentFilter = category;
  catalogLimit = 12;
  document.querySelectorAll('#catalogFilters .filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.trim().toLowerCase() === category.toLowerCase());
  });
  renderCatalog(category);
}

function renderKitBuilder(filter) {
  const grid = document.getElementById('kitProductsGrid');
  if (!grid) return;

  let filtered = PRODUCTS_DATA;
  if (filter !== 'all') {
    filtered = PRODUCTS_DATA.filter(p => p.category.toLowerCase().replace(/\s+/g, '-').includes(filter));
  }

  grid.innerHTML = filtered.map(p => {
    const isSelected = currentKit.some(item => item.id === p.id);
    return `
      <div class="kit-product-card ${isSelected ? 'selected' : ''}" id="kit-card-${p.id}">
        <span class="card-top-tag">${p.category}</span>
        <div class="card-swatch-box">
          <img src="${p.img}" alt="${p.name}" class="kit-real-img" loading="lazy">
        </div>
        <h4 class="kit-card-title">${p.name.replace('Esmalte ', '')}</h4>
        <span class="kit-card-price">$${p.price.toLocaleString('es-CO')}</span>
        <button class="btn-add-to-kit" onclick="toggleKitProduct('${p.id}')">
          ${isSelected ? '✓ Seleccionado' : '+ Agregar al Kit'}
        </button>
      </div>
    `;
  }).join('');

  document.querySelectorAll('.kit-filter-btn').forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll('.kit-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderKitBuilder(btn.dataset.filter);
    };
  });
}

function toggleKitProduct(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const index = currentKit.findIndex(item => item.id === productId);
  if (index > -1) {
    currentKit.splice(index, 1);
  } else {
    currentKit.push(product);
  }

  updateKitUI();
}

function updateKitUI() {
  const count = currentKit.length;
  const countEl = document.getElementById('kitCountNum');
  const barEl = document.getElementById('kitProgressBar');
  const helperEl = document.getElementById('kitProgressHelper');
  const listEl = document.getElementById('kitItemsList');
  const subtotalEl = document.getElementById('kitSubtotal');
  const totalEl = document.getElementById('kitTotal');
  const discountRow = document.getElementById('kitDiscountRow');
  const addKitBtn = document.getElementById('addKitToCartBtn');
  const addGloss = document.getElementById('addGlossCheck')?.checked || false;

  countEl.textContent = count;
  const progressPercent = Math.min((count / 6) * 100, 100);
  barEl.style.width = `${progressPercent}%`;

  if (count < 6) {
    helperEl.textContent = `Faltan ${6 - count} tonos para completar el kit con descuento y envío gratis.`;
    discountRow.style.display = 'none';
    addKitBtn.disabled = true;
    addKitBtn.textContent = `Elige mínimo 6 esmaltes (${count}/6)`;
  } else {
    helperEl.innerHTML = `<strong style="color: #10B981;">¡Kit Completo desbloqueado!</strong> Ahorras $10,000 COP y recibes envío gratis.`;
    discountRow.style.display = 'flex';
    addKitBtn.disabled = false;
    addKitBtn.textContent = `Agregar Kit al Carrito (${count} productos)`;
  }

  if (count === 0) {
    listEl.innerHTML = '<div class="kit-empty-state">Aún no has agregado esmaltes a tu kit. ¡Haz clic en (+) para comenzar!</div>';
  } else {
    listEl.innerHTML = currentKit.map(item => `
      <div class="kit-item-row">
        <img src="${item.img}" alt="${item.name}" class="kit-thumb-mini">
        <span class="kit-thumb-name">${item.name.replace('Esmalte ', '')}</span>
        <button class="kit-item-remove" onclick="toggleKitProduct('${item.id}')" title="Quitar">✕</button>
      </div>
    `).join('');
  }

  let subtotal = currentKit.reduce((sum, item) => sum + item.price, 0);
  if (addGloss) subtotal += 9000;

  const discount = count >= 6 ? 10000 : 0;
  const total = Math.max(0, subtotal - discount);

  subtotalEl.textContent = `$${subtotal.toLocaleString('es-CO')} COP`;
  totalEl.textContent = `$${total.toLocaleString('es-CO')} COP`;

  PRODUCTS_DATA.forEach(p => {
    const card = document.getElementById(`kit-card-${p.id}`);
    if (card) {
      const isSel = currentKit.some(item => item.id === p.id);
      card.classList.toggle('selected', isSel);
      const btn = card.querySelector('.btn-add-to-kit');
      if (btn) btn.textContent = isSel ? '✓ Seleccionado' : '+ Agregar al Kit';
    }
  });

  document.getElementById('stepIndicator1')?.classList.toggle('active', count < 6);
  document.getElementById('stepIndicator2')?.classList.toggle('active', count >= 6 && !addGloss);
  document.getElementById('stepIndicator3')?.classList.toggle('active', count >= 6 && addGloss);
}

document.getElementById('addGlossCheck')?.addEventListener('change', updateKitUI);

document.getElementById('addKitToCartBtn')?.addEventListener('click', () => {
  if (currentKit.length < 6) return;

  const kitName = `Promo Kit Personalizado (${currentKit.length} esmaltes)`;
  let price = currentKit.reduce((s, i) => s + i.price, 0) - 10000;
  if (document.getElementById('addGlossCheck')?.checked) price += 9000;

  cart.push({
    name: kitName,
    price: price,
    img: currentKit[0]?.img || 'https://duniversecolors.com/cdn/shop/files/Banner-web-nuevos-kits-2400x1440.png?v=1790264962&width=200',
    detail: currentKit.map(k => k.name).join(', ')
  });

  updateCartDrawer();
  showToast(`¡${kitName} añadido al carrito!`);
  toggleCartDrawer(true);

  currentKit = [];
  updateKitUI();
});

function initTabs() {
  const tabs = document.querySelectorAll('.effect-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const target = tab.dataset.target;
      document.querySelectorAll('.effect-panel').forEach(panel => {
        panel.classList.toggle('active', panel.id === `panel-${target}`);
      });
    });
  });

  document.querySelectorAll('.mega-link[data-effect]').forEach(link => {
    link.addEventListener('click', () => {
      const effectName = link.dataset.effect;
      const targetTab = document.querySelector(`.effect-tab-btn[data-target="${effectName}"]`);
      if (targetTab) {
        targetTab.click();
      }
    });
  });
}

function initHeroMagnet() {
  const track = document.getElementById('magnetTrack');
  const thumb = document.getElementById('magnetThumb');
  const magneticLine = document.getElementById('magneticLine');

  if (!track || !thumb || !magneticLine) return;

  let isDragging = false;

  const updateMagnet = (clientX) => {
    const rect = track.getBoundingClientRect();
    let x = clientX - rect.left;
    x = Math.max(16, Math.min(x, rect.width - 16));
    const percent = (x / rect.width);

    thumb.style.left = `${percent * 100}%`;
    const angle = 10 + (percent * 35);
    const offsetX = (percent - 0.5) * 60;
    magneticLine.style.transform = `translateX(calc(-50% + ${offsetX}px)) rotate(${angle}deg)`;
  };

  track.addEventListener('mousedown', (e) => {
    isDragging = true;
    updateMagnet(e.clientX);
  });

  window.addEventListener('mousemove', (e) => {
    if (isDragging) updateMagnet(e.clientX);
  });

  window.addEventListener('mouseup', () => {
    isDragging = false;
  });

  track.addEventListener('touchmove', (e) => {
    if (e.touches.length > 0) updateMagnet(e.touches[0].clientX);
  }, { passive: true });
}

function initCartDrawer() {
  const trigger = document.getElementById('cartTrigger');
  const overlay = document.getElementById('cartOverlay');
  const closeBtn = document.getElementById('cartCloseBtn');

  trigger?.addEventListener('click', () => toggleCartDrawer(true));
  closeBtn?.addEventListener('click', () => toggleCartDrawer(false));
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) toggleCartDrawer(false);
  });
}

function toggleCartDrawer(open) {
  const overlay = document.getElementById('cartOverlay');
  if (overlay) overlay.classList.toggle('active', open);
}

function quickAddProduct(name, price, category, img) {
  cart.push({ name, price, category, img: img || 'https://duniversecolors.com/cdn/shop/files/Brillo_7e9563d0-2cb0-41c1-a142-8f5366ced13e.jpg?v=1764289670&width=200' });
  updateCartDrawer();
  showToast(`¡${name} añadido al carrito!`);
  toggleCartDrawer(true);
}

function updateCartDrawer() {
  const count = cart.length;
  document.getElementById('cartCount').textContent = count;
  document.getElementById('bottomCartCount').textContent = count;

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const formattedTotal = `$${total.toLocaleString('es-CO')} COP`;

  document.getElementById('cartTotalHeader').textContent = `$${total.toLocaleString('es-CO')}`;
  document.getElementById('cartDrawerSubtotal').textContent = formattedTotal;

  const container = document.getElementById('cartItemsContainer');
  const footer = document.getElementById('cartFooter');

  if (count === 0) {
    container.innerHTML = `
      <div class="cart-empty-message">
        <span class="empty-icon">🛍️</span>
        <p>Tu carrito está vacío.</p>
        <a href="#catalogo" class="btn-secondary" onclick="toggleCartDrawer(false)">Explorar Catálogo</a>
      </div>
    `;
    footer.style.display = 'none';
  } else {
    footer.style.display = 'block';
    container.innerHTML = cart.map((item, index) => `
      <div class="cart-drawer-item">
        <img src="${item.img}" alt="${item.name}" class="drawer-item-img">
        <div class="drawer-item-info">
          <div class="drawer-item-name">${item.name}</div>
          <div class="drawer-item-price">$${item.price.toLocaleString('es-CO')} COP</div>
        </div>
        <button class="kit-item-remove" onclick="removeCartItem(${index})">✕</button>
      </div>
    `).join('');
  }
}

function removeCartItem(index) {
  cart.splice(index, 1);
  updateCartDrawer();
}

function initSearch() {
  const searchBtn = document.getElementById('searchBtn');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchClose');
  const input = document.getElementById('searchInput');

  searchBtn?.addEventListener('click', () => {
    overlay.classList.add('active');
    setTimeout(() => input?.focus(), 100);
  });

  closeBtn?.addEventListener('click', () => overlay.classList.remove('active'));
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('active');
  });

  document.querySelectorAll('.quick-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const query = chip.dataset.search;
      overlay.classList.remove('active');
      filterCatalog(query);
      const catSec = document.getElementById('catalogo');
      catSec?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

const BASES = ['Base Negra Carbón', 'Base Blanca Nieve', 'Base Lavanda Pastel', 'Base Nude Elegante'];
const EFFECTS = ['Ojo de Gato Pandora', 'Térmico Orquídea', 'Fotosensible Amor en Flor', 'Reflectivo Flash', 'Flakes Ópalo'];
const FINISHES = ['Brillo Finalizador Espejo', 'Efecto Mate Sedoso'];

function spinRoulette() {
  const resultBox = document.getElementById('rouletteResult');
  const textEl = document.getElementById('rouletteComboText');

  const randomBase = BASES[Math.floor(Math.random() * BASES.length)];
  const randomEffect = EFFECTS[Math.floor(Math.random() * EFFECTS.length)];
  const randomFinish = FINISHES[Math.floor(Math.random() * FINISHES.length)];

  resultBox.style.display = 'block';
  textEl.textContent = `${randomBase} + ${randomEffect} + ${randomFinish}`;
  showToast('¡Nueva receta mágica generada!');
}

function handleB2BSubmit(e) {
  e.preventDefault();
  const name = document.getElementById('b2bName').value;
  const msg = document.getElementById('b2bSuccessMsg');
  const btn = document.getElementById('b2bSubmitBtn');

  btn.disabled = true;
  btn.textContent = 'Enviando solicitud...';

  setTimeout(() => {
    msg.style.display = 'block';
    btn.textContent = 'Solicitud Enviada con Éxito';
    showToast(`¡Gracias ${name}! Te contactaremos por WhatsApp.`);
  }, 800);
}

function handleNewsSubmit(e) {
  e.preventDefault();
  const email = document.getElementById('newsEmail').value;
  showToast(`¡Bienvenida al Club D'universe! Revisa ${email}`);
  document.getElementById('newsEmail').value = '';
}

function showToast(message) {
  const toast = document.getElementById('toastNotice');
  const text = document.getElementById('toastMessage');
  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3500);
}

function openDunipediaModal() {
  alert("Abriendo D'unipedia: Accediendo a más de 40 tutoriales en video paso a paso para aplicar Ojo de Gato, Térmicos y Pigmentos.");
}

function openGalleryModal() {
  alert("Cargando Galería #ArtistasDuniverse: Más de 1,200 looks compartidos por la comunidad en Colombia.");
}

function activateEffect(effectName) {
  const targetTab = document.querySelector(`.effect-tab-btn[data-target="${effectName}"]`);
  if (targetTab) {
    targetTab.click();
  }
}
window.activateEffect = activateEffect;


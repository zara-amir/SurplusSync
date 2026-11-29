const INITIAL_LISTINGS = [
  {
    id: 'ss-101',
    title: 'Artisan Sourdough Loaves & Savory Bakery Boxes (45 kg)',
    org: 'Gulberg Bakehouse',
    location: 'MM Alam Road, Gulberg III, Lahore',
    category: 'Food Surplus',
    pathway: 'Donation',
    weight: 45,
    meals: 112,
    price: 0,
    estValue: 18500,
    window: 'Critical: Within 2 Hours',
    urgent: true,
    status: 'available',
    pin: '4829',
    receiver: '',
    aiNote: 'High urgency perishable bakery surplus. Verified safe for immediate evening community kitchen distribution.'
  },
  {
    id: 'ss-102',
    title: 'Sealed Event Catering Trays: Chicken Biryani & Naan (60 kg)',
    org: 'Royal Palm Banquet Hall',
    location: 'Canal Bank Road, Lahore',
    category: 'Food Surplus',
    pathway: 'Donation',
    weight: 60,
    meals: 150,
    price: 0,
    estValue: 32000,
    window: 'Critical: Within 2 Hours',
    urgent: true,
    status: 'available',
    pin: '7391',
    receiver: '',
    aiNote: 'Temperature held catering surplus. Matched with nearby shelter food distribution vans within 4 km.'
  },
  {
    id: 'ss-103',
    title: 'Near Expiry UHT Milk Cartons & Fruit Yogurt Packs (35 kg)',
    org: 'Model Town Cash & Carry',
    location: 'Link Road, Model Town, Lahore',
    category: 'Food Surplus',
    pathway: 'Commercial Resale',
    weight: 35,
    meals: 85,
    price: 3500,
    estValue: 14000,
    window: 'Same Day: Within 6 Hours',
    urgent: true,
    status: 'available',
    pin: '1954',
    receiver: '',
    aiNote: '75% commercial discount for hostel messes and student canteens. Zero landfill diversion.'
  },
  {
    id: 'ss-104',
    title: '100% Cotton Indigo Denim Offcut Rolls (300 kg)',
    org: 'Ravi Textile Mills',
    location: 'Sundar Industrial Estate, Lahore',
    category: 'Industrial & Textile',
    pathway: 'Commercial Resale',
    weight: 300,
    meals: 0,
    price: 48000,
    estValue: 110000,
    window: '48 Hours Pickup Window',
    urgent: false,
    status: 'available',
    pin: '6042',
    receiver: '',
    aiNote: 'Export order surplus rolls. Ideal raw material for small Township garment units at 56% below mill rate.'
  },
  {
    id: 'ss-105',
    title: 'Ergonomic Mesh Office Chairs & Desks (18 Units)',
    org: 'Arfa Tech Hub Startup',
    location: 'Ferozepur Road, Lahore',
    category: 'Furniture & Office',
    pathway: 'Reuse & Redeployment',
    weight: 270,
    meals: 0,
    price: 22000,
    estValue: 65000,
    window: 'Flexible This Week',
    urgent: false,
    status: 'available',
    pin: '8517',
    receiver: '',
    aiNote: 'Office downsizing redeployment. High fit for vocational training centers and early stage campus incubators.'
  },
  {
    id: 'ss-106',
    title: 'Unused Ceramic Floor Tiles & Steel Rebar Offcuts (420 kg)',
    org: 'DHA Phase 6 Builders',
    location: 'DHA Phase 6, Lahore',
    category: 'Construction Materials',
    pathway: 'Recycling & Recovery',
    weight: 420,
    meals: 0,
    price: 19500,
    estValue: 49000,
    window: 'Flexible This Week',
    urgent: false,
    status: 'available',
    pin: '3108',
    receiver: '',
    aiNote: 'Post construction surplus lot. Routed to local repair contractors and material recovery workshops.'
  }
];

const INITIAL_LEDGER = [
  {
    title: 'Fresh Naan & Lentil Meal Packs (50 kg)',
    org: 'Johar Town Community Kitchen',
    receiver: 'Alkhidmat Welfare Shelter',
    pathway: 'Donation',
    impact: '125 Meals • 95 kg CO2e Saved'
  },
  {
    title: 'Corrugated Shipping Cartons (180 kg)',
    org: 'Kot Lakhpat Packaging Co',
    receiver: 'Lahore E Commerce Sellers Coop',
    pathway: 'Commercial Resale',
    impact: 'PKR 24,000 Recovered • 340 kg CO2e Saved'
  }
];

let listings = JSON.parse(localStorage.getItem('ss_listings_v1')) || INITIAL_LISTINGS;
let ledger = JSON.parse(localStorage.getItem('ss_ledger_v1')) || INITIAL_LEDGER;
let stats = JSON.parse(localStorage.getItem('ss_stats_v1')) || {
  meals: 1420,
  kg: 1130,
  pkr: 248500,
  co2: 2145
};
let wedgeMode = 'all';

function saveState() {
  localStorage.setItem('ss_listings_v1', JSON.stringify(listings));
  localStorage.setItem('ss_ledger_v1', JSON.stringify(ledger));
  localStorage.setItem('ss_stats_v1', JSON.stringify(stats));
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 3600);
}

function toggleModal(id) {
  document.getElementById(id).classList.toggle('hidden');
}

function toggleCrisisDrawer() {
  document.getElementById('crisisDrawer').classList.toggle('hidden');
}

function switchView(viewName) {
  ['discover', 'provider', 'vision'].forEach(v => {
    document.getElementById('view-' + v).classList.add('hidden');
    const btn = document.getElementById('nav-' + v);
    btn.classList.remove('tab-active');
    btn.classList.add('tab-inactive');
  });
  document.getElementById('view-' + viewName).classList.remove('hidden');
  const activeBtn = document.getElementById('nav-' + viewName);
  activeBtn.classList.remove('tab-inactive');
  activeBtn.classList.add('tab-active');

  if (viewName === 'provider') runLivePreviewTriage();
  if (viewName === 'vision') renderLedger();
}

function fillScenario(type) {
  if (type === 'bakery') {
    document.getElementById('pOrg').value = 'Bundu Khan Sweets & Bakers';
    document.getElementById('pLocation').value = 'Main Boulevard, Johar Town, Lahore';
    document.getElementById('pCategory').value = 'Food Surplus';
    document.getElementById('pPathway').value = 'Donation';
    document.getElementById('pTitle').value = '35 Boxes Fresh Chicken Patties, Sandwiches & Bread';
    document.getElementById('pWeight').value = 30;
    document.getElementById('pWindow').value = 'Critical: Within 2 Hours';
    document.getElementById('pPrice').value = 0;
  } else if (type === 'textile') {
    document.getElementById('pOrg').value = 'Crescent Apparel & Weaving';
    document.getElementById('pLocation').value = 'Quaid e Azam Industrial Estate, Kot Lakhpat';
    document.getElementById('pCategory').value = 'Industrial & Textile';
    document.getElementById('pPathway').value = 'Commercial Resale';
    document.getElementById('pTitle').value = 'Dyed Fleece & Jersey Knit Rolls (Export Overrun)';
    document.getElementById('pWeight').value = 220;
    document.getElementById('pWindow').value = '48 Hours Pickup Window';
    document.getElementById('pPrice').value = 36000;
  } else if (type === 'electronics') {
    document.getElementById('pOrg').value = 'Systems Software House Lahore';
    document.getElementById('pLocation').value = 'Wapda Town, Lahore';
    document.getElementById('pCategory').value = 'Electronics & Equipment';
    document.getElementById('pPathway').value = 'Reuse & Redeployment';
    document.getElementById('pTitle').value = '12 Refurbished Core i5 Laptops & 24 Inch Monitors';
    document.getElementById('pWeight').value = 65;
    document.getElementById('pWindow').value = 'Flexible This Week';
    document.getElementById('pPrice').value = 85000;
  }
  runLivePreviewTriage();
  showToast('Scenario loaded! Click Publish to add it to the live network.');
}

function copyReceipt(id) {
  const item = listings.find(x => x.id === id);
  if (!item) return;
  const receipt = `SURPLUSSYNC VERIFIED IMPACT RECEIPT | Batch: ${item.title} | From: ${item.org} | To: ${item.receiver} | Pathway: ${item.pathway} | Weight Diverted: ${item.weight} kg | Status: Verified Rescued`;
  navigator.clipboard?.writeText(receipt);
  showToast('Verified ESG Handover Receipt copied to clipboard!');
}

function setWedgeMode(mode) {
  wedgeMode = mode;
  const allBtn = document.getElementById('modeAllBtn');
  const foodBtn = document.getElementById('modeFoodBtn');
  if (mode === 'all') {
    allBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest text-white transition';
    foodBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-moss hover:text-pine transition';
    document.getElementById('categoryFilter').value = 'all';
  } else {
    foodBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest text-white transition';
    allBtn.className = 'px-3 py-1.5 rounded-lg text-xs font-semibold text-moss hover:text-pine transition';
    document.getElementById('categoryFilter').value = 'Food Surplus';
  }
  renderListings();
}

function updateStatsUI() {
  document.getElementById('statMeals').textContent = stats.meals.toLocaleString();
  document.getElementById('statKg').textContent = stats.kg.toLocaleString() + ' kg';
  document.getElementById('statPkr').textContent = 'PKR ' + (stats.pkr / 1000).toFixed(1) + 'k';
  document.getElementById('statCo2').textContent = stats.co2.toLocaleString() + ' kg';
  const availableCount = listings.filter(item => item.status === 'available').length;
  document.getElementById('availableBadge').textContent = availableCount;
}

function getPathwayBadgeStyle(pathway) {
  if (pathway === 'Donation') return 'bg-mintSoft text-forest border-emerald-200';
  if (pathway === 'Commercial Resale') return 'bg-sky-50 text-sky-900 border-sky-200';
  if (pathway === 'Reuse & Redeployment') return 'bg-purple-50 text-purple-900 border-purple-200';
  return 'bg-stone-100 text-stone-800 border-stone-200';
}

function renderListings() {
  const query = document.getElementById('searchInput').value.toLowerCase().trim();
  const cat = document.getElementById('categoryFilter').value;
  const path = document.getElementById('pathwayFilter').value;
  const stat = document.getElementById('statusFilter').value;

  const filtered = listings.filter(item => {
    if (wedgeMode === 'food' && item.category !== 'Food Surplus') return false;
    if (cat !== 'all' && item.category !== cat) return false;
    if (path !== 'all' && item.pathway !== path) return false;
    if (stat !== 'all' && item.status !== stat) return false;
    if (query) {
      const hay = (item.title + ' ' + item.org + ' ' + item.location + ' ' + item.category).toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  const grid = document.getElementById('listingsGrid');
  if (filtered.length === 0) {
    grid.innerHTML = '<div class="col-span-full card-surface rounded-2xl p-8 text-center text-moss text-sm">No surplus listings match your current filters. Try clearing filters or posting a new resource batch!</div>';
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const isUrgent = item.urgent && item.status === 'available';
    const priceLabel = item.price === 0 ? 'FREE (NGO / Welfare Donation)' : 'PKR ' + item.price.toLocaleString();
    let actionHtml = '';

    if (item.status === 'available') {
      actionHtml = `
        <button onclick="openClaimModal('${item.id}')" class="w-full py-2.5 px-4 rounded-xl bg-forest text-white text-xs sm:text-sm font-semibold hover:bg-emeraldDeep transition">
          Claim &amp; Reserve Batch
        </button>
      `;
    } else if (item.status === 'reserved') {
      actionHtml = `
        <div class="space-y-2">
          <div class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between text-xs">
            <span class="text-amber-900 font-medium">Reserved by <strong>${item.receiver}</strong></span>
            <span class="font-mono font-bold text-amber-900 bg-white px-2 py-0.5 rounded border border-amber-300">PIN: ${item.pin}</span>
          </div>
          <button onclick="openVerifyModal('${item.id}')" class="w-full py-2.5 px-4 rounded-xl bg-amber-600 text-white text-xs sm:text-sm font-semibold hover:bg-amber-700 transition">
            Verify 4 Digit Handover PIN
          </button>
        </div>
      `;
    } else {
      actionHtml = `
        <div class="space-y-2">
          <div class="p-2.5 rounded-xl bg-mintSoft border border-emerald-200 text-center text-xs font-semibold text-forest">
            ✓ Verified Rescued by ${item.receiver}
          </div>
          <button onclick="copyReceipt('${item.id}')" class="w-full py-1.5 px-3 rounded-lg border border-sage text-moss hover:text-pine hover:bg-alabaster text-xs font-medium transition">
            Copy ESG Handover Receipt
          </button>
        </div>
      `;
    }

    return `
      <article class="card-surface rounded-2xl p-5 flex flex-col justify-between space-y-4">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getPathwayBadgeStyle(item.pathway)}">
              ${item.pathway}
            </span>
            <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${isUrgent ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'bg-alabaster text-moss border border-sage'}">
              ${item.window}
            </span>
          </div>

          <div>
            <p class="text-xs font-semibold text-forest uppercase tracking-wide">${item.category}</p>
            <h3 class="mt-0.5 font-display font-bold text-base sm:text-lg text-pine leading-snug">${item.title}</h3>
          </div>

          <div class="text-xs text-moss space-y-1">
            <p><strong class="text-pine">Provider:</strong> ${item.org}</p>
            <p><strong class="text-pine">Location:</strong> ${item.location}</p>
            <p><strong class="text-pine">Terms:</strong> <span class="font-semibold text-forest">${priceLabel}</span> • ${item.weight} kg</p>
          </div>

          <div class="p-3 rounded-xl bg-alabaster border border-sage/80 text-xs text-moss leading-relaxed">
            <span class="font-semibold text-forest">AI Triage Note:</span> ${item.aiNote}
          </div>
        </div>

        <div class="pt-1">
          ${actionHtml}
        </div>
      </article>
    `;
  }).join('');
}

function openClaimModal(id) {
  const item = listings.find(x => x.id === id);
  if (!item) return;
  document.getElementById('modalTitle').textContent = 'Reserve & Coordinate Handover';
  document.getElementById('modalBody').innerHTML = `
    <div class="p-3.5 rounded-xl bg-alabaster border border-sage space-y-1 text-xs">
      <p class="font-bold text-pine text-sm">${item.title}</p>
      <p class="text-moss">Provider: ${item.org} (${item.location})</p>
      <p class="text-forest font-semibold">Pathway: ${item.pathway} • ${item.weight} kg</p>
    </div>
    <div>
      <label class="block text-xs font-semibold text-pine mb-1">Select or Enter Verified Receiver Organization</label>
      <input id="receiverNameInput" type="text" value="Alkhidmat Community Kitchen Lahore" class="w-full px-3.5 py-2.5 rounded-xl border border-sage bg-alabaster text-sm focus:outline-none focus:border-forest" />
    </div>
    <p class="text-xs text-moss">Confirming generates a 4 digit handover PIN to verify physical pickup and update the live sustainability ledger.</p>
    <button onclick="confirmClaim('${item.id}')" class="w-full py-2.5 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-emeraldDeep transition">
      Confirm Reservation &amp; Generate PIN
    </button>
  `;
  toggleModal('claimModal');
}

function confirmClaim(id) {
  const receiver = document.getElementById('receiverNameInput').value.trim() || 'Verified Community Partner';
  const item = listings.find(x => x.id === id);
  if (!item) return;
  item.status = 'reserved';
  item.receiver = receiver;
  saveState();
  toggleModal('claimModal');
  renderListings();
  updateStatsUI();
  showToast('Batch reserved for ' + receiver + '! Handover PIN: ' + item.pin);
}

function openVerifyModal(id) {
  const item = listings.find(x => x.id === id);
  if (!item) return;
  document.getElementById('modalTitle').textContent = 'Verify Physical Handover PIN';
  document.getElementById('modalBody').innerHTML = `
    <p class="text-xs text-moss leading-relaxed">
      Enter the 4 digit pickup confirmation PIN shared between <strong>${item.org}</strong> and <strong>${item.receiver}</strong> to finalize transfer.
    </p>
    <div class="p-3 rounded-xl bg-mintSoft border border-emerald-200 text-xs text-forest flex items-center justify-between">
      <span>Demo Verification Code:</span>
      <span class="font-mono font-bold text-base">${item.pin}</span>
    </div>
    <div>
      <input id="pinVerifyInput" type="text" maxlength="4" value="${item.pin}" class="w-full px-3.5 py-2.5 rounded-xl border border-sage bg-alabaster font-mono text-center text-lg font-bold tracking-widest focus:outline-none focus:border-forest" />
    </div>
    <button onclick="confirmHandover('${item.id}')" class="w-full py-2.5 rounded-xl bg-forest text-white font-semibold text-sm hover:bg-emeraldDeep transition">
      Complete Verified Handover
    </button>
  `;
  toggleModal('claimModal');
}

function confirmHandover(id) {
  const item = listings.find(x => x.id === id);
  if (!item) return;
  const entered = document.getElementById('pinVerifyInput').value.trim();
  if (entered !== item.pin) {
    showToast('Invalid PIN. Please check the 4 digit code on the reservation card.');
    return;
  }

  item.status = 'completed';
  const mealsAdded = item.category === 'Food Surplus' ? Math.round(item.weight * 2.5) : 0;
  const co2Added = Math.round(item.weight * 1.9);
  const valueAdded = item.estValue || (item.price > 0 ? item.price * 2 : item.weight * 350);

  stats.meals += mealsAdded;
  stats.kg += item.weight;
  stats.pkr += valueAdded;
  stats.co2 += co2Added;

  ledger.unshift({
    title: item.title,
    org: item.org,
    receiver: item.receiver,
    pathway: item.pathway,
    impact: (mealsAdded > 0 ? mealsAdded + ' Meals • ' : 'PKR ' + valueAdded.toLocaleString() + ' Value • ') + co2Added + ' kg CO2e Saved'
  });

  saveState();
  toggleModal('claimModal');
  renderListings();
  updateStatsUI();
  showToast('Handover verified! Impact ledger and sustainability counters updated.');
}

function handleCategoryChange() {
  const cat = document.getElementById('pCategory').value;
  if (cat === 'Food Surplus') {
    document.getElementById('pPathway').value = 'Donation';
    document.getElementById('pPrice').value = 0;
    document.getElementById('pWindow').value = 'Critical: Within 2 Hours';
  } else {
    document.getElementById('pPathway').value = 'Commercial Resale';
    document.getElementById('pPrice').value = 15000;
    document.getElementById('pWindow').value = '48 Hours Pickup Window';
  }
  runLivePreviewTriage();
}

function handlePathwayChange() {
  const pathway = document.getElementById('pPathway').value;
  if (pathway === 'Donation') {
    document.getElementById('pPrice').value = 0;
  }
  runLivePreviewTriage();
}

function buildDeterministicTriage() {
  const cat = document.getElementById('pCategory').value;
  const weight = Number(document.getElementById('pWeight').value) || 25;
  const windowVal = document.getElementById('pWindow').value;
  const meals = cat === 'Food Surplus' ? Math.round(weight * 2.5) : 0;
  const co2 = Math.round(weight * 1.9);

  let receiverMatch = 'Verified Lahore NGOs & Community Kitchens';
  let safetyNote = 'Verify temperature & seal integrity at handover; prioritize pickup within 2 hours.';
  if (cat === 'Industrial & Textile') {
    receiverMatch = 'Small Garment Manufacturers & Stitching Workshops';
    safetyNote = 'Classify fabric grade and roll weight; recommend 45% to 60% B2B resale discount.';
  } else if (cat === 'Furniture & Office') {
    receiverMatch = 'Vocational Schools, Startups & Student Labs';
    safetyNote = 'Inspect structural joints and catalog unit count for single van redeployment.';
  } else if (cat === 'Construction Materials') {
    receiverMatch = 'Local Contractors & Community Repair Workshops';
    safetyNote = 'Batch undamaged tiles and steel offcuts by dimension for rapid site pickup.';
  } else if (cat === 'Electronics & Equipment') {
    receiverMatch = 'Refurbishment Centers & Educational Computer Labs';
    safetyNote = 'Wipe storage media prior to transfer and tag power adapter specs.';
  } else if (cat === 'Warehouse Packaging') {
    receiverMatch = 'Local E Commerce Merchants & Wholesale Distributors';
    safetyNote = 'Flatten reusable cartons and bundle pallets for high density transport.';
  }

  return {
    urgency: windowVal.includes('Critical') ? 'HIGH PRIORITY (IMMEDIATE DISPATCH)' : 'STANDARD SCHEDULED RECOVERY',
    impactSummary: meals > 0 ? `${meals} Nutritious Meals • ${co2} kg CO2e Prevented` : `${weight} kg Material Diverted • ${co2} kg CO2e Prevented`,
    receiverMatch,
    safetyNote
  };
}

function runLivePreviewTriage() {
  const triage = buildDeterministicTriage();
  document.getElementById('aiTriageOutput').innerHTML = `
    <div class="p-3 rounded-xl bg-white border border-sage space-y-1">
      <p class="text-[11px] font-bold uppercase tracking-wider text-amber-800">Dispatch Priority</p>
      <p class="font-semibold text-pine text-xs sm:text-sm">${triage.urgency}</p>
    </div>
    <div class="p-3 rounded-xl bg-white border border-sage space-y-1">
      <p class="text-[11px] font-bold uppercase tracking-wider text-forest">Projected Sustainability Impact</p>
      <p class="font-semibold text-pine text-xs sm:text-sm">${triage.impactSummary}</p>
    </div>
    <div class="p-3 rounded-xl bg-white border border-sage space-y-1">
      <p class="text-[11px] font-bold uppercase tracking-wider text-forest">Recommended Receiver Network</p>
      <p class="text-pine text-xs">${triage.receiverMatch}</p>
    </div>
    <div class="p-3 rounded-xl bg-white border border-sage space-y-1">
      <p class="text-[11px] font-bold uppercase tracking-wider text-moss">Protocol &amp; Handling Guidance</p>
      <p class="text-moss text-xs leading-relaxed">${triage.safetyNote}</p>
    </div>
  `;
}

async function triggerDeepAiTriage() {
  const apiKey = sessionStorage.getItem('ss_gemini_key');
  if (!apiKey) {
    runLivePreviewTriage();
    showToast('Instant Triage refreshed! Add a Gemini API key in the top bar for generative AI analysis.');
    return;
  }

  const title = document.getElementById('pTitle').value || 'Surplus resource batch';
  const cat = document.getElementById('pCategory').value;
  const weight = document.getElementById('pWeight').value;
  const location = document.getElementById('pLocation').value || 'Lahore';

  document.getElementById('aiEngineBadge').textContent = 'Gemini Analyzing...';
  try {
    const prompt = `You are SurplusSync AI Triage Advisor in Lahore, Pakistan. Analyze this surplus listing in 3 concise sentences without hyphens: Category: ${cat}, Item: ${title}, Weight: ${weight} kg, Location: ${location}. Give safety handling advice, best local receiver type, and environmental benefit.`;
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
    });
    const data = await res.json();
    const aiText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (aiText) {
      document.getElementById('aiEngineBadge').textContent = 'Gemini AI Live';
      document.getElementById('aiTriageOutput').innerHTML = `
        <div class="p-3.5 rounded-xl bg-white border border-emerald-300 space-y-1.5">
          <p class="text-[11px] font-bold uppercase tracking-wider text-forest">Google Gemini Live Assessment</p>
          <p class="text-xs text-pine leading-relaxed">${aiText}</p>
        </div>
      `;
      showToast('Google Gemini AI triage complete!');
    } else {
      throw new Error('Empty response');
    }
  } catch (e) {
    document.getElementById('aiEngineBadge').textContent = 'Instant Engine';
    runLivePreviewTriage();
    showToast('Switched to built in triage engine.');
  }
}

function handleCreateListing(e) {
  e.preventDefault();
  const org = document.getElementById('pOrg').value.trim();
  const location = document.getElementById('pLocation').value.trim();
  const category = document.getElementById('pCategory').value;
  const pathway = document.getElementById('pPathway').value;
  const title = document.getElementById('pTitle').value.trim();
  const weight = Number(document.getElementById('pWeight').value) || 20;
  const windowVal = document.getElementById('pWindow').value;
  const price = Number(document.getElementById('pPrice').value) || 0;
  const triage = buildDeterministicTriage();
  const randomPin = String(Math.floor(1000 + Math.random() * 9000));

  const newBatch = {
    id: 'ss-' + Date.now(),
    title: `${title} (${weight} kg)`,
    org,
    location,
    category,
    pathway,
    weight,
    meals: category === 'Food Surplus' ? Math.round(weight * 2.5) : 0,
    price,
    estValue: price > 0 ? price * 2 : weight * 400,
    window: windowVal,
    urgent: windowVal.includes('Critical') || windowVal.includes('Same Day'),
    status: 'available',
    pin: randomPin,
    receiver: '',
    aiNote: triage.safetyNote
  };

  listings.unshift(newBatch);
  saveState();
  document.getElementById('surplusForm').reset();
  switchView('discover');
  renderListings();
  updateStatsUI();
  showToast('Published! ' + title + ' is now live for matching receivers.');
}

function renderLedger() {
  const tbody = document.getElementById('ledgerBody');
  tbody.innerHTML = ledger.map(row => `
    <tr>
      <td class="py-3 pr-4 font-semibold text-pine">${row.title}</td>
      <td class="py-3 pr-4 text-moss">${row.org}</td>
      <td class="py-3 pr-4 text-pine font-medium">${row.receiver}</td>
      <td class="py-3 pr-4"><span class="px-2 py-0.5 rounded-full text-xs font-semibold border ${getPathwayBadgeStyle(row.pathway)}">${row.pathway}</span></td>
      <td class="py-3 font-semibold text-forest">${row.impact}</td>
    </tr>
  `).join('');
}

function updateRevenueSim() {
  const vol = Number(document.getElementById('simVolumeSlider').value);
  const comm = Math.round(vol * 0.05);
  const saas = Math.round(vol * 0.0375);
  document.getElementById('simVolumeLabel').textContent = 'PKR ' + vol.toLocaleString();
  document.getElementById('simCommission').textContent = 'PKR ' + comm.toLocaleString();
  document.getElementById('simSaas').textContent = 'PKR ' + saas.toLocaleString();
}

function saveGeminiKey() {
  const val = document.getElementById('geminiKeyInput').value.trim();
  if (val) {
    sessionStorage.setItem('ss_gemini_key', val);
    document.getElementById('aiModeLabel').textContent = 'Gemini AI Ready';
    document.getElementById('aiEngineBadge').textContent = 'Gemini AI Ready';
    showToast('Google Gemini API key saved for this browser session.');
  }
  toggleModal('aiKeyModal');
}

function clearGeminiKey() {
  sessionStorage.removeItem('ss_gemini_key');
  document.getElementById('geminiKeyInput').value = '';
  document.getElementById('aiModeLabel').textContent = 'Smart Triage Active';
  document.getElementById('aiEngineBadge').textContent = 'Instant Engine';
  toggleModal('aiKeyModal');
  showToast('Using built in instant triage engine.');
}

function resetDemoData() {
  localStorage.removeItem('ss_listings_v1');
  localStorage.removeItem('ss_ledger_v1');
  localStorage.removeItem('ss_stats_v1');
  listings = JSON.parse(JSON.stringify(INITIAL_LISTINGS));
  ledger = JSON.parse(JSON.stringify(INITIAL_LEDGER));
  stats = { meals: 1420, kg: 1130, pkr: 248500, co2: 2145 };
  saveState();
  renderListings();
  renderLedger();
  updateStatsUI();
  showToast('Demo ecosystem reset to initial Lahore pilot state.');
}

updateStatsUI();
renderListings();
renderLedger();
runLivePreviewTriage();

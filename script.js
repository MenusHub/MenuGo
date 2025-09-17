// MenuGo – Arabic version: render featured grid + lists (RTL)

(function () {
  const dom = {
    featuredGrid: document.getElementById('featuredGrid'),
    beveragesList: document.getElementById('beveragesList'),
    dessertsList: document.getElementById('dessertsList'),
    year: document.getElementById('year'),
    rtlToggle: null
  };

  if (dom.year) {
    dom.year.textContent = new Date().getFullYear();
  }

  // Force RTL
  document.documentElement.setAttribute('dir', 'rtl');

  /**
   * Fetch dataset with fallback
   */
  async function loadData() {
    try {
      const res = await fetch('./data/menu.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('Failed to fetch data');
      return await res.json();
    } catch (err) {
      console.warn('Falling back to embedded dataset:', err);
      return EMBEDDED_DATA;
    }
  }

  /** Render featured grid */
  function renderFeatured(items) {
    dom.featuredGrid.setAttribute('aria-busy', 'true');
    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const card = document.createElement('article');
      card.className = 'menu-item';

      const content = document.createElement('div');
      content.className = 'menu-item-content';

      const titleRow = document.createElement('div');
      titleRow.className = 'menu-item-title-row';

      const title = document.createElement('h3');
      title.className = 'menu-item-title';
      title.textContent = item.name;

      const price = document.createElement('div');
      price.className = 'menu-item-price';
      price.textContent = item.price;

      titleRow.appendChild(title);
      titleRow.appendChild(price);

      const desc = document.createElement('p');
      desc.className = 'menu-item-desc';
      desc.textContent = item.description || '';

      content.appendChild(titleRow);
      if (item.description) content.appendChild(desc);

      const img = document.createElement('img');
      img.className = 'menu-item-img';
      img.src = item.image || 'assets/placeholder.svg';
      img.alt = item.name;
      img.loading = 'lazy';

      card.appendChild(content);
      card.appendChild(img);
      fragment.appendChild(card);
    });

    dom.featuredGrid.innerHTML = '';
    dom.featuredGrid.appendChild(fragment);
    dom.featuredGrid.setAttribute('aria-busy', 'false');
  }

  /** Render compact lists */
  function renderList(container, items) {
    const fragment = document.createDocumentFragment();
    items.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'list-row';
      const name = document.createElement('span');
      name.className = 'list-name';
      name.textContent = item.name;
      const price = document.createElement('span');
      price.className = 'list-price';
      price.textContent = item.price;
      row.appendChild(name);
      row.appendChild(price);
      fragment.appendChild(row);
    });
    container.innerHTML = '';
    container.appendChild(fragment);
  }

  async function init() {
    const data = await loadData();
    renderFeatured(data.featured || []);
    renderList(dom.beveragesList, data.beverages || []);
    renderList(dom.dessertsList, data.desserts || []);
  }

  // Embedded fallback dataset (Arabic)
  const EMBEDDED_DATA = {
    featured: [
      { name: 'سلمون مشوي', price: '$18.99', description: 'فيليه سلمون طازج متبل بالليمون والأعشاب، مشوي على النار ويقدم مع خضار موسمية.', image: 'assets/placeholder.svg' },
      { name: 'باد تاي بالخضار', price: '$13.99', description: 'نودلز الأرز مع خضار طازجة وصوص التاماريند والفول السوداني.' },
      { name: 'ريزوتو الفطر', price: '$14.99', description: 'ريزوتو كريمي بأرز أربوريو مع فطر بري وجبن بارميزان.' },
      { name: 'دجاج مشوي', price: '$12.99', description: 'دجاج متبل ومشوي بعناية يقدم مع صلصة خفيفة وسلطة.' },
      { name: 'لحم كلاسيك', price: '$16.99', description: 'شرائح لحم بقري متبلة ومشوية، تقدم مع صوص غني.' },
      { name: 'بارميزان الباذنجان', price: '$15.99', description: 'شرائح باذنجان مخبوزة بصلصة الطماطم وجبن الموزاريلا والبارميزان.' }
    ],
    beverages: [
      { name: 'مارغريتا كلاسيكية', price: '$3.99' },
      { name: 'موكتيل مانجو', price: '$2.99' },
      { name: 'ماكياتو كراميل مثلج', price: '$4.99' },
      { name: 'فرابوتشينو الشاي الأخضر', price: '$5.99' },
      { name: 'سموذي أناناس وجوز الهند', price: '$3.99' },
      { name: 'موهيتو توت العليق', price: '$3.59' },
      { name: 'سباركلر الزنجبيل والتوت الأسود', price: '$2.99' }
    ],
    desserts: [
      { name: 'موس الشوكولاتة', price: '$5.99' },
      { name: 'فطيرة التفاح', price: '$7.99' },
      { name: 'تشيزكيك الفراولة', price: '$6.99' },
      { name: 'تارت الفواكه', price: '$6.89' },
      { name: 'تيراميسو', price: '$6.09' },
      { name: 'كعكة الشوكولاتة البركانية', price: '$6.89' },
      { name: 'تشيزكيك', price: '$5.99' }
    ]
  };

  // Initialize
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();



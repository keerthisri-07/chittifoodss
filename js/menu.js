const foods = [
  {
    id: 'biryani-01',
    name: 'Hyderabadi Chicken Biryani',
    category: 'Biryani',
    type: 'NonVeg',
    price: 249,
    rating: 4.7,
    image: 'images/chicken-biryani.png',
    description: 'Aromatic basmati rice layered with tender chicken, cooked in masala and saffron.',
    isTodaySpecial: true,
    isStudentCombo: false,
  },
  {
    id: 'biryani-02',
    name: 'Vegetable Biryani',
    category: 'Biryani',
    type: 'Veg',
    price: 179,
    rating: 4.4,
    image: 'images/veg-biryani.png',
    description: 'Flavorful veggie biryani with raita and crispy papad.',
    isTodaySpecial: false,
    isStudentCombo: true,
  },
  {
    id: 'curry-01',
    name: 'Paneer Butter Masala',
    category: 'Curry',
    type: 'Veg',
    price: 189,
    rating: 4.6,
    image: 'images/paneer-masala.png',
    description: 'Rich and creamy tomato gravy with soft paneer cubes.',
    isTodaySpecial: true,
    isStudentCombo: false,
  },
  {
    id: 'curry-02',
    name: 'Chicken Korma',
    category: 'Curry',
    type: 'NonVeg',
    price: 229,
    rating: 4.5,
    image: 'images/chicken-korma.png',
    description: 'Mildly spiced royal curry simmered with cashews and cream.',
    isTodaySpecial: false,
    isStudentCombo: false,
  },
  {
    id: 'meals-01',
    name: 'Thali Meal (Veg)',
    category: 'Meals',
    type: 'Veg',
    price: 169,
    rating: 4.3,
    image: 'images/veg-thali.png',
    description: 'Balanced meal with dal, sabzi, rice, and roti.',
    isTodaySpecial: false,
    isStudentCombo: true,
  },
  {
    id: 'meals-02',
    name: 'Student Combo Rice',
    category: 'Meals',
    type: 'NonVeg',
    price: 199,
    rating: 4.2,
    image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=400&h=300&fit=crop',
    description: 'Rice + side dish + yogurt at a budget friendly price.',
    isTodaySpecial: false,
    isStudentCombo: true,
  },
  {
    id: 'snacks-01',
    name: 'Samosa Chaat',
    category: 'Snacks',
    type: 'Veg',
    price: 109,
    rating: 4.1,
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop',
    description: 'Crispy samosas topped with chutneys, yogurt, and sev.',
    isTodaySpecial: true,
    isStudentCombo: false,
  },
  {
    id: 'snacks-02',
    name: 'Paneer Tikka Wrap',
    category: 'Snacks',
    type: 'Veg',
    price: 139,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=300&fit=crop',
    description: 'Grilled paneer with veggies wrapped in soft roti.',
    isTodaySpecial: false,
    isStudentCombo: true,
  },
];

function renderCardControls(card, food, quantity = 0) {
  const footer = card.querySelector('.card-footer');
  if (!footer) return;

  const existingControls = footer.querySelector('.quantity-controls');
  if (existingControls) existingControls.remove();

  const controlWrapper = document.createElement('div');
  controlWrapper.className = 'quantity-controls';

  const updateQuantityText = () => {
    countText.textContent = quantity;
  };

  const addButton = document.createElement('button');
  addButton.className = 'btn btn-primary';
  addButton.textContent = 'Add to cart';
  addButton.addEventListener('click', () => {
    quantity = Math.max(1, quantity + 1);
    addToCart(food);
    updateQuantityText();
    renderCardControls(card, food, quantity);
  });

  if (quantity <= 0) {
    footer.appendChild(addButton);
    return;
  }

  // replace add button with quantity controls
  const minus = document.createElement('button');
  minus.textContent = '-';
  minus.addEventListener('click', () => {
    quantity = Math.max(0, quantity - 1);
    const cart = getCart();
    const item = cart.find((i) => i.id === food.id);
    if (item) {
      item.quantity = quantity;
      setCart(cart.filter((i) => i.quantity > 0));
    }
    if (quantity === 0) {
      renderCardControls(card, food, 0);
    } else {
      updateQuantityText();
    }
  });

  const countText = document.createElement('span');
  countText.className = 'quantity-label';
  countText.textContent = quantity;

  const plus = document.createElement('button');
  plus.textContent = '+';
  plus.addEventListener('click', () => {
    quantity += 1;
    addToCart(food);
    updateQuantityText();
  });

  controlWrapper.appendChild(minus);
  controlWrapper.appendChild(countText);
  controlWrapper.appendChild(plus);

  footer.appendChild(controlWrapper);
}

function createCard(food) {
  const badgeType = food.type === 'Veg' ? 'label-veg' : 'label-nonveg';
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = `
    <img src="${food.image}" alt="${food.name}" />
    <div class="card-body">
      <div class="card-meta">
        <span class="label ${badgeType}">${food.type}</span>
        ${food.isTodaySpecial ? '<span class="label label-special">Today special</span>' : ''}
        <span class="label">⭐ ${food.rating.toFixed(1)}</span>
      </div>
      <h3 class="card-title">${food.name}</h3>
      <p class="card-description">${food.description}</p>
      <div class="card-footer">
        <span class="price">${formatPrice(food.price)}</span>
      </div>
    </div>
  `;

  const cart = getCart();
  const existing = cart.find((item) => item.id === food.id);
  renderCardControls(card, food, existing?.quantity || 0);

  return card;
}

function renderFoodGrid(list) {
  const container = document.getElementById('food-cards');
  container.innerHTML = '';
  if (!list.length) {
    container.innerHTML = `<div class="card" style="text-align:center; padding:2rem;"><p>No items match your search.</p></div>`;
    return;
  }
  list.forEach((food) => container.appendChild(createCard(food)));
}

function renderHighlights() {
  const special = foods.filter((item) => item.isTodaySpecial).slice(0, 4);
  const student = foods.filter((item) => item.isStudentCombo).slice(0, 4);

  const specialCardContainer = document.getElementById('special-cards');
  const studentCardContainer = document.getElementById('student-cards');

  if (specialCardContainer) {
    specialCardContainer.innerHTML = '';
    special.forEach((food) => specialCardContainer.appendChild(createCard(food)));
  }
  if (studentCardContainer) {
    studentCardContainer.innerHTML = '';
    student.forEach((food) => studentCardContainer.appendChild(createCard(food)));
  }
}

function initMenu() {
  const foodGrid = document.getElementById('food-cards');
  if (!foodGrid) {
    // If there is no menu grid (e.g., on the home page), only render highlights.
    renderHighlights();
    return;
  }

  const vegToggle = document.getElementById('veg-toggle');
  const searchInput = document.getElementById('menu-search');
  const searchBtn = document.getElementById('menu-search-btn');

  const storedSearch = localStorage.getItem('chittiSearch');
  const storedCategory = localStorage.getItem('chittiCategory');

  const applyFilters = () => {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const vegOnly = vegToggle?.checked;

    let list = [...foods];

    if (storedCategory) {
      list = list.filter((item) => item.category.toLowerCase() === storedCategory.toLowerCase());
      localStorage.removeItem('chittiCategory');
    }

    if (query) {
      list = list.filter((item) => item.name.toLowerCase().includes(query) || item.description.toLowerCase().includes(query));
    }

    if (vegOnly) {
      list = list.filter((item) => item.type === 'Veg');
    }

    renderFoodGrid(list);
  };

  if (storedSearch) {
    searchInput.value = storedSearch;
    localStorage.removeItem('chittiSearch');
    applyFilters();
  } else {
    renderFoodGrid(foods);
  }

  searchBtn.addEventListener('click', applyFilters);
  searchInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      applyFilters();
    }
  });

  vegToggle?.addEventListener('change', applyFilters);

  renderHighlights();
}

window.addEventListener('DOMContentLoaded', initMenu);

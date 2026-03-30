import { useState, useMemo } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useNotification } from '../contexts/NotificationContext';
import foods from '../data/foods';

const categories = ['All', ...new Set(foods.map(f => f.category))];
const types = ['All', 'Veg', 'NonVeg'];

export default function Menu() {
  const { user } = useAuth();
  const { items, addToCart, updateQuantity } = useCart();
  const { show } = useNotification();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [type, setType] = useState('All');
  const [sort, setSort] = useState('default');

  const filtered = useMemo(() => {
    let list = [...foods];
    if (search) list = list.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.description.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') list = list.filter(f => f.category === category);
    if (type !== 'All') list = list.filter(f => f.type === type);
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }, [search, category, type, sort]);

  const handleAdd = (food) => {
    if (!user) {
      show('Please login first to add items to cart.', 'error');
      return;
    }
    addToCart(food);
    show(`${food.name} added to cart!`, 'success');
  };

  const getQty = (id) => items.find(i => i.id === id)?.quantity || 0;

  return (
    <main className="menu-page">
      <div className="container">
        <div className="section-header">
          <h1>Our Menu</h1>
          <p>Explore our delicious collection of home-cooked Indian dishes.</p>
        </div>

        {/* Filters */}
        <div className="menu-controls">
          <input className="menu-search" type="text" placeholder="Search dishes..." value={search} onChange={e => setSearch(e.target.value)} />
          <div className="filter-row">
            <div className="filter-pills">
              {categories.map(c => (
                <button key={c} className={`pill${category === c ? ' active' : ''}`} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
            <div className="filter-pills">
              {types.map(t => (
                <button key={t} className={`pill${type === t ? ' active' : ''}`} onClick={() => setType(t)}>{t === 'NonVeg' ? 'Non-Veg' : t}</button>
              ))}
            </div>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="default">Sort by</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating">Rating</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="empty-state"><h3>No dishes found</h3><p>Try a different search or filter.</p></div>
        ) : (
          <div className="food-grid">
            {filtered.map(food => {
              const qty = getQty(food.id);
              return (
                <div className="food-card" key={food.id}>
                  {food.isTodaySpecial && <span className="card-badge special">⭐ Today's Special</span>}
                  {food.isStudentCombo && <span className="card-badge combo">🎓 Student Combo</span>}
                  <div className="card-image">
                    <img src={food.image} alt={food.name} loading="lazy" />
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span className={`type-badge ${food.type.toLowerCase()}`}>{food.type === 'Veg' ? '🟢 Veg' : '🔴 Non-Veg'}</span>
                      <span className="rating">⭐ {food.rating}</span>
                    </div>
                    <h3 className="card-title">{food.name}</h3>
                    <p className="card-desc">{food.description}</p>
                  </div>
                  <div className="card-footer">
                    <span className="card-price">₹{food.price}</span>
                    {qty === 0 ? (
                      <button className="btn btn-primary" onClick={() => handleAdd(food)}>Add to cart</button>
                    ) : (
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(food.id, -1)}>−</button>
                        <span className="quantity-label">{qty}</span>
                        <button onClick={() => { addToCart(food); show(`${food.name} added!`, 'success'); }}>+</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

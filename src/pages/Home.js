import React, { useState } from 'react';
import SearchBar from '../components/SearchBar';
import ItemCard from '../components/ItemCard';

function Home(props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    title: '',
    price: '',
    category: '',
    description: '',
    image: ''
  });

  const filteredItems = props.items.filter(item =>
    item.title.toLowerCase().includes(props.search.toLowerCase())
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      image:
        form.image.trim() ||
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=500"
    };

    if (isEditing) {
      props.onUpdate(editId, payload);
      setIsEditing(false);
      setEditId(null);
    } else {
      props.onCreate(payload);
    }

    setForm({
      title: '',
      price: '',
      category: '',
      description: '',
      image: ''
    });
  };

  return (
    <div className="fade-in">

      <div className="hero-section">
        <h1>
          {props.userRole === 'admin'
            ? 'Terminal Control Panel'
            : 'THE PRODUCT YOU NEED , THE PRICE YOU WANT'}
        </h1>

        <p className="text-muted">
          PRODUCT FROM LEEMU STORE
        </p>
      </div>

      {props.userRole === 'admin' && (
        <form onSubmit={handleSubmit} className="crud-form fade-in">

          <h3>
            {isEditing
              ? "⚡ Mutate Identity Parameters"
              : "✨ Inject Asset Entity"}
          </h3>

          <div className="form-grid">

            <input
              type="text"
              placeholder="Asset Name / Title"
              value={form.title}
              onChange={e =>
                setForm({ ...form, title: e.target.value })
              }
              required
            />

            <input
              type="number"
              step="0.01"
              placeholder="Valuation ($)"
              value={form.price}
              onChange={e =>
                setForm({ ...form, price: e.target.value })
              }
              required
            />

          </div>

          <button type="submit" className="btn">
            {isEditing
              ? "Commit Matrix Override"
              : "Publish to Display Grid"}
          </button>

        </form>
      )}

      <div className="catalog-control-header">
        <h2>
          {/* Active Framework Inventory ({filteredItems.length}) */}
          Product Related to YOU😊
        </h2>

        <SearchBar
          value={props.search}
          onChange={props.setSearch}
        />
      </div>

      <div className="product-grid">

        {filteredItems.map(item => (
          <div key={item.id} className="crud-card-wrapper">

            <ItemCard {...item} />

            {props.userRole === 'admin' && (
              <div className="crud-management-bar">

                <button
                  className="btn-edit"
                  onClick={() => {
                    setIsEditing(true);
                    setEditId(item.id);
                    setForm(item);
                  }}
                >
                  Modify
                </button>

                <button
                  className="btn-delete"
                  onClick={() => props.onDelete(item.id)}
                >
                  Terminate
                </button>

              </div>
            )}

          </div>
        ))}

      </div>

    </div>
  );
}

export default Home;
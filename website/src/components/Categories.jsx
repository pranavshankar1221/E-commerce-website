function Categories({ onCategorySelect, selectedCategory }) {
  const categories = [
    { id: "all", name: "All Products", icon: "🛍️", count: 24 },
    { id: "electronics", name: "Electronics", icon: "📱", count: 8 },
    { id: "accessories", name: "Accessories", icon: "🎧", count: 6 },
    { id: "lifestyle", name: "Lifestyle", icon: "☕", count: 5 },
    { id: "office", name: "Office", icon: "💼", count: 5 }
  ];

  const getCategoryProducts = (categoryId) => {
    const electronicsKeywords = ["smartphone", "laptop", "tablet", "monitor", "webcam", "hub", "charger", "speaker"];
    const accessoriesKeywords = ["headphones", "watch", "earbuds", "tracker", "mouse", "keyboard"];
    const lifestyleKeywords = ["shoes", "backpack", "sunglasses", "bottle", "plant", "mug"];
    const officeKeywords = ["lamp", "organizer", "notebook", "case"];

    return categoryId;
  };

  return (
    <div className="categories">
      <h3 className="categories-title">Shop by Category</h3>
      <div className="categories-grid">
        {categories.map(category => (
          <div
            key={category.id}
            className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategorySelect(category.id)}
          >
            <div className="category-icon">{category.icon}</div>
            <div className="category-info">
              <h4>{category.name}</h4>
              <span className="category-count">{category.count} items</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories;
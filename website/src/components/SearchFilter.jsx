import React, { useState } from "react";

function SearchFilter({ products, onFilteredProducts, selectedCategory }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [priceRange, setPriceRange] = useState("all");

  const handleSearch = (term) => {
    setSearchTerm(term);
    filterProducts(term, sortBy, priceRange);
  };

  const handleSort = (sort) => {
    setSortBy(sort);
    filterProducts(searchTerm, sort, priceRange);
  };

  const handlePriceFilter = (range) => {
    setPriceRange(range);
    filterProducts(searchTerm, sortBy, range);
  };

  const filterProducts = (search, sort, price) => {
    let filtered = [...products];

    // Category filter
    if (selectedCategory !== "all") {
      const electronicsKeywords = ["smartphone", "laptop", "tablet", "monitor", "webcam", "hub", "charger", "speaker"];
      const accessoriesKeywords = ["headphones", "watch", "earbuds", "tracker", "mouse", "keyboard"];
      const lifestyleKeywords = ["shoes", "backpack", "sunglasses", "bottle", "plant", "mug"];
      const officeKeywords = ["lamp", "organizer", "notebook", "case"];
      
      switch (selectedCategory) {
        case "electronics":
          filtered = filtered.filter(product => 
            electronicsKeywords.some(keyword => 
              product.name.toLowerCase().includes(keyword)
            )
          );
          break;
        case "accessories":
          filtered = filtered.filter(product => 
            accessoriesKeywords.some(keyword => 
              product.name.toLowerCase().includes(keyword)
            )
          );
          break;
        case "lifestyle":
          filtered = filtered.filter(product => 
            lifestyleKeywords.some(keyword => 
              product.name.toLowerCase().includes(keyword)
            )
          );
          break;
        case "office":
          filtered = filtered.filter(product => 
            officeKeywords.some(keyword => 
              product.name.toLowerCase().includes(keyword)
            )
          );
          break;
      }
    }

    // Search filter
    if (search) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Price filter
    if (price !== "all") {
      switch (price) {
        case "under1000":
          filtered = filtered.filter(product => product.price < 1000);
          break;
        case "1000-5000":
          filtered = filtered.filter(product => product.price >= 1000 && product.price <= 5000);
          break;
        case "5000-20000":
          filtered = filtered.filter(product => product.price > 5000 && product.price <= 20000);
          break;
        case "above20000":
          filtered = filtered.filter(product => product.price > 20000);
          break;
      }
    }

    // Sort
    switch (sort) {
      case "name":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
    }

    onFilteredProducts(filtered);
  };

  // Re-filter when category changes
  React.useEffect(() => {
    filterProducts(searchTerm, sortBy, priceRange);
  }, [selectedCategory]);

  return (
    <div className="search-filter">
      <div className="search-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search products..."
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <div className="filter-section">
        <div className="filter-group">
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => handleSort(e.target.value)} className="filter-select">
            <option value="name">Name (A-Z)</option>
            <option value="price-low">Price (Low to High)</option>
            <option value="price-high">Price (High to Low)</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Price Range:</label>
          <select value={priceRange} onChange={(e) => handlePriceFilter(e.target.value)} className="filter-select">
            <option value="all">All Prices</option>
            <option value="under1000">Under ₹1,000</option>
            <option value="1000-5000">₹1,000 - ₹5,000</option>
            <option value="5000-20000">₹5,000 - ₹20,000</option>
            <option value="above20000">Above ₹20,000</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default SearchFilter;
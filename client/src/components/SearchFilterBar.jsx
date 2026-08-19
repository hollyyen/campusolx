const categories = ["Books", "Electronics", "Furniture", "Clothing", "Cycles", "Stationery", "Sports", "Other"];

const SearchFilterBar = ({ filters, setFilters }) => {
  const update = (key, value) => setFilters((f) => ({ ...f, [key]: value }));

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-wrap gap-3 items-center">
      <input
        type="text"
        placeholder="Search for items (e.g. calculus textbook)"
        value={filters.search}
        onChange={(e) => update("search", e.target.value)}
        className="flex-1 min-w-[200px] border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500"
      />

      <select
        value={filters.category}
        onChange={(e) => update("category", e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
      >
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Min ₹"
        value={filters.minPrice}
        onChange={(e) => update("minPrice", e.target.value)}
        className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm"
      />
      <input
        type="number"
        placeholder="Max ₹"
        value={filters.maxPrice}
        onChange={(e) => update("maxPrice", e.target.value)}
        className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-sm"
      />

      <select
        value={filters.sort}
        onChange={(e) => update("sort", e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm"
      >
        <option value="newest">Newest</option>
        <option value="price_asc">Price: Low to High</option>
        <option value="price_desc">Price: High to Low</option>
        {filters.search && <option value="relevance">Relevance</option>}
      </select>
    </div>
  );
};

export default SearchFilterBar;

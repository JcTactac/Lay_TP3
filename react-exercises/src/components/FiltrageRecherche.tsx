import {useState} from "react";

interface Produit {
    id: number
    name: string
    category: string
    price: number
}

function ProductFilter() {
    const [searchTerm, setSearchTerm] = useState('');
    const [category, setCategory] = useState('all');
    const [maxPrice, setMaxPrice] = useState(1000);

    const products: Produit[] = [
        { id: 1, name: 'Laptop', category: 'Electronics', price: 1000 },
        { id: 2, name: 'Phone', category: 'Electronics', price: 500 },
        { id: 3, name: 'Desk', category: 'Furniture', price: 300 },
        { id: 4, name: 'Chair', category: 'Furniture', price: 150 },
        { id: 5, name: 'Lamp', category: 'Furniture', price: 50 }
    ];

    const categories = ['all', ...new Set(products.map(p => p.category))];

    const filteredProducts = products.filter(product => {
        const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = category === 'all' || product.category === category;
        const matchesPrice = product.price <= maxPrice;
        return matchesSearch && matchesCategory && matchesPrice;
    });

    const resetFilters = () => {
        setSearchTerm('');
        setCategory('all');
        setMaxPrice(1000);
    };

    return (
        <div>
            <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

            {/* Filtre par catégorie des produits*/}
            <select value={category} onChange={e => setCategory(e.target.value)}>
                {categories.map(categorieChoisi => (
                    <option key={categorieChoisi} value={categorieChoisi}>
                        {categorieChoisi === 'all' ? 'Toutes les catégories' : categorieChoisi}
                    </option>
                ))}
            </select>

            {/* Filtre par prix max des produits*/}
            <div>
                <label>Prix max : {maxPrice}€</label>
                <input
                    type="range"
                    min={0}
                    max={1000}
                    value={maxPrice}
                    onChange={e => setMaxPrice(Number(e.target.value))}
                />
            </div>

            {/* Résultats (Affichage des produits)*/}
            <p>{filteredProducts.length} produit(s) trouvé(s)</p>

            <ul style={{listStyle: "none", padding: 0}}>
                {filteredProducts.map(product => (
                    <li key={product.id}>
                        {product.name} - {product.category} - {product.price}€
                    </li>
                ))}
            </ul>

            <button onClick={resetFilters}>Réinitialiser les filtres</button>
        </div>
    );
}

function SearchBar({ searchTerm, onSearchChange }: { searchTerm: string, onSearchChange: (value: string) => void }) {
    return (
        <div>
            <input
                type="text"
                value={searchTerm}
                onChange={e => onSearchChange(e.target.value)}
                placeholder="Rechercher un produit..."
            />
            <button onClick={() => onSearchChange('')}>Effacer</button>
        </div>
    );
}

export default ProductFilter;
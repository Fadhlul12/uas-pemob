import { useState, useEffect, useCallback, useRef } from 'react';
import {
  getProducts,
  searchProducts,
  getCategories,
  getProductsByCategory,
} from '../services/api';

/**
 * Custom hook untuk fetch, search, dan filter produk
 * - Debounce search query (300ms)
 * - Auto-refetch saat kategori berubah
 * - Pull-to-refresh support
 *
 * @returns {Object} { products, categories, loading, error, searchQuery,
 *   setSearchQuery, selectedCategory, setSelectedCategory, refresh }
 */
export function useProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  // Ref untuk debounce timer
  const debounceRef = useRef(null);
  // Ref untuk track apakah component masih mounted
  const isMounted = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      isMounted.current = false;
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  // Fetch categories sekali saat mount
  useEffect(() => {
    fetchCategories();
  }, []);

  // Fetch products saat searchQuery atau selectedCategory berubah (debounced)
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [searchQuery, selectedCategory]);

  const fetchCategories = async () => {
    try {
      const data = await getCategories();
      if (isMounted.current) {
        setCategories(data);
      }
    } catch (err) {
      console.warn('Gagal fetch categories:', err.message);
    }
  };

  const fetchProducts = async () => {
    if (!isMounted.current) return;
    setLoading(true);
    setError(null);

    try {
      let data;

      if (searchQuery.trim()) {
        // Search mode — search endpoint
        data = await searchProducts(searchQuery.trim());
        // Jika ada kategori terpilih, filter hasil search secara lokal
        if (selectedCategory) {
          data.products = data.products.filter(
            (p) => p.category === selectedCategory
          );
        }
      } else if (selectedCategory) {
        // Filter by category
        data = await getProductsByCategory(selectedCategory);
      } else {
        // Default — semua produk
        data = await getProducts(0, 0);
      }

      if (isMounted.current) {
        setProducts(data.products || []);
      }
    } catch (err) {
      if (isMounted.current) {
        setError(err.message || 'Gagal memuat produk');
      }
    } finally {
      if (isMounted.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  const refresh = useCallback(() => {
    setRefreshing(true);
    fetchProducts();
  }, [searchQuery, selectedCategory]);

  return {
    products,
    categories,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    refreshing,
    refresh,
  };
}

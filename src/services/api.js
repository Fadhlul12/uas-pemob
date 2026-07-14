// KampusMarket API Service
// Wrapper untuk DummyJSON API

const BASE_URL = 'https://dummyjson.com';

/**
 * Generic fetch wrapper dengan error handling
 */
async function request(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP Error ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error.message === 'Network request failed') {
      throw new Error('Tidak ada koneksi internet. Periksa jaringan Anda.');
    }
    throw error;
  }
}

// ========== AUTH ==========

/**
 * Login user via DummyJSON Auth
 * @param {string} username
 * @param {string} password
 * @returns {Promise<Object>} user data + token
 */
export async function loginUser(username, password) {
  return request('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password, expiresInMins: 60 }),
  });
}

/**
 * Get current auth user profile
 * @param {string} token
 * @returns {Promise<Object>} user data
 */
export async function getAuthUser(token) {
  return request('/auth/me', {
    method: 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

// ========== PRODUCTS ==========

/**
 * Get all products (paginated)
 * @param {number} limit
 * @param {number} skip
 * @returns {Promise<Object>} { products, total, skip, limit }
 */
export async function getProducts(limit = 30, skip = 0) {
  return request(`/products?limit=${limit}&skip=${skip}`);
}

/**
 * Search products by query
 * @param {string} query
 * @returns {Promise<Object>} { products, total }
 */
export async function searchProducts(query) {
  return request(`/products/search?q=${encodeURIComponent(query)}`);
}

/**
 * Get single product by ID
 * @param {number} id
 * @returns {Promise<Object>} product data
 */
export async function getProductById(id) {
  return request(`/products/${id}`);
}

// ========== CATEGORIES ==========

/**
 * Get all product categories (list of objects with slug & name)
 * @returns {Promise<Array>} categories
 */
export async function getCategories() {
  return request('/products/categories');
}

/**
 * Get products by category slug
 * @param {string} slug
 * @returns {Promise<Object>} { products, total }
 */
export async function getProductsByCategory(slug) {
  return request(`/products/category/${slug}`);
}

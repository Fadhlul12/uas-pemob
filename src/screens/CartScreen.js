import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../context/CartContext';
import CustomButton from '../components/CustomButton';
import { Colors, BorderRadius, FontSize, FontWeight, Spacing } from '../theme/colors';

/**
 * CartScreen — Keranjang belanja
 * User bisa pilih item mana saja yang mau dibayar (checkbox per item),
 * total & checkout hanya menghitung item yang dicentang.
 */
export default function CartScreen() {
  const {
    cartItems,
    cartTotal,
    cartCount,
    removeFromCart,
    updateQuantity,
    clearCart,
    addTransaction,
  } = useCart();

  // State untuk item yang dipilih (menyimpan array of id)
  const [selectedIds, setSelectedIds] = useState([]);

  // Default: saat cart pertama kali ada isinya / bertambah item baru,
  // otomatis pilih semua item (biar user tidak bingung kenapa total 0)
  useEffect(() => {
    setSelectedIds((prevSelected) => {
      const cartIds = cartItems.map((item) => item.id);
      // Pertahankan pilihan lama yang masih ada di cart, tambahkan item baru sebagai terpilih
      const stillValid = prevSelected.filter((id) => cartIds.includes(id));
      const newItemIds = cartIds.filter((id) => !prevSelected.includes(id));
      return [...stillValid, ...newItemIds];
    });
  }, [cartItems.length]);

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((itemId) => itemId !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === cartItems.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(cartItems.map((item) => item.id));
    }
  };

  // Item yang sedang dipilih
  const selectedItems = useMemo(
    () => cartItems.filter((item) => selectedIds.includes(item.id)),
    [cartItems, selectedIds]
  );

  const selectedTotal = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [selectedItems]
  );

  const selectedCount = useMemo(
    () => selectedItems.reduce((sum, item) => sum + item.quantity, 0),
    [selectedItems]
  );

  const allSelected = cartItems.length > 0 && selectedIds.length === cartItems.length;

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      Alert.alert('Keranjang Kosong', 'Tambahkan produk ke keranjang terlebih dahulu');
      return;
    }
    if (selectedItems.length === 0) {
      Alert.alert('Belum Ada Item Dipilih', 'Pilih minimal satu produk untuk checkout');
      return;
    }

    Alert.alert(
      'Checkout Berhasil! 🎉',
      `Total: $${selectedTotal.toFixed(2)} (${selectedCount} item)\n\nTerima kasih atas pembelian Anda!`,
      [
        {
          text: 'OK',
          onPress: () => {
            addTransaction(); // Tambahkan record transaksi
            // Hanya hapus item yang tadi dicentang & dibayar,
            // item yang tidak dipilih tetap ada di keranjang
            selectedIds.forEach((id) => removeFromCart(id));
            setSelectedIds([]);
          },
        },
      ]
    );
  };

  const handleRemoveItem = (item) => {
    Alert.alert('Hapus Item', `Hapus "${item.title}" dari keranjang?`, [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: () => {
          removeFromCart(item.id);
          setSelectedIds((prev) => prev.filter((id) => id !== item.id));
        },
      },
    ]);
  };

  const renderCartItem = ({ item }) => {
    const isSelected = selectedIds.includes(item.id);

    return (
      <View style={[styles.cartItem, isSelected && styles.cartItemSelected]}>
        {/* Checkbox */}
        <TouchableOpacity
          style={styles.checkbox}
          onPress={() => toggleSelect(item.id)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={isSelected ? 'checkbox' : 'square-outline'}
            size={24}
            color={isSelected ? Colors.primary : Colors.textMuted}
          />
        </TouchableOpacity>

        <Image
          source={{ uri: item.thumbnail }}
          style={styles.itemImage}
          resizeMode="cover"
        />

        <View style={styles.itemInfo}>
          <Text style={styles.itemTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.itemCategory}>{item.category}</Text>
          <Text style={styles.itemPrice}>${item.price}</Text>

          {/* Quantity Controls */}
          <View style={styles.quantityRow}>
            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <Ionicons name="remove" size={18} color={Colors.text} />
            </TouchableOpacity>

            <Text style={styles.qtyText}>{item.quantity}</Text>

            <TouchableOpacity
              style={styles.qtyButton}
              onPress={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <Ionicons name="add" size={18} color={Colors.text} />
            </TouchableOpacity>

            <Text style={styles.subtotal}>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        </View>

        {/* Delete */}
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleRemoveItem(item)}
        >
          <Ionicons name="trash-outline" size={20} color={Colors.error} />
        </TouchableOpacity>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="cart-outline" size={80} color={Colors.textMuted} />
      <Text style={styles.emptyTitle}>Keranjang Kosong</Text>
      <Text style={styles.emptySubtitle}>
        Belum ada produk di keranjang Anda.{'\n'}Yuk mulai belanja!
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Keranjang</Text>
        {cartItems.length > 0 && (
          <TouchableOpacity onPress={() => {
            Alert.alert('Kosongkan Keranjang?', 'Semua item akan dihapus', [
              { text: 'Batal', style: 'cancel' },
              {
                text: 'Kosongkan',
                style: 'destructive',
                onPress: () => {
                  clearCart();
                  setSelectedIds([]);
                },
              },
            ]);
          }}>
            <Text style={styles.clearText}>Kosongkan</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Select All Row */}
      {cartItems.length > 0 && (
        <TouchableOpacity style={styles.selectAllRow} onPress={toggleSelectAll}>
          <Ionicons
            name={allSelected ? 'checkbox' : 'square-outline'}
            size={22}
            color={allSelected ? Colors.primary : Colors.textMuted}
          />
          <Text style={styles.selectAllText}>
            Pilih Semua ({selectedIds.length}/{cartItems.length})
          </Text>
        </TouchableOpacity>
      )}

      {/* Cart Items List */}
      <FlatList
        data={cartItems}
        renderItem={renderCartItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={[
          styles.listContent,
          cartItems.length === 0 && styles.emptyList,
        ]}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={renderEmpty}
      />

      {/* Bottom Checkout Bar */}
      {cartItems.length > 0 && (
        <View style={styles.bottomBar}>
          <View style={styles.totalSection}>
            <Text style={styles.totalLabel}>
              Total ({selectedCount} item dipilih)
            </Text>
            <Text style={styles.totalPrice}>${selectedTotal.toFixed(2)}</Text>
          </View>

          <CustomButton
            title="Checkout"
            onPress={handleCheckout}
            icon="bag-check-outline"
            disabled={selectedItems.length === 0}
            style={styles.checkoutBtn}
          />
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.text,
  },
  clearText: {
    fontSize: FontSize.sm,
    color: Colors.error,
    fontWeight: FontWeight.semibold,
  },

  // Select all
  selectAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  selectAllText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginLeft: Spacing.sm,
    fontWeight: FontWeight.semibold,
  },

  // List
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xxxl,
  },
  emptyList: {
    flex: 1,
    justifyContent: 'center',
  },

  // Cart Item
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cartItemSelected: {
    borderColor: Colors.primary,
  },
  checkbox: {
    marginRight: Spacing.sm,
  },
  itemImage: {
    width: 80,
    height: 80,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surfaceLight,
  },
  itemInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  itemTitle: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semibold,
    color: Colors.text,
    marginBottom: 2,
  },
  itemCategory: {
    fontSize: FontSize.xs,
    color: Colors.primary,
    textTransform: 'capitalize',
    marginBottom: Spacing.xs,
  },
  itemPrice: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qtyButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: Colors.surfaceLight,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  qtyText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginHorizontal: Spacing.md,
    minWidth: 20,
    textAlign: 'center',
  },
  subtotal: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
    marginLeft: 'auto',
  },
  deleteButton: {
    padding: Spacing.sm,
    marginLeft: Spacing.xs,
  },

  // Empty
  emptyContainer: {
    alignItems: 'center',
    paddingHorizontal: Spacing.xxl,
  },
  emptyTitle: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginTop: Spacing.lg,
  },
  emptySubtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Bottom bar
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  totalSection: {
    marginRight: Spacing.lg,
    flex: 1,
  },
  totalLabel: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
  },
  totalPrice: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.extrabold,
    color: Colors.primary,
  },
  checkoutBtn: {
    flex: 1,
  },
});
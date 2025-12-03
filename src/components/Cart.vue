<template>
  <div class="cart">
    <h2>Cart</h2>

    <div v-if="store.cart.length === 0">
      <p>Cart masih kosong.</p>
    </div>

    <div v-for="item in store.cart" :key="item.id" class="cart-item">
      <div>
        <strong>{{ item.name }}</strong>
        <p>Rp {{ (item.price * item.qty).toLocaleString() }}</p>
      </div>

      <div class="actions">
        <button @click="store.decreaseQty(item.id)">−</button>

        <span class="qty">{{ item.qty }}</span>

        <button @click="store.increaseQty(item.id)">+</button>

        <button class="remove" @click="store.removeItem(item.id)">🗑 Hapus</button>
      </div>
    </div>

    <hr />

    <h3>Total: Rp {{ store.totalPrice().toLocaleString() }}</h3>
  </div>
</template>

<script setup>
import { store } from '../store.js'
</script>

<style scoped>
.cart-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
}

.actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

button {
  padding: 5px 10px;
  cursor: pointer;
}

.qty {
  width: 25px;
  text-align: center;
  font-weight: bold;
}

.remove {
  background-color: #ff4c4c;
  color: white;
  border: none;
  padding: 5px 8px;
  border-radius: 4px;
}
</style>

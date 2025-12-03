<template>
  <div class="products">
    <div class="product-card" v-for="p in products" :key="p.id">
      <h3>{{ p.name }}</h3>
      <p>Rp {{ p.price.toLocaleString() }}</p>
      <button @click="store.addToCart(p)">Add to Cart</button>
    </div>
  </div>
</template>

<script setup>
import { store } from '../store.js'

const products = [
  { id: 1, name: 'Produk A', price: 100000 },
  { id: 2, name: 'Produk B', price: 150000 },
  { id: 3, name: 'Produk C', price: 200000 }
]
</script>

<style>
.products { display: flex; gap: 20px; }
.product-card { border: 1px solid #ccc; padding: 10px; width: 150px; }
</style>
<template>
  <h1>Vue Cart System</h1>

  <div class="layout">
    <ProductList />
    <Cart />
  </div>
</template>

<script setup>
import ProductList from './components/ProductList.vue'
import Cart from './components/Cart.vue'
</script>

<style>
.layout {
  display: flex;
  gap: 40px;
}
</style>

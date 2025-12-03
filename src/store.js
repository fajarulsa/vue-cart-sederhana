// store.js
import { reactive } from 'vue'

export const store = reactive({
  cart: [],

  addToCart(product) {
    const exist = this.cart.find(i => i.id === product.id)
    if (exist) {
      exist.qty++
    } else {
      this.cart.push({
        ...product,
        qty: 1
      })
    }
  },

  increaseQty(id) {
    const item = this.cart.find(i => i.id === id)
    if (item) item.qty++
  },

  decreaseQty(id) {
    const item = this.cart.find(i => i.id === id)
    if (item && item.qty > 1) {
      item.qty--
    } else {
      // jika qty sudah 1 → hapus item
      this.cart = this.cart.filter(i => i.id !== id)
    }
  },

  removeItem(id) {
    this.cart = this.cart.filter(i => i.id !== id)
  },

  totalPrice() {
    return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0)
  }
})

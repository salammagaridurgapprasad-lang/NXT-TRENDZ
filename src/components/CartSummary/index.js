import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      let totalOrderCost = 0

      cartList.forEach(eachCartItem => {
        totalOrderCost += eachCartItem.price * eachCartItem.quantity
      })

      return (
        <div className="cart-summary-container">
          <div className="cart-summary-card">
            <h1 className="order-total-heading">
              <span className="order-total-label">Order Total:</span> Rs{' '}
              {totalOrderCost}/-
            </h1>
            <p className="items-count-desc">{cartList.length} items in cart</p>
            <button type="button" className="checkout-btn">
              Checkout
            </button>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary

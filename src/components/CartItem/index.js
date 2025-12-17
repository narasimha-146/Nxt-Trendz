import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'
import {AiFillCloseCircle} from 'react-icons/ai'

import CartContext from '../../context/CartContext'
import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      } = value
      const {cartItemDetails} = props
      const {id, title, brand, quantity, price, imageUrl} = cartItemDetails

      const onRemoveCartItem = () => removeCartItem(id)
      const onIncrement = () => incrementCartItemQuantity(id)
      const onDecrement = () => decrementCartItemQuantity(id)

      return (
        <li className="cart-item" key={id}>
          <img className="cart-product-image" src={imageUrl} alt={title} />
          <div className="cart-item-details-container">
            <div className="cart-product-title-brand-container">
              <p className="cart-product-title">{title}</p>
              <p className="cart-product-brand">by {brand}</p>
            </div>
            <div className="cart-quantity-container">
              <button
                type="button"
                className="quantity-controller-button"
                data-testid="minus"
                onClick={onDecrement}
              >
                <BsDashSquare color="#52606D" size={22} />
              </button>
              <p className="cart-quantity" data-testid={`quantity-${id}`}>
                Qty: {quantity}
              </p>
              <button
                type="button"
                className="quantity-controller-button"
                data-testid="plus"
                onClick={onIncrement}
              >
                <BsPlusSquare color="#52606D" size={22} />
              </button>
            </div>
            <p className="cart-total-price">Rs {price * quantity}/-</p>
          </div>

          <button
            className="delete-button"
            type="button"
            data-testid="remove"
            onClick={onRemoveCartItem}
          >
            <AiFillCloseCircle color="#616E7C" size={20} />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)

export default CartItem

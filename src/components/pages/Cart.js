import React from 'react';
import CartItem from '../CartItem';  

import './Cart.css';


export default function Cart({ cart, remove, changeQty, total, clearCart }){
return (
<section className="cart-page container">
<h2>Your Cart</h2>
{cart.length === 0 ? (
<div className="empty">Your cart is empty. Go to the menu and add something yummy!</div>
) : (
<div className="cart-list">
<div className="items">
{cart.map(it => (
<CartItem key={it.id} item={it} onRemove={remove} onChangeQty={changeQty} />
))}
</div>
<aside className="summary">
<div className="sum-row">
<div>Subtotal</div>
<div>₹{total}</div>
</div>
<div className="sum-row">
<div>Delivery</div>
<div>₹39</div>
</div>
<div className="sum-row total">
<div>Total</div>
<div>₹{total + 39}</div>
</div>
<button className="checkout" onClick={()=>alert('Checkout demo — this is not a real payment flow')}>Checkout</button>
<button className="clear" onClick={clearCart}>Clear Cart</button>
</aside>
</div>
)}
</section>
);
}
import React from 'react';
import './CartItem.css';


export default function CartItem({ item, onRemove, onChangeQty }){
return (
<div className="cart-item">
<div className="ci-main">
<div className="ci-name">{item.name}</div>
<div className="ci-desc">{item.desc}</div>
</div>
<div className="ci-controls">
<div className="ci-qty">
<button onClick={()=>onChangeQty(item.id, item.qty-1)}>-</button>
<span>{item.qty}</span>
<button onClick={()=>onChangeQty(item.id, item.qty+1)}>+</button>
</div>
<div className="ci-price">₹{item.price * item.qty}</div>
<button className="ci-remove" onClick={()=>onRemove(item.id)}>Remove</button>
</div>
</div>
);
}
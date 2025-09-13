import React from 'react';
import MenuItem from '../MenuItem';  
import './Menu.css'

import './Menu.css';


export default function Menu({ items, addToCart }){
return (
<section className="menu-page">
<div className="menu-grid container">
{items.map(it => (
<MenuItem key={it.id} item={it} onAdd={addToCart} />
))}
</div>
</section>
);
}
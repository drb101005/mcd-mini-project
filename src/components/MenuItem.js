import React from 'react';
import './MenuItem.css';

export default function MenuItem({ item, onAdd }){
  return (
    <div className="menu-item">
      <div className="mi-thumb" aria-hidden>
        {/* simple colored placeholder */}
        <div className="thumb-box">{item.name.split(' ')[0]}</div>
      </div>
      <div className="mi-body">
        <h4>{item.name}</h4>
        <p className="mi-desc">{item.desc}</p>
        <div className="mi-foot">
          <div className="price">₹{item.price}</div>
          <button className="btn" onClick={()=>onAdd(item)}>Add</button>
        </div>
      </div>
    </div>
  );
}

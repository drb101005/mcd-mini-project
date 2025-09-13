import React from 'react';
import './Home.css';


export default function Home({ onOrder }){
return (
<section className="home">
<div className="hero container">
<div className="hero-left">
<h1>Feed your hunger, fast.</h1>
<p>Browse our curated menu and order in seconds. Simple, quick and responsive — designed for your mini project.</p>
<div className="hero-actions">
<button className="primary" onClick={onOrder}>Order Now</button>
<button className="ghost" onClick={()=>window.alert('Demo only — no real orders')}>How it works</button>
</div>
</div>
<div className="hero-right" aria-hidden>
<div className="card">
<div className="big">₹199</div>
<div className="small">Popular: McNuggets + Fries</div>
</div>
</div>
</div>
</section>
);
}
import React, { useEffect, useMemo, useState } from 'react'
import { ShoppingBag, Search, Heart, Menu, X, Plus, Minus, CakeSlice, UserRound, LogOut, PackageCheck } from 'lucide-react'

const API = 'http://localhost:8080/api'
const money = n => `₹${Number(n).toLocaleString('en-IN')}`
const fallback = 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900'

export default function App() {
  const [cakes,setCakes]=useState([]), [categories,setCategories]=useState(['All'])
  const [category,setCategory]=useState('All'), [search,setSearch]=useState('')
  const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('sweet-cart')||'[]'))
  const [token,setToken]=useState(()=>localStorage.getItem('sweet-token')||'')
  const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('sweet-user')||'null'))
  const [view,setView]=useState('shop'), [selected,setSelected]=useState(null)
  const [modal,setModal]=useState(''), [notice,setNotice]=useState('')
  const [orders,setOrders]=useState([]), [busy,setBusy]=useState(false)
  const [auth,setAuth]=useState({name:'',email:'',password:''})
  const [address,setAddress]=useState(''), [phone,setPhone]=useState('')
  const [mobileOpen,setMobileOpen]=useState(false)

  async function load(){
    try {
      const [c, cats]=await Promise.all([fetch(`${API}/cakes`),fetch(`${API}/categories`)])
      if(!c.ok) throw new Error('API unavailable')
      setCakes(await c.json()); setCategories(['All',...(await cats.json())])
    } catch { setNotice('Connect the Spring Boot backend and MySQL to load the live cake catalogue.') }
  }
  useEffect(()=>{load()},[])
  useEffect(()=>{localStorage.setItem('sweet-cart',JSON.stringify(cart))},[cart])
  const filtered=useMemo(()=>cakes.filter(c=>(category==='All'||c.category===category)&&c.name.toLowerCase().includes(search.toLowerCase())),[cakes,category,search])
  const count=cart.reduce((s,i)=>s+i.quantity,0), total=cart.reduce((s,i)=>s+i.price*i.quantity,0)
  const add=(cake)=>{setCart(old=>{const found=old.find(i=>i.id===cake.id);return found?old.map(i=>i.id===cake.id?{...i,quantity:i.quantity+1}:i):[...old,{...cake,quantity:1}]});setNotice(`${cake.name} added to your bag`)}
  const change=(id,delta)=>setCart(old=>old.map(i=>i.id===id?{...i,quantity:i.quantity+delta}:i).filter(i=>i.quantity>0))
  function saveSession(data){localStorage.setItem('sweet-token',data.token);localStorage.setItem('sweet-user',JSON.stringify(data));setToken(data.token);setUser(data);setModal('');setNotice(`Welcome, ${data.name}!`)}
  async function submitAuth(e){
    e.preventDefault();setBusy(true)
    try{const endpoint=modal==='register'?'register':'login';const res=await fetch(`${API}/auth/${endpoint}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(auth)});const data=await res.json();if(!res.ok)throw new Error(data.message||'Unable to sign in');saveSession(data)}
    catch(err){setNotice(err.message)}finally{setBusy(false)}
  }
  function logout(){localStorage.removeItem('sweet-token');localStorage.removeItem('sweet-user');setToken('');setUser(null);setView('shop')}
  async function checkout(e){
    e.preventDefault();if(!token){setModal('login');setNotice('Please sign in before checkout.');return}
    setBusy(true)
    try{const res=await fetch(`${API}/orders`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${token}`},body:JSON.stringify({items:cart.map(i=>({cakeId:i.id,quantity:i.quantity})),deliveryAddress:address,phone})});const data=await res.json();if(!res.ok)throw new Error(data.message||'Order failed');setCart([]);setView('orders');setNotice(`Order #${data.id} placed successfully!`);loadOrders()}
    catch(err){setNotice(err.message)}finally{setBusy(false)}
  }
  async function loadOrders(){try{const r=await fetch(`${API}/orders/my`,{headers:{Authorization:`Bearer ${token}`}});if(r.ok)setOrders(await r.json())}catch{}}
  useEffect(()=>{if(view==='orders'&&token)loadOrders()},[view,token])
  return <div className="app">
    <div className="topline">A little sweetness, delivered with love · Freshly baked every day</div>
    <header className="header">
      <button className="icon-btn mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)}><Menu/></button>
      <a className="brand" onClick={()=>setView('shop')}><span className="brand-mark"><CakeSlice size={25}/></span><span>sweet<span className="brand-script">crumbs</span><small>ARTISAN CAKE STUDIO</small></span></a>
      <nav className={mobileOpen?'nav open':'nav'}><a className={view==='shop'?'active':''} onClick={()=>{setView('shop');setMobileOpen(false)}}>Shop cakes</a><a onClick={()=>{setCategory('Signature');setView('shop');setMobileOpen(false)}}>Our signature</a><a onClick={()=>setNotice('Every cake is made fresh to order with love.')}>Our story</a>{token&&<a onClick={()=>setView('orders')}>My orders</a>}</nav>
      <div className="head-actions"><button className="icon-btn" onClick={()=>setModal('login')} title="Account"><UserRound/></button><button className="bag-btn" onClick={()=>setView('cart')}><ShoppingBag size={19}/><span>Bag</span><b>{count}</b></button></div>
    </header>
    {notice&&<div className="notice" onClick={()=>setNotice('')}>{notice}<button>×</button></div>}
    {view==='shop'&&<><section className="hero"><div className="hero-copy"><span className="eyebrow">MADE FOR YOUR MOMENTS</span><h1>Every celebration<br/>deserves a <em>little cake.</em></h1><p>Thoughtfully baked, beautifully finished, and made to turn ordinary days into something special.</p><button className="primary" onClick={()=>document.getElementById('collection').scrollIntoView({behavior:'smooth'})}>Explore our cakes <span>→</span></button><div className="hero-note"><span>✦</span> Freshly baked · Never frozen</div></div><div className="hero-image"><img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1200" /><div className="floating-note">A slice of<br/><i>happiness</i> ♡</div></div></section>
    <section className="promise"><div>♡ <span>Made fresh daily</span></div><div>✧ <span>Premium ingredients</span></div><div>♧ <span>Made with love</span></div><div>♧ <span>Delivered to your door</span></div></section>
    <section id="collection" className="collection"><div className="section-head"><div><span className="eyebrow">THE GOOD STUFF</span><h2>Find your <em>favourite.</em></h2><p>Little works of art, baked just for you.</p></div><div className="searchbox"><Search size={17}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search cakes..."/></div></div>
    <div className="filters">{categories.map(c=><button key={c} className={category===c?'chosen':''} onClick={()=>setCategory(c)}>{c}</button>)}</div>
    <div className="cake-grid">{filtered.map((cake,i)=><article className="cake-card" key={cake.id}><div className="cake-photo" onClick={()=>setSelected(cake)}><img src={cake.imageUrl||fallback} onError={e=>e.currentTarget.src=fallback}/><span className="tag">{i===0?'BESTSELLER':cake.category.toUpperCase()}</span><button className="quick-add" onClick={e=>{e.stopPropagation();add(cake)}}><Plus size={18}/></button></div><div className="cake-info"><div><h3>{cake.name}</h3><p>{cake.description}</p></div><strong>{money(cake.price)}</strong></div><button className="text-link" onClick={()=>setSelected(cake)}>Discover cake <span>↗</span></button></article>)}</div>
    {filtered.length===0&&<p className="empty">No cakes found. Try another search.</p>}</section></>}
    {view==='cart'&&<main className="page"><span className="eyebrow">YOUR LITTLE BOX OF JOY</span><h2>Your shopping <em>bag.</em></h2>{cart.length===0?<div className="empty-panel">Your bag is waiting for something sweet.<button className="primary" onClick={()=>setView('shop')}>Explore cakes</button></div>:<div className="cart-layout"><div>{cart.map(item=><div className="cart-item" key={item.id}><img src={item.imageUrl||fallback}/><div className="cart-desc"><h3>{item.name}</h3><p>{money(item.price)}</p><div className="qty"><button onClick={()=>change(item.id,-1)}><Minus size={14}/></button>{item.quantity}<button onClick={()=>change(item.id,1)}><Plus size={14}/></button></div></div><b>{money(item.price*item.quantity)}</b></div>)}</div><aside className="summary"><h3>Order summary</h3><p><span>Subtotal</span><b>{money(total)}</b></p><p><span>Delivery</span><span>Calculated at checkout</span></p><div className="total"><span>Total</span><b>{money(total)}</b></div><button className="primary full" onClick={()=>setView('checkout')}>Continue to checkout →</button></aside></div>}</main>}
    {view==='checkout'&&<main className="page"><span className="eyebrow">ALMOST THERE</span><h2>Delivery <em>details.</em></h2><form className="checkout-form" onSubmit={checkout}><label>Delivery address<textarea required value={address} onChange={e=>setAddress(e.target.value)} placeholder="House number, street, area, city, pincode"/></label><label>Phone number<input required value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Your contact number"/></label><div className="total"><span>Order total</span><b>{money(total)}</b></div><button className="primary full" disabled={busy||!cart.length}>{busy?'Placing order...':'Place my order →'}</button></form></main>}
    {view==='orders'&&<main className="page"><span className="eyebrow">YOUR SWEET HISTORY</span><h2>My <em>orders.</em></h2>{orders.length?orders.map(o=><div className="order-card" key={o.id}><div><b>Order #{o.id}</b><p>{new Date(o.createdAt).toLocaleString()}</p>{o.items.map((i,n)=><p key={n}>{i.quantity} × {i.cakeName}</p>)}</div><div className="order-right"><span className="status">{o.status.replaceAll('_',' ')}</span><b>{money(o.total)}</b></div></div>):<div className="empty-panel">No orders yet. Your first sweet moment is waiting!<button className="primary" onClick={()=>setView('shop')}>Browse cakes</button></div>}</main>}
    <footer><div className="footer-brand">sweet<span>crumbs</span></div><p>Made with love, baked with joy.</p><small>© 2026 Sweet Crumbs Artisan Cake Studio</small></footer>
    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="detail-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><img src={selected.imageUrl||fallback}/><div><span className="eyebrow">{selected.category}</span><h2>{selected.name}</h2><p>{selected.description}</p><strong>{money(selected.price)}</strong><button className="primary full" onClick={()=>{add(selected);setSelected(null)}}>Add to bag +</button></div></div></div>}
    {modal&&<div className="overlay" onClick={()=>setModal('')}><form className="auth-modal" onSubmit={submitAuth} onClick={e=>e.stopPropagation()}><button type="button" className="close" onClick={()=>setModal('')}><X/></button><span className="eyebrow">WELCOME TO SWEET CRUMBS</span><h2>{modal==='register'?'Create an account':'Welcome back.'}</h2>{modal==='register'&&<label>Your name<input required value={auth.name} onChange={e=>setAuth({...auth,name:e.target.value})}/></label>}<label>Email address<input type="email" required value={auth.email} onChange={e=>setAuth({...auth,email:e.target.value})}/></label><label>Password<input type="password" required minLength="6" value={auth.password} onChange={e=>setAuth({...auth,password:e.target.value})}/></label><button className="primary full" disabled={busy}>{busy?'Please wait...':modal==='register'?'Create account':'Sign in'}</button><p className="switch-auth">{modal==='register'?'Already have an account?':'New to Sweet Crumbs?'} <a onClick={()=>setModal(modal==='register'?'login':'register')}>{modal==='register'?'Sign in':'Create account'}</a></p></form></div>}
    {user&&<button className="logout" onClick={logout}><LogOut size={15}/> Sign out</button>}
  </div>
}

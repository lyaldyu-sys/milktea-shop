import { useState } from 'react'

const products = [
  { id: 1, name: 'Classic Milk Tea', desc: 'Original favorite with pearls', price: 69, emoji: '🧋', cat: 'Milk Tea' },
  { id: 2, name: 'Okinawa Milk Tea', desc: 'Rich brown sugar flavor', price: 89, emoji: '🍯', cat: 'Milk Tea' },
  { id: 3, name: 'Matcha Milk Tea', desc: 'Creamy matcha goodness', price: 89, emoji: '🍵', cat: 'Milk Tea' },
  { id: 4, name: 'Fries', desc: 'Crispy golden fries', price: 59, emoji: '🍟', cat: 'Snacks' },
  { id: 5, name: 'Nachos', desc: 'Cheesy loaded nachos', price: 79, emoji: '🧀', cat: 'Snacks' },
  { id: 6, name: 'Pudding', desc: 'Soft sweet dessert', price: 49, emoji: '🍮', cat: 'Dessert' },
]

export default function App() {
  const [cart, setCart] = useState({})
  const [cat, setCat] = useState('All')
  const cats = ['All', 'Milk Tea', 'Snacks', 'Dessert']

  const add = (id) => setCart(p => ({ ...p, [id]: (p[id] || 0) + 1 }))
  const minus = (id) => setCart(p => {
    const n = { ...p }
    n[id]--
    if (n[id] <= 0) delete n[id]
    return n
  })

  const items = Object.entries(cart)
  const total = items.reduce((s, [id, q]) => s + products.find(p => p.id == id).price * q, 0)
  const count = items.reduce((s, [, q]) => s + q, 0)
  const shown = cat === 'All' ? products : products.filter(p => p.cat === cat)

  return (
    <div className="page">
      <style>{`
        *{box-sizing:border-box}
        .page{background:#FFF8E1; min-height:100vh; padding:12px; font-family:Arial}
        .banner{background:#E11D2E; color:white; border-radius:16px; padding:16px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap}
        .banner h1{margin:0; font-size:28px; line-height:1.1}
        .banner h1 span{color:#FFD93D}
        .cart-btn{background:#FFC107; border:none; padding:10px 16px; border-radius:999px; font-weight:bold; font-size:15px}
        .layout{display:flex; gap:16px; margin-top:16px; align-items:flex-start}
        .left{flex:1; min-width:0}
        .cats{display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px}
        .cats button{border:none; padding:9px 16px; border-radius:999px; background:white; font-weight:bold; box-shadow:0 2px 6px #0001; cursor:pointer}
        .cats button.active{background:#E11D2E; color:white}
        .grid{display:grid; grid-template-columns:repeat(3,1fr); gap:12px}
        .card{background:white; border-radius:16px; padding:14px; text-align:center; box-shadow:0 2px 8px #0001}
        .card .emoji{font-size:44px}
        .card h3{margin:8px 0 4px; font-size:16px}
        .card p{margin:0; color:#777; font-size:13px; min-height:32px}
        .price{color:#E11D2E; font-weight:bold; font-size:18px; margin:8px 0}
        .card button{width:100%; border:none; padding:10px; border-radius:999px; background:#FFD93D; font-weight:bold; cursor:pointer}
        .cart-box{background:white; width:340px; flex-shrink:0; border-radius:16px; padding:16px; box-shadow:0 2px 10px #0002; position:sticky; top:12px}
        .cart-row{display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid #eee}
        .qty{display:flex; align-items:center; gap:10px}
        .qty button{width:32px; height:32px; border-radius:50%; border:none; background:#FFE0E3; font-size:18px; font-weight:bold; cursor:pointer}
        .checkout{width:100%; background:#E11D2E; color:white; border:none; padding:13px; border-radius:12px; font-weight:bold; font-size:16px; margin-top:12px}
        @media (max-width: 800px){
          .page{padding:8px}
          .banner h1{font-size:22px}
          .layout{flex-direction:column}
          .cart-box{width:100%; position:static; order:2}
          .left{width:100%; order:1}
          .grid{grid-template-columns:1fr 1fr}
          .card .emoji{font-size:36px}
        }
      `}</style>

      <div className="banner">
        <h1>🍔 <span>For Portfolio</span><br/>Milk Tea</h1>
        <button className="cart-btn">🛒 {count} items - ₱{total}</button>
      </div>

      <div className="layout">
        <div className="left">
          <div className="cats">
            {cats.map(c => <button key={c} className={cat === c ? 'active' : ''} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <div className="grid">
            {shown.map(p => (
              <div className="card" key={p.id}>
                <div className="emoji">{p.emoji}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
                <div className="price">₱{p.price}</div>
                <button onClick={() => add(p.id)}>+ Add to Cart</button>
              </div>
            ))}
          </div>
        </div>

        <div className="cart-box">
          <h2 style={{ textAlign: 'center', margin: '0 0 10px' }}>🛒 Your Cart</h2>
          {items.length === 0 ? <p style={{ textAlign: 'center', color: '#888' }}>Empty pa. Add ka muna!</p> : items.map(([id, q]) => {
            const p = products.find(x => x.id == id)
            return (
              <div className="cart-row" key={id}>
                <div><b>{p.name}</b><br/><small>₱{p.price} each</small></div>
                <div className="qty">
                  <button onClick={() => minus(p.id)}>-</button><b>{q}</b><button onClick={() => add(p.id)}>+</button>
                </div>
                <b>₱{p.price * q}</b>
              </div>
            )
          })}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12, fontSize: 19, fontWeight: 'bold' }}>
            <span>Total:</span><span style={{ color: '#E11D2E' }}>₱{total}</span>
          </div>
          <button className="checkout">Checkout →</button>
        </div>
      </div>
      <p style={{ textAlign: 'center', color: '#888', fontSize: 12, marginTop: 16 }}>Sample Project • Built with React by Lyy • Cauayan, Isabela</p>
    </div>
  )
}
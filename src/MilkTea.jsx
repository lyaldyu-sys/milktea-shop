import { useState } from 'react'

function MilkTea() {
  const menu = [
    { name: "Classic Milk Tea", price: 69 },
    { name: "Okinawa Milk Tea", price: 89 },
    { name: "Wintermelon Milk Tea", price: 79 },
    { name: "Brown Sugar Milk Tea", price: 99 },
  ]

  const [order, setOrder] = useState([])
  const [total, setTotal] = useState(0)

  const addToOrder = (item) => {
    setOrder([...order, item])
    setTotal(total + item.price)
  }

  return (
    <div className="container">
      <h1>Cauayan Milk Tea Shop</h1>
      <p>Sample website built with React by Lyy</p>

      <h2>Menu</h2>
      {menu.map((item) => (
        <div key={item.name} className="card">
          <h3>{item.name} - ₱{item.price}</h3>
          <button onClick={() => addToOrder(item)}>Add to Order</button>
        </div>
      ))}

      <h2>Your Order: {order.length} item(s)</h2>
      <h3>Total: ₱{total}</h3>
      <button onClick={() => alert('Order sent! Thank you!')}>Checkout via WhatsApp</button>
      <p style={{marginTop: '20px', fontSize: '12px'}}>Sample Project - For Portfolio Only</p>
    </div>
  )
}

export default MilkTea
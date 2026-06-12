function Cart({ savat, inc, dec, remove, open }) {

  const total = savat.reduce((s, e) => s + e.narxi * e.soni, 0);

  return (
    <div className={`cart-panel ${open ? "show" : ""}`}>
      <h3>🛒 Savatingiz</h3>

      {savat.length === 0 && <p>Savat bo'sh</p>}

      {savat.map(item => (
        <div key={item.id} className="cart-item">
          <div>
            <strong>{item.nomi}</strong>
            <div className="qty">
              <button onClick={() => dec(item.id)}>-</button>
              <span>{item.soni}</span>
              <button onClick={() => inc(item.id)}>+</button>
            </div>
          </div>

          <div>
            {(item.narxi * item.soni).toLocaleString()} so'm
            <button onClick={() => remove(item.id)}>x</button>
          </div>
        </div>
      ))}

      {savat.length > 0 && (
        <div className="total">
          Jami: {total.toLocaleString()} so'm
        </div>
      )}
    </div>
  );
}

export default Cart;
function ProductCard({ data, add }) {

  return (
    <div className="product-card">
      <img src={data.rasm} alt={data.nomi} />
      <div className="card-body">
        <h3>{data.nomi}</h3>
        <p>{data.tavsif}</p>
        <div className="bottom">
          <span>{data.narxi.toLocaleString()} so'm</span>
          <button onClick={() => add(data)}>+</button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
export default function ShopCard({ product }) {
  const { name, price, color, img } = product;

  return (
    <div className="shop-card">
      <h3 className="shop-card__title">{name}</h3>
      <span className="shop-card__color">{color}</span>

      <div className="shop-card__img-wrap">
        <img className="shop-card__img" src={img} alt={`${name} ${color}`} />
      </div>

      <div className="shop-card__footer">
        <span className="shop-card__price">${price}</span>
        <button className="btn btn-outline">ADD TO CART</button>
      </div>
    </div>
  );
}

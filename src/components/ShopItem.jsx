export default function ShopItem({ product }) {
    const { name, price, color, img } = product;

    return (
    <li className="shop-item">
        <img className="shop-item__img" src={img} alt={`${name} ${color}`} />

        <h3 className="shop-item__title">{name}</h3>
        <span className="shop-item__color">{color}</span>
        <span className="shop-item__price">${price}</span>

        <button className="btn btn-outline">ADD TO CART</button>
    </li>
    );
}

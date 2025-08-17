import ShopItem from "./ShopItem";

export default function ListView({ items }) {
  return (
    <ul className="list-view">
      {items.map((p) => (
        <ShopItem key={`${p.name}-${p.color}`} product={p} />
      ))}
    </ul>
  );
}

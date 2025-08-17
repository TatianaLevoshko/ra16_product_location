import ShopCard from "./ShopCard";

export default function CardsView({ cards }) {
  return (
    <div className="cards-view">
      {cards.map((p) => (
        <ShopCard key={`${p.name}-${p.color}`} product={p} />
      ))}
    </div>
  );
}

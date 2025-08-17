import { useState, useCallback, useMemo } from "react";
import { products } from "./products";
import IconSwitch from "./components/IconSwitch";
import CardsView from "./components/CardsView";
import ListView from "./components/ListView";
import "./index.css";

export default function App() {

  const [isCards, setIsCards] = useState(true);

  const onSwitch = useCallback(() => {
    setIsCards((prev) => !prev);
  }, []);

  const icon = useMemo(() => (isCards ? "view_list" : "view_module"), [isCards]);

  return (
    <div className="store">
      <div className="toolbar">
        <IconSwitch icon={icon} onSwitch={onSwitch} />
      </div>
      {isCards ? <CardsView cards={products} /> : <ListView items={products} />}
    </div>
  );
}

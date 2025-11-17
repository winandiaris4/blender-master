import { useCustomization } from "../contexts/Customization";

const Configurator = () => {
  const {
    finishColors,
    finishColor,
    setFinishColor,
    cushionColors,
    cushionColor,
    setCushionColor,
  } = useCustomization();

  return (
    <div className="configurator">
      <div className="configurator__section">
        <div className="configurator__section__title">Finish color</div>
        <div className="configurator__section__values">
          {finishColors.map((item, index) => (
            <div
              key={index}
              className={`item ${
                item.color === finishColor.color ? "item--active" : ""
              }`}
              onClick={() => setFinishColor(item)}
            >
              <div
                className="item__dot"
                style={{ backgroundColor: item.color }}
              />
              <div className="item__label">{item.name}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="configurator__section">
        <div className="configurator__section__title">Cushion color</div>
        <div className="configurator__section__values">
          {cushionColors.map((item, index) => (
            <div
              key={index}
              className={`item ${
                item.color === cushionColor.color ? "item--active" : ""
              }`}
              onClick={() => setCushionColor(item)}
            >
              <div
                className="item__dot"
                style={{ backgroundColor: item.color }}
              />
              <div className="item__label">{item.name}</div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default Configurator;

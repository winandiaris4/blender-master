import useProductStore from "../../stores/useProductStore";
import { environments } from "../../data/products";

const DynamicConfigurator = () => {
  const {
    product,
    customization,
    setOption,
    environmentUrl,
    setEnvironmentUrl,
    showBackground,
    setShowBackground,
    isAutoRotating,
    setIsAutoRotating,
    shadowOpacity,
    setShadowOpacity,
    shadowBlur,
    setShadowBlur,
    uiVisible,
    brightness,
    setBrightness,
    contrast,
    setContrast,
    saturation,
    setSaturation,
  } = useProductStore();

  if (!uiVisible) {
    return null;
  }

  if (!product) {
    return null;
  }

  return (
    <div className="configurator">
      {product.customizationOptions.map((section) => (
        <div className="configurator__section" key={section.property}>
          <div className="configurator__section__title">{section.name}</div>
          <div className="configurator__section__values">
            {section.options.map((option) => (
              <div
                key={option.name}
                className={`item ${
                  customization[section.property]?.color === option.color
                    ? "item--active"
                    : ""
                }`}
                onClick={() => setOption(section.property, option)}
              >
                <div
                  className="item__dot"
                  style={{ backgroundColor: option.color }}
                />
                <div className="item__label">{option.name}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div className="configurator__section">
        <div className="configurator__section__title">Environment</div>
        <div className="configurator__section__values">
          <select
            value={environmentUrl}
            onChange={(e) => setEnvironmentUrl(e.target.value)}
          >
            {environments.map((env) => (
              <option key={env.name} value={env.url}>
                {env.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="configurator__section">
        <div className="configurator__section__title">Background</div>
        <div className="configurator__section__values">
          <input
            type="checkbox"
            id="showBackground"
            checked={showBackground}
            onChange={(e) => setShowBackground(e.target.checked)}
          />
          <label htmlFor="showBackground">Show</label>
        </div>
      </div>
      <div className="configurator__section">
        <div className="configurator__section__title">Auto Rotate</div>
        <div className="configurator__section__values">
          <input
            type="checkbox"
            id="autoRotate"
            checked={isAutoRotating}
            onChange={(e) => setIsAutoRotating(e.target.checked)}
          />
          <label htmlFor="autoRotate">Rotate</label>
        </div>
      </div>
      <div className="configurator__section">
        <div className="configurator__section__title">Shadows</div>
        <div className="configurator__section__values">
          <label>Opacity</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={shadowOpacity}
            onChange={(e) => setShadowOpacity(parseFloat(e.target.value))}
          />
          <label>Blur</label>
          <input
            type="range"
            min="0"
            max="10"
            step="0.1"
            value={shadowBlur}
            onChange={(e) => setShadowBlur(parseFloat(e.target.value))}
          />
        </div>
      </div>
      <div className="configurator__section">
        <div className="configurator__section__title">Color Grading</div>
        <div className="configurator__section__values">
          <label>Brightness</label>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.05"
            value={brightness}
            onChange={(e) => setBrightness(parseFloat(e.target.value))}
          />
          <label>Contrast</label>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.05"
            value={contrast}
            onChange={(e) => setContrast(parseFloat(e.target.value))}
          />
          <label>Saturation</label>
          <input
            type="range"
            min="-1"
            max="1"
            step="0.05"
            value={saturation}
            onChange={(e) => setSaturation(parseFloat(e.target.value))}
          />
        </div>
      </div>
    </div>
  );
};

export default DynamicConfigurator;

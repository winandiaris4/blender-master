import { create } from 'zustand';

const useProductStore = create((set) => ({
  // Product and Customization
  product: null,
  customization: {},

  // Scene and Lighting
  environmentUrl: '/hdri/indoor/unfinished_office_4k.hdr',
  showBackground: true,
  isAutoRotating: true,
  shadowOpacity: 1,
  shadowBlur: 2,
  uiVisible: true,

  // Post-processing
  brightness: 0.0,
  contrast: 0.0,
  saturation: 0.0,

  // --- ACTIONS ---
  setProduct: (product) => {
    const initialCustomization = {};
    if (product && product.customizationOptions) {
      product.customizationOptions.forEach((option) => {
        initialCustomization[option.property] = option.options[0];
      });
    }
    set({ product, customization: initialCustomization });
  },

  setOption: (property, value) =>
    set((state) => ({
      customization: {
        ...state.customization,
        [property]: value,
      },
    })),

  // Scene and Lighting setters
  setEnvironmentUrl: (url) => set({ environmentUrl: url }),
  setShowBackground: (value) => set({ showBackground: value }),
  setIsAutoRotating: (value) => set({ isAutoRotating: value }),
  setShadowOpacity: (opacity) => set({ shadowOpacity: opacity }),
  setShadowBlur: (blur) => set({ shadowBlur: blur }),
  toggleUi: () => set((state) => ({ uiVisible: !state.uiVisible })),

  // Post-processing setters
  setBrightness: (value) => set({ brightness: value }),
  setContrast: (value) => set({ contrast: value }),
  setSaturation: (value) => set({ saturation: value }),
}));

export default useProductStore;

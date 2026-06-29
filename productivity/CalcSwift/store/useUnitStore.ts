import { create } from 'zustand';

export type UnitCategory = 'Length' | 'Weight' | 'Temperature' | 'Area' | 'Volume';

export interface ConversionUnit {
  label: string;
  factor: number; // Factor relative to base unit
  symbol: string;
}

const UNITS: Record<UnitCategory, ConversionUnit[]> = {
  Length: [
    { label: 'Meter', factor: 1, symbol: 'm' },
    { label: 'Kilometer', factor: 1000, symbol: 'km' },
    { label: 'Centimeter', factor: 0.01, symbol: 'cm' },
    { label: 'Millimeter', factor: 0.001, symbol: 'mm' },
    { label: 'Inch', factor: 0.0254, symbol: 'in' },
    { label: 'Feet', factor: 0.3048, symbol: 'ft' },
    { label: 'Yard', factor: 0.9144, symbol: 'yd' },
    { label: 'Mile', factor: 1609.34, symbol: 'mi' },
  ],
  Weight: [
    { label: 'Gram', factor: 1, symbol: 'g' },
    { label: 'Kilogram', factor: 1000, symbol: 'kg' },
    { label: 'Milligram', factor: 0.001, symbol: 'mg' },
    { label: 'Pound', factor: 453.592, symbol: 'lb' },
    { label: 'Ounce', factor: 28.3495, symbol: 'oz' },
    { label: 'Metric Ton', factor: 1000000, symbol: 't' },
  ],
  Temperature: [
    { label: 'Celsius', factor: 1, symbol: '°C' }, 
    { label: 'Fahrenheit', factor: 1, symbol: '°F' },
    { label: 'Kelvin', factor: 1, symbol: 'K' },
  ],
  Area: [
    { label: 'Sq Meter', factor: 1, symbol: 'm²' },
    { label: 'Sq Kilometer', factor: 1000000, symbol: 'km²' },
    { label: 'Sq Yard', factor: 0.836127, symbol: 'yd²' },
    { label: 'Acre', factor: 4046.86, symbol: 'ac' },
    { label: 'Hectare', factor: 10000, symbol: 'ha' },
  ],
  Volume: [
    { label: 'Liter', factor: 1, symbol: 'L' },
    { label: 'Milliliter', factor: 0.001, symbol: 'ml' },
    { label: 'Gallon', factor: 3.78541, symbol: 'gal' },
    { label: 'Cubic Meter', factor: 1000, symbol: 'm³' },
    { label: 'Cup', factor: 0.236588, symbol: 'cup' },
  ]
};

interface UnitStore {
  category: UnitCategory;
  fromValue: string;
  fromUnitIndex: number;
  toUnitIndex: number;
  
  // Actions
  setCategory: (cat: UnitCategory) => void;
  setFromValue: (val: string) => void;
  setUnits: (from: number, to: number) => void;
  calculateToValue: () => string;
}

export const useUnitStore = create<UnitStore>((set, get) => ({
  category: 'Length',
  fromValue: '1',
  fromUnitIndex: 0,
  toUnitIndex: 1,

  setCategory: (category) => set({ category, fromUnitIndex: 0, toUnitIndex: 1 }),
  
  setFromValue: (fromValue) => set({ fromValue }),
  
  setUnits: (fromUnitIndex, toUnitIndex) => set({ fromUnitIndex, toUnitIndex }),

  calculateToValue: () => {
    const { category, fromValue, fromUnitIndex, toUnitIndex } = get();
    const val = parseFloat(fromValue);
    
    if (isNaN(val)) return '0';
    
    const units = UNITS[category];
    const fromUnit = units[fromUnitIndex];
    const toUnit = units[toUnitIndex];

    if (!fromUnit || !toUnit) return '0';

    if (category === 'Temperature') {
      let celsius = 0;
      // Convert to Celsius first
      if (fromUnit.label === 'Celsius') celsius = val;
      else if (fromUnit.label === 'Fahrenheit') celsius = (val - 32) * 5/9;
      else if (fromUnit.label === 'Kelvin') celsius = val - 273.15;

      // Convert from Celsius to Target
      let result = 0;
      if (toUnit.label === 'Celsius') result = celsius;
      else if (toUnit.label === 'Fahrenheit') result = (celsius * 9/5) + 32;
      else if (toUnit.label === 'Kelvin') result = celsius + 273.15;

      return result.toFixed(2).replace(/\.?0+$/, '');
    }

    // Normal factor-based conversion
    const inBase = val * fromUnit.factor;
    const final = inBase / toUnit.factor;
    
    // Format result: limit to 6 decimals but remove trailing zeros
    return final.toFixed(6).replace(/\.?0+$/, '');
  }
}));

export { UNITS };

import { motion } from 'framer-motion';

const COLORS = [
  { name: 'Orange', value: 'bg-orange-500' },
  { name: 'Red', value: 'bg-red-500' },
  { name: 'Purple', value: 'bg-purple-500' },
  { name: 'Blue', value: 'bg-blue-500' },
  { name: 'Teal', value: 'bg-teal-500' },
  { name: 'Emerald', value: 'bg-emerald-500' },
  { name: 'Rose', value: 'bg-rose-500' }
];

interface ColorPickerProps {
  selectedColor: string;
  onSelect: (color: string) => void;
}

export function ColorPicker({ selectedColor, onSelect }: ColorPickerProps) {
  return (
    <div className="flex overflow-x-auto gap-4 p-4 scrollbar-hide">
      {COLORS.map(color => (
        <button
          key={color.name}
          onClick={() => onSelect(color.value)}
          className="relative shrink-0 flex items-center justify-center outline-none"
        >
          <div 
            className={`h-10 w-10 rounded-full ${color.value} shadow-sm transition-transform ${selectedColor === color.value ? 'scale-90' : 'hover:scale-110'}`}
          />
          {selectedColor === color.value && (
            <motion.div
              layoutId="colorRing"
              className={`absolute inset-0 rounded-full border-2 ${color.value.replace('bg-', 'border-')} scale-125`}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
          )}
        </button>
      ))}
    </div>
  );
}

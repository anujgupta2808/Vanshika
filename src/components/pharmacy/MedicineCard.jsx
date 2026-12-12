import { Pill, ShoppingCart, FileCheck2 } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export default function MedicineCard({ medicine, onAddToCart, cartQty = 0 }) {
  const isOut = medicine.stock <= 0;
  const isMint = medicine.accent === 'mint';

  return (
    <div className="card-surface flex flex-col justify-between p-5 hover:-translate-y-1 hover:shadow-glass">
      <div>
        <div
          className={`relative flex h-36 items-center justify-center rounded-2xl ${
            isMint ? 'bg-mint-card' : 'bg-peach-card'
          } border border-[#E5EEEC]`}
        >
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm ${
              isMint ? 'bg-[#19B5A9] text-white' : 'bg-[#F58A71] text-white'
            }`}
          >
            <Pill className="h-8 w-8" />
          </div>

          <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-[#203247] shadow-sm">
            {medicine.category}
          </span>

          {medicine.prescriptionRequired ? (
            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-[#FFF0E9] px-2.5 py-0.5 text-[10px] font-bold text-[#C85A3F] border border-[#FFE0D3]">
              <FileCheck2 className="h-3 w-3" /> Rx Required
            </span>
          ) : (
            <span className="absolute right-3 top-3 rounded-full bg-[#DDF5EF] px-2.5 py-0.5 text-[10px] font-bold text-[#078F86]">
              OTC
            </span>
          )}
        </div>

        <div className="mt-4">
          <h3 className="text-base font-bold text-[#203247] line-clamp-1">{medicine.name}</h3>
          <p className="text-[11px] font-medium text-[#19B5A9]">{medicine.genericName}</p>
          <p className="mt-2 text-xs leading-relaxed text-[#64748B] line-clamp-2">
            {medicine.description}
          </p>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs">
          <span className="text-[#64748B]">{medicine.unit}</span>
          <span
            className={`font-semibold ${
              isOut ? 'text-rose-600' : medicine.stock < 25 ? 'text-amber-600' : 'text-[#078F86]'
            }`}
          >
            {isOut ? 'Out of stock' : `${medicine.stock} in stock`}
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E5EEEC] pt-4">
        <div>
          <span className="text-lg font-extrabold text-[#203247]">
            {formatCurrency(medicine.price)}
          </span>
          {medicine.originalPrice > medicine.price && (
            <span className="ml-1.5 text-xs text-[#64748B] line-through">
              {formatCurrency(medicine.originalPrice)}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={isOut}
          onClick={() => onAddToCart(medicine)}
          className="btn-teal px-4 py-2 text-xs"
        >
          <ShoppingCart className="h-3.5 w-3.5" />
          {cartQty > 0 ? `In Cart (${cartQty})` : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}

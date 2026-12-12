import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { toast } from 'sonner';
import {
  CheckCircle2,
  Minus,
  Pill,
  Plus,
  ShoppingBag,
  Trash2,
  X,
  XCircle,
} from 'lucide-react';
import { useHospitalData } from '../../hooks/useHospitalData';
import { formatCurrency } from '../../utils/formatters';
import MedicineCard from '../../components/pharmacy/MedicineCard';
import SearchBar from '../../components/common/SearchBar';
import FilterDropdown from '../../components/common/FilterDropdown';
import EmptyState from '../../components/common/EmptyState';
import Modal from '../../components/common/Modal';
import FormInput from '../../components/common/FormInput';

export default function PharmacyPage() {
  const {
    medicines,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    placePharmacyOrder,
    recordPayment,
    auth,
    metrics,
  } = useHospitalData();

  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [rxFilter, setRxFilter] = useState('all');
  const [cartOpen, setCartOpen] = useState(searchParams.get('cart') === 'open');
  const [checkoutOutcome, setCheckoutOutcome] = useState(null);
  const [simulateOutcome, setSimulateOutcome] = useState('success');
  const [customerName, setCustomerName] = useState(auth.user?.name || 'Alex Johnson');
  const [deliveryAddress, setDeliveryAddress] = useState(
    auth.user?.address || '42 Green Park Avenue, Sector 14, Pune'
  );

  const categories = useMemo(
    () => Array.from(new Set(medicines.map((m) => m.category))),
    [medicines]
  );

  const filteredMedicines = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines.filter((m) => {
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q);
      const matchesCat = category === 'all' || m.category === category;
      const matchesRx =
        rxFilter === 'all' ||
        (rxFilter === 'rx' && m.prescriptionRequired) ||
        (rxFilter === 'otc' && !m.prescriptionRequired);
      return matchesQuery && matchesCat && matchesRx;
    });
  }, [medicines, query, category, rxFilter]);

  const deliveryFee = metrics.cartSubtotal > 0 && metrics.cartSubtotal < 500 ? 40 : 0;
  const grandTotal = metrics.cartSubtotal + deliveryFee;

  const handleAddToCart = (med) => {
    addToCart(med, 1);
    toast.success(`${med.name} added to pharmacy cart.`);
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (!customerName.trim() || !deliveryAddress.trim()) {
      toast.error('Please enter recipient name and delivery address.');
      return;
    }

    if (simulateOutcome === 'failure') {
      recordPayment({
        patientId: auth.user?.patientId || 'PAT-DEMO',
        patientName: customerName,
        service: `Pharmacy Cart (${metrics.cartCount} items)`,
        category: 'Pharmacy',
        amount: grandTotal,
        method: 'Card',
        status: 'Failed',
      });
      setCheckoutOutcome({ status: 'failed', amount: grandTotal });
      toast.error('Simulated payment failed. Cart items preserved so you can retry.');
      return;
    }

    const order = placePharmacyOrder({
      patientId: auth.user?.patientId || 'PAT-DEMO',
      patientName: customerName,
      deliveryAddress,
      items: cart.map((c) => ({ id: c.id, name: c.name, qty: c.qty, price: c.price })),
      total: grandTotal,
      paymentStatus: 'Paid',
    });

    recordPayment({
      patientId: auth.user?.patientId || 'PAT-DEMO',
      patientName: customerName,
      service: `Online Pharmacy Order #${order.id}`,
      category: 'Pharmacy',
      amount: grandTotal,
      method: 'UPI',
      status: 'Paid',
    });

    setCheckoutOutcome({ status: 'success', order });
    toast.success(`Demo order ${order.id} placed successfully!`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-hero-gradient p-6 sm:p-8 border border-[#E5EEEC] shadow-card">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#078F86] shadow-sm">
              <Pill className="h-3.5 w-3.5" /> Digital Hospital Pharmacy (Demo Inventory)
            </span>
            <h1 className="mt-3 text-2xl font-extrabold text-[#203247] sm:text-4xl">
              Online Pharmacy & Medicine Delivery
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
              Browse genuine medicines, filter by prescription requirement, manage quantities, and test
              the simulated checkout flow.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="btn-teal shrink-0 px-5 py-3 text-xs"
          >
            <ShoppingBag className="h-4 w-4" />
            View Cart ({metrics.cartCount}) • {formatCurrency(metrics.cartSubtotal)}
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search medicine name or composition..."
          />
          <FilterDropdown
            value={category}
            onChange={setCategory}
            allLabel="All Categories"
            options={categories}
          />
          <FilterDropdown
            value={rxFilter}
            onChange={setRxFilter}
            allLabel="All Types (Rx & OTC)"
            options={[
              { value: 'otc', label: 'Over-the-Counter (OTC)' },
              { value: 'rx', label: 'Prescription Required (Rx)' },
            ]}
          />
        </div>
      </div>

      {/* Medicines Grid */}
      <div className="mt-8">
        {filteredMedicines.length === 0 ? (
          <EmptyState
            title="No medicines match your search"
            description="Clear filters or try another medicine name."
            action={
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategory('all');
                  setRxFilter('all');
                }}
                className="btn-teal text-xs"
              >
                Show All Medicines
              </button>
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredMedicines.map((med) => {
              const cartItem = cart.find((c) => c.id === med.id);
              return (
                <MedicineCard
                  key={med.id}
                  medicine={med}
                  cartQty={cartItem?.qty || 0}
                  onAddToCart={handleAddToCart}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Cart Slide-Over Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#203247]/45 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5EEEC] px-6 py-4">
              <div>
                <h2 className="text-lg font-extrabold text-[#203247]">Pharmacy Cart</h2>
                <p className="text-xs text-[#64748B]">{metrics.cartCount} item(s) selected</p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="rounded-full p-2 text-[#64748B] hover:bg-[#DDF5EF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <EmptyState
                  icon={ShoppingBag}
                  title="Your pharmacy cart is empty"
                  description="Add medicines from the catalogue to preview quantity updates and simulated checkout."
                />
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-[#E5EEEC] bg-[#F8FCFB] p-3.5"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#203247]">{item.name}</p>
                        <p className="text-xs text-[#64748B]">
                          {formatCurrency(item.price)} / {item.unit}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty - 1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] hover:bg-[#DDF5EF]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#203247]">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.id, item.qty + 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E5EEEC] bg-white text-[#203247] hover:bg-[#DDF5EF]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          aria-label="Remove item"
                          className="ml-1 rounded-full p-1.5 text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Checkout Form */}
                  <form onSubmit={handleCheckout} className="mt-6 space-y-3 border-t border-[#E5EEEC] pt-5">
                    <h3 className="text-sm font-extrabold text-[#203247]">
                      Simulated Checkout Details
                    </h3>
                    <FormInput
                      label="Recipient Name"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                    />
                    <FormInput
                      label="Delivery Address"
                      required
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                    />

                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-[#203247]">
                        Simulated Payment Outcome
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setSimulateOutcome('success')}
                          className={`rounded-xl border py-2 text-xs font-bold ${
                            simulateOutcome === 'success'
                              ? 'border-[#19B5A9] bg-[#DDF5EF] text-[#078F86]'
                              : 'border-[#E5EEEC] text-[#64748B]'
                          }`}
                        >
                          Simulate Success
                        </button>
                        <button
                          type="button"
                          onClick={() => setSimulateOutcome('failure')}
                          className={`rounded-xl border py-2 text-xs font-bold ${
                            simulateOutcome === 'failure'
                              ? 'border-rose-300 bg-rose-50 text-rose-700'
                              : 'border-[#E5EEEC] text-[#64748B]'
                          }`}
                        >
                          Simulate Failure
                        </button>
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#F7FBFA] p-4 border border-[#E5EEEC] text-xs space-y-1.5">
                      <div className="flex justify-between text-[#64748B]">
                        <span>Subtotal</span>
                        <span>{formatCurrency(metrics.cartSubtotal)}</span>
                      </div>
                      <div className="flex justify-between text-[#64748B]">
                        <span>Delivery (Free above ₹500)</span>
                        <span>{deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}</span>
                      </div>
                      <div className="flex justify-between border-t border-[#E5EEEC] pt-2 text-sm font-extrabold text-[#203247]">
                        <span>Total (Simulated)</span>
                        <span className="text-[#078F86]">{formatCurrency(grandTotal)}</span>
                      </div>
                    </div>

                    <button type="submit" className="btn-teal w-full py-3 text-xs">
                      Place Demo Order ({formatCurrency(grandTotal)})
                    </button>
                    <p className="text-center text-[10px] text-[#64748B]">
                      All transactions are simulated for demonstration. No real payment is processed.
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Payment Result Modal */}
      <Modal
        isOpen={Boolean(checkoutOutcome)}
        onClose={() => setCheckoutOutcome(null)}
        title={
          checkoutOutcome?.status === 'success'
            ? 'Demo Order Confirmed'
            : 'Simulated Payment Failed'
        }
        maxWidth="max-w-md"
      >
        {checkoutOutcome?.status === 'success' ? (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#DDF5EF] text-[#078F86]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-[#203247]">
              Order #{checkoutOutcome.order.id} Confirmed
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              Simulated payment of {formatCurrency(checkoutOutcome.order.total)} succeeded. Your
              order appears in Patient Dashboard → Medicine Orders.
            </p>
            <button
              type="button"
              onClick={() => {
                setCheckoutOutcome(null);
                setCartOpen(false);
              }}
              className="btn-teal mt-5 text-xs"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600">
              <XCircle className="h-8 w-8" />
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-[#203247]">
              Simulated Payment Declined
            </h3>
            <p className="mt-1 text-xs text-[#64748B]">
              This is a simulated payment failure demonstration for{' '}
              {formatCurrency(checkoutOutcome?.amount || 0)}. Switch to &ldquo;Simulate Success&rdquo; to
              complete your demo order.
            </p>
            <button
              type="button"
              onClick={() => setCheckoutOutcome(null)}
              className="btn-outline-mint mt-5 text-xs"
            >
              Retry Checkout
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
}

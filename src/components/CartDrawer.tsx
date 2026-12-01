import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { formatINR, Product } from '../data/products';

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string) => void;
  onClearBag: () => void;
}

const FREE_SHIPPING_THRESHOLD = 999;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: CartDrawerProps) {
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [orderConfirmedId, setOrderConfirmedId] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 79;
  const total = subtotal + shippingFee;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const handlePlaceOrder = (e: FormEvent) => {
    e.preventDefault();
    const orderNum = `OFM-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderConfirmedId(orderNum);
    onClearBag();
    setCheckoutMode(false);
  };

  const handleClose = () => {
    setOrderConfirmedId(null);
    setCheckoutMode(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs"
      onClick={handleClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-black/15 bg-[#FAFAFA]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-black/10 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#0D0D0F]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0D0D0F]">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-[#0D0D0F] hover:bg-[#0D0D0F] hover:text-[#FAFAFA] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {orderConfirmedId ? (
            <div className="rounded-[16px] border border-black/15 bg-[#F2F1EE] p-6">
              <div className="flex items-center gap-2 text-[#0D0D0F]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">
                  Order #{orderConfirmedId} Confirmed
                </h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#3F3F46]">
                Thank you, {customerName || 'friend'}. Your OFFMODE order is preparing for 24-hour
                dispatch from our Surat, Gujarat studio. Cash on Delivery is enabled for{' '}
                {pincode || 'your pincode'}.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center rounded-[12px] bg-[#0D0D0F] px-4 py-2 text-xs font-semibold text-[#FAFAFA] cursor-pointer hover:bg-[#27272A]"
              >
                Continue Exploring OFFMODE
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <ShoppingBag className="h-9 w-9 text-[#A1A1AA]" aria-hidden="true" />
              <p className="mt-3 font-display text-lg font-semibold text-[#0D0D0F]">
                Your bag is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#52525B]">
                Add pieces from our Men, Women, or Kids collections to get started.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center rounded-[12px] bg-[#0D0D0F] px-5 py-2.5 text-xs font-semibold text-[#FAFAFA] cursor-pointer"
              >
                Browse Collections
              </button>
            </div>
          ) : checkoutMode ? (
            <form id="offmode-checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
              <div className="flex items-center justify-between border-b border-black/10 pb-3">
                <h3 className="font-display text-base font-bold text-[#0D0D0F]">
                  Cash on Delivery / Dispatch Details
                </h3>
                <button
                  type="button"
                  onClick={() => setCheckoutMode(false)}
                  className="text-xs font-medium text-[#52525B] underline hover:text-[#0D0D0F] cursor-pointer"
                >
                  Back to Bag
                </button>
              </div>

              <div>
                <label htmlFor="cod-name" className="block text-xs font-semibold text-[#0D0D0F]">
                  Full Name
                </label>
                <input
                  id="cod-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav Patel"
                  className="mt-1.5 w-full rounded-[12px] border border-black/20 bg-white px-3 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cod-phone" className="block text-xs font-semibold text-[#0D0D0F]">
                  Phone Number
                </label>
                <input
                  id="cod-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="mt-1.5 w-full rounded-[12px] border border-black/20 bg-white px-3 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cod-address" className="block text-xs font-semibold text-[#0D0D0F]">
                  Street Address &amp; City
                </label>
                <textarea
                  id="cod-address"
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Vesu Main Road, Surat, Gujarat"
                  className="mt-1.5 w-full rounded-[12px] border border-black/20 bg-white px-3 py-2.5 text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="cod-pincode" className="block text-xs font-semibold text-[#0D0D0F]">
                  Postal Code
                </label>
                <input
                  id="cod-pincode"
                  type="text"
                  required
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="395007"
                  className="mt-1.5 w-full rounded-[12px] border border-black/20 bg-white px-3 py-2.5 font-mono text-sm text-[#0D0D0F] focus:border-[#0D0D0F] focus:outline-none"
                />
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              {/* Free Shipping Status */}
              <div className="rounded-[12px] border border-black/10 bg-[#F2F1EE] p-3 text-xs text-[#3F3F46]">
                {remainingForFree === 0 ? (
                  <p className="font-medium text-[#0D0D0F]">
                    Free express shipping unlocked on this order.
                  </p>
                ) : (
                  <p>
                    Add{' '}
                    <span className="font-mono font-semibold tabular-nums text-[#0D0D0F]">
                      {formatINR(remainingForFree)}
                    </span>{' '}
                    more for free shipping.
                  </p>
                )}
              </div>

              {/* Line Items */}
              <ul className="divide-y divide-black/10">
                {items.map((item) => (
                  <li key={`${item.product.id}-${item.size}`} className="flex gap-4 py-4">
                    <div className="h-24 w-18 shrink-0 overflow-hidden rounded-[14px] bg-[#F2F1EE]">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.title}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-semibold leading-snug text-[#0D0D0F]">
                            {item.product.title}
                          </p>
                          <p className="mt-1 font-mono text-xs text-[#52525B]">Size: {item.size}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.product.id, item.size)}
                          aria-label={`Remove ${item.product.title}`}
                          className="p-1 text-[#71717A] hover:text-[#C93424] cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center justify-between">
                        <div className="inline-flex items-center overflow-hidden rounded-[10px] border border-black/15">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#0D0D0F] hover:bg-[#F2F1EE] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-8 text-center font-mono text-xs tabular-nums text-[#0D0D0F]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.product.id, item.size, 1)}
                            aria-label="Increase quantity"
                            className="flex h-8 w-8 items-center justify-center text-[#0D0D0F] hover:bg-[#F2F1EE] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <p className="font-mono text-sm font-semibold tabular-nums text-[#0D0D0F]">
                          {formatINR(item.product.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !orderConfirmedId && (
          <div className="border-t border-black/10 bg-[#F2F1EE] p-5">
            <div className="space-y-1.5 text-xs text-[#52525B]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums text-[#0D0D0F]">{formatINR(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-mono tabular-nums text-[#0D0D0F]">
                  {shippingFee === 0 ? 'Free' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-black/10 pt-2 text-sm font-semibold text-[#0D0D0F]">
                <span>Total (COD / Prepaid)</span>
                <span className="font-mono tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            {checkoutMode ? (
              <button
                type="submit"
                form="offmode-checkout-form"
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-[12px] bg-[#0D0D0F] px-5 py-3 text-sm font-semibold text-[#FAFAFA] hover:bg-[#27272A] cursor-pointer"
              >
                Confirm Order · {formatINR(total)}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutMode(true)}
                className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center rounded-[12px] bg-[#0D0D0F] px-5 py-3 text-sm font-semibold text-[#FAFAFA] hover:bg-[#27272A] cursor-pointer"
              >
                Proceed to Checkout
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

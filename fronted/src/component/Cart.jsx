import { useEffect, useState } from "react";
import axios from "axios";
import Produnavbar from "./Produnavbar";
import { useNavigate } from "react-router-dom";
import Footer from "./Footer";

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));
  const userId = user?.id || user?._id;

  const handleRemove = async (itemId) => {
    try {
      await axios.delete(
        `http://localhost:3000/api/cart/remove/${userId}/${itemId}`
      );
      const res = await axios.get(
        `http://localhost:3000/api/cart/${userId}`
      );
      setCart(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get(
          `http://localhost:3000/api/cart/${userId}`
        );
        setCart(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (!userId) { setLoading(false); return; }
    fetchCart();
  }, [userId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Loading Cart...</p>
        </div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-950 flex flex-col">
        <Produnavbar />
        <div className="flex-1 flex flex-col items-center justify-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-800 rounded-2xl mb-4">
            <span className="text-4xl">🛒</span>
          </div>
          <h2 className="text-white text-2xl font-black uppercase tracking-wide">Cart is Empty</h2>
          <p className="text-gray-600 text-sm mt-2 font-medium uppercase tracking-widest">Add some gear to get started</p>
        </div>
      </div>
    );
  }

  const total = cart.items.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-950 flex flex-col">
      <Produnavbar />

      <div className="relative flex-1 overflow-hidden">
        {/* Glow blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full opacity-5 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-yellow-400 rounded-full opacity-5 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

        {/* Decorative grid lines */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-px h-full bg-orange-500 opacity-5" />
          <div className="absolute top-0 left-3/4 w-px h-full bg-orange-500 opacity-5" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12">

          {/* Page Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mb-4 shadow-lg shadow-orange-500/30">
              <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
            </div>
            <h1 className="text-4xl font-black text-white tracking-tight uppercase">My Cart</h1>
            <p className="text-gray-500 text-xs mt-1 font-bold uppercase tracking-widest">
              {cart.items.length} item{cart.items.length !== 1 ? "s" : ""} in your bag
            </p>
            <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mx-auto mt-4" />
          </div>

          {/* ITEMS */}
          <div className="space-y-5">
            {cart.items.map((item) => (
              <div
                key={item.product._id}
                className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl"
              >
                {/* Top accent bar */}
                <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-yellow-400 to-red-500" />

                <div className="flex flex-wrap sm:flex-nowrap gap-4 px-5 py-5">
                  {/* IMAGE */}
                  <div className="w-24 h-24 flex-shrink-0 bg-gray-800 border border-gray-700 rounded-xl overflow-hidden">
                    <img
                      src={item.product.img?.url}
                      alt={item.product.name}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* INFO */}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Product</p>
                    <h2 className="font-black text-white text-base uppercase tracking-tight truncate">
                      {item.product.name}
                    </h2>
                    <p className="text-gray-500 text-xs font-bold mt-1 uppercase tracking-wider">
                      ₹{item.product.price} / unit
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 rounded-full px-3 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
                      <span className="text-orange-400 text-xs font-black uppercase tracking-widest">
                        Qty: {item.quantity}
                      </span>
                    </div>
                  </div>

                  {/* ACTIONS */}
                  <div className="flex flex-col items-end justify-between gap-3 flex-shrink-0 min-w-[120px]">
                    <p className="text-green-400 font-black text-xl">
                      ₹{item.product.price * item.quantity}
                    </p>

                    {/* BUY NOW */}
                    <button
                      onClick={() => {
                        localStorage.setItem("buyProduct", JSON.stringify(item.product));
                        localStorage.setItem("buyQuantity", item.quantity);

                        navigate("/addresslist", {
                          state: {
                            product: item.product,
                            quantity: item.quantity
                          }
                        });
                      }}
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white text-xs font-black uppercase tracking-widest px-4 py-2 rounded-xl transition-all duration-200 shadow-md shadow-orange-500/20 hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-1.5"
                    >
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      Buy Now
                    </button>

                    {/* REMOVE */}
                    <button
                      onClick={() => handleRemove(item._id)}
                      className="flex items-center gap-1.5 text-gray-600 hover:text-red-400 text-xs font-bold uppercase tracking-widest transition-colors duration-150"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ORDER TOTAL SUMMARY */}
          <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-yellow-400 to-red-500" />
            <div className="px-6 py-5">
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Order Summary</p>
              <div className="space-y-2.5 mb-4">
                {cart.items.map((item) => (
                  <div key={item.product._id} className="flex justify-between items-center">
                    <span className="text-gray-500 text-sm font-bold uppercase tracking-wide truncate max-w-[200px]">
                      {item.product.name} × {item.quantity}
                    </span>
                    <span className="text-white text-sm font-bold">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="h-px bg-gray-800 mb-4" />
              <div className="flex items-center justify-between">
                <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Order Total</span>
                <span className="text-green-400 font-black text-2xl">₹{total}</span>
              </div>
            </div>
          </div>

          <p className="text-center text-gray-700 text-xs mt-8 tracking-widest uppercase font-bold">
            ⚡ Your Game. Your Gear. Your Victory.
          </p>

        </div>
      </div>
      <Footer />
    </div>
  );
}
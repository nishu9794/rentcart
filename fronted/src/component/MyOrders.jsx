import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await axios.get(
                "http://localhost:3000/api/order/my",
                { withCredentials: true }
            );
            setOrders(res.data);
        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }
    };

    if (loading)
        return (
            <div className="min-h-screen bg-gray-950 flex items-center justify-center">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Loading Orders...</p>
                </div>
            </div>
        );

    if (orders.length === 0)
        return (
            <div className="min-h-screen bg-gray-950 flex flex-col">
                <Navbar />
                <div className="flex-1 flex flex-col items-center justify-center">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-800 rounded-2xl mb-4">
                        <span className="text-4xl">📦</span>
                    </div>
                    <h2 className="text-white text-2xl font-black uppercase tracking-wide">No Orders Yet</h2>
                    <p className="text-gray-600 text-sm mt-2 font-medium uppercase tracking-widest">Start shopping to see your orders here</p>
                </div>
                <Footer />
            </div>
        );

    return (
        <div className="min-h-screen bg-gray-950 flex flex-col">
            <Navbar />

            <div className="relative flex-1 overflow-hidden">
                <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500 rounded-full opacity-5 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500 rounded-full opacity-5 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

                <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12">

                    {/* Page Header */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mb-4 shadow-lg shadow-orange-500/30">
                            <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-7 14l-5-5 1.41-1.41L12 14.17l7.59-7.59L21 8l-9 9z" />
                            </svg>
                        </div>
                        <h1 className="text-4xl font-black text-white tracking-tight uppercase">My Orders</h1>
                        <p className="text-gray-500 text-xs mt-1 font-bold uppercase tracking-widest">
                            {orders.length} order{orders.length !== 1 ? "s" : ""} found
                        </p>
                        <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-red-600 rounded-full mx-auto mt-4"></div>
                    </div>

                    {/* Orders List */}
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div
                                key={order._id}
                                className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl"
                            >
                                {/* Top accent bar */}
                                <div className="h-1 w-full bg-gradient-to-r from-orange-500 via-yellow-400 to-red-500"></div>

                                {/* Order Header */}
                                <div className="flex flex-wrap justify-between items-start gap-3 px-6 py-5 border-b border-gray-800">
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-gray-600 text-xs font-bold uppercase tracking-widest">Order</span>
                                            <span className="text-gray-500 text-xs font-mono bg-gray-800 px-2 py-0.5 rounded-lg">
                                                #{order._id.slice(-8).toUpperCase()}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 text-gray-500 text-xs">
                                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            {new Date(order.createdAt).toLocaleString()}
                                        </div>
                                    </div>

                                    {/* Status Badge */}
                                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black uppercase tracking-widest border
                                        ${order.status === "Delivered"
                                            ? "bg-green-500/10 border-green-500/30 text-green-400"
                                            : order.status === "Cancelled"
                                            ? "bg-red-500/10 border-red-500/30 text-red-400"
                                            : "bg-orange-500/10 border-orange-500/30 text-orange-400"
                                        }`}>
                                        <span className={`w-1.5 h-1.5 rounded-full
                                            ${order.status === "Delivered" ? "bg-green-400" :
                                                order.status === "Cancelled" ? "bg-red-400" : "bg-orange-400"}`}>
                                        </span>
                                        {order.status}
                                    </div>
                                </div>

                                {/* Items */}
                                <div className="px-6 py-4 space-y-3">
                                    <p className="text-xs font-bold text-gray-600 uppercase tracking-widest mb-3">Items Ordered</p>
                                    {order.items.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between items-center py-3 border-b border-gray-800/60 last:border-0"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                                                    <svg className="w-4 h-4 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
                                                        <path d="M20 4H4v2l8 5 8-5V4zm0 4.236L12 13 4 8.236V20h16V8.236z" />
                                                    </svg>
                                                </div>
                                                <div>
                                                    <p className="text-white font-bold text-sm">{item.name}</p>
                                                    <p className="text-gray-600 text-xs font-medium uppercase tracking-wider mt-0.5">
                                                        Qty: {item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                            <p className="text-orange-400 font-black text-sm">
                                                ₹ {item.price * item.quantity}
                                            </p>
                                        </div>
                                    ))}
                                </div>

                                <div className="mx-6 mb-4 bg-gray-800/50 border border-gray-700/50 rounded-xl p-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <svg className="w-3.5 h-3.5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                        </svg>
                                        <p className="text-xs font-black text-blue-400 uppercase tracking-widest">Delivery Address</p>
                                    </div>
                                    {order.address ? (
                                        <>
                                            <p className="text-white text-sm font-bold">{order.address.fullName}</p>
                                            <p className="text-gray-400 text-xs mt-0.5">📞 {order.address.phone}</p>
                                            <p className="text-gray-500 text-xs mt-0.5">{order.address.addressLine1}</p>
                                            {order.address.addressLine2 && (
                                                <p className="text-gray-500 text-xs">{order.address.addressLine2}</p>
                                            )}
                                            <p className="text-gray-500 text-xs">
                                                {order.address.city}, {order.address.state} — {order.address.pincode}
                                            </p>
                                            <p className="text-gray-600 text-xs">{order.address.country}</p>
                                        </>
                                    ) : (
                                        <p className="text-gray-600 text-xs italic">Address data unavailable</p>
                                    )}
                                </div>

                                {/* Total */}
                                <div className="flex justify-between items-center px-6 py-4 bg-gray-800/30 border-t border-gray-800">
                                    <span className="text-gray-500 text-xs font-bold uppercase tracking-widest">Order Total</span>
                                    <span className="text-2xl font-black text-green-400">
                                        ₹ {order.totalAmount}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}
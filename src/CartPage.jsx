function CartPage({ cartItems, handleAddToCart, handleDecrease, handleRemove }) {
    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const discount = subtotal * 0.1;
    const finalTotal = subtotal - discount;

    return (
        <div className="max-w-4xl mx-auto px-6 py-8">
            <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
            ) : (
                <>
                    <ul className="divide-y divide-gray-200">
                        {cartItems.map((item) => (
                            <li key={item.id} className="py-4 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <img src={item.image} alt={item.title} className="w-16 h-16 object-contain" />
                                    <div>
                                        <p className="font-medium">{item.title}</p>
                                        <p className="text-sm text-gray-500">₹{item.price}</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3">
                                    <button
                                        onClick={() => handleDecrease(item)}
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                    >
                                        −
                                    </button>
                                    <span>{item.quantity}</span>
                                    <button
                                        onClick={() => handleAddToCart(item)}
                                        className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300"
                                    >
                                        +
                                    </button>
                                </div>

                                <p className="w-24 text-right">₹{(item.price * item.quantity).toFixed(2)}</p>

                                <button
                                    onClick={() => handleRemove(item)}
                                    className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="mt-8 border-t pt-4 space-y-2">
                        <p className="flex justify-between text-lg">
                            <span>Subtotal:</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </p>
                        <p className="flex justify-between text-lg text-green-600">
                            <span>Discount (10%):</span>
                            <span>-₹{discount.toFixed(2)}</span>
                        </p>
                        <p className="flex justify-between text-xl font-bold">
                            <span>Total:</span>
                            <span>₹{finalTotal.toFixed(2)}</span>
                        </p>
                    </div>
                </>
            )}
        </div>
    );
}

export default CartPage;

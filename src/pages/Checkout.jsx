// src/pages/Checkout.jsx
import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

function Checkout() {
  const { cart, removeFromCart, getTotalPrice } = useContext(CartContext);

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">🛒 Your cart is empty.</p>
      ) : (
        <>
          <ul className="divide-y divide-gray-200">
            {cart.map((item) => (
              <li key={item.id} className="py-4 flex justify-between items-center">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-600">
                    ₹{item.price} × {item.quantity} = ₹{item.price * item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:underline"
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>

          <div className="mt-6 text-right font-bold text-lg">
            Total: ₹{getTotalPrice()}
          </div>
        </>
      )}
    </div>
  );
}

export default Checkout;

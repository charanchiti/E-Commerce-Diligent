import React, { createContext, useContext, useEffect, useReducer } from 'react';

const CartStateContext = createContext();
const CartDispatchContext = createContext();

const initialState = {
  items: JSON.parse(localStorage.getItem('cart_items') || '[]')
};

function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i._id === action.payload._id);
      let items;
      if (existing) {
        items = state.items.map(i => i._id === action.payload._id ? { ...i, qty: i.qty + action.payload.qty } : i);
      } else {
        items = [...state.items, action.payload];
      }
      return { ...state, items };
    }
    case 'UPDATE_QTY': {
      const items = state.items.map(i => i._id === action.payload._id ? { ...i, qty: action.payload.qty } : i);
      return { ...state, items };
    }
    case 'REMOVE_ITEM': {
      const items = state.items.filter(i => i._id !== action.payload._id);
      return { ...state, items };
    }
    case 'CLEAR':
      return { ...state, items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem('cart_items', JSON.stringify(state.items));
  }, [state.items]);

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={state}>{children}</CartStateContext.Provider>
    </CartDispatchContext.Provider>
  );
}

export function useCart() {
  return [useContext(CartStateContext), useContext(CartDispatchContext)];
}

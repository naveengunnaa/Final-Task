import React, { createContext, useReducer, useContext, useEffect } from 'react';

const RestaurantContext = createContext();

const initialState = {
  menuItems: [
    { id: 1, name: 'Truffle Burger', price: 18, category: 'mains', desc: 'Aged beef, black truffle aioli.' },
    { id: 2, name: 'Caesar Salad', price: 12, category: 'starters', desc: 'Crisp romaine, parmesan croutons.' },
    { id: 3, name: 'Lava Cake', price: 9, category: 'desserts', desc: 'Dark chocolate, vanilla bean ice cream.' },
  ],
  reservations: [],
  cart: []
};

function restaurantReducer(state, action) {
  switch (action.type) {
    case 'ADD_RESERVATION':
      return { ...state, reservations: [...state.reservations, action.payload] };
    case 'DELETE_RESERVATION':
      return { ...state, reservations: state.reservations.filter(r => r.id !== action.payload) };
    case 'UPDATE_RESERVATION':
      return {
        ...state,
        reservations: state.reservations.map(r => r.id === action.payload.id ? action.payload : r)
      };
    case 'ADD_TO_CART':
      return { ...state, cart: [...state.cart, action.payload] };
    default:
      return state;
  }
}

export function RestaurantProvider({ children }) {
  const [state, dispatch] = useReducer(restaurantReducer, initialState);

  return (
    <RestaurantContext.Provider value={{ state, dispatch }}>
      {children}
    </RestaurantContext.Provider>
  );
}

export const useRestaurant = () => useContext(RestaurantContext);
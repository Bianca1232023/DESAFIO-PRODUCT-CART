import React, { useState } from 'react';
import { data } from '../service/data';
import { DataContext } from './DataContextCreate';

export const DataProvider = ({ children }) => {
  const [products, setProducts] = useState(data);
  const [cart, setCart] = useState([]);

  return (
    <DataContext.Provider value={{ products, setProducts, cart, setCart }}>
      {children}
    </DataContext.Provider>
  );
};


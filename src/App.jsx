import { useState } from 'react';
import OrderContext from './OrderContext';
import Menu from './Menu';
import Summary from './OrderSummary';

function App() {
  const [orders, setOrders] = useState([]);
  return (
    <OrderContext.Provider value={{ orders, setOrders }}>
      <Menu />
      <Summary />
    </OrderContext.Provider>
  )

}

export default App;
import OrderContext from './OrderContext.js';
import React, { useContext } from 'react';

function Menu() {
    const dishes = ["Burger", "Pizza", "Salad"];

    return (
        <>
            {
                dishes.map((food) => {
                    return <AddToOrder key={food} dish={food} />
                })
            }
        </>
    )
}

function AddToOrder({ dish }) {
    const orders = useContext(OrderContext).orders;
    const setOrders = useContext(OrderContext).setOrders;
    return <button value={dish} onClick={(e) => { setOrders([...orders, e.target.value]) }}>
        {dish}
    </button>
}

export default Menu;
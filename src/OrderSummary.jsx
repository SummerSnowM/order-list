import OrderContext from "./OrderContext";
import React, { useContext } from 'react';

function Summary() {
    const orders = useContext(OrderContext).orders;
    console.log(orders);
    return (
        <>
            <h1>Your Orders:</h1>
            {orders.length === 0 ?
                <p>(no items yet)</p> :
                <ul>
                    {orders.map((food) => {
                        return <li key={food}>{food}</li>
                    })}
                </ul>}
        </>
    )
}

export default Summary;
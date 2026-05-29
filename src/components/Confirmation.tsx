interface ConfirmationProps {
  orderNumber: number;
  total: number;
  onNewOrder: () => void;
}

function Confirmation({
  orderNumber,
  total,
  onNewOrder,
}: ConfirmationProps) {
  return (
    <div className="confirmation">

      <h1>
        ✅ Order Confirmed
      </h1>

      <p>
        Order Number:
      </p>

      <h2>
        #{orderNumber}
      </h2>

      <p>
        Total Paid:
      </p>

      <h2>
        $
        {total.toFixed(2)}
      </h2>

      <button
        className="new-order-btn"
        onClick={onNewOrder}
      >
        Start New Order
      </button>

    </div>
  );
}

export default Confirmation;
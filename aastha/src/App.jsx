import "./App.css";
import { Paper } from "@mui/material";
import { Timeline } from "antd";
import "antd/dist/reset.css";
import { ShoppingBag, Home, Settings2 } from "lucide-react";

function App() {
  const basicItems1 = [
    {
      children: (
        <>
          <strong>Order Placed</strong>
          <br />
          <span>2023-01-01 10:00:00</span>
        </>
      ),
    },
    {
      children: (
        <>
          <strong>Order Shipped</strong>
          <br />
          <span>2023-01-02 15:30:00</span>
        </>
      ),
    },
    {
      children: (
        <>
          <strong>Order Delivered</strong>
          <br />
          <span>2023-01-03 18:45:00</span>
        </>
      ),
    },
    {
      children: (
        <>
          <strong>Order Completed</strong>
          <br />
          <span>2023-01-04 20:00:00</span>
        </>
      ),
    },
  ];

  const basicItems2 = [
    {
      children: "Order Placed",
    },
    {
      children: "Order Shipped",
    },
    {
      children: "Order Delivered",
    },
    {
      children: "Waiting for Next Update",
      // color: "gray",
      loading: true,
    },
  ];

  const basicItems4 = [
    {
      children: (
        <>
          <strong>Order #12345</strong>
          <br />
          Order Placed
        </>
      ),
    },
    {
      children: (
        <>
          <strong>Order #12345</strong>
          <br />
          Order Shipped
        </>
      ),
    },
    {
      children: (
        <>
          <strong>Order #12345</strong>
          <br />
          Order Delivered
        </>
      ),
    },
    {
      children: (
        <>
          <strong>Order #12345</strong>
          <br />
          Order Completed
        </>
      ),
    },
  ];

  const basicItems5 = [
    {
      dot: <ShoppingBag size={18} />,
      children: "Order Placed",
    },
    {
      dot: <Settings2 size={18} />,
      children: "Order Shipped",
    },
    {
      dot: <Home size={18} />,
      children: "Order Delivered",
    },
  ];

  const basicItems6 = [
    {
      color: "red",
      children: "Order Placed",
    },
    {
      color: "blue",
      children: "Order Shipped",
    },
    {
      color: "green",
      children: "Order Delivered",
    },
  ];

  return (
    <div className="app-container">
      <div className="page-title">
        <h1>📦 Order Tracking Dashboard</h1>
        <p>Track order lifecycle and shipment progress</p>
      </div>

      <div className="timeline-grid">
        <Paper className="timeline-card">
          <h3>Standard Timeline</h3>
          <Timeline items={basicItems1} />
        </Paper>

        <Paper className="timeline-card">
          <h3>Pending Status</h3>
          <Timeline items={basicItems2} />
        </Paper>

        <Paper className="timeline-card">
          <h3>Order Details</h3>
          <Timeline items={basicItems4} />
        </Paper>

        <Paper className="timeline-card">
          <h3>Custom Icons</h3>
          <Timeline items={basicItems5} />
        </Paper>

        <Paper className="timeline-card">
          <h3>Colored Timeline</h3>
          <Timeline items={basicItems6} />
        </Paper>
      </div>
    </div>
  );
}

export default App;


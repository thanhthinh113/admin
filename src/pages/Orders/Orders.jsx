import React from "react";
import axios from "axios";
import "./orders.css";
import { useState } from "react";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { assets } from "../../assets/assets";
export const Orders = ({ url }) => {
  const [orders, setOrders] = useState([]);
  const fetchAllOrders = async () => {
    const response = await axios.get(`${url}/api/order/list`);
    if (response.data.success) {
      setOrders(response.data.orders);
    } else {
      toast.error("error fetching orders");
    }
  };

  const statusHandler = async (e, orderId) => {
    console.log("logoooooo");
    const response = await axios.post(`${url}/api/order/updatestatus`, {
      orderId,
      status: e.target.value,
    });
    if (response.data.success) {
      toast.success("Order status updated");
      fetchAllOrders();
    } else {
      toast.error("Error updating order status");
    }
  };
  useEffect(() => {
    fetchAllOrders();
  }, []);
  console.log("kaksdnajsdn");
  return (
    <div className="order add">
      <h3>Order Page</h3>
      <div className="order-list">
        {orders.map((order, index) => (
          <div key={index} className="order-item">
            {/* Cột 1: Biểu tượng gói hàng */}
            <img src={assets.parcel_icon} alt="parcel icon" />

            {/* Cột 2: Thông tin món ăn, tên, địa chỉ và SĐT */}
            <div>
              <p className="order-item-food">
                {order.items.map((item, itemIndex) => {
                  return (
                    // Hiển thị tên món ăn và số lượng, thêm dấu phẩy nếu không phải món cuối cùng
                    <span key={itemIndex}>
                      {item.name} x {item.quantity}
                      {itemIndex < order.items.length - 1 ? ", " : ""}
                    </span>
                  );
                })}
              </p>
              <p className="order-item-name">
                {order.address.firstName + " " + order.address.lastName}
              </p>
              <p className="order-item-address">
                {order.address.street +
                  ", " +
                  order.address.city +
                  ", " +
                  order.address.country}
              </p>
              <p className="order-item-phone">{order.address.phone}</p>
            </div>

            {/* Cột 3: Số lượng sản phẩm */}
            <p>Sản phẩm: {order.items.length}</p>

            {/* Cột 4: Tổng tiền */}
            <p>Tổng cộng: {order.amount} VND</p>

            {/* Cột 5: Trạng thái đơn hàng */}
            <select
              onChange={(e) => statusHandler(e, order._id)}
              value={order.status || "Food Processing"}
            >
              <option value="Food Processing">Food Processing</option>
              <option value="Out for delivery">Out for delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import "./Myorders.css";
import { useSelector } from 'react-redux';
import axios from 'axios';
import Loader from '../../Components/Loader/Loader'
import Message from '../Alert/Alert';
import { Link } from 'react-router-dom';
import { API_BASE } from '../../apiConfig';

const Myorders = () => {
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo } = userLogin;

  const [myOrderInfo, setMyOrderInfo] = useState([]);
  const [loading, setLoading] = useState(false);

  const getOrdersData = async (user) => {
    if (!user || !user.id) return;
    try {
      setLoading(true);
      const { data } = await axios.get(`${API_BASE}/api/users/allorders/${user.id}/`);
      setMyOrderInfo(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userInfo && userInfo.id) {
      getOrdersData(userInfo);
    }
  }, [userInfo]);

  const safeParse = (str) => {
    try {
      if (typeof str === "object" && str !== null) return str;
      return JSON.parse(str.replace(/'/g, '"'));
    } catch (error) {
      return [];
    }
  };

  return (
    <>
      {!userInfo ? (
        <div style={{ padding: "40px 20px", textAlign: "center" }}>
          <Message variant="info">
            Please <Link to="/login">Login</Link> to view your orders.
          </Message>
        </div>
      ) : loading ? (
        <div style={{ padding: "40px 20px", textAlign: "center" }}>
          <h3>₹-MY ORDERS</h3>
          <Loader />
        </div>
      ) : myOrderInfo.length === 0 ? (
        <div style={{ padding: "40px 20px" }}>
          <Message variant="info">
            You have no orders yet. <Link to="/products">Start Shopping...</Link>
          </Message>
          <h3>₹-MY ORDERS</h3>
          <div style={{ height: "40vh" }}></div>
        </div>
      ) : (
        <div className="maincontainer1">
          <h3>₹-MY ORDERS</h3>
          {myOrderInfo.map((item, index) => {
            return (
              <div className="ordercontainer1" key={item._id || index}>
                <div className="orderinfo1">
                  {index + 1}.
                  <table>
                    <tbody>
                      <tr>
                        <td colSpan="2">
                          <h6><b>Order Details</b></h6>
                        </td>
                      </tr>
                      <tr>
                        <td><b>Order-id</b></td>
                        <td>{item._id}</td>
                      </tr>
                      <tr>
                        <td><b>Razorpay-Payment-id</b></td>
                        <td>{item.Razorpay_Payment_id || "N/A"}</td>
                      </tr>
                      <tr>
                        <td><b>Razorpay-order-id</b></td>
                        <td>{item.Razorpay_order_id || "N/A"}</td>
                      </tr>
                      <tr>
                        <td><b>Price</b></td>
                        <td>₹ {item.totalPrice}</td>
                      </tr>
                      <tr>
                        <td><b>Payment-Method</b></td>
                        <td>{item.paymentMethod == null ? "Payment Pending" : item.paymentMethod}</td>
                      </tr>
                      <tr>
                        <td><b>Created</b></td>
                        <td>{item.createdAt}</td>
                      </tr>
                    </tbody>
                  </table>
                  <table>
                    <tbody>
                      <tr>
                        <td colSpan="2">
                          <h6><b>Shipping Details</b></h6>
                        </td>
                      </tr>
                      <tr>
                        <td><b>Mobile</b></td>
                        <td>{item.mobile}</td>
                      </tr>
                      <tr>
                        <td><b>Address</b></td>
                        <td>{item.address}</td>
                      </tr>
                      <tr>
                        <td><b>Postal Pincode</b></td>
                        <td>{item.postalCode}</td>
                      </tr>
                      <tr>
                        <td><b>Country</b></td>
                        <td>{item.country}</td>
                      </tr>
                      <tr>
                        <td>
                          {item.isPaid ? (
                            <button className="buutt" style={{ backgroundColor: "green" }}>Payment Success</button>
                          ) : (
                            <button style={{ backgroundColor: "red" }} className="buutt">Payment Transaction Failed</button>
                          )}
                        </td>
                        <td>
                          {item.isDelivered ? (
                            <button className="buutt" style={{ backgroundColor: "green" }}>Delivered Success</button>
                          ) : (
                            <button className="buutt">Delivered Pending</button>
                          )}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="productcontainer1">
                  {safeParse(item.cartItems).map((dataitem, pidx) => (
                    <div className="productdetail1" key={dataitem._id || pidx}>
                      <div className="productimage1">
                        <img src={`${API_BASE}/${dataitem.image}`} alt="" />
                      </div>
                      <div className="productdata">
                        <ul>
                          <li><b>ProductID</b>: {dataitem.productid}</li>
                          <li><b>Name</b>: {dataitem.name}</li>
                          <li><b>Quantity</b>: {dataitem.qty}</li>
                          <li><b>Size</b>: {dataitem.size}</li>
                          <li><b>Price</b>: ₹ {dataitem.price}</li>
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};

export default Myorders;


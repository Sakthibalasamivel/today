import { IoIosArrowDown } from "react-icons/io";
import { FaSearch } from "react-icons/fa";
import { HiOutlineShoppingBag } from "react-icons/hi2";
import { FaUserShield } from "react-icons/fa";
// import { MdOutlineShield } from "react-icons/md";
// import { TbReceiptTax } from "react-icons/tb";
// import { FaTruck } from "react-icons/fa";
// import { TbReplaceFilled } from "react-icons/tb";
import img from "../assets/boat_logo.png";
// import banner from "../assets/banner.webp";
import { Link } from "react-router-dom";
export function Navbar() {
  return (
    <>
      <div className="staticnav">
        <div className="fullnav">
          <div className="updiv">
            <span className="ud1p">
              {" "}
              Get additional 5% off on Prepaid orders| Code:
            </span>{" "}
            BOATHEAD <span className="ud3p">| Shop Now</span>
          </div>
          <div className="navbar">
            <div className="navimg">
              <img src={img} alt="" className="logo" />
            </div>
            <div className="navlist">
              <ul className="ulnav">
                <li>
                  Categaries
                  <IoIosArrowDown />
                </li>
                <Link to="/primes">
                  <li onClick={() => alert(1)}>boat personalization</li>
                </Link>
                <Link to="/corporateorder"><li>Corporate order</li></Link>
                <Link to="/store"> <li>Gifting Store</li></Link>
                <li>
                  More
                  <IoIosArrowDown />
                </li>
              </ul>
            </div>
            <div className="search">
              <FaSearch className="searchicon" />
              <input type="text" placeholder="Search" className="search" />
            </div>
            <div className="icon">
              <FaUserShield className="navicon" />
              <HiOutlineShoppingBag className="navicon" />
            </div>
          </div>
        </div>
      </div>

      {/* <img src={banner} alt="" className="banner" />
      <div className="icons">
        <div className="shielddiv">
          <p className="shieldoffer">25%</p>
          <MdOutlineShield className="shield" />
          <p>
            <span className="iconstitle">12+3 months </span>
            <br />
            Warranty
          </p>
        </div>
        <div className="gstdiv">
          <TbReceiptTax className="gst" />
          <p>
            <span className="iconstitle">Gst </span>
            <br />
            Billing
          </p>
        </div>
        <div className="deliverydiv">
          <FaTruck className="delivery" />
          <p>
            <span className="iconstitle">free Express</span>
            <br />
            Delivery
          </p>
        </div>
        <div className="replacementdiv">
          <TbReplaceFilled className="replacement" />
          <p>
            {" "}
            <span className="iconstitle">7-days</span>
            <br />
            Replacement
          </p>
        </div> 
      </div>*/}
    </>
  );
}
// export function Banner(){(
//   <>
//   <img src={banner} alt="" className="banner" />
//       <div className="icons">
//         <div className="shielddiv">
//           <p className="shieldoffer">25%</p>
//           <MdOutlineShield className="shield" />
//           <p>
//             <span className="iconstitle">12+3 months </span>
//             <br />
//             Warranty
//           </p>
//         </div>
//         <div className="gstdiv">
//           <TbReceiptTax className="gst" />
//           <p>
//             <span className="iconstitle">Gst </span>
//             <br />
//             Billing
//           </p>
//         </div>
//         <div className="deliverydiv">
//           <FaTruck className="delivery" />
//           <p>
//             <span className="iconstitle">free Express</span>
//             <br />
//             Delivery
//           </p>
//         </div>
//         <div className="replacementdiv">
//           <TbReplaceFilled className="replacement" />
//           <p>
//             {" "}
//             <span className="iconstitle">7-days</span>
//             <br />
//             Replacement
//           </p>
//         </div> 
//       </div>
  
//   </>
// )}
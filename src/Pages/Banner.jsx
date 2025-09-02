import { MdOutlineShield } from "react-icons/md";
import { TbReceiptTax } from "react-icons/tb";
import { FaTruck } from "react-icons/fa";
import { TbReplaceFilled } from "react-icons/tb";
import banner from "../assets/banner.webp";

export function Banner(){
    return(
  <>
  <img src={banner} alt="" className="banner" />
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
      </div>
  
  </>
)}
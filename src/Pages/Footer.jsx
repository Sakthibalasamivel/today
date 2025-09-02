// import img from "../src/assets/boat_logo.png"
import img from "../assets/boat_logo.png"
export function Footer(){
    return(
        <>
        <div className="footer">
            <div className="footboat">
            <img src={img} alt="" className="footlogo"/>
            <h1 className="descfoot">Subscribe to our email alerts!</h1>
            <input type="text" className="footerinput" autoFocus placeholder="Enter Your Email Address"/>
            </div>
            <div className="shop">
                <h1 className="foottitle">Shop</h1>
                <div className="footul">
                <ul className="footul1">
                    <li>True Wireless Earbuds</li>
                    <li>Wired Headphones</li>
                    <li>Home Audio</li>
                    <li>Smart Watches</li>
                    <li>Misfit Trimmers</li>
                </ul>
                <ul className="footul1">
                    <li>Wireless Headphones</li>
                    <li>Wireless Speakers</li>
                    <li>Mobile Accesories</li>
                    <li>TRebel</li>
                    <li>Refer&Earn</li>
                </ul>
                </div>
            </div>
            <div className="help">
                <h1 className="foottitle">help</h1>
                    <ul className="footul1">
                        <li>Track Your Order</li>
                        <li>Return Policy</li>
                        <li>Bulk orders</li>
                        <li>Warranty & Support</li>
                        <li>Service Centers</li>
                        <li>Why Buy Direct</li>
                    </ul>
            </div>
            <div className="company">
                <h1 className="foottitle">Company</h1>
                    <ul className="footul1">
                        <li>About boAt</li>
                        <li>Read Our Blog</li>
                        <li>Security</li>
                        <li>Social Responsibility</li>
                        <li>News</li>
                        <li>Careers</li>
                        <li>Investor Relations</li>
                    </ul>
            </div>
        </div>
        </>
    )
}
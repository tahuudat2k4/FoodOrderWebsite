import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
    return (
        <div className='footer' id='footer'>
            <div className="footer-content">
                <div className="footer-content-left">
                    <img id='footer-logo' src={assets.logo} alt="" />
                    <p>Every dish at our restaurant is crafted with passion and the freshest ingredients. From the first bite to the last, you’ll experience a burst of flavors that will leave you craving for more. Our menu is a celebration of taste, quality, and creativity perfect for every food lover!</p>
                    <div className="footer-social-icons">
                        <img src={assets.facebook_icon} alt="" />
                        <img src={assets.twitter_icon} alt="" />
                        <img src={assets.linkedin_icon} alt="" />
                    </div>
                </div>
                <div className="footer-content-center">
                    <h2>Company</h2>
                    <ul>
                        <li>Home</li>
                        <li>About Us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>
                <div className="footer-content-right">
                    <h2>Get In Touch</h2>
                    <ul>
                        <li>+84 338447628</li>
                        <li>Contact at HungryHub.com</li>
                    </ul>
                </div>
            </div>
            <hr />
            <p className="footer-copyright">
                Copyright 2025 © HungryHub.com - All Right Reserved 
            </p>

        </div>
    )
}

export default Footer

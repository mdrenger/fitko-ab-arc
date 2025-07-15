import React, { useState } from 'react'
import '../css/additional/custom.css';

export default function SubscribeNewsletter({formPostUrl}) {
    const [formSubmitted, setFormSubmitted] = useState(false);
    const handleSubmit = () => {
        setFormSubmitted(true);
    }

    return (
        <form method="POST" action={formPostUrl} className="subscribe-form" onSubmit={handleSubmit}>
            <label htmlFor="fullname">Name</label>
            <input type="text" name="fullname" placeholder="(optional)" maxLength="64"></input><br />
            <label htmlFor="email">E-Mail</label>
            <input type="text" required name="email" placeholder="beispiel@example.com" maxLength="64"></input><br />

            <input
              type="submit"
              disabled={formSubmitted}
              className="items-center px-4 py-3 text-sm font-medium text-center text-white bg-itplr-color-blau-400 rounded-lg hover:bg-itplr-color-blau-500 hover:text-white focus:ring-4 focus:outline-none focus:bg-itplr-color-blau-500 cursor-pointer"
              name="email-button"
              value="Abonnieren"
            />
        </form>
    )
}

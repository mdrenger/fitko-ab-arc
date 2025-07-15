import React from 'react'

function sendMail(recipient)  {
  window.location = `mailto:${recipient}`;
}

export default function MailToButton({ recipient, label }) {
  return (
    <div
      className="items-center px-4 py-3 text-sm font-medium text-center text-white bg-itplr-color-blau-400 rounded-lg
      hover:bg-itplr-color-blau-500 hover:text-white hover:underline
      focus:ring-4 focus:outline-none focus:bg-itplr-color-blau-500 cursor-pointer"
      onClick={() => sendMail(recipient)}
    >
      {label}
    </div>
  );
}

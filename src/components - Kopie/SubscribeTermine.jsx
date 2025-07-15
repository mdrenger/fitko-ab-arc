import { useState } from 'react';
import React from "react";
import SubscribeTermineMailingListForm from '@components/SubscribeTermineMailingListForm';

export default function SubscribeTermine(props) {
  const [Subscribe, setSubscribe] = useState(false)
  const handleClick = () => {
    setSubscribe(true)
  }

  if (Subscribe === false) {
    return (
      <div className="flex">
        <button
          className="items-center px-4 py-3 text-sm font-medium text-center text-white bg-itplr-color-blau-400 rounded-lg hover:bg-itplr-color-blau-500 hover:text-white focus:ring-4 focus:outline-none focus:bg-itplr-color-blau-500 cursor-pointer"
          type="button"
          onClick={handleClick}
        >
          Anmelden
        </button>
      </div>
    )
  } else {
    return (
      <SubscribeTermineMailingListForm formPostUrl={props.formPostUrl} ></SubscribeTermineMailingListForm>
    )
  }
}

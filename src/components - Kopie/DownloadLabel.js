import React from "react";

export default ({ baseURL, version, artifact, label }) => {
  return <a href={`${baseURL}/${version}/${artifact}`} download>
    im Format {label} herunterladen
  </a>
}

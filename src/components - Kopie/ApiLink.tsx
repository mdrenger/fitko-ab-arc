import React from "react"
// @ts-ignore
import useBaseUrl from "@docusaurus/useBaseUrl";

interface ApiLinkProps {
  api: 'submission-api' | 'destination-api' | 'routing-api';
  to: string;
  withMethod: 'get' | 'post' | 'put' | 'delete';
  children: ReactNode;
}

const ApiLink: React.FC<ApiLinkProps>  = ({api, to, withMethod = 'get', children}) => {
  const url = useBaseUrl(`/docs/apis/${api}#${withMethod.toLowerCase()}-${to.replace(/[{}]/g, '-')}`);
  if (children) {
    return <a href={url}>{children}</a>
  } else {
    return <a href={url}><code>{withMethod.toUpperCase()} {to}</code></a>
  }
}

export default ApiLink;

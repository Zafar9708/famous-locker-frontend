import React from 'react';
export default function CustomerAvatar({src, name = 'Customer'}) {
  const [failed, setFailed] = React.useState('');
  const initials = String(name).trim().split(/\s+/).slice(0,2).map(x=>x[0]?.toUpperCase()).join('') || 'C';
  return <span className="cst-avatar" aria-label={name}>
    {src && failed !== src
      ? <img src={src} alt={name + ' profile'} loading="lazy" onError={()=>setFailed(src)}/>
      : <span aria-hidden="true">{initials}</span>}
  </span>;
}
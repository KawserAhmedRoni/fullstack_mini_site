import React from 'react';

export default function Banner({ image }: { image?: string }) {
  if (!image) return <div className="banner" style={{background:'#ddd',height:300,display:'flex',alignItems:'center',justifyContent:'center'}}>No banner uploaded</div>;
  return (
    <div className="banner">
      <img src={`http://localhost:5000/uploads/${image}`} alt="banner" />
    </div>
  );
}

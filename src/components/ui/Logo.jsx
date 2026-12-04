import React from 'react';

export default function Logo({ size = 'default', variant = 'full', className = '' }) {
  const heights = { small: 50, default: 66, large: 90 };
  const isIcon = variant === 'icon';
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src={isIcon ? '/brand/simbolo-alianca.png' : '/brand/logo-alianca-preto-web.png'}
        alt="Aliança Empreendedora"
        style={{ height: isIcon ? 28 : (heights[size] || heights.default) }}
        className="w-auto object-contain"
      />
    </div>
  );
}

import React from 'react';

export default function Logo({ size = "default", variant = "full" }) {
  const sizes = {
    small: { icon: 32 },
    default: { icon: 40 },
    large: { icon: 56 }
  };

  const { icon } = sizes[size];

  return (
    <div className="flex items-center">
      <img 
        src="https://gdayhlbbivwahvuolibf.supabase.co/storage/v1/object/public/community-media/legacy/a8d766dfd_Designsemnome2.png"
        alt="Aliança Sobrenatural"
        style={{ height: icon * 1.5 }}
        className="object-contain"
      />
    </div>
  );
}
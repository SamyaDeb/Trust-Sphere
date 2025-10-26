'use client';

import React from 'react';

export const DebugInfo: React.FC = () => {
  console.log('🔍 DebugInfo component rendering');
  
  return (
    <div className="fixed top-4 right-4 bg-black/80 text-white p-4 rounded-lg z-50 text-xs">
      <div className="font-bold mb-2">🐛 Debug Info</div>
      <div>✅ DebugInfo component loaded</div>
      <div>✅ React rendering works</div>
      <div>✅ Tailwind classes applied</div>
      <div>✅ CSS is loading</div>
    </div>
  );
};

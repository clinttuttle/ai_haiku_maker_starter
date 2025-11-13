import React from 'react';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 text-sm text-slate-500">
      &copy; Clint Tuttle {year}
    </footer>
  );
};

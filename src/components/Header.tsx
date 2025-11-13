import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="w-full flex flex-col items-center mb-8">
      <h1 className="text-gradient text-4xl md:text-5xl font-extrabold tracking-wide drop-shadow-sm">
        AI Haiku Maker
      </h1>
      <p className="mt-3 text-slate-400 text-sm md:text-base max-w-md text-center">
        Enter a topic and let the generator craft a quick ambient haiku.
      </p>
    </header>
  );
};

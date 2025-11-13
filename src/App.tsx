import React from 'react';
import './App.css';
import { Header } from './components/Header';
import { HaikuGenerator } from './components/HaikuGenerator';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full flex flex-col items-center px-6 py-10 font-sans">
      <Header />
      <HaikuGenerator />
      <Footer />
    </div>
  );
};

export default App;

import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { FileText, Sparkles } from 'lucide-react';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 bg-surface/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-gray-900 flex items-center gap-1">
              CVSpark
              <Sparkles className="w-4 h-4 text-accent" />
            </h1>
            <p className="text-sm text-gray-500 hidden sm:block">Instantly Generate Stunning CVs</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#templates" className="text-gray-600 hover:text-primary transition-colors">Templates</a>
          <a href="#features" className="text-gray-600 hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="text-gray-600 hover:text-primary transition-colors">Pricing</a>
        </nav>

        <div className="flex items-center gap-4">
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
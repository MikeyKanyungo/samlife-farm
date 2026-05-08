import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md fixed w-full z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-700 rounded-full flex items-center justify-center text-white text-2xl">🌱</div>
          <h1 className="text-2xl font-bold text-green-800 dark:text-green-500">Samlife Farm</h1>
        </div>

        <div className="hidden md:flex gap-8 text-lg">
          <a href="#about" className="hover:text-green-700 dark:hover:text-green-400 transition">About</a>
          <a href="#products" className="hover:text-green-700 dark:hover:text-green-400 transition">Products</a>
          <a href="#impact" className="hover:text-green-700 dark:hover:text-green-400 transition">Impact</a>
          <a href="#contact" className="hover:text-green-700 dark:hover:text-green-400 transition">Contact</a>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-2xl p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <a href="#contact" className="hidden md:block bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-full font-medium transition">
            Get in Touch
          </a>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-3xl">
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t py-6 px-6 space-y-4 text-lg">
          <a href="#about" className="block">About</a>
          <a href="#products" className="block">Products</a>
          <a href="#impact" className="block">Impact</a>
          <a href="#contact" className="block">Contact</a>
        </div>
      )}
    </nav>
  );
}
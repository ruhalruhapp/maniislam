import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const LOGO_URL = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663205476976/BWir7kPMzwaAGCc4aQHwNp/logo-4fzcLWVojwjHGT6TaUW5mD.webp';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const ageLevels = [
    { id: 'starter', label: 'Starter (5-7)', emoji: '🌱' },
    { id: 'explorer', label: 'Explorer (8-11)', emoji: '🔍' },
    { id: 'thinker', label: 'Thinker (12-14)', emoji: '🧠' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-emerald-100 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img src={LOGO_URL} alt="ABC of Islam" className="w-10 h-10" />
            <span className="font-poppins font-bold text-lg text-emerald-700 hidden sm:inline">
              ABC of Islam
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {ageLevels.map((level) => (
              <button
                key={level.id}
                className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors"
              >
                {level.emoji} {level.label}
              </button>
            ))}
          </div>

          {/* Desktop Right Section */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">
              🇬🇧 English
            </button>
            <button className="text-sm font-medium text-gray-700 hover:text-emerald-600 transition-colors">
              🎖️ Badges
            </button>
            <button className="text-xl hover:text-emerald-600 transition-colors">
              🔊
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 hover:bg-emerald-50 rounded-lg transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-emerald-700" />
            ) : (
              <Menu className="w-6 h-6 text-emerald-700" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-emerald-100 animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="space-y-3 pt-4">
              {/* Age Levels */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase px-4">Learning Levels</p>
                {ageLevels.map((level) => (
                  <button
                    key={level.id}
                    className="w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded"
                  >
                    {level.emoji} {level.label}
                  </button>
                ))}
              </div>

              {/* Divider */}
              <div className="h-px bg-emerald-100 my-2" />

              {/* Other Options */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-gray-500 uppercase px-4">Settings</p>
                <button className="w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded">
                  🇬🇧 English
                </button>
                <button className="w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded">
                  🎖️ Badges
                </button>
                <button className="w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-colors rounded">
                  🔊 Audio
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

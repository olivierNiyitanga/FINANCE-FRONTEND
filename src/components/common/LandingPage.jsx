import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  X, 
  Bell, 
  GraduationCap, 
  LayoutDashboard, 
  CreditCard, 
  FileText, 
  ScanLine,
  Globe
} from 'lucide-react';

const LandingPage = () => {
  const { t, i18n } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  // Service icons for navigation
  const serviceIcons = [
    { name: t('StudentFinance'), icon: GraduationCap, path: '/student-dashboard' },
    { name: t('AdminDashboard'), icon: LayoutDashboard, path: '/admin-dashboard' },
    { name: t('MakePayment'), icon: CreditCard, path: '/make-payment' },
    { name: t('Contracts'), icon: FileText, path: '/contracts' },
    { name: t('ScanForPermit'), icon: ScanLine, path: '/scan-qr' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-blue-700">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3">
            <Link to="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-blue-600 mr-8">AUCAFMS</h1>
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">{t('Abatangirwa ubufasha')}</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">{t('Iyandikishe')}</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">{t('Kwinjira')}</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 text-sm">{t('Shaka dosiye')}</a>
              
              {/* Language Switcher */}
              <div className="relative flex items-center">
                <div className="flex space-x-2 ml-2">
                  <button 
                    onClick={() => changeLanguage('en')} 
                    className={`text-xs px-2 py-1 rounded ${i18n.language === 'en' ? 'font-bold text-blue-600 bg-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    EN
                  </button>
                  <button 
                    onClick={() => changeLanguage('fr')} 
                    className={`text-xs px-2 py-1 rounded ${i18n.language === 'fr' ? 'font-bold text-blue-600 bg-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    FR
                  </button>
                  <button 
                    onClick={() => changeLanguage('rw')} 
                    className={`text-xs px-2 py-1 rounded ${i18n.language === 'rw' ? 'font-bold text-blue-600 bg-blue-100' : 'text-gray-500 hover:bg-gray-100'}`}
                  >
                    RW
                  </button>
                </div>
              </div>
            </nav>
            <div className="md:hidden flex items-center">
              {/* Mobile Language Switcher */}
              <div className="flex space-x-1 mr-2">
                <button 
                  onClick={() => changeLanguage('en')} 
                  className={`text-xs px-1 py-0.5 rounded ${i18n.language === 'en' ? 'font-bold text-blue-600 bg-blue-100' : 'text-gray-500'}`}
                >
                  EN
                </button>
                <button 
                  onClick={() => changeLanguage('fr')} 
                  className={`text-xs px-1 py-0.5 rounded ${i18n.language === 'fr' ? 'font-bold text-blue-600 bg-blue-100' : 'text-gray-500'}`}
                >
                  FR
                </button>
                <button 
                  onClick={() => changeLanguage('rw')} 
                  className={`text-xs px-1 py-0.5 rounded ${i18n.language === 'rw' ? 'font-bold text-blue-600 bg-blue-100' : 'text-gray-500'}`}
                >
                  RW
                </button>
              </div>
              
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="ml-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-3">
             <nav className="flex flex-col space-y-2">
                <a href="#" className="text-gray-600 hover:text-blue-600">{t('Abatangirwa ubufasha')}</a>
                <a href="#" className="text-gray-600 hover:text-blue-600">{t('Iyandikishe')}</a>
                <a href="#" className="text-gray-600 hover:text-blue-600">{t('Kwinjira')}</a>
                <a href="#" className="text-gray-600 hover:text-blue-600">{t('Shaka dosiye')}</a>
             </nav>
          </div>
        )}
      </header>

      {/* Banner */}
      <div className="bg-yellow-400 text-black px-4 py-2 text-center text-sm">
        <Bell className="inline mr-2" size={16} />
        {t('Igishya! Umwaka wa mituweli 2025/2026 warangiriye. Ishyirira umuryango wawe hano')}
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white mb-5">{t('Welcome')}</h1>
          <div className="max-w-xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder={t('SearchServices')}
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="bg-blue-100 rounded-lg p-5 mb-10 shadow">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0 md:mr-4">
              <div className="bg-blue-500 rounded-full p-2 mr-3 flex-shrink-0">
                <FileText className="text-white" size={20} />
              </div>
              <div>
                <h2 className="text-base font-semibold text-gray-800">{t('AvailableServices')}</h2>
                <p className="text-gray-600 text-sm">{t('VisitUpdatedPortal')}</p>
              </div>
            </div>
            <Link 
              to="/student-dashboard"
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm flex-shrink-0"
            >
              {t('Open')} →
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 text-center">
          {serviceIcons.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Link 
                to={service.path} 
                key={index} 
                className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-200 group"
              >
                <IconComponent size={40} className="mb-2 text-blue-600 group-hover:text-blue-800 transition-colors" />
                <span className="text-sm font-medium text-gray-700 group-hover:text-blue-800 transition-colors">{service.name}</span>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default LandingPage;

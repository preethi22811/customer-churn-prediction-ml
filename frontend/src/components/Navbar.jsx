import { Link, useLocation } from 'react-router-dom';
import { Activity } from 'lucide-react';

const Navbar = () => {
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Predict', path: '/predict' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'About', path: '/about' }
    ];

    return (
        <nav className="fixed w-full z-50 glassmorphism bg-white/80 backdrop-blur-md border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="p-2 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-lg text-white shadow-lg">
                            <Activity size={24} />
                        </div>
                        <span className="font-bold text-xl tracking-tight text-gray-900 hidden sm:block">
                            Churn<span className="text-brand-600">Sense</span>
                        </span>
                    </Link>

                    <div className="flex space-x-1 sm:space-x-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${location.pathname === link.path
                                        ? 'bg-brand-50 text-brand-700 shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-brand-600'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

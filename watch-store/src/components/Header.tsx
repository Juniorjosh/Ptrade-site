import Link from 'next/link';

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <Link href="/" className="text-2xl font-bold text-gray-800">
              Montres de Luxe
            </Link>
          </div>
          <nav>
            <Link href="/" className="px-4 text-gray-800 hover:text-gray-600">
              Accueil
            </Link>
            <Link href="/products" className="px-4 text-gray-800 hover:text-gray-600">
              Produits
            </Link>
            <Link href="/contact" className="px-4 text-gray-800 hover:text-gray-600">
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;

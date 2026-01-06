const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <p className="text-sm">
            © {new Date().getFullYear()} Montres de Luxe. Tous droits réservés.
          </p>
          <div>
            <a href="#" className="px-3 text-gray-400 hover:text-white">
              Facebook
            </a>
            <a href="#" className="px-3 text-gray-400 hover:text-white">
              Instagram
            </a>
            <a href="#" className="px-3 text-gray-400 hover:text-white">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

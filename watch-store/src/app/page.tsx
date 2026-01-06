export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative h-[500px] bg-gray-900 text-white flex items-center justify-center">
        {/* Note: Un véritable URL d'image de haute qualité sera ajouté ici */}
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold">L'Élégance à votre Poignet</h1>
          <p className="mt-4 text-xl">Découvrez notre collection exclusive de montres de luxe.</p>
          <button className="mt-8 px-8 py-3 bg-white text-gray-900 font-semibold rounded-md hover:bg-gray-200">
            Explorer la collection
          </button>
        </div>
      </section>

      {/* Featured Products Grid */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Nos Montres Vedettes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* Product Card - Données fictives */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64 bg-gray-200"></div> {/* Placeholder for image */}
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">Nom de la Montre</h3>
                <p className="text-gray-600 mt-2">Marque</p>
                <p className="text-lg font-bold text-gray-900 mt-4">1 200 €</p>
              </div>
            </div>
            {/* Répéter pour d'autres produits */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">Autre Montre</h3>
                <p className="text-gray-600 mt-2">Autre Marque</p>
                <p className="text-lg font-bold text-gray-900 mt-4">2 500 €</p>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="h-64 bg-gray-200"></div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800">Montre de Luxe</h3>
                <p className="text-gray-600 mt-2">Marque de Luxe</p>
                <p className="text-lg font-bold text-gray-900 mt-4">5 800 €</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

const ProductPage = ({ params }: { params: { id: string } }) => {
  // Dans une vraie application, vous récupéreriez les données du produit
  // en utilisant l'ID `params.id`.
  const product = {
    id: params.id,
    name: "Montre Classique",
    brand: "Marque de Prestige",
    price: "1 500 €",
    description: "Une montre élégante pour toutes les occasions. Son design intemporel et ses matériaux de haute qualité en font un choix parfait.",
    imageUrl: "/placeholder.svg", // Nous utiliserons un placeholder pour l'image
  };

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <div className="bg-gray-200 h-96 w-full flex items-center justify-center">
             {/* Remplacer par un composant Image de Next.js à l'avenir */}
            <span className="text-gray-500">Image du produit</span>
          </div>
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-xl text-gray-600 mt-2">{product.brand}</p>
          <p className="text-2xl font-bold text-gray-900 mt-4">{product.price}</p>
          <p className="text-gray-700 mt-6">{product.description}</p>
          <button className="mt-8 px-8 py-3 bg-gray-900 text-white font-semibold rounded-md hover:bg-gray-800">
            Ajouter au Panier
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

function ProductList({ products, addToCart }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map(product => (
        <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
          <div className="p-4 flex flex-col items-center">
            <div className="text-5xl mb-4">{product.image}</div>
            <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
            <p className="text-gray-600 text-sm mt-2 text-center">{product.description}</p>
            <div className="mt-4 flex items-center justify-between w-full">
              <span className="text-indigo-600 font-bold">${product.price}</span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">{product.category}</span>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors flex items-center justify-center"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Добавить в корзину
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
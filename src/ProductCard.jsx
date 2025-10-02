function ProductCard({product,handleAddToCart}) {
    return (
        <article className="bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 overflow-hidden flex flex-col">
            <div className="w-100 h-100 hover aspect-square bg-gray-100 grid place-content-center text-gray-400 hover">
                <img className="w-50 h-50 transition-transform duration-300 hover:scale-[1.15]" src={product.image} alt="" />
            </div>
            <div className="p-4 grow flex flex-col gap-3">
                <div>
                    <h3 className="font-medium">{product.title}</h3>
                    <p className="text-sm text-gray-500">{product.description}</p>
                </div>
                <div className="mt-auto flex items-center justify-between">
                    <span className="font-semibold">₹{product.price}</span>
                    <button onClick={() => {
                        handleAddToCart(product)
                    }} className="add-to-cart inline-flex items-center gap-2 rounded-xl border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50">
                        Add to cart
                    </button>
                </div>
            </div>
        </article>
    )
}

export default ProductCard
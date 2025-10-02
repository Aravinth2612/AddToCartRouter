import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
    return (
        <header className="border-b bg-white">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold tracking-tight">FakeStore</Link>
                <div className="flex items-center gap-4">
                    <Link
                        to="/"
                        className="hover:text-purple-600 hover:scale-[1.05] transition-transform duration-300"
                    >   
                        Home
                    </Link>
                    <Link
                        to="/cart"
                        className="bg-indigo-300 px-3 py-1 rounded-full text-md text-gray-800 transition-transform duration-300 hover:bg-indigo-400"
                    >
                        Cart
                    </Link>
                    {cartCount > 0 && (
                        <span className="bg-red-500 text-white text-sm px-2 py-0.5 rounded-full">
                            {cartCount}
                        </span>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Navbar;

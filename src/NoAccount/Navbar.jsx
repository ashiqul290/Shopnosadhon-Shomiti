export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-6 bg-white">
      <h1 className="text-2xl font-bold text-teal-600">Zaap</h1>

      <ul className="hidden md:flex gap-8 text-gray-600 font-medium">
        <li>Home</li>
        <li>Pages</li>
        <li>Plans</li>
        <li>Blog</li>
        <li>Contact</li>
      </ul>

      <button className="bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600">
        Sign Up
      </button>
    </nav>
  );
}
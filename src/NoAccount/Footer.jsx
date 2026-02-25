export default function Footer() {
  return (
    <footer className="bg-[#0e2b2b] text-white px-10 py-12">
      <div className="grid md:grid-cols-3 gap-10">
        
        <div>
          <h1 className="text-2xl font-bold text-teal-400">Zaap</h1>
          <p className="mt-4 text-gray-300">
            We provide financial planning and investment solutions.
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li>About</li>
            <li>Services</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">Help & Support</h4>
          <ul className="space-y-2 text-gray-300">
            <li>FAQ</li>
            <li>Support</li>
            <li>Terms</li>
          </ul>
        </div>

      </div>

      <div className="text-center mt-10 text-gray-400 text-sm">
        © 2026 Zaap. All Rights Reserved.
      </div>
    </footer>
  );
}
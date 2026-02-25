export default function Hero() {
  return (
    <section className="px-10 py-20 bg-[#dfe9e7]">
      <div className="grid md:grid-cols-2 items-center gap-10">
        
        <div>
          <h2 className="text-5xl font-bold leading-tight text-gray-800">
            We Provide You Best <span className="underline">Financial</span> Plan For Future.
          </h2>

          <p className="mt-6 text-gray-600">
            Planning and management for your future investments.
          </p>

          <div className="flex gap-4 mt-6">
            <button className="bg-black text-white px-6 py-3 rounded-lg">
              App Store
            </button>
            <button className="bg-black text-white px-6 py-3 rounded-lg">
              Google Play
            </button>
          </div>
        </div>

        <div className="flex justify-center">
          <img
            src="https://i.imgur.com/7Q9Z1Zm.png"
            alt="hero"
            className="w-96"
          />
        </div>

      </div>
    </section>
  );
}
export default function Features() {
  return (
    <section className="px-10 py-20 bg-[#f4f7f6]">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <img
            src="https://i.imgur.com/Yk6kKXf.png"
            alt="feature"
            className="rounded-xl"
          />
        </div>

        <div>
          <h3 className="text-3xl font-bold mb-4">
            Create Strong Vision To Analyze Wealth
          </h3>

          <p className="text-gray-600 mb-6">
            We provide advanced analytics and strategy for your business.
          </p>

          <button className="bg-orange-500 text-white px-6 py-3 rounded-lg">
            Get Started
          </button>
        </div>

      </div>
    </section>
  );
}
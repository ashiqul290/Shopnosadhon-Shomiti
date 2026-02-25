export default function Testimonials() {
  return (
    <section className="px-10 py-20 bg-white">
      <h3 className="text-center text-3xl font-bold mb-12">
        What Are Our Clients About Us?
      </h3>

      <div className="grid md:grid-cols-2 gap-8">
        {[1, 2].map((item) => (
          <div
            key={item}
            className="bg-gray-50 p-6 rounded-xl shadow-sm"
          >
            <p className="text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>

            <div className="mt-4 font-semibold">Patrick Buyer</div>
          </div>
        ))}
      </div>
    </section>
  );
}
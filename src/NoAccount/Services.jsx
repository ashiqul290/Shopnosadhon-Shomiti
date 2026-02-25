export default function Services() {
  return (
    <section className="px-10 py-20 bg-white">
      <h3 className="text-center text-3xl font-bold mb-12">
        Here You Get Financial All In One Solutions
      </h3>

      <div className="grid md:grid-cols-4 gap-8">
        {[
          "Strategic & Financial Analysis",
          "Finance Strategy",
          "Investment Planning",
          "Market Analysis"
        ].map((item, index) => (
          <div
            key={index}
            className="bg-gray-50 p-6 rounded-xl shadow-sm hover:shadow-lg transition"
          >
            <div className="w-10 h-10 bg-teal-500 rounded-full mb-4"></div>
            <h4 className="font-semibold text-lg">{item}</h4>
            <p className="text-gray-500 text-sm mt-2">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
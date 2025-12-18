export default function Feedback() {
  const reviews = [
    {
      name: "Shiv Ambare",
      rating: 5,
      comment:
        "Absolutely loved the ambience and coffee. A perfect place to relax!",
    },
    {
      name: "Shreyas Honale",
      rating: 4,
      comment:
        "Beautiful aesthetic cafe with great flavors. Cappuccino is my favorite.",
    },
    {
      name: "Vaishnavi Angaj",
      rating: 5,
      comment:
        "Calm vibes, friendly staff, and premium coffee. Highly recommended!",
    },
  ];

  return (
    <section
      className="min-h-screen bg-cover bg-center relative"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085')",
      }}
    >
      <div className="absolute inset-0 bg-black/75"></div>

      <div className="relative max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-center mb-12">
          Customer Feedback
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md p-6 rounded-2xl hover:bg-[#00ffd5]/20 transition duration-300"
            >
              <h3 className="text-lg font-semibold text-pink-400">
                {review.name}
              </h3>

              {/* Rating */}
              <div className="flex mt-2 mb-3">
                {[...Array(review.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-sm text-gray-300">
                “{review.comment}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

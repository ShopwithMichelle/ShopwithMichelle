export default function ShopWithMichelleWebsite() {
  const products = [
    {
      title: 'Luxury Home Decor',
      image:
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop',
      description: 'Elegant finds for a warm and stylish home.',
    },
    {
      title: 'Fashion & Accessories',
      image:
        'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop',
      description: 'Classic glam style with everyday comfort.',
    },
    {
      title: 'Entertaining Essentials',
      image:
        'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop',
      description: 'Hosting favorites and beautiful table inspiration.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f5f1] text-gray-800 font-sans">
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="h-[90vh] bg-cover bg-center flex items-center justify-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1600&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>

          <div className="relative z-10 text-center text-white px-6 max-w-4xl">
            <p className="uppercase tracking-[0.4em] text-sm mb-4">
              Pinterest • Amazon Finds • Lifestyle
            </p>

            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              Shop with Michelle
            </h1>

            <p className="text-xl md:text-2xl leading-relaxed max-w-2xl mx-auto mb-10">
              Curated favorites for home, style, entertaining, and everyday
              luxury.
            </p>

            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <a
                href="#favorites"
                className="bg-white text-black px-8 py-4 rounded-2xl font-semibold shadow-xl hover:scale-105 transition"
              >
                Browse Favorites
              </a>

              <a
                href="https://www.pinterest.com"
                className="border border-white px-8 py-4 rounded-2xl font-semibold hover:bg-white hover:text-black transition"
              >
                Follow on Pinterest
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8">Welcome</h2>

          <p className="text-lg leading-relaxed text-gray-700 max-w-3xl mx-auto">
            Shop with Michelle is your destination for curated Amazon finds,
            Pinterest-worthy inspiration, stylish home décor, beauty favorites,
            entertaining ideas, and classic everyday glam. Think timeless Ralph
            Lauren style with a touch of modern edge.
          </p>
        </div>
      </section>

      {/* Featured Categories */}
      <section id="favorites" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Michelle’s Favorite Finds</h2>
            <p className="text-gray-600 text-lg">
              Curated inspiration you’ll actually want to save and shop.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {products.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-2xl font-semibold mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <button className="bg-black text-white px-6 py-3 rounded-xl hover:opacity-90 transition">
                    Shop Collection
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pinterest Style Inspiration Section */}
      <section className="py-20 px-6 bg-[#efe8df]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=1200&auto=format&fit=crop"
              alt="Elegant Lifestyle"
              className="rounded-3xl shadow-2xl"
            />
          </div>

          <div>
            <p className="uppercase tracking-[0.3em] text-sm text-gray-500 mb-4">
              Curated Lifestyle
            </p>

            <h2 className="text-5xl font-bold mb-6 leading-tight">
              Beautiful Inspiration for Everyday Living
            </h2>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              From cozy luxury spaces and entertaining ideas to fashion, beauty,
              golf lifestyle, and travel-inspired favorites — discover elevated
              finds designed to make life feel beautiful and effortless.
            </p>

            <button className="bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition">
              Explore More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-14 px-6 text-center">
        <h3 className="text-3xl font-bold mb-4">Shop with Michelle</h3>

        <p className="text-gray-300 max-w-2xl mx-auto mb-8 leading-relaxed">
          Your source for stylish Amazon finds, Pinterest inspiration, and
          curated lifestyle favorites.
        </p>

        <div className="flex justify-center gap-6 text-lg">
          <a href="https://www.amazon.com" className="hover:text-gray-300">
            Amazon Storefront
          </a>

          <a href="https://www.pinterest.com" className="hover:text-gray-300">
            Pinterest
          </a>

          <a href="mailto:hello@shopwithmichelle.com" className="hover:text-gray-300">
            Contact
          </a>
        </div>

        <p className="text-gray-500 text-sm mt-10">
          © 2026 Shop with Michelle • Curated with style and heart.
        </p>
      </footer>
    </div>
  );
}

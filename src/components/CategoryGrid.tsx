export default function CategoryGrid() {
  const categories = [
    { name: 'Romance', img: 'https://images.unsplash.com/photo-1518373714866-3f1478210930?q=80&w=500' },
    { name: 'Suspense', img: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=500' },
    { name: 'Evangélico', img: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?q=80&w=500' },
    { name: 'Autoajuda', img: 'https://images.unsplash.com/photo-1491843384428-2962f2e5da92?q=80&w=500' },
  ];

  return (
    <section className="max-w-7xl mx-auto p-8">
      <h2 className="text-2xl font-bold mb-6">Explore por Categoria</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <div 
            key={cat.name}
            className="relative h-48 rounded-2xl overflow-hidden group cursor-pointer"
          >
            <img src={cat.img} className="w-full h-full object-cover transition group-hover:scale-110" />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="text-white font-bold text-xl">{cat.name}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default function FeaturesSection() {
  const features = [
    { title: "Interface Simple et Intuitive", desc: "Ajoutez, modifiez et organisez vos produits facilement." },
    { title: "Multi-device", desc: "Visualisez vos niveaux de stock en temps réel." },
    { title: "Historique des transactions", desc: "Générez des factures automatiquement." },
  ];

  return (
    <section id="features" className="py-16 bg-white">
      <div className="container mx-auto text-center px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Fonctionnalités clé</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <div key={i} className="p-6 bg-gray-50 rounded-lg shadow hover:shadow-lg">
              <h3 className="text-xl font-semibold text-blue-600">{f.title}</h3>
              <p className="mt-2 text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

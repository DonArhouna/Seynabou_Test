import PricingCard from "./PricingCard";

export default function PricingSection() {
  const plans = [
    {
      name: "Standard",
      price: "10.000 / mois",
      description: "Pour débuter simplement",
      features: [
        { text: "Accès aux fonctionnalités essentielles", included: true },
        { text: "Gestion des transactions et clients", included: true },
        { text: "Support par e-mail", included: true },
        { text: "Messages automatiques", included: false },
        { text: "Historique avancé", included: false },
        { text: "Accès multi-utilisateurs", included: false },
        { text: "Tableau de bord analytique", included: false }
      ],
      isPopular: false
    },
    {
      name: "Pro",
      price: "20.000 / mois",
      description: "Pour les pros qui veulent aller plus loin",
      features: [
        { text: "Toutes les fonctions du Standard", included: true },
        { text: "Messages automatiques aux clients", included: true },
        { text: "Historique avancé des transactions", included: true },
        { text: "Accès multi-utilisateurs", included: false },
        { text: "Tableau de bord analytique", included: false }
      ],
      isPopular: true
    },
    {
      name: "Premium",
      price: "40.000 / mois",
      description: "Pour maximiser vos performances",
      features: [
        { text: "Toutes les fonctions du Pro", included: true },
        { text: "Accès multi-utilisateurs", included: true },
        { text: "Tableau de bord analytique", included: true },
        { text: "Support prioritaire 24/7", included: true },
        { text: "Formation personnalisée", included: true }
      ],
      isPopular: false
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Nos formules d'abonnement</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Trouvez formules BennLink à vos besoins,avec des outils performants et un tarif transparent.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <PricingCard key={index} {...plan} />
          ))}
        </div>
      </div>
    </section>

  );
}

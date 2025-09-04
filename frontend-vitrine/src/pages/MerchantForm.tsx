import React, { useEffect, useState } from "react";
import InputField from "../components/ui/input/InputField";
import Button from "../components/ui/button/Button";
import Navbar from "../components/Navbare/Navbar";
import DocumentIcon from "../assets/icons/f7_doc-person-fill.svg";
import SelectField from "../components/ui/select/SelectField";
import TextAreaField from "../components/ui/textArea/TextAreaField";
import InfoSection from "../components/sections/InfoSection";
import WhatsAppHelp from "../components/sections/WhatsAppHelp";
import type { Secteur } from "../models/secteur";
import { getSecteurs } from "../services/secteurService";
import { getTypeAbonnements } from "../services/typeAbonnementService";
import type { TypeAbonnement } from "../models/typeAbonnement";

const MerchantForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [secteurs, setSecteurs] = useState<Secteur[]>([]);
  const [typeAbonne, setTypeAbonn] = useState<TypeAbonnement[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    // Étape 1
    fullName: "",
    phone: "",
    email: "",
    address: "",
    // Étape 2
    shopName: "",
    shopLocation: "",
    sector: "",
    description: "",
    salesChannels: [] as string[],
    subscriptionType: "",
    termsAccepted: false,
  });

useEffect(() => {
  const fetchSecteurs = async () => {
    try {
      const secteursData = await getSecteurs();
      console.log("Options pour le Select :", secteursData); 
      setSecteurs(secteursData);
    } catch (err) {
      console.error("Erreur récupération secteurs :", err);
      setSecteurs([]);
    } finally {
      setLoading(false);
    }
  };
  fetchSecteurs();
}, []);

useEffect(() => {
  const fetchTypeAbonnements = async () => {
    try {
      const typeAbonnData = await getTypeAbonnements();
      console.log("Options pour le Select :", typeAbonnData); 
      setTypeAbonn(typeAbonnData);
    } catch (err) {
      console.error("Erreur récupération secteurs :", err);
      setTypeAbonn([]);
    } finally {
      setLoading(false);
    }
  };
  fetchTypeAbonnements();
}, []);



  // 🔹 Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  // 🔹 Gestion des canaux de vente (checkbox multiples)
  const handleSalesChannel = (channel: string) => {
    setFormData((prev) => {
      const channels = prev.salesChannels.includes(channel)
        ? prev.salesChannels.filter((c) => c !== channel)
        : [...prev.salesChannels, channel];
      return { ...prev, salesChannels: channels };
    });
  };

  // 🔹 Submit final
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Formulaire complet envoyé :", formData);

    fetch("", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => console.log("Réponse backend:", data))
      .catch((err) => console.error(err));
  };

  return (
    <>
      <Navbar />

      <section className="relative isolate overflow-hidden bg-[#389EBF] px-6 py-24 sm:py-40 lg:px-8">
        <div className="absolute inset-y-0 -z-10 mr-16 w-[200%] bg-[#389EBF] shadow-xl  sm:mr-28 lg:mr-0 xl:mr-16 xl:origin-center"></div>
        <div className="mx-auto max-w-2xl lg:max-w-4xl">
          <figure className="mt-10">
            <blockquote
              className="absolute w-[732px] h-[78px] top-[166px] left-[354px]
             flex items-center justify-center p-[10px] gap-[10px]
             text-center text-xl font-semibold text-white sm:text-2xl
             rounded-md shadow-md opacity-100 rotate-0"
            >
              <p>Formulaire de Demande Commerçant</p>
            </blockquote>
          </figure>
        </div>
      </section>
      <section>
        <div className="max-w-4xl mx-auto mt-10">
          <WhatsAppHelp
            phoneNumber="221773967459"
            message="Bonjour, j'ai besoin d'aide pour remplir le formulaire de demande commerçant."
          />
        </div>
      </section>

      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="w-[1044px] bg-white shadow-md rounded-[10px] p-8">
          {/* === Étape 1 : Infos personnelles === */}
          {step === 1 && (
            <>
              <h2 className="flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-2 rounded">
                <img
                  src={DocumentIcon}
                  alt="document"
                  className="w-6 h-6 mr-2"
                />
                Informations personnelles
              </h2>

              <form className="grid grid-cols-2 gap-6 mt-6">
                <InputField
                  label="Nom et prénom du responsable"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Entrer votre nom et prénom"
                  required
                />
                <InputField
                  label="Numéro de téléphone (WhatsApp)"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Entrer votre numéro de téléphone"
                  required
                />
                <InputField
                  label="Adresse e-mail"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Entrer votre adresse e-mail"
                />
                <InputField
                  label="Adresse de résidence"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Entrer votre adresse de résidence"
                />
              </form>

              <div className="flex justify-end mt-8">
                <Button
                  label="Suivant"
                  onClick={() => setStep(2)}
                  variant="primary"
                  icon="right"
                />
              </div>
            </>
          )}

          {/* === Étape 2 : Infos activité === */}
          {step === 2 && (
            <>
              <h2 className="flex items-center text-lg font-semibold text-gray-700 bg-gray-100 p-2 rounded">
                <img
                  src={DocumentIcon}
                  alt="document"
                  className="w-6 h-6 mr-2"
                />
                Informations sur l’activité
              </h2>

              <form
                className="grid grid-cols-2 gap-6 mt-6"
                onSubmit={handleSubmit}
              >
                <InputField
                  label="Nom de la boutique"
                  name="shopName"
                  value={formData.shopName}
                  onChange={handleChange}
                  placeholder="Entrer le nom de la boutique"
                  required
                />
                <InputField
                  label="Localisation de la boutique"
                  name="shopLocation"
                  value={formData.shopLocation}
                  onChange={handleChange}
                  placeholder="Entrer la localisation"
                />
                <SelectField
                  label="Secteur d’activité"
                  name="sector"
                  value={formData.sector}
                  onChange={handleChange}
                  required
                  options={
                    loading
                      ? [{ value: "", label: "Chargement..." }]
                      : secteurs.map((s) => ({
                          value: String(s.id ?? ""),
                          label: s.nom ?? "Sans nom",
                        }))
                  }
                />

                <div className="col-span-2">
                  <TextAreaField
                    label="Description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Entrez une petite description de votre secteur d'activité"
                    rows={5}
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Canaux de vente actuels
                  </label>
                  <div className="grid grid-cols-3 gap-4 mt-2">
                    {[
                      "Whatsapp",
                      "Instagram",
                      "Facebook",
                      "Boutique physique",
                      "Marketplace",
                      "Autres",
                    ].map((channel) => (
                      <label
                        key={channel}
                        className="flex items-center gap-2 p-3 bg-gray-100 rounded-md cursor-pointer hover:bg-[#389EBF] hover:text-white transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={formData.salesChannels.includes(channel)}
                          onChange={() => handleSalesChannel(channel)}
                          className="text-[#389EBF] w-4 h-4"
                        />
                        <span className="text-gray-700">{channel}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <SelectField
                    label="Type d’abonnement"
                    name="subscriptionType"
                    value={formData.subscriptionType}
                    onChange={handleChange}
                    required
                      options={
                    loading
                      ? [{ value: "", label: "Chargement..." }]
                      : typeAbonne.map((s) => ({
                          value: String(s.id ?? ""),
                          label: s.nom ?? "Sans nom",
                        }))
                  }
                  />
                </div>

                <div className="col-span-2 flex items-center gap-2 mt-4">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleChange}
                    required
                  />
                  <span>
                    J’accepte les conditions générales d’utilisation Pap’sMarket
                  </span>
                </div>

                <div className="flex justify-end mt-8 col-span-2 gap-4">
                  <Button
                    label="Précédent"
                    onClick={() => setStep(1)}
                    type="button"
                    variant="secondary"
                    icon="left"
                  />
                  <Button
                    label="Envoyer ma demande"
                    type="submit"
                    variant="primary"
                    icon="right"
                  />
                </div>
              </form>
              <InfoSection />
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default MerchantForm;

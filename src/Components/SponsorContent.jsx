import SponsorForm from "./SponsorForm";

export default function SponsorContent() {
  return (
    <>
    <section className="animate-fade bg-white rounded-2xl shadow p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-purple-700">
        For Sponsors & Brands
      </h2>

      <p className="mt-4 text-gray-700">
        MemeBoost provides a scalable meme-based advertising solution where
        brands communicate with a single platform instead of individual creators.
      </p>

      <h3 className="mt-6 font-semibold text-gray-800">
        Why MemeBoost Is Scalable
      </h3>
      <ul className="mt-3 list-disc list-inside space-y-2 text-gray-700">
        <li>Centralized campaign control</li>
        <li>Higher engagement than traditional ad platforms</li>
        <li>Cost-effective performance-based pricing</li>
        <li>Safe, brand-controlled content flow</li>
      </ul>

      <h3 className="mt-6 font-semibold text-gray-800">
        Campaign Analytics (Dynamic)
      </h3>
      <ul className="mt-3 list-disc list-inside space-y-2 text-gray-700">
        <li>Live engagement tracking</li>
        <li>Brand reach & interaction analysis</li>
        <li>Campaign reports updated every run</li>
      </ul>

      <h3 className="mt-6 font-semibold text-gray-800">
        How the Platform Works
      </h3>
      <ul className="mt-3 list-disc list-inside space-y-2 text-gray-700">
        <li>Brand submits campaign requirements</li>
        <li>MemeBoost manages creators & rules</li>
        <li>Memes are evaluated & rewarded</li>
      </ul>

      <SponsorForm />
    </section>
    </>
  );
}

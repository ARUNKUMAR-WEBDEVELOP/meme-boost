import CreatorMemeTemplates from "./CreatorMemeTemplates";  
export default function CreatorContent() {
  return (
    <>
    <section className="animate-fade bg-white rounded-2xl shadow p-6 sm:p-8">
      <h2 className="text-2xl font-bold text-pink-700">
        For Meme Creators
      </h2>

      <p className="mt-4 text-gray-700">
        MemeBoost gives creators a fair, transparent way to monetize creativity
        without negotiating directly with brands.
      </p>

      <h3 className="mt-6 font-semibold text-gray-800">Why Creators Choose Us</h3>
      <ul className="mt-3 list-disc list-inside space-y-2 text-gray-700">
        <li>Weekly & daily meme competitions</li>
        <li>Clear rules and performance-based rewards</li>
        <li>No brand pressure or negotiations</li>
        <li>Grow reputation and earnings together</li>
      </ul>

      <h3 className="mt-6 font-semibold text-gray-800">How It Works</h3>
      <ul className="mt-3 list-disc list-inside space-y-2 text-gray-700">
        <li>Join announced competitions</li>
        <li>Create memes using given brand theme</li>
        <li>Engagement is tracked transparently</li>
        <li>Top performers get rewarded</li>
      </ul>
    </section>
    <CreatorMemeTemplates />
    </>
  );
}

export default function SponsorForm() {
  return (
    <div className="mt-8">
      <h3 className="font-semibold text-gray-800 mb-3">
        Contact Us for Sponsorship
      </h3>

      <form className="grid gap-4 text-gray-950">
        <input
          type="email"
          placeholder="Business Email (Gmail)"
          className="border rounded-lg px-4 py-2"
        />
        <textarea
          placeholder="Describe your campaign requirements"
          rows="4"
          className="border rounded-lg px-4 py-2"
        />
        <button className="bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition">
          Submit
        </button>
      </form>
    </div>
  );
}

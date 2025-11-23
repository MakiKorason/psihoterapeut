export const metadata = {
  title: "Blog – Psihologija Ruma",
  description: "Članci i saveti za mentalni balans, emocionalno zdravlje i psihološke tehnike.",
};

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Blog</h1>
      <p className="mb-6">Dobrodošli na blog Psihologija Ruma. Ovde možete pročitati najnovije članke i savete za mentalni balans.</p>

      <ul className="list-disc list-inside space-y-4">
        <li>
          <a href="#" className="text-blue-600 hover:underline">Kako se nositi sa stresom u svakodnevnom životu</a>
        </li>
        <li>
          <a href="#" className="text-blue-600 hover:underline">5 tehnika opuštanja za bolji san</a>
        </li>
        <li>
          <a href="#" className="text-blue-600 hover:underline">Online terapija – prednosti i iskustva</a>
        </li>
      </ul>
    </div>
  );
}

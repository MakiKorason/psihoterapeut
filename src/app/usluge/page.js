export const metadata = {
  title: "Usluge – Psihologija Ruma",
  description: "Individualna terapija, online konsultacije i psihološki saveti za mentalni balans.",
};

export default function UslugePage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Usluge</h1>
      <ul className="list-disc list-inside space-y-4 text-lg">
        <li>
          <strong>Individualna terapija:</strong> Rad sa klijentima u cilju emocionalnog i mentalnog balansiranja.
        </li>
        <li>
          <strong>Online konsultacije:</strong> Saveti i terapija putem video poziva.
        </li>
        <li>
          <strong>Psihološki saveti:</strong> Strategije i tehnike za smanjenje stresa i poboljšanje kvaliteta života.
        </li>
      </ul>
    </div>
  );
}

export const metadata = {
  title: "O meni – Psihologija Ruma",
  description: "Upoznajte psihologa Nikolu, stručnjaka za mentalni balans i terapiju. Individualne i online konsultacije.",
  openGraph: {
    title: "O meni – Psihologija Ruma",
    description: "Upoznajte psihologa Nikolu, stručnjaka za mentalni balans i terapiju. Individualne i online konsultacije.",
    url: "https://tvoj-sajt.rs/oMeni",
  },
  robots: "index, follow",
};

export default function Omeni() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-4">O meni</h1>
      <p className="mb-6 text-lg">
        Zdravo! Ja sam Nikola, psiholog sa više od 10 godina iskustva u radu sa klijentima.
        Specijalizovan sam za individualnu terapiju, online konsultacije i mentalni balans.
      </p>
      
      <h2 className="text-2xl font-semibold mb-3">Moja misija</h2>
      <p className="mb-6">
        Moja misija je da pomognem ljudima da pronađu unutrašnji mir, razumeju svoje emocije i 
        razviju zdrave navike za životni balans.
      </p>

      <h2 className="text-2xl font-semibold mb-3">Iskustvo i edukacija</h2>
      <ul className="list-disc list-inside mb-6">
        <li>Master psihologije, Univerzitet u Beogradu</li>
        <li>10+ godina iskustva u individualnoj terapiji</li>
        <li>Rad sa decom, adolescentima i odraslima</li>
        <li>Online terapija i konsultacije</li>
      </ul>

      <h2 className="text-2xl font-semibold mb-3">Kontakt</h2>
      <p>
        Email: <a href="mailto:nikola@psihologijaruma.rs" className="text-blue-600 hover:underline">nikola@psihologijaruma.rs</a><br />
        Telefon: <a href="tel:+381601234567" className="text-blue-600 hover:underline">+381 60 123 4567</a>
      </p>
    </div>
  );
}

export const metadata = {
  title: "Kontakt – Psihologija Ruma",
  description: "Kontaktirajte psihologa Nikolu za individualne ili online konsultacije. Email, telefon i društvene mreže.",
};

export default function KontaktPage() {
  return (
    <div>
      <h1 className="text-4xl font-bold mb-6">Kontakt</h1>
      <p className="mb-4">Za sve informacije i zakazivanje termina kontaktirajte me putem:</p>
      
      <ul className="list-disc list-inside mb-6 text-lg">
        <li>Email: <a href="mailto:nikola@psihologijaruma.rs" className="text-blue-600 hover:underline">nikola@psihologijaruma.rs</a></li>
        <li>Telefon: <a href="tel:+381601234567" className="text-blue-600 hover:underline">+381 60 123 4567</a></li>
        <li>Facebook: <a href="https://www.facebook.com" className="text-blue-600 hover:underline">facebook.com/psihologija</a></li>
        <li>Instagram: <a href="https://www.instagram.com" className="text-blue-600 hover:underline">instagram.com/psihologija</a></li>
      </ul>

      <p className="mb-6">Radno vreme: Ponedeljak – Petak: 8–20, Subota: 8–13</p>
    </div>
  );
}

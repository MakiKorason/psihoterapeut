import Image from "next/image";

export const metadata = {title:"psihologija Ruma - početna",
description:"stručni saveti i članci za mentalni balans. Individualna terapija, online konsultacije i blog.",
openGraph:{title:"psihologija Ruma - početna",
description:"stručni saveti i članci za mentalni balans. Individualna terapija, online konsultacije i blog.",
url:"https://psihologija.rs", 

},robots:"index, follow"
};

export default function Home() {
  return (
    <div>
      <h1 className="text-5xl text-center mt-6 text-gray-600 ">Dobrodošli na sajt psihologija Ruma</h1>
      <p  className="text-left text-3xl mt-5text-green-700">Stručni saveti, članci i informacije za vaš mentalni balans</p>
    </div>
  );
}

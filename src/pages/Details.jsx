import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function Details() {
  // 1. useParams: Brauzerin linkindəki o 3 hərfli kodu (AZE) götürür
  const { id } = useParams();
  
  const [country, setCountry] = useState(null);
  const [showMap, setShowMap] = useState(false); // Xəritə düyməsi üçün

  // 2. id hər dəfə dəyişəndə (qonşuya basanda) bu kod təzədən işləyir
  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/alpha/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setCountry(data[0]);
        setShowMap(false); // Yeni ölkə açılanda xəritə bağlı olsun
      });
  }, [id]); // [id] -> "Asılılıq" massivi. ID dəyişdisə, useEffect-i oyat!

  if (!country) return <h1 className="text-center mt-20">Məlumat gətirilir...</h1>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Link to="/" className="text-red-500 font-bold">← GERİ</Link>

      {/* 3. ƏSAS KONTEYNER (FLEXBOX) */}
      <div className="flex flex-col md:flex-row gap-10 mt-10">
        <div className="w-full md:w-1/2">
          <img src={country.flags.png} className="w-full shadow-lg rounded" />
        </div>

        <div className="w-full md:w-1/2 space-y-4">
          <h1 className="text-3xl font-bold">{country.name.official}</h1>
          <p><strong>Region:</strong> {country.region}</p>
          
          {/* XƏRİTƏ İKONU */}
          <button 
            onClick={() => setShowMap(!showMap)} 
            className="p-3 bg-red-100 rounded-full cursor-pointer hover:bg-red-200"
          >
            📍 Xəritəni {showMap ? "Bağla" : "Aç"}
          </button>

          {/* SƏRHƏD QONŞULARI (BORDERS) */}
          <div className="mt-4">
            <h3 className="font-bold">Qonşular:</h3>
            <div className="flex flex-wrap gap-2 mt-2">
              {country.borders?.map(b => (
                <Link key={b} to={`/country/${b}`} className="bg-gray-200 px-3 py-1 rounded hover:bg-red-500 hover:text-white">
                  {b}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 4. GOOGLE MAPS (IFRAME) */}
      {showMap && (
        <div className="mt-10 h-80 w-full border-4 border-red-500 rounded-xl overflow-hidden shadow-2xl">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            // latlng[0] = Enlik, latlng[1] = Uzunluq
            src={`https://maps.google.com/maps?q=${country.latlng[0]},${country.latlng[1]}&z=5&output=embed`}
          ></iframe>
        </div>
      )}
    </div>
  );
}
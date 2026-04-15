import { useEffect, useState } from "react"; // React-in xüsusi funksiyalarını çağırırıq
import { Link } from "react-router-dom"; // Səhifə keçidləri üçün Link komponenti

export default function Home() {
  // useState: Məlumatları yaddaşda saxlamaq üçün "qutular" yaradırıq
  const [countries, setCountries] = useState([]); // API-dan gələn ana siyahı burda qalacaq
  const [filtered, setFiltered] = useState([]);   // Ekranda göstərilən (və filter edilən) siyahı
  const [loading, setLoading] = useState(true);   // Məlumat yüklənən müddətdə ekranın boş qalmaması üçün

  // useEffect: Səhifə açılan kimi bir dəfə işə düşən funksiya
  useEffect(() => {
    // fetch: İnternetdən (API-dan) məlumatı gətirir
    fetch("https://restcountries.com/v3.1/all?fields=name,capital,flags,region,cca3,population")
      .then((res) => res.json()) // Gələn cavabı (response) JSON formatına çeviririk (oxunaqlı olsun deyə)
      .then((data) => {
        setCountries(data); // Ana datanı qutuya qoyuruq
        setFiltered(data);  // Ekranda göstəriləcək siyahını da ilkin olaraq doldururuq
        setLoading(false);  // Yüklənmə bitdi deyə loading-i söndürürük
      });
  }, []); // Boş mötərizə [] o deməkdir ki, bu kod yalnız 1 dəfə (səhifə açılanda) işləsin

  // Regiona görə filtrasiya funksiyası
  const filterByRegion = (region) => {
    if (region === "All") {
      setFiltered(countries); // Əgər "All" seçilibsə, hamısını göstər
    } else {
      // filter: Siyahıdan yalnız bizim istədiyimiz regionu seçib çıxarır
      const result = countries.filter((c) => c.region === region);
      setFiltered(result); // Yalnız seçilmiş regionu ekrana veririk
    }
  };

  // loading true-dursa, aşağıdakı HTML-i oxuma, bunu göstər
  if (loading) return <div className="text-center mt-20 text-2xl font-bold">Yüklənir...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-4xl font-black text-center text-red-600 mb-8 uppercase">Countries App</h1>

      {/* Filter Düymələri */}
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {["All", "Africa", "Americas", "Asia", "Europe", "Oceania"].map((reg) => (
          // map: Massivdəki (array) hər bir söz üçün bir düymə yaradır
          <button
            key={reg}
            onClick={() => filterByRegion(reg)} // Basanda funksiyanı çağırırıq
            className="px-6 py-2 bg-white border-2 border-red-500 text-red-600 font-bold rounded-full hover:bg-red-500 hover:text-white transition-all shadow-md active:scale-95"
          >
            {reg === "All" ? "All countries" : reg}
          </button>
        ))}
      </div>

      {/* Ölkə Kartları - Flexbox ilə */}
      <div className="flex flex-wrap justify-center gap-6">
        {filtered.map((country) => (
          // map: Hər bir ölkə obyekti üçün bir Link (kart) yaradır
          <Link
            to={`/country/${country.cca3}`} // URL-i ölkənin koduna görə təyin edirik
            key={country.cca3}
            className="w-64 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 group"
          >
            <div className="relative overflow-hidden">
               <img
                src={country.flags.png}
                alt={country.name.common}
                className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div className="p-5 text-center">
              <h2 className="font-bold text-lg text-gray-800">{country.name.common}</h2>
              {/* toLocaleString(): Rəqəmləri vergüllə ayırmaq üçün (məs: 10,000,000) */}
              <p className="text-gray-500 text-sm mt-1 font-medium">
                👥 {country.population.toLocaleString()}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
export default function ONasPage() {
  return (
    <div className="py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-dark mb-8">O nás</h1>
        
        <div className="prose prose-lg max-w-none">
          <p className="text-lg text-dark-light mb-6">
            Waste Management je špecializovaná spoločnosť zameraná na komplexné služby 
            v oblasti nakladania s odpadmi a prenájmu kontajnerov.
          </p>
          
          <h2 className="text-2xl font-bold text-dark mt-8 mb-4">Naša misia</h2>
          <p className="text-dark-light mb-6">
            Poskytovať profesionálne, ekologické a efektívne riešenia pre nakladanie 
            s odpadmi pre domácnosti, firmy a stavebné spoločnosti.
          </p>
          
          <h2 className="text-2xl font-bold text-dark mt-8 mb-4">Prečo si vybrať nás?</h2>
          <ul className="list-disc pl-6 space-y-3 text-dark-light">
            <li>Rýchle pristavenie kontajnerov - do 24 hodín</li>
            <li>Široká škála veľkostí kontajnerov (3-15 m³)</li>
            <li>Certifikované nakladanie s odpadmi</li>
            <li>Konkurenčné ceny</li>
            <li>Profesionálny prístup</li>
            <li>Modernávozová technika</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

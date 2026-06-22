"use client";

type FreeLocationMapProps = {
  latitude: number;
  longitude: number;
};

export default function FreeLocationMap({ latitude, longitude }: FreeLocationMapProps) {
  const mapSrc = `https://maps.google.com/maps?q=Nishtha+Farm,Kosam,Olpad,Surat&z=17&output=embed&iwloc=near&t=k`;

  return (
    <div className="relative h-full w-full overflow-hidden bg-black/5">
      <iframe
        src={mapSrc}
        title="Nishtha Farm Location"
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />


    </div>
  );
}
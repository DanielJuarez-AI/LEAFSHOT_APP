import { ArrowLeft, Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { PLANTS_DATA, type PlantData } from "../data/plantsData";

interface GalleryPickerScreenProps {
  onBack: () => void;
  onSelectImage: (plant: PlantData) => void;
}

const GALLERY_IMAGES: { plantKey: keyof typeof PLANTS_DATA; image: string }[] = [
  { plantKey: "Monstera", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Suculenta", image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Helecho", image: "https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Pothos", image: "https://images.unsplash.com/photo-1747156198758-e12dfd4fe7ee?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Cactus", image: "https://images.unsplash.com/photo-1759255258461-5b317e0e6f8c?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Lavanda", image: "https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Pilea", image: "https://images.unsplash.com/photo-1589999251554-21789097351f?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Zamioculcas", image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=300&h=300&fit=crop&auto=format" },
  { plantKey: "Begonia", image: "https://images.unsplash.com/photo-1663647733214-3286521f6660?w=300&h=300&fit=crop&auto=format" },
];

export function GalleryPickerScreen({ onBack, onSelectImage }: GalleryPickerScreenProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const handleSelect = () => {
    if (selectedImage !== null) {
      const selectedItem = GALLERY_IMAGES[selectedImage];
      onSelectImage(PLANTS_DATA[selectedItem.plantKey]);
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <button type="button" onClick={onBack} className="text-white">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1>Seleccionar Imagen</h1>
          </div>
          {selectedImage !== null && (
            <button
              type="button"
              onClick={handleSelect}
              className="bg-white text-primary px-4 py-2 rounded-lg text-sm"
            >
              Continuar
            </button>
          )}
        </div>
      </div>

      <div className="p-6">
        <p className="text-sm text-muted-foreground mb-4">
          Selecciona una foto de tu galería para identificar la planta
        </p>

        <div className="grid grid-cols-3 gap-3">
          {GALLERY_IMAGES.map((item, index) => (
            <button
              type="button"
              key={item.plantKey}
              onClick={() => setSelectedImage(index)}
              className="relative aspect-square rounded-xl overflow-hidden"
            >
              <ImageWithFallback
                src={item.image}
                alt={PLANTS_DATA[item.plantKey].name}
                className="w-full h-full object-cover"
              />
              {selectedImage === index && (
                <div className="absolute inset-0 bg-primary/40 flex items-center justify-center">
                  <div className="bg-white rounded-full p-1">
                    <Check className="w-6 h-6 text-primary" />
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { ArrowLeft, Droplet, Sun, ThermometerSun, Heart, Share2 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";
import { PlantData, PLANTS_DATA } from "../data/plantsData";

const DEFAULT_PLANT = PLANTS_DATA["Monstera"];

interface PlantDetailScreenProps {
  onBack: () => void;
  plant?: PlantData;
}

export function PlantDetailScreen({ onBack, plant = DEFAULT_PLANT }: PlantDetailScreenProps) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="relative">
        <div className="h-80 bg-muted overflow-hidden">
          <ImageWithFallback
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
        </div>

        <button
          onClick={onBack}
          className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
        >
          <ArrowLeft className="w-6 h-6 text-foreground" />
        </button>

        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-6 right-16 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
        >
          <Heart className={`w-6 h-6 ${isFavorite ? "fill-destructive text-destructive" : "text-foreground"}`} />
        </button>

        <button className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg">
          <Share2 className="w-6 h-6 text-foreground" />
        </button>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-start justify-between mb-2">
            <div>
              <h1 className="text-foreground mb-1">{plant.name}</h1>
              <p className="text-muted-foreground italic">{plant.scientificName}</p>
            </div>
            <span className="px-4 py-2 bg-secondary/20 text-primary rounded-full text-sm">
              {plant.category}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mt-4">{plant.description}</p>
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border">
          <h3 className="mb-4 text-primary">Cuidados básicos</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Droplet className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm mb-1">Riego</h4>
                <p className="text-sm text-muted-foreground">{plant.water}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <Sun className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm mb-1">Luz</h4>
                <p className="text-sm text-muted-foreground">{plant.light}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-primary/10 p-3 rounded-xl">
                <ThermometerSun className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <h4 className="text-sm mb-1">Temperatura</h4>
                <p className="text-sm text-muted-foreground">{plant.temperature}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-5 border border-border">
          <h3 className="mb-3 text-primary">Características</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Altura máxima</p>
              <p className="text-sm">{plant.height}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Crecimiento</p>
              <p className="text-sm">{plant.growth}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Toxicidad</p>
              <p className="text-sm">{plant.toxicity}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Dificultad</p>
              <p className="text-sm">{plant.difficulty}</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-5 border border-primary/20">
          <h3 className="mb-2 text-primary">Consejo de experto</h3>
          <p className="text-sm text-muted-foreground">{plant.tip}</p>
        </div>
      </div>
    </div>
  );
}

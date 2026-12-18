import { ArrowLeft, Droplet, Sun, ThermometerSun, Heart, Share2, Check } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useEffect, useRef, useState } from "react";
import { PlantData, PLANTS_DATA } from "../data/plantsData";

const DEFAULT_PLANT = PLANTS_DATA["Monstera"];

interface PlantDetailScreenProps {
  onBack: () => void;
  plant?: PlantData;
  isFavorite?: boolean;
  onToggleFavorite?: (plantName: string) => void;
}

export function PlantDetailScreen({
  onBack,
  plant = DEFAULT_PLANT,
  isFavorite = false,
  onToggleFavorite,
}: PlantDetailScreenProps) {
  const [localFavorite, setLocalFavorite] = useState(isFavorite);
  const [copied, setCopied] = useState(false);
  const shareTimerRef = useRef<number | null>(null);

  const effectiveFavorite = onToggleFavorite ? isFavorite : localFavorite;

  useEffect(() => {
    return () => {
      if (shareTimerRef.current !== null) {
        window.clearTimeout(shareTimerRef.current);
      }
    };
  }, []);

  const handleFavoriteClick = () => {
    if (onToggleFavorite) {
      onToggleFavorite(plant.name);
    } else {
      setLocalFavorite((prev) => !prev);
    }
  };

  const handleShareClick = async () => {
    const shareText = `${plant.name} (${plant.scientificName}) — ${plant.description}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: plant.name, text: shareText });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareText);
      }
    } catch {
      // Ignorar cancelación del diálogo de compartir o falta de permisos
    }
    setCopied(true);
    if (shareTimerRef.current !== null) {
      window.clearTimeout(shareTimerRef.current);
    }
    shareTimerRef.current = window.setTimeout(() => {
      shareTimerRef.current = null;
      setCopied(false);
    }, 1500);
  };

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
          type="button"
          onClick={onBack}
          className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
        >
          <ArrowLeft className="w-6 h-6 text-[#1a3a2e]" />
        </button>

        <button
          type="button"
          onClick={handleFavoriteClick}
          className="absolute top-6 right-16 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
        >
          <Heart className={`w-6 h-6 ${effectiveFavorite ? "fill-destructive text-destructive" : "text-[#1a3a2e]"}`} />
        </button>

        <button
          type="button"
          onClick={handleShareClick}
          aria-label="Compartir planta"
          className="absolute top-6 right-6 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg"
        >
          {copied ? (
            <Check className="w-6 h-6 text-[#2d6a4f]" />
          ) : (
            <Share2 className="w-6 h-6 text-[#1a3a2e]" />
          )}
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

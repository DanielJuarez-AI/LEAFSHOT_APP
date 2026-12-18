import { ArrowLeft, Leaf, Camera, BookMarked } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface OtherUser {
  name: string;
  handle: string;
  avatar: string;
  plants: number;
  photos: number;
  saved: number;
  gallery: { id: number; image: string; name: string }[];
}

interface OtherUserProfileScreenProps {
  user: OtherUser;
  onBack: () => void;
  // Añadimos la función para que al tocar una planta nos lleve a sus detalles
  onPlantClick?: (plantName: string) => void;
}

export function OtherUserProfileScreen({ user, onBack, onPlantClick }: OtherUserProfileScreenProps) {
  return (
    <div className="w-full h-full overflow-y-auto pb-4">
      <div className="bg-gradient-to-b from-primary to-accent text-white p-6 pb-12 rounded-b-3xl">
        <button onClick={onBack} className="text-white/90 hover:text-white mb-4 flex items-center gap-2">
          <ArrowLeft className="w-5 h-5" />
          <span className="text-sm">Volver</span>
        </button>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 overflow-hidden">
            <ImageWithFallback
              src={user.avatar}
              alt={user.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-white text-2xl mb-1">{user.name}</h2>
            <p className="text-white/80">{user.handle}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Leaf className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{user.plants}</p>
            <p className="text-xs text-white/80">Plantas</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Camera className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{user.photos}</p>
            <p className="text-xs text-white/80">Fotos</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <BookMarked className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{user.saved}</p>
            <p className="text-xs text-white/80">Guardadas</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-foreground mb-4">Fotos de {user.name.split(" ")[0]}</h3>
        <div className="grid grid-cols-3 gap-3">
          {user.gallery.map((item) => (
            <button
              key={item.id}
              onClick={() => onPlantClick?.(item.name)}
              className="aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow relative group block focus:outline-none"
            >
              <ImageWithFallback
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
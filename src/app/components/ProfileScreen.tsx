import { Settings, Leaf, Camera, BookMarked, Grid3X3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { AppUserProfile, UserPlantItem } from "../types";

interface ProfileScreenProps {
  userProfile: AppUserProfile;
  userPlants: UserPlantItem[];
  savedCount: number;
  onOpenSettings?: () => void;
  onViewPosts?: () => void;
  onPlantClick?: (plantName: string) => void;
}

export function ProfileScreen({
  userProfile,
  userPlants,
  savedCount,
  onOpenSettings,
  onViewPosts,
  onPlantClick,
}: ProfileScreenProps) {
  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-gradient-to-b from-primary to-accent text-white p-6 pb-12 rounded-b-3xl">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="mb-1">Perfil</h1>
          </div>
          <button type="button" onClick={onOpenSettings} className="text-white/90 hover:text-white">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 flex items-center justify-center overflow-hidden">
            <ImageWithFallback
              src={userProfile.avatar}
              alt="Usuario"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-white text-2xl mb-1">{userProfile.name}</h2>
            <p className="text-white/80">{userProfile.handle}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Leaf className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{userPlants.length}</p>
            <p className="text-xs text-white/80">Plantas</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Camera className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{userProfile.photosCount}</p>
            <p className="text-xs text-white/80">Fotos</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <BookMarked className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{savedCount}</p>
            <p className="text-xs text-white/80">Guardadas</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-foreground">Mis Plantas</h3>
          <button
            type="button"
            onClick={onViewPosts}
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <Grid3X3 className="w-4 h-4" />
            Ver publicaciones
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {userPlants.map((plant) => (
            <button
              type="button"
              key={plant.id}
              onClick={() => onPlantClick?.(plant.name)}
              className="aspect-square rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-shadow"
            >
              <ImageWithFallback
                src={plant.image}
                alt={plant.name}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
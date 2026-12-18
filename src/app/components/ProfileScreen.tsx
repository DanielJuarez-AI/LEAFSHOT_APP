import { Settings, Leaf, Camera, BookMarked, Grid3X3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProfileScreenProps {
  onOpenSettings?: () => void;
  onViewPosts?: () => void;
  onPlantClick?: (plantName: string) => void;
}

const USER_PLANTS = [
  { id: 1, name: "Monstera Deliciosa", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=300&fit=crop&auto=format" },
  { id: 2, name: "Suculenta Echeveria", image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=300&h=300&fit=crop&auto=format" },
  { id: 3, name: "Helecho de Boston", image: "https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?w=300&h=300&fit=crop&auto=format" },
  { id: 4, name: "Pothos Dorado", image: "https://images.unsplash.com/photo-1747156198758-e12dfd4fe7ee?w=300&h=300&fit=crop&auto=format" },
  { id: 5, name: "Cactus Columnar", image: "https://images.unsplash.com/photo-1759255258461-5b317e0e6f8c?w=300&h=300&fit=crop&auto=format" },
  { id: 6, name: "Lavanda", image: "https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?w=300&h=300&fit=crop&auto=format" },
  { id: 7, name: "Orquídea Phalaenopsis", image: "https://www.interflora.es/blog/wp-content/uploads/orquidea-phalaenopsis-1.jpg?frz-v=1599" },
  { id: 8, name: "Aloe Vera", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=300&h=300&fit=crop&auto=format" },
  { id: 9, name: "Lengua de Suegra", image: "https://media.admagazine.com/photos/632b74fdd75f2fd76bd14a7f/16:9/w_2560%2Cc_limit/lengua-de-suegra-cuidados-beneficios.jpg" },
];

export function ProfileScreen({ onOpenSettings, onViewPosts, onPlantClick }: ProfileScreenProps) {
  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-gradient-to-b from-primary to-accent text-white p-6 pb-12 rounded-b-3xl">
        <div className="flex items-start justify-between mb-6">
          <div className="flex-1">
            <h1 className="mb-1">Perfil</h1>
          </div>
          <button onClick={onOpenSettings} className="text-white/90 hover:text-white">
            <Settings className="w-6 h-6" />
          </button>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm border-4 border-white/30 flex items-center justify-center overflow-hidden">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format"
              alt="Usuario"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-white text-2xl mb-1">Ana Martínez</h2>
            <p className="text-white/80">@ana_plants</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Leaf className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">{USER_PLANTS.length}</p>
            <p className="text-xs text-white/80">Plantas</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <Camera className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">156</p>
            <p className="text-xs text-white/80">Fotos</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
            <div className="flex items-center justify-center mb-1">
              <BookMarked className="w-5 h-5" />
            </div>
            <p className="text-2xl mb-1">42</p>
            <p className="text-xs text-white/80">Guardadas</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-foreground">Mis Plantas</h3>
          <button
            onClick={onViewPosts}
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            <Grid3X3 className="w-4 h-4" />
            Ver publicaciones
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {USER_PLANTS.map((plant) => (
            <button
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
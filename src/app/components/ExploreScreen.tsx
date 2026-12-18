import { Search, TrendingUp, SlidersHorizontal, Info } from "lucide-react";
import { useState, useMemo } from "react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { PLANTS_DATA } from "../data/plantsData";

const CATEGORIES = ["Todas", "Tropical", "Suculenta", "Helecho", "Trepadora", "Cactus", "Aromática"];

const ALL_PLANTS = Object.entries(PLANTS_DATA).map(([id, data]) => ({
  id,
  ...data,
}));

interface ExploreScreenProps {
  onPlantClick?: (plantName: string) => void;
}

export function ExploreScreen({ onPlantClick }: ExploreScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const filteredPlants = useMemo(() => {
    return ALL_PLANTS.filter((plant) => {
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch =
        plant.name.toLowerCase().includes(searchLower) ||
        plant.scientificName.toLowerCase().includes(searchLower) ||
        plant.category.toLowerCase().includes(searchLower);
        
      const matchesCategory = selectedCategory === "Todas" || plant.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <h1 className="mb-6">Explorar</h1>

        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/50" />
            <input
              type="text"
              placeholder="Buscar plantas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white text-foreground pl-12 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`bg-white/20 backdrop-blur-sm p-3 rounded-xl hover:bg-white/30 transition-all ${
              showFilters ? "bg-white/30 ring-2 ring-white/50" : ""
            }`}
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 bg-white/10 backdrop-blur-sm rounded-xl p-4 space-y-3">
            <h3 className="text-sm text-white/90">Filtrar por categoría</h3>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm transition-colors ${
                    selectedCategory === category
                      ? "bg-white text-primary font-medium"
                      : "bg-white/20 hover:bg-white/30 text-white"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h2 className="text-foreground">
              {searchQuery || selectedCategory !== "Todas" ? "Resultados" : "Destacadas"}
            </h2>
          </div>
          <span className="text-sm text-muted-foreground">{filteredPlants.length} plantas</span>
        </div>

        {filteredPlants.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-center text-muted-foreground">
            <Info className="w-12 h-12 mb-4 opacity-20" />
            <p>No se encontraron plantas que coincidan con tu búsqueda.</p>
            <button 
              onClick={() => { setSearchQuery(""); setSelectedCategory("Todas"); }}
              className="mt-4 text-primary hover:underline text-sm"
            >
              Borrar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4">
            {filteredPlants.map((plant) => (
              <div
                key={plant.id}
                onClick={() => {
                  if (onPlantClick) {
                    onPlantClick(plant.name);
                  }
                }}
                className="bg-card rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-shadow cursor-pointer relative"
              >
                <div className="aspect-square bg-muted overflow-hidden relative">
                  <ImageWithFallback
                    src={plant.image}
                    alt={plant.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 backdrop-blur-md rounded-md">
                    <span className="text-[10px] text-white/90 uppercase tracking-wider">{plant.difficulty}</span>
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="text-sm font-medium mb-1 line-clamp-1">{plant.name}</h3>
                  <p className="text-xs text-muted-foreground italic line-clamp-1">{plant.scientificName}</p>
                  <span className="inline-block mt-2 px-2 py-1 bg-secondary/20 text-primary text-xs rounded-full">
                    {plant.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
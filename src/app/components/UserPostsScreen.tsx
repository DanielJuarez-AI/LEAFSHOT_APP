import { ArrowLeft, Heart, MessageCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface UserPostsScreenProps {
  onBack: () => void;
  onPlantClick?: (plantName: string) => void;
}

const USER_POSTS = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=600&fit=crop&auto=format",
    plantName: "Monstera Deliciosa",
    likes: 45,
    comments: 12,
    date: "15 abril 2026",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=600&h=600&fit=crop&auto=format",
    plantName: "Suculenta Echeveria",
    likes: 38,
    comments: 8,
    date: "10 abril 2026",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?w=600&h=600&fit=crop&auto=format",
    plantName: "Helecho de Boston",
    likes: 52,
    comments: 15,
    date: "5 abril 2026",
  },
  {
    id: 4,
    image: "https://www.interflora.es/blog/wp-content/uploads/orquidea-phalaenopsis-1.jpg?frz-v=1599",
    plantName: "Orquídea Phalaenopsis",
    likes: 120,
    comments: 24,
    date: "2 abril 2026",
  },
  {
    id: 5,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOw6fT4bSokXtRFkVz_WMzKsY9Sid3g-bch0wR6z2WQjIN9gS_GFhRnRFKb5r-lXMQHGFq2PLOwxpskDoWuRR9w3x140T6Kx2pw07mlQ&s=10",
    plantName: "Ficus Lyrata",
    likes: 67,
    comments: 5,
    date: "28 marzo 2026",
  },
  {
    id: 6,
    image: "https://media.admagazine.com/photos/632b74fdd75f2fd76bd14a7f/16:9/w_2560%2Cc_limit/lengua-de-suegra-cuidados-beneficios.jpg",
    plantName: "Lengua de Suegra",
    likes: 89,
    comments: 11,
    date: "20 marzo 2026",
  }
];

export function UserPostsScreen({ onBack, onPlantClick }: UserPostsScreenProps) {
  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={onBack} className="text-white hover:text-white/80 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Mis Publicaciones</h1>
        </div>
        <p className="text-white/80 text-sm">{USER_POSTS.length} publicaciones</p>
      </div>

      <div className="p-6 grid grid-cols-1 gap-4">
        {USER_POSTS.map((post) => (
          <div key={post.id} className="bg-card rounded-2xl overflow-hidden shadow-md border border-border">
            <button
              onClick={() => onPlantClick?.(post.plantName)}
              className="w-full aspect-square block focus:outline-none"
            >
              <ImageWithFallback
                src={post.image}
                alt={post.plantName}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </button>
            <div className="p-4">
              <button 
                onClick={() => onPlantClick?.(post.plantName)}
                className="text-left focus:outline-none"
              >
                <h3 className="text-sm mb-2 text-primary font-medium hover:underline">{post.plantName}</h3>
              </button>
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{post.date}</span>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="w-4 h-4" />
                    {post.comments}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
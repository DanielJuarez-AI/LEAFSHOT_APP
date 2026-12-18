import { ArrowLeft, Heart, MessageCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import type { UserPostItem } from "../types";

interface UserPostsScreenProps {
  userPosts: UserPostItem[];
  onBack: () => void;
  onPlantClick?: (plantName: string) => void;
}

export function UserPostsScreen({ userPosts, onBack, onPlantClick }: UserPostsScreenProps) {
  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <div className="flex items-center gap-4 mb-4">
          <button type="button" onClick={onBack} className="text-white hover:text-white/80 transition-colors">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-semibold">Mis Publicaciones</h1>
        </div>
        <p className="text-white/80 text-sm">{userPosts.length} publicaciones</p>
      </div>

      <div className="p-6 grid grid-cols-1 gap-4">
        {userPosts.map((post) => (
          <div key={post.id} className="bg-card rounded-2xl overflow-hidden shadow-md border border-border">
            <button
              type="button"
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
                type="button"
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
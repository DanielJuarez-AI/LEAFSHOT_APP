import { Heart, MessageCircle, Bookmark, Send } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

export const USER_PROFILES: Record<string, {
  name: string;
  handle: string;
  avatar: string;
  plants: number;
  photos: number;
  saved: number;
  gallery: { id: number; image: string; name: string }[];
}> = {
  "María García": {
    name: "María García",
    handle: "@maria_green",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&auto=format",
    plants: 18,
    photos: 94,
    saved: 31,
    gallery: [
      { id: 1, name: "Monstera Deliciosa", image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=300&h=300&fit=crop&auto=format" },
      { id: 2, name: "Pothos Dorado", image: "https://images.unsplash.com/photo-1747156198758-e12dfd4fe7ee?w=300&h=300&fit=crop&auto=format" },
      { id: 3, name: "Orquídea Phalaenopsis", image: "https://images.unsplash.com/photo-1588165171080-c89acfa5ee83?w=300&h=300&fit=crop&auto=format" },
      { id: 4, name: "Peperomia Obtusifolia", image: "https://images.unsplash.com/photo-1774499647040-c80ed2613e99?w=300&h=300&fit=crop&auto=format" },
    ],
  },
  "Carlos Ruiz": {
    name: "Carlos Ruiz",
    handle: "@carlos_plants",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format",
    plants: 11,
    photos: 67,
    saved: 20,
    gallery: [
      { id: 1, name: "Suculenta Echeveria", image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=300&h=300&fit=crop&auto=format" },
      { id: 2, name: "Cactus Columnar", image: "https://images.unsplash.com/photo-1759255258461-5b317e0e6f8c?w=300&h=300&fit=crop&auto=format" },
      { id: 3, name: "Aloe Vera", image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=300&h=300&fit=crop&auto=format" },
      { id: 4, name: "Palmera Areca", image: "https://images.unsplash.com/photo-1687269111857-3b398711c2f4?w=300&h=300&fit=crop&auto=format" },
    ],
  },
  "Laura Pérez": {
    name: "Laura Pérez",
    handle: "@laura_botanica",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&auto=format",
    plants: 30,
    photos: 210,
    saved: 58,
    gallery: [
      { id: 1, name: "Ahuehuete", image: "https://images.unsplash.com/photo-1780283210330-f8c492e335ab?w=300&h=300&fit=crop&auto=format" },
      { id: 2, name: "Begonia Maculata", image: "https://images.unsplash.com/photo-1663647733214-3286521f6660?w=300&h=300&fit=crop&auto=format" },
      { id: 3, name: "Calathea Orbifolia", image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=300&h=300&fit=crop&auto=format" },
      { id: 4, name: "Helecho de Boston", image: "https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?w=300&h=300&fit=crop&auto=format" },
    ],
  },
  "Diego Morales": {
    name: "Diego Morales",
    handle: "@diego_cactus",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&auto=format",
    plants: 9,
    photos: 43,
    saved: 15,
    gallery: [
      { id: 1, name: "Saguaro", image: "https://images.unsplash.com/photo-1463131336055-6b5d9bc37f59?w=300&h=300&fit=crop&auto=format" },
      { id: 2, name: "Mezquite", image: "https://images.unsplash.com/photo-1629813203673-a4427b049d59?w=300&h=300&fit=crop&auto=format" },
      { id: 3, name: "Pata de Elefante", image: "https://images.unsplash.com/photo-1508022644260-eb02ec5607db?w=300&h=300&fit=crop&auto=format" },
      { id: 4, name: "Bonsái Ficus Retusa", image: "https://images.unsplash.com/photo-1599839619722-39751411ea63?w=300&h=300&fit=crop&auto=format" },
    ],
  },
  "Ana Martínez": {
    name: "Ana Martínez",
    handle: "@ana_plants",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format",
    plants: 24,
    photos: 156,
    saved: 42,
    gallery: [
      { id: 1, name: "Lengua de Suegra", image: "https://images.unsplash.com/photo-1572688484432-280f2848b301?w=300&h=300&fit=crop&auto=format" },
      { id: 2, name: "Ficus Lyrata", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=300&fit=crop&auto=format" },
      { id: 3, name: "Planta China del Dinero", image: "https://images.unsplash.com/photo-1589999251554-21789097351f?w=300&h=300&fit=crop&auto=format" },
      { id: 4, name: "Planta ZZ", image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=300&h=300&fit=crop&auto=format" },
    ],
  },
};

const INITIAL_POSTS = [
  {
    id: 1,
    user: "María García",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    plantName: "Monstera Deliciosa",
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&h=600&fit=crop&auto=format",
    likes: 124,
    time: "Hace 2 horas",
    description: "¡Miren qué hermosa hoja nueva! Esta planta crece increíblemente rápido.",
    liked: false,
    commentsData: [
      { user: "Laura Pérez", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format", text: "¡Qué hermosa planta! 💚", time: "Hace 1 hora" },
      { user: "Carlos Ruiz", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format", text: "Me encanta, ¿dónde la conseguiste?", time: "Hace 30 min" },
    ]
  },
  {
    id: 2,
    user: "Laura Pérez",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format",
    plantName: "Ahuehuete",
    image: "https://images.unsplash.com/photo-1780283210330-f8c492e335ab?w=600&h=600&fit=crop&auto=format",
    likes: 156,
    time: "Hace 8 horas",
    description: "Encontré este majestuoso ahuehuete cerca del río. ¡La naturaleza es asombrosa!",
    liked: false,
    commentsData: [
      { user: "Diego Morales", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format", text: "Un árbol histórico, qué buena foto.", time: "Hace 1 hora" }
    ]
  },
  {
    id: 3,
    user: "Diego Morales",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    plantName: "Saguaro",
    image: "https://upload.wikimedia.org/wikipedia/commons/0/04/Sahuaros_en_%C3%8Dmuris.jpg",
    likes: 203,
    time: "Hace 1 día",
    description: "Visité el desierto y no pude evitar fotografiar este enorme saguaro.",
    liked: false,
    commentsData: [
      { user: "Ana Martínez", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format", text: "Wow, ¿sabías que tardan 75 años en sacar un brazo?", time: "Hace 2 horas" }
    ]
  },
  {
    id: 4,
    user: "Carlos Ruiz",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    plantName: "Suculenta Echeveria",
    image: "https://images.unsplash.com/photo-1459156212016-c812468e2115?w=600&h=600&fit=crop&auto=format",
    likes: 89,
    time: "Hace 5 horas",
    description: "Armé este pequeño jardín de suculentas. ¿Qué opinan de la composición?",
    liked: false,
    commentsData: [
      { user: "María García", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format", text: "Te quedó increíble Carlos, buena composición.", time: "Hace 2 horas" }
    ]
  },
  {
    id: 5,
    user: "Ana Martínez",
    userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    plantName: "Orquídea Phalaenopsis",
    image: "https://www.interflora.es/blog/wp-content/uploads/orquidea-phalaenopsis-1.jpg?frz-v=1599",
    likes: 92,
    time: "Hace 1 día",
    description: "Por fin logré que mi orquídea vuelva a florecer. Aquí les dejo la prueba.",
    liked: false,
    commentsData: [
      { user: "Laura Pérez", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format", text: "Dime tu secreto, las mías nunca florecen.", time: "Hace 5 horas" }
    ]
  },
  {
    id: 6,
    user: "Laura Pérez",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format",
    plantName: "Calathea Orbifolia",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&h=600&fit=crop&auto=format",
    likes: 312,
    time: "Hace 4 horas",
    description: "El patrón de estas hojas parece pintado a mano. Es una reina dramática, pero la amo.",
    liked: false,
    commentsData: []
  },
  {
    id: 7,
    user: "Diego Morales",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    plantName: "Planta ZZ",
    image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=600&h=600&fit=crop&auto=format",
    likes: 145,
    time: "Hace 7 horas",
    description: "La planta indestructible. Me fui de viaje 3 semanas y sigue perfectamente verde.",
    liked: false,
    commentsData: []
  },
  {
    id: 8,
    user: "Ana Martínez",
    userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    plantName: "Lengua de Suegra",
    image: "https://media.admagazine.com/photos/632b74fdd75f2fd76bd14a7f/16:9/w_2560%2Cc_limit/lengua-de-suegra-cuidados-beneficios.jpg",
    likes: 305,
    time: "Hace 6 días",
    description: "La Lengua de Suegra purificando el aire mientras duermo. Cero cuidados y siempre perfecta.",
    liked: false,
    commentsData: []
  },
  {
    id: 9,
    user: "María García",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    plantName: "Cinta de Corazones",
    image: "https://images.unsplash.com/photo-1771169254855-c95cddf241c2?w=600&h=600&fit=crop&auto=format",
    likes: 310,
    time: "Hace 2 días",
    description: "Creció tanto que ya está tocando el suelo. Hora de darle una pequeña poda y reproducirla.",
    liked: false,
    commentsData: []
  },
  {
    id: 10,
    user: "Carlos Ruiz",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    plantName: "Palmera Areca",
    image: "https://images.unsplash.com/photo-1687269111857-3b398711c2f4?w=600&h=600&fit=crop&auto=format",
    likes: 156,
    time: "Hace 2 días",
    description: "Un toque tropical para la sala. Trae mucha vida y color a los espacios blancos.",
    liked: false,
    commentsData: []
  },
  {
    id: 11,
    user: "Laura Pérez",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format",
    plantName: "Pothos Dorado",
    image: "https://images.unsplash.com/photo-1747156198758-e12dfd4fe7ee?w=600&h=600&fit=crop&auto=format",
    likes: 156,
    time: "Hace 3 días",
    description: "Después de 6 meses, mi pothos ha crecido más de 2 metros. ¡Increíble!",
    liked: false,
    commentsData: []
  },
  {
    id: 12,
    user: "Carlos Ruiz",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    plantName: "Aloe Vera",
    image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=600&h=600&fit=crop&auto=format",
    likes: 95,
    time: "Hace 3 días",
    description: "Me dijeron que el Aloe Vera es imposible de matar. ¡Espero que sea cierto!",
    liked: false,
    commentsData: []
  },
  {
    id: 13,
    user: "María García",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    plantName: "Lavanda",
    image: "https://images.unsplash.com/photo-1528756514091-dee5ecaa3278?w=600&h=600&fit=crop&auto=format",
    likes: 240,
    time: "Hace 4 días",
    description: "El aroma que deja esta Lavanda en toda la casa es simplemente espectacular.",
    liked: false,
    commentsData: []
  },
  {
    id: 14,
    user: "Ana Martínez",
    userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    plantName: "Ficus Lyrata",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=600&fit=crop&auto=format",
    likes: 198,
    time: "Hace 1 día",
    description: "Día de limpieza de hojas. El Ficus lo agradece respirando mejor.",
    liked: false,
    commentsData: []
  },
  {
    id: 15,
    user: "Diego Morales",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    plantName: "Helecho de Boston",
    image: "https://images.unsplash.com/photo-1704869727879-25ed3c235e7d?w=600&h=600&fit=crop&auto=format",
    likes: 112,
    time: "Hace 5 días",
    description: "Le busqué un lugar húmedo en el baño y este helecho no ha dejado de sacar frondas nuevas.",
    liked: false,
    commentsData: []
  },
  {
    id: 16,
    user: "María García",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format",
    plantName: "Peperomia Obtusifolia",
    image: "https://images.unsplash.com/photo-1774499647040-c80ed2613e99?w=600&h=600&fit=crop&auto=format",
    likes: 189,
    time: "Hace 1 semana",
    description: "El tamaño ideal para tenerla al lado de la computadora sin que estorbe.",
    liked: false,
    commentsData: []
  },
  {
    id: 17,
    user: "Carlos Ruiz",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format",
    plantName: "Cinta o Mala Madre",
    image: "https://images.unsplash.com/photo-1763690792636-b13187f67bd7?w=600&h=600&fit=crop&auto=format",
    likes: 134,
    time: "Hace 1 semana",
    description: "Tantos hijuelos colgando que ya no sé qué hacer con ellos. ¿Alguien los quiere?",
    liked: false,
    commentsData: []
  },
  {
    id: 18,
    user: "Diego Morales",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format",
    plantName: "Pata de Elefante",
    image: "https://omotesandoplants.com/cdn/shop/articles/la-beaucarnea-o-pata-de-elefante-958208.jpg?v=1666807200&width=2048",
    likes: 215,
    time: "Hace 1 semana",
    description: "Ese tronco lo almacena todo. Creo que llevo un mes sin regarla y está feliz.",
    liked: false,
    commentsData: []
  },
  {
    id: 19,
    user: "Ana Martínez",
    userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format",
    plantName: "Bonsái Ficus Retusa",
    image: "https://vegetaldesignqc.com/cdn/shop/files/73752167-2EE8-4A3E-8036-22F5AE19C606_480x.jpg?v=1715714523",
    likes: 450,
    time: "Hace 2 semanas",
    description: "Mi pequeño rincón de paz. Darle forma a este Bonsái es la mejor terapia.",
    liked: false,
    commentsData: []
  },
  {
    id: 20,
    user: "Laura Pérez",
    userAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&auto=format",
    plantName: "Begonia Maculata",
    image: "https://images.unsplash.com/photo-1663647733214-3286521f6660?w=600&h=600&fit=crop&auto=format",
    likes: 420,
    time: "Hace 12 horas",
    description: "Esos lunares plateados y el rojo bajo la hoja no tienen igual. 😍",
    liked: false,
    commentsData: []
  },
];

interface PostsScreenProps {
  onUserClick?: (userName: string) => void;
  onPlantClick?: (plantName: string) => void;
}

export function PostsScreen({ onUserClick, onPlantClick }: PostsScreenProps) {
  const [posts, setPosts] = useState(INITIAL_POSTS.map(p => ({ ...p, saved: false })));
  const [showComments, setShowComments] = useState<number | null>(null);
  const [newComment, setNewComment] = useState("");

  const handleLike = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleSave = (postId: number) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, saved: !post.saved } : post
    ));
  };

  const handleAddComment = (postId: number) => {
    if (newComment.trim()) {
      setPosts(posts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            commentsData: [
              ...post.commentsData,
              {
                user: "Tú",
                avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&auto=format", 
                text: newComment,
                time: "Ahora"
              }
            ]
          };
        }
        return post;
      }));
      setNewComment("");
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto pb-20">
      <div className="bg-primary text-white p-6 pb-8 rounded-b-3xl">
        <h1 className="mb-2">Comunidad</h1>
        <p className="text-white/80 text-sm">
          Descubre plantas de otros usuarios
        </p>
      </div>

      <div className="divide-y divide-border">
        {posts.map((post) => (
          <div key={post.id} className="bg-card p-4">
            <div className="flex items-center gap-3 mb-3">
              <button onClick={() => onUserClick?.(post.user)} className="flex-shrink-0">
                <ImageWithFallback
                  src={post.userAvatar}
                  alt={post.user}
                  className="w-10 h-10 rounded-full object-cover"
                />
              </button>
              <div className="flex-1">
                <h3 className="text-sm font-semibold">{post.user}</h3>
                <p className="text-xs text-muted-foreground">{post.time}</p>
              </div>
              <button
                onClick={() => handleSave(post.id)}
                className={`transition-colors ${post.saved ? "text-primary" : "text-muted-foreground hover:text-primary"}`}
              >
                <Bookmark className={`w-5 h-5 ${post.saved ? "fill-current" : ""}`} />
              </button>
            </div>

            <button
              onClick={() => onPlantClick?.(post.plantName)}
              className="text-left mb-2 block focus:outline-none"
            >
              <h4 className="text-primary font-medium hover:underline">{post.plantName}</h4>
            </button>
            <p className="text-sm text-foreground mb-3">{post.description}</p>

            <button
              onClick={() => onPlantClick?.(post.plantName)}
              className="block w-full rounded-2xl overflow-hidden mb-3 focus:outline-none focus:ring-2 focus:ring-primary/50 relative group"
            >
              <ImageWithFallback
                src={post.image}
                alt={post.plantName}
                className="w-full aspect-square object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />
            </button>

            <div className="flex items-center gap-6 mb-3">
              <button
                onClick={() => handleLike(post.id)}
                className={`flex items-center gap-2 transition-colors ${
                  post.liked ? "text-destructive" : "text-muted-foreground hover:text-destructive"
                }`}
              >
                <Heart className={`w-5 h-5 ${post.liked ? "fill-current" : ""}`} />
                <span className="text-sm">{post.likes}</span>
              </button>
              <button
                onClick={() => setShowComments(showComments === post.id ? null : post.id)}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span className="text-sm">{post.commentsData.length}</span>
              </button>
            </div>

            {showComments === post.id && (
              <div className="bg-muted/30 rounded-xl p-4 space-y-4">
                <div className="space-y-3">
                  {post.commentsData.map((comment, idx) => (
                    <div key={idx} className="flex gap-2">
                      <ImageWithFallback 
                        src={comment.avatar} 
                        alt={comment.user}
                        className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-xs font-medium">{comment.user}</p>
                          <p className="text-xs text-muted-foreground">{comment.time}</p>
                        </div>
                        <p className="text-sm text-foreground">{comment.text}</p>
                      </div>
                    </div>
                  ))}
                  {post.commentsData.length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-2">Sé el primero en comentar.</p>
                  )}
                </div>

                <div className="flex gap-2 items-center">
                  <input
                    type="text"
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddComment(post.id);
                    }}
                    placeholder="Agregar un comentario..."
                    className="flex-1 bg-background text-foreground px-4 py-2.5 rounded-lg border border-border focus:outline-none focus:ring-2 focus:ring-primary/50 text-sm"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    disabled={!newComment.trim()}
                    className="bg-primary text-white p-2.5 rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
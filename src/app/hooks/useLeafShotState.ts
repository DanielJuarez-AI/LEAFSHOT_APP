import { useState, useCallback } from "react";
import { Flame, Target, Trophy } from "lucide-react";
import type { PlantData } from "../data/plantsData";
import { INITIAL_POSTS } from "../components/PostsScreen";
import type {
  AppUserProfile,
  ChallengeItem,
  CommunityPost,
  CompletedChallengeItem,
  RecentChatItem,
  UserPlantItem,
  UserPostItem,
} from "../types";

const INITIAL_USER_PROFILE: AppUserProfile = {
  name: "Ana Martínez",
  handle: "@ana_plants",
  email: "ana@example.com",
  avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&auto=format",
  photosCount: 156,
  baseSavedCount: 42,
  isPremium: false,
  notificationsEnabled: true,
  theme: "light",
};

const INITIAL_USER_PLANTS: UserPlantItem[] = [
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

const INITIAL_USER_POSTS: UserPostItem[] = [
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
  },
];

const INITIAL_RECENT_CHATS: RecentChatItem[] = [
  { id: 1, plant: "Monstera Deliciosa", date: "Hoy", preview: "¿Por qué las hojas de mi Monstera se ponen amarillas?" },
  { id: 2, plant: "Suculenta Echeveria", date: "Ayer", preview: "¿Cuánta luz de sol directa necesita al día?" },
  { id: 3, plant: "Ahuehuete", date: "Hace 3 días", preview: "Consejos para plantar un Ahuehuete cerca de un río." },
];

const INITIAL_ACTIVE_CHALLENGES: ChallengeItem[] = [
  {
    id: 1,
    title: "Explorador de Desiertos",
    description: "Identifica 3 tipos diferentes de cactus o suculentas.",
    progress: 3,
    total: 3,
    rewardText: "150 Monedas Leaf",
    rewardCoins: 150,
    icon: Flame,
    color: "text-orange-500",
    bg: "bg-orange-500/10",
  },
  {
    id: 2,
    title: "Constancia Verde",
    description: "Abre la aplicación 7 días seguidos para regar tus plantas.",
    progress: 5,
    total: 7,
    rewardText: "50 Monedas Leaf",
    rewardCoins: 50,
    icon: Target,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    id: 4,
    title: "Coleccionista Experto",
    description: "Agrega 10 plantas a tu colección personal.",
    progress: 6,
    total: 10,
    rewardText: "200 Monedas Leaf",
    rewardCoins: 200,
    icon: Trophy,
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
];

const INITIAL_COMPLETED_CHALLENGES: CompletedChallengeItem[] = [
  {
    id: 3,
    title: "Mi Primera Selva",
    date: "Completado el 12 Abr",
  },
];

export function useLeafShotState() {
  const [userProfile, setUserProfile] = useState<AppUserProfile>(INITIAL_USER_PROFILE);
  const [posts, setPosts] = useState<CommunityPost[]>(() =>
    INITIAL_POSTS.map((p) => ({ ...p, saved: false }))
  );
  const [userPlants, setUserPlants] = useState<UserPlantItem[]>(INITIAL_USER_PLANTS);
  const [userPosts, setUserPosts] = useState<UserPostItem[]>(INITIAL_USER_POSTS);
  const [favoritePlants, setFavoritePlants] = useState<string[]>([]);
  const [recentChats, setRecentChats] = useState<RecentChatItem[]>(INITIAL_RECENT_CHATS);
  const [leafCoins, setLeafCoins] = useState(350);
  const [streak] = useState(5);
  const [activeChallenges, setActiveChallenges] = useState<ChallengeItem[]>(INITIAL_ACTIVE_CHALLENGES);
  const [completedChallenges, setCompletedChallenges] = useState<CompletedChallengeItem[]>(INITIAL_COMPLETED_CHALLENGES);

  const handleToggleLike = useCallback((postId: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
          : post
      )
    );
  }, []);

  const handleToggleSave = useCallback((postId: number) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === postId ? { ...post, saved: !post.saved } : post))
    );
  }, []);

  const handleAddComment = useCallback(
    (postId: number, text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;
      setPosts((prev) =>
        prev.map((post) => {
          if (post.id !== postId) return post;
          return {
            ...post,
            commentsData: [
              ...post.commentsData,
              {
                user: "Tú",
                avatar: userProfile.avatar,
                text: trimmed,
                time: "Ahora",
              },
            ],
          };
        })
      );
    },
    [userProfile.avatar]
  );

  const handleSavePlantToGallery = useCallback((plant: PlantData) => {
    setUserPlants((prev) => {
      if (prev.some((item) => item.name.toLowerCase() === plant.name.toLowerCase())) {
        return prev;
      }
      const nextId = prev.reduce((max, item) => Math.max(max, item.id), 0) + 1;
      return [{ id: nextId, name: plant.name, image: plant.image }, ...prev];
    });
    setUserProfile((prev) => ({ ...prev, photosCount: prev.photosCount + 1 }));
  }, []);

  const handleSharePlantAsPost = useCallback(
    (plant: PlantData) => {
      const now = new Date();
      const formattedDate = now.toLocaleDateString("es-MX", {
        day: "numeric",
        month: "long",
        year: "numeric",
      });
      setPosts((prev) => [
        {
          id: Date.now(),
          user: userProfile.name,
          userAvatar: userProfile.avatar,
          plantName: plant.name,
          image: plant.image,
          likes: 0,
          time: "Ahora",
          description: `¡Acabo de identificar esta ${plant.name} (${plant.scientificName}) con LeafShot!`,
          liked: false,
          saved: false,
          commentsData: [],
        },
        ...prev,
      ]);
      setUserPosts((prev) => [
        {
          id: Date.now(),
          image: plant.image,
          plantName: plant.name,
          likes: 0,
          comments: 0,
          date: formattedDate,
        },
        ...prev,
      ]);
    },
    [userProfile.name, userProfile.avatar]
  );

  const handleToggleFavoritePlant = useCallback((plantName: string) => {
    setFavoritePlants((prev) =>
      prev.includes(plantName) ? prev.filter((name) => name !== plantName) : [...prev, plantName]
    );
  }, []);

  const handleNewChatQuestion = useCallback((plantName: string, question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    setRecentChats((prev) => {
      const withoutSamePlant = prev.filter(
        (chat) => chat.plant.toLowerCase() !== plantName.toLowerCase()
      );
      return [
        { id: Date.now(), plant: plantName, date: "Hoy", preview: trimmed },
        ...withoutSamePlant,
      ];
    });
  }, []);

  const handleClaimReward = useCallback((challenge: ChallengeItem) => {
    setLeafCoins((prev) => prev + challenge.rewardCoins);
    setActiveChallenges((prev) => prev.filter((c) => c.id !== challenge.id));
    setCompletedChallenges((prev) => [
      {
        id: challenge.id,
        title: challenge.title,
        date: "Completado justo ahora",
      },
      ...prev,
    ]);
  }, []);

  const handleUpdateProfile = useCallback((patch: Partial<AppUserProfile>) => {
    setUserProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setUserProfile((prev) => ({ ...prev, theme: prev.theme === "light" ? "dark" : "light" }));
  }, []);

  const savedPostsCount = posts.filter((p) => p.saved).length;
  const savedCount = userProfile.baseSavedCount + savedPostsCount + favoritePlants.length;

  return {
    userProfile,
    posts,
    userPlants,
    userPosts,
    favoritePlants,
    recentChats,
    leafCoins,
    streak,
    activeChallenges,
    completedChallenges,
    savedCount,
    handleToggleLike,
    handleToggleSave,
    handleAddComment,
    handleSavePlantToGallery,
    handleSharePlantAsPost,
    handleToggleFavoritePlant,
    handleNewChatQuestion,
    handleClaimReward,
    handleUpdateProfile,
    handleToggleTheme,
  };
}

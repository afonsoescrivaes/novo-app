"use client";

import { useState } from "react";
import { Upload, Sparkles, Cloud, TrendingUp, Camera, Shirt, Plus, Crown, Check, Lock, ExternalLink, Store, Zap, User, Heart, Calendar, MessageCircle, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type ClothingItem = {
  id: string;
  name: string;
  category: "top" | "bottom" | "shoes" | "accessory" | "outerwear";
  color: string;
  style: string;
  imageUrl: string;
};

type Outfit = {
  id: string;
  name: string;
  items: ClothingItem[];
  occasion: string;
  score: number;
  suggestion?: string;
};

type StylePersonality = {
  name: string;
  type: string;
  avatar: string;
  greeting: string;
};

export default function Home() {
  const [wardrobe, setWardrobe] = useState<ClothingItem[]>([
    {
      id: "1",
      name: "T-shirt Branca",
      category: "top",
      color: "Branco",
      style: "Casual",
      imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    },
    {
      id: "2",
      name: "Calças de Ganga",
      category: "bottom",
      color: "Azul",
      style: "Casual",
      imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    },
    {
      id: "3",
      name: "Ténis Brancos",
      category: "shoes",
      color: "Branco",
      style: "Desportivo",
      imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=400&fit=crop",
    },
  ]);

  const [generatedOutfits, setGeneratedOutfits] = useState<Outfit[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedOccasion, setSelectedOccasion] = useState<string>("casual");
  const [dailyLooksCount, setDailyLooksCount] = useState(1);
  const [isPremium, setIsPremium] = useState(false);
  const [selectedMood, setSelectedMood] = useState<string>("");
  
  // Estilista com personalidade
  const [stylist, setStylist] = useState<StylePersonality>({
    name: "Mia",
    type: "Estilista Urbana",
    avatar: "👩‍🎨",
    greeting: "Olá! Sou a Mia, a tua estilista pessoal. Vamos criar looks incríveis juntos!"
  });

  // Mapa de Estilo do utilizador
  const [styleMap, setStyleMap] = useState({
    dominant: "Casual",
    percentage: 65,
    secondary: "Street",
    evolution: "Experimenta adicionar peças vintage para equilibrar o teu estilo!"
  });

  const occasions = [
    { id: "casual", label: "Casual", icon: "👕" },
    { id: "work", label: "Trabalho", icon: "💼" },
    { id: "party", label: "Festa", icon: "🎉" },
    { id: "sport", label: "Desporto", icon: "⚽" },
    { id: "romantic", label: "Romântico", icon: "💕" },
  ];

  const moods = [
    { id: "confident", label: "Confiante", icon: "💪", color: "from-red-500 to-orange-500" },
    { id: "relaxed", label: "Relaxado", icon: "😌", color: "from-blue-500 to-cyan-500" },
    { id: "romantic", label: "Romântico", icon: "💕", color: "from-pink-500 to-rose-500" },
    { id: "creative", label: "Criativo", icon: "🎨", color: "from-purple-500 to-indigo-500" },
    { id: "professional", label: "Profissional", icon: "💼", color: "from-gray-600 to-gray-800" },
  ];

  const stylists = [
    { name: "Mia", type: "Estilista Urbana", avatar: "👩‍🎨", greeting: "Olá! Sou a Mia, a tua estilista pessoal. Vamos criar looks incríveis juntos!" },
    { name: "João", type: "Fashion Minimalista", avatar: "👨‍💼", greeting: "Hey! Sou o João. Acredito que menos é mais. Vamos simplificar o teu estilo!" },
    { name: "Sofia", type: "Vintage Lover", avatar: "👩‍🦰", greeting: "Olá querido! Sou a Sofia. Adoro peças vintage e looks atemporais!" },
    { name: "Miguel", type: "Street Style Expert", avatar: "🧑‍🎤", greeting: "E aí! Sou o Miguel. Street style é a minha paixão. Bora arrasar!" },
  ];

  const handleUpgradeClick = () => {
    window.open("https://buy.stripe.com/test_eVq4gscQo4uVgGz9P29ws00", "_blank");
  };

  const generateOutfits = () => {
    if (!isPremium && dailyLooksCount >= 3) {
      alert("⚠️ Atingiste o limite de 3 looks diários! Atualiza para Premium para acesso ilimitado.");
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      const mockOutfits: Outfit[] = [
        {
          id: "outfit1",
          name: "Look Casual Moderno",
          items: wardrobe.slice(0, 3),
          occasion: selectedOccasion,
          score: 95,
          suggestion: `${stylist.avatar} ${stylist.name}: Perfeito para um dia descontraído! Adiciona uns óculos de sol para completar.`,
        },
        {
          id: "outfit2",
          name: "Estilo Urbano",
          items: wardrobe.slice(0, 3),
          occasion: selectedOccasion,
          score: 88,
          suggestion: `${stylist.avatar} ${stylist.name}: Combina super bem! Experimenta com uma mochila preta.`,
        },
        {
          id: "outfit3",
          name: "Fresh & Clean",
          items: wardrobe.slice(0, 3),
          occasion: selectedOccasion,
          score: 92,
          suggestion: `${stylist.avatar} ${stylist.name}: Look minimalista e elegante. Adiciona um relógio para destacar.`,
        },
      ];
      
      setGeneratedOutfits(mockOutfits);
      setDailyLooksCount(prev => prev + 1);
      setIsGenerating(false);
    }, 2000);
  };

  const generateMoodOutfit = () => {
    if (!selectedMood) {
      alert("Escolhe primeiro como te sentes hoje!");
      return;
    }
    
    if (!isPremium && dailyLooksCount >= 3) {
      alert("⚠️ Atingiste o limite de 3 looks diários! Atualiza para Premium para acesso ilimitado.");
      return;
    }

    setIsGenerating(true);
    
    setTimeout(() => {
      const moodOutfit: Outfit = {
        id: "mood-outfit",
        name: `Look ${moods.find(m => m.id === selectedMood)?.label}`,
        items: wardrobe.slice(0, 3),
        occasion: selectedMood,
        score: 94,
        suggestion: `${stylist.avatar} ${stylist.name}: Este look reflete perfeitamente como te sentes hoje! Vai arrasar! 💫`,
      };
      
      setGeneratedOutfits([moodOutfit]);
      setDailyLooksCount(prev => prev + 1);
      setIsGenerating(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen pb-20 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-xl">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  AI Stylist PT
                </h1>
                <p className="text-xs text-gray-500">O teu estilista pessoal</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {!isPremium && (
                <Badge variant="outline" className="text-xs">
                  {dailyLooksCount}/3 looks hoje
                </Badge>
              )}
              {isPremium ? (
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 gap-1">
                  <Crown className="w-3 h-3" />
                  Premium
                </Badge>
              ) : (
                <Button 
                  size="sm"
                  className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                  onClick={handleUpgradeClick}
                >
                  <Crown className="w-4 h-4 mr-1" />
                  Upgrade
                </Button>
              )}
              <Button 
                variant="outline"
                size="sm"
                onClick={() => window.location.href = "/login"}
              >
                <User className="w-4 h-4 mr-2" />
                Entrar
              </Button>
              <Button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                <Upload className="w-4 h-4 mr-2" />
                Adicionar Peça
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="stylist" className="w-full">
          <TabsList className="grid w-full grid-cols-6 mb-8">
            <TabsTrigger value="stylist">
              <User className="w-4 h-4 mr-2" />
              Estilista
            </TabsTrigger>
            <TabsTrigger value="wardrobe">
              <Shirt className="w-4 h-4 mr-2" />
              Guarda-Roupa
            </TabsTrigger>
            <TabsTrigger value="generate">
              <Sparkles className="w-4 h-4 mr-2" />
              Gerar Looks
            </TabsTrigger>
            <TabsTrigger value="mood">
              <Heart className="w-4 h-4 mr-2" />
              Mood Outfit
            </TabsTrigger>
            <TabsTrigger value="daily">
              <Cloud className="w-4 h-4 mr-2" />
              Diário
            </TabsTrigger>
            <TabsTrigger value="premium">
              <Crown className="w-4 h-4 mr-2" />
              Premium
            </TabsTrigger>
          </TabsList>

          {/* Estilista Pessoal Tab */}
          <TabsContent value="stylist" className="space-y-6">
            {/* Estilista Atual */}
            <Card className="overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 text-white">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-6xl">{stylist.avatar}</div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold mb-1">{stylist.name}</h2>
                    <p className="text-purple-100 mb-3">{stylist.type}</p>
                    <div className="bg-white/20 backdrop-blur-sm rounded-lg p-3">
                      <p className="text-sm">{stylist.greeting}</p>
                    </div>
                  </div>
                  <Button variant="outline" className="bg-white/20 border-white/40 text-white hover:bg-white/30">
                    <Mic className="w-4 h-4 mr-2" />
                    Falar
                  </Button>
                </div>
              </div>
            </Card>

            {/* Escolher Estilista */}
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Escolhe o Teu Estilista</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {stylists.map((s) => (
                  <Card 
                    key={s.name}
                    className={`p-4 cursor-pointer transition-all hover:shadow-lg ${
                      stylist.name === s.name ? "ring-2 ring-purple-500 bg-purple-50" : ""
                    }`}
                    onClick={() => setStylist(s)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-4xl">{s.avatar}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-gray-800">{s.name}</h4>
                        <p className="text-sm text-gray-600 mb-2">{s.type}</p>
                        <p className="text-xs text-gray-500 italic">"{s.greeting}"</p>
                      </div>
                      {stylist.name === s.name && (
                        <Check className="w-5 h-5 text-purple-500" />
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Mapa de Estilo */}
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">🎧 O Teu Mapa de Estilo</h3>
                <p className="text-indigo-100">Tipo "Spotify Wrapped", mas da moda!</p>
              </div>
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-700">Estilo Dominante</span>
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500">
                      {styleMap.percentage}%
                    </Badge>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                      style={{ width: `${styleMap.percentage}%` }}
                    />
                  </div>
                  <p className="text-2xl font-bold text-gray-800 mt-2">{styleMap.dominant}</p>
                </div>

                <div className="mb-6">
                  <span className="font-semibold text-gray-700 block mb-2">Estilo Secundário</span>
                  <Badge variant="outline" className="text-lg">{styleMap.secondary}</Badge>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 border border-purple-200">
                  <div className="flex items-start gap-3">
                    <TrendingUp className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Sugestão de Evolução</h4>
                      <p className="text-sm text-gray-600">{styleMap.evolution}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mt-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">42</p>
                    <p className="text-xs text-gray-600">Peças</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">127</p>
                    <p className="text-xs text-gray-600">Looks Criados</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <p className="text-2xl font-bold text-gray-800">5</p>
                    <p className="text-xs text-gray-600">Estilos</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Chat com Estilista */}
            <Card>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">💬 Conversa com {stylist.name}</h3>
                <div className="space-y-3 mb-4">
                  <div className="flex gap-3">
                    <div className="text-2xl">{stylist.avatar}</div>
                    <div className="bg-purple-100 rounded-lg p-3 flex-1">
                      <p className="text-sm text-gray-800">
                        Olá! Como posso ajudar-te hoje? Precisas de um look para alguma ocasião especial?
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Escreve a tua mensagem..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <Button className="bg-gradient-to-r from-purple-500 to-pink-500">
                    <MessageCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Guarda-Roupa Tab */}
          <TabsContent value="wardrobe" className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">O Teu Guarda-Roupa</h2>
                <p className="text-gray-500">
                  {wardrobe.length} {wardrobe.length === 1 ? "peça" : "peças"} adicionadas
                </p>
              </div>
              <Button variant="outline" className="gap-2">
                <Camera className="w-4 h-4" />
                Scan Rápido
              </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {wardrobe.map((item) => (
                <Card key={item.id} className="overflow-hidden group hover:shadow-xl transition-all duration-300 hover:scale-105">
                  <div className="relative aspect-square">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="absolute bottom-0 left-0 right-0 p-3">
                        <Badge className="bg-white/90 text-gray-800 mb-2">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="p-3">
                    <h3 className="font-semibold text-sm text-gray-800">{item.name}</h3>
                    <div className="flex gap-2 mt-2">
                      <Badge variant="outline" className="text-xs">
                        {item.color}
                      </Badge>
                      <Badge variant="outline" className="text-xs">
                        {item.style}
                      </Badge>
                    </div>
                  </div>
                </Card>
              ))}

              <Card className="overflow-hidden border-2 border-dashed border-purple-300 hover:border-purple-500 transition-colors cursor-pointer group">
                <div className="aspect-square flex flex-col items-center justify-center gap-3 p-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Plus className="w-8 h-8 text-purple-500" />
                  </div>
                  <p className="text-sm font-medium text-gray-600 text-center">
                    Adicionar Nova Peça
                  </p>
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Gerar Looks Tab */}
          <TabsContent value="generate" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Gerador de Outfits</h2>
              <p className="text-gray-500">
                Escolhe a ocasião e deixa a {stylist.name} criar looks perfeitos para ti
              </p>
            </div>

            {!isPremium && dailyLooksCount >= 2 && (
              <Card className="bg-gradient-to-r from-orange-50 to-yellow-50 border-orange-200">
                <div className="p-4 flex items-start gap-3">
                  <Zap className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-semibold text-orange-900 mb-1">
                      {dailyLooksCount === 2 ? "Último look gratuito hoje!" : "Limite atingido"}
                    </h4>
                    <p className="text-sm text-orange-700">
                      {dailyLooksCount === 2 
                        ? "Tens mais 1 look disponível. Atualiza para Premium e gera looks ilimitados!"
                        : "Atingiste o limite de 3 looks diários. Volta amanhã ou atualiza para Premium!"}
                    </p>
                  </div>
                  <Button 
                    size="sm" 
                    className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
                    onClick={handleUpgradeClick}
                  >
                    <Crown className="w-4 h-4 mr-1" />
                    Upgrade
                  </Button>
                </div>
              </Card>
            )}

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {occasions.map((occasion) => (
                <Card
                  key={occasion.id}
                  className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                    selectedOccasion === occasion.id
                      ? "bg-gradient-to-br from-purple-500 to-pink-500 text-white shadow-lg"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedOccasion(occasion.id)}
                >
                  <div className="text-center">
                    <div className="text-3xl mb-2">{occasion.icon}</div>
                    <p className="font-medium text-sm">{occasion.label}</p>
                  </div>
                </Card>
              ))}
            </div>

            <Button
              onClick={generateOutfits}
              disabled={isGenerating || (!isPremium && dailyLooksCount >= 3)}
              className="w-full h-14 text-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                  A {stylist.name} está a criar looks incríveis...
                </>
              ) : (!isPremium && dailyLooksCount >= 3) ? (
                <>
                  <Lock className="w-5 h-5 mr-2" />
                  Limite diário atingido
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  Gerar Looks com {stylist.name}
                </>
              )}
            </Button>

            {generatedOutfits.length > 0 && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-gray-800">Os Teus Looks</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {generatedOutfits.map((outfit) => (
                    <Card key={outfit.id} className="overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="bg-gradient-to-br from-purple-100 to-pink-100 p-6">
                        <div className="flex gap-2 mb-4">
                          {outfit.items.map((item) => (
                            <div key={item.id} className="w-20 h-20 rounded-lg overflow-hidden shadow-md">
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-bold text-gray-800">{outfit.name}</h4>
                          <Badge className="bg-gradient-to-r from-purple-500 to-pink-500">
                            {outfit.score}%
                          </Badge>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{outfit.suggestion}</p>
                        <div className="flex gap-2">
                          <Button variant="outline" className="flex-1">
                            Ver Detalhes
                          </Button>
                          <Button variant="outline" size="icon">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Mood Outfit Tab */}
          <TabsContent value="mood" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">💫 Mood Outfit</h2>
              <p className="text-gray-500">
                Como te sentes hoje? A {stylist.name} vai criar o look perfeito para o teu estado de espírito
              </p>
            </div>

            <Card className="bg-gradient-to-br from-pink-50 to-purple-50 border-pink-200">
              <div className="p-6">
                <h3 className="font-bold text-gray-800 mb-3">🧠 Moda + Psicologia</h3>
                <p className="text-sm text-gray-600">
                  A tua roupa influencia como te sentes e como os outros te veem. 
                  Escolhe o teu mood e vamos criar um look que reflita a tua energia!
                </p>
              </div>
            </Card>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {moods.map((mood) => (
                <Card
                  key={mood.id}
                  className={`p-4 cursor-pointer transition-all hover:scale-105 ${
                    selectedMood === mood.id
                      ? `bg-gradient-to-br ${mood.color} text-white shadow-lg`
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedMood(mood.id)}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-2">{mood.icon}</div>
                    <p className="font-medium text-sm">{mood.label}</p>
                  </div>
                </Card>
              ))}
            </div>

            <Button
              onClick={generateMoodOutfit}
              disabled={isGenerating || !selectedMood || (!isPremium && dailyLooksCount >= 3)}
              className="w-full h-14 text-lg bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Heart className="w-5 h-5 mr-2 animate-pulse" />
                  A criar o teu mood outfit...
                </>
              ) : (!isPremium && dailyLooksCount >= 3) ? (
                <>
                  <Lock className="w-5 h-5 mr-2" />
                  Limite diário atingido
                </>
              ) : (
                <>
                  <Heart className="w-5 h-5 mr-2" />
                  Criar Mood Outfit
                </>
              )}
            </Button>

            {generatedOutfits.length > 0 && generatedOutfits[0].occasion === selectedMood && (
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className={`bg-gradient-to-br ${moods.find(m => m.id === selectedMood)?.color} p-6`}>
                  <div className="flex gap-3 mb-4">
                    {generatedOutfits[0].items.map((item) => (
                      <div key={item.id} className="w-24 h-24 rounded-xl overflow-hidden shadow-lg">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-800 text-lg">{generatedOutfits[0].name}</h4>
                    <Badge className={`bg-gradient-to-r ${moods.find(m => m.id === selectedMood)?.color}`}>
                      {generatedOutfits[0].score}%
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{generatedOutfits[0].suggestion}</p>
                  <Button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600">
                    Usar Este Look
                  </Button>
                </div>
              </Card>
            )}
          </TabsContent>

          {/* Sugestão Diária Tab */}
          <TabsContent value="daily" className="space-y-6">
            <Card className="bg-gradient-to-br from-blue-500 to-cyan-500 text-white overflow-hidden">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Lisboa, Portugal</h2>
                    <p className="text-blue-100">Quinta-feira, 23 de Janeiro</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-bold">18°C</div>
                    <p className="text-blue-100">Parcialmente nublado</p>
                  </div>
                </div>

                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 mt-6">
                  <h3 className="font-bold text-lg mb-2">☀️ {stylist.avatar} {stylist.name} recomenda:</h3>
                  <p className="text-blue-50">
                    Temperatura agradável! Recomendo um casaco leve + calças de ganga. 
                    Perfeito para um dia no exterior.
                  </p>
                </div>
              </div>
            </Card>

            {/* Integração com Calendário */}
            <Card>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-purple-500" />
                  <h3 className="text-xl font-bold text-gray-800">📅 Look para a Vida Real</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center text-white font-bold">
                      15h
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">Entrevista de Emprego</p>
                      <p className="text-sm text-gray-600">Look profissional recomendado</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Look
                    </Button>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-pink-50 rounded-lg">
                    <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center text-white font-bold">
                      20h
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">Jantar com Amigos</p>
                      <p className="text-sm text-gray-600">Look casual elegante</p>
                    </div>
                    <Button size="sm" variant="outline">
                      Ver Look
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Look Sugerido para Hoje</h3>
              <Card className="overflow-hidden hover:shadow-xl transition-shadow">
                <div className="bg-gradient-to-br from-orange-100 to-yellow-100 p-6">
                  <div className="flex gap-3">
                    {wardrobe.slice(0, 3).map((item) => (
                      <div key={item.id} className="w-24 h-24 rounded-xl overflow-hidden shadow-lg">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-bold text-gray-800">Casual & Confortável</h4>
                    <Badge className="bg-gradient-to-r from-orange-500 to-yellow-500">
                      <TrendingUp className="w-3 h-3 mr-1" />
                      Trending
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">
                    {stylist.avatar} {stylist.name}: Ideal para o clima de hoje. Look versátil que funciona para várias ocasiões.
                  </p>
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
                      Usar Este Look
                    </Button>
                    <Button variant="outline">Partilhar</Button>
                  </div>
                </div>
              </Card>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">Próximos Dias</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[{ day: "Sex", temp: 19 }, { day: "Sáb", temp: 17 }, { day: "Dom", temp: 16 }, { day: "Seg", temp: 18 }].map((forecast, index) => (
                  <Card key={forecast.day} className="p-4 text-center hover:shadow-md transition-shadow">
                    <p className="font-semibold text-gray-700 mb-2">{forecast.day}</p>
                    <div className="text-3xl mb-2">
                      {index % 2 === 0 ? "☀️" : "🌤️"}
                    </div>
                    <p className="text-lg font-bold text-gray-800">
                      {forecast.temp}°C
                    </p>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Premium Tab */}
          <TabsContent value="premium" className="space-y-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full mb-4">
                <Crown className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Escolhe o Teu Plano</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Começa grátis ou desbloqueia todo o potencial do AI Stylist PT com Premium
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Plano Gratuito */}
              <Card className="overflow-hidden border-2 hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Gratuito</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-800">€0</span>
                    <span className="text-gray-500">/mês</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">3 looks gerados por dia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">Guarda-roupa ilimitado</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">Sugestões diárias baseadas no clima</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-600">Scan de peças com IA</span>
                    </li>
                    <li className="flex items-start gap-2 opacity-50">
                      <Lock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-400">Feed social bloqueado</span>
                    </li>
                    <li className="flex items-start gap-2 opacity-50">
                      <Lock className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-400">Recomendações personalizadas bloqueadas</span>
                    </li>
                  </ul>
                  <Button variant="outline" className="w-full">
                    Continuar Grátis
                  </Button>
                </div>
              </Card>

              {/* Plano Premium */}
              <Card className="overflow-hidden border-2 border-yellow-400 shadow-xl relative">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1 text-xs font-bold rounded-bl-lg">
                  POPULAR
                </div>
                <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-6 h-6 text-yellow-600" />
                    <h3 className="text-xl font-bold text-gray-800">Premium</h3>
                  </div>
                  <div className="mb-6">
                    <span className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                      €4,99
                    </span>
                    <span className="text-gray-600">/mês</span>
                  </div>
                  <ul className="space-y-3 mb-6">
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">✨ Looks ilimitados por dia</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">🎨 Recomendações personalizadas com IA</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">👥 Acesso ao feed social</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">🏆 Participação em desafios semanais</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">💎 Badge Premium no perfil</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-700 font-medium">🎁 Acesso antecipado a novas funcionalidades</span>
                    </li>
                  </ul>
                  <Button 
                    className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white font-bold"
                    onClick={handleUpgradeClick}
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Aderir ao Premium
                  </Button>
                </div>
              </Card>
            </div>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200 max-w-4xl mx-auto">
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">💰 Como Funciona</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-gray-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Plano Gratuito</h4>
                      <p className="text-sm text-gray-600">
                        Experimenta a app com 3 looks por dia e funcionalidades básicas
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Crown className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Premium €4,99/mês</h4>
                      <p className="text-sm text-gray-600">
                        Looks ilimitados + IA personalizada + feed social + desafios
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        <Button
          size="lg"
          className="h-16 w-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-2xl hover:scale-110 transition-transform"
        >
          <Camera className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
}

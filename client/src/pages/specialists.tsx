import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, MapPin, Star, Calendar, Filter, Shield } from "lucide-react";
import specialistFemale from "@/assets/specialist-female.png";
import specialistMale from "@/assets/specialist-male.png";

const specialists = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    role: "Pediatrician",
    rating: 4.9,
    reviews: 124,
    location: "Downtown Clinic",
    availability: "Available Today",
    image: specialistFemale,
    tags: ["Newborn Care", "Vaccinations"]
  },
  {
    id: 2,
    name: "Dr. Michael Ross",
    role: "Child Psychologist",
    rating: 4.8,
    reviews: 89,
    location: "Westside Health",
    availability: "Next Available: Tomorrow",
    image: specialistMale,
    tags: ["Anxiety", "Developmental Support"]
  },
  {
    id: 3,
    name: "Dr. Emily Hayes",
    role: "Speech Therapist",
    rating: 5.0,
    reviews: 56,
    location: "Virtual Only",
    availability: "Available Today",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=emily",
    tags: ["Early Intervention", "Articulation"]
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    role: "Pediatric Dentist",
    rating: 4.7,
    reviews: 210,
    location: "Bright Smiles Center",
    availability: "Next Available: Mon",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    tags: ["Preventive Care", "Orthodontics"]
  },
  {
    id: 5,
    name: "Dr. Lisa Wang",
    role: "Allergist",
    rating: 4.9,
    reviews: 145,
    location: "City Medical",
    availability: "Available Today",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=lisa",
    tags: ["Food Allergies", "Asthma"]
  },
  {
    id: 6,
    name: "Dr. Robert Fox",
    role: "Physical Therapist",
    rating: 4.8,
    reviews: 78,
    location: "Kids Motion",
    availability: "Next Available: Wed",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=robert",
    tags: ["Motor Skills", "Rehabilitation"]
  }
];

export default function Specialists() {
  return (
    <div className="container mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row items-end md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display font-bold text-3xl text-foreground">Find a Specialist</h1>
          <p className="text-muted-foreground mt-1">Connect with verified experts for your child's needs.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Filters
          </Button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border mb-8">
        <div className="grid md:grid-cols-[1fr_1fr_auto] gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search by name or specialty..." 
              className="pl-10 h-12 text-base border-gray-200 bg-gray-50 focus:bg-white transition-colors"
            />
          </div>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Location (e.g. San Francisco)" 
              className="pl-10 h-12 text-base border-gray-200 bg-gray-50 focus:bg-white transition-colors"
            />
          </div>
          <Button size="lg" className="h-12 px-8 rounded-xl font-medium shadow-lg shadow-primary/20">
            Search
          </Button>
        </div>
      </div>

      <Tabs defaultValue="all" className="mb-8">
        <TabsList className="bg-transparent p-0 h-auto gap-2 flex-wrap justify-start">
          {["All Specialists", "Pediatricians", "Therapists", "Dentists", "Psychologists"].map((tab) => (
            <TabsTrigger 
              key={tab} 
              value={tab === "All Specialists" ? "all" : tab.toLowerCase()}
              className="rounded-full px-4 py-2 border bg-white data-[state=active]:bg-primary data-[state=active]:text-white data-[state=active]:border-primary shadow-sm"
            >
              {tab}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {specialists.map((specialist) => (
          <Card key={specialist.id} className="border-none shadow-md hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden group">
            <CardContent className="p-0">
              <div className="p-6 pb-4">
                <div className="flex gap-4">
                  <div className="relative">
                    <img 
                      src={specialist.image} 
                      alt={specialist.name} 
                      className="w-20 h-20 rounded-2xl object-cover shadow-sm"
                    />
                    <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-md">
                      <div className="bg-green-100 p-1 rounded-full">
                        <Shield className="w-3 h-3 text-green-600" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">{specialist.name}</h3>
                    <p className="text-primary font-medium text-sm mb-1">{specialist.role}</p>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-semibold text-foreground">{specialist.rating}</span>
                      <span>({specialist.reviews})</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {specialist.tags.map(tag => (
                    <Badge key={tag} variant="secondary" className="font-normal bg-secondary/50 hover:bg-secondary">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="px-6 py-4 bg-gray-50/80 border-t flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-medium text-green-600">
                  <Calendar className="w-4 h-4" />
                  {specialist.availability}
                </div>
                <Button size="sm" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10 font-semibold">
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
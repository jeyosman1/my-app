import Image from "next/image";
import { Button } from "@/components/ui/button"
import { Search, Home, User, Heart } from "lucide-react"

export default function App() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-black gap-4">
      <h1 className="text-3xl font-bold underline text-white">
        Hello world!
      </h1>

      {/* Buttons with variants */}
      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>

      {/* Buttons with icons */}
      <Button className="rounded-xl">
        <Search />
        Search
      </Button>

      <Button variant="outline" className="rounded-xl">
        <Heart />
        Like
      </Button>
      <Button size="icon">
        <Home />
      </Button>
    

    </div>
  );
}
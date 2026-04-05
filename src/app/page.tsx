import Image from "next/image";
import { Button } from "@/components/ui/button"
import { Search, Home, User, Heart } from "lucide-react"
import Test from "@/components/Test"

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2 bg-gray-900 text-white">
      <Heart className="h-8 w-8" />
    </div>
  );
}
import Image from "next/image";
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-black">
       <h1 className="text-3xl font-bold underline">
          Hello world!
       </h1>
      <Button className="rounded-xl font-sans text-3xl h-12 text-yellow-400">Click Me</Button>

      <Button variant="default">Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="link">Link</Button>
    
    </div>
  );
}

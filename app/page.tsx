import { CardMaker } from "@/components/card-maker"
import { Cracker } from "@/components/cracker"
import { Games } from "@/components/games/games"
import { GiftSwap } from "@/components/gift-swap"
import { Office } from "@/components/office"
import { office } from "@/lib/content"

export default function Home() {
  return (
    <>
      <main>
        <Office />
        <Games />
        <Cracker />
        <GiftSwap />
        <CardMaker />
      </main>
      <footer className="foot">
        <p>Happy holidays from {office.name}. See you in the new year.</p>
      </footer>
    </>
  )
}

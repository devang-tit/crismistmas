"use client"

import { Field, FieldDescription, FieldLabel } from "@ui-sdk/react/field"
import { Input } from "@ui-sdk/react/input"
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs"
import { useState } from "react"
import { addScore, type GameId } from "@/lib/scores"
import { playSound } from "@/lib/sound"
import { SoundToggle } from "../sound-toggle"
import { GiftCatch } from "./gift-catch"
import { MatchPairs } from "./match-pairs"
import { Scoreboard } from "./scoreboard"
import { SnowballFight } from "./snowball-fight"

const games = [
  { id: "catch", title: "Gift catch", Game: GiftCatch },
  { id: "snowballs", title: "Snowball fight", Game: SnowballFight },
  { id: "pairs", title: "Match pairs", Game: MatchPairs },
] as const

function Games() {
  const [game, setGame] = useState<GameId>("catch")
  const [player, setPlayer] = useState("")

  function finish(id: GameId, points: number) {
    addScore({ game: id, name: player.trim() || "Mystery elf", points })
    playSound("win")
  }

  return (
    <section id="games" className="band-inner" aria-labelledby="games-title">
      <h2 id="games-title" className="title">
        Office games
      </h2>
      <p className="lede">Type your name, play a round, then hand over to the next person. The best scores stay on the board.</p>
      <div className="games">
        <Tabs value={game} onValueChange={(value) => setGame(value as GameId)}>
          <TabsList aria-label="Choose a game" className="game-tabs">
            {games.map(({ id, title }) => (
              <TabsTab key={id} value={id}>
                {title}
              </TabsTab>
            ))}
          </TabsList>
          {games.map(({ id, Game }) => (
            <TabsPanel key={id} value={id} className="game-panel">
              <Game onFinish={(points) => finish(id, points)} play={playSound} />
            </TabsPanel>
          ))}
        </Tabs>
        <div className="grid content-start gap-6">
          <Field>
            <FieldLabel>Player name</FieldLabel>
            <Input value={player} maxLength={20} autoComplete="off" onValueChange={setPlayer} />
            <FieldDescription>Scores are saved on this device only.</FieldDescription>
          </Field>
          <Scoreboard game={game} title={games.find((item) => item.id === game)!.title} />
          <SoundToggle label="Game sounds" className="pill-line" />
        </div>
      </div>
    </section>
  )
}

export { Games }

import { shuffle } from "./gift-swap"

type Question = { ask: string; right: string; wrong: string[] }

const questions: Question[] = [
  { ask: "Which country gives London its Trafalgar Square tree every year?", right: "Norway", wrong: ["Finland", "Canada", "Germany"] },
  { ask: "Count every repeat in The Twelve Days of Christmas. How many gifts is that?", right: "364", wrong: ["78", "144", "212"] },
  { ask: "In Home Alone, where is Kevin's family flying to?", right: "Paris", wrong: ["London", "Rome", "Hawaii"] },
  { ask: "Rudolph first appeared in 1939 in a booklet made for whom?", right: "A department store", wrong: ["A toy museum", "A radio station", "A zoo"] },
  { ask: "How many reindeer pull Santa's sleigh, counting Rudolph?", right: "9", wrong: ["6", "8", "12"] },
  { ask: "What do people say for Merry Christmas in Spanish?", right: "Feliz Navidad", wrong: ["Buon Natale", "Joyeux Noël", "Frohe Weihnachten"] },
  { ask: "What does the song say arrives on the fifth day of Christmas?", right: "Gold rings", wrong: ["Calling birds", "French hens", "Lords a-leaping"] },
  { ask: "In which country is fried chicken a popular Christmas meal?", right: "Japan", wrong: ["Brazil", "Iceland", "Greece"] },
  { ask: "Who wrote A Christmas Carol?", right: "Charles Dickens", wrong: ["Jane Austen", "Mark Twain", "Roald Dahl"] },
  { ask: "The X in Xmas comes from which alphabet?", right: "Greek", wrong: ["Latin", "Hebrew", "Cyrillic"] },
  { ask: "Which country is best known for starting the Christmas tree tradition?", right: "Germany", wrong: ["Spain", "Ireland", "Russia"] },
  { ask: "What is the name of the Grinch's dog?", right: "Max", wrong: ["Rex", "Buddy", "Cindy"] },
  { ask: "Christmas Island is a territory of which country?", right: "Australia", wrong: ["New Zealand", "Indonesia", "France"] },
  { ask: "Where does Christmas fall in the middle of summer?", right: "South Africa", wrong: ["Norway", "Japan", "Canada"] },
  { ask: "Which plant are you supposed to kiss under?", right: "Mistletoe", wrong: ["Holly", "Ivy", "Poinsettia"] },
]

const rounds = 8

function dealQuiz() {
  return shuffle(questions)
    .slice(0, rounds)
    .map((question) => ({ ...question, options: shuffle([question.right, ...question.wrong]) }))
}

function answerPoints(seconds: number) {
  return 20 + Math.max(0, 10 - Math.floor(seconds))
}

export { answerPoints, dealQuiz, questions, rounds }

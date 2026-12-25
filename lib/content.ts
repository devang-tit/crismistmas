const office = {
  name: "Treesha Infotech",
  greeting: "Merry Christmas, everyone",
}

const rooms = [
  { id: "meeting", name: "Meeting room", line: "The snowman's forecast: melting by Q1." },
  { id: "it", name: "IT", line: "Have you tried turning the nose off and on again?" },
  { id: "finance", name: "Finance", line: "All presents reconciled. One is still in petty cash." },
  { id: "kitchen", name: "Kitchen", line: "Cocoa is ready. Marshmallows are not limited to two." },
  { id: "hr", name: "HR", line: "The naughty list is now called a development plan." },
  { id: "design", name: "Design", line: "The tree is done. This is tree_final_v7." },
  { id: "post", name: "Post room", line: "Yes, all of these are for the same person." },
  { id: "sales", name: "Sales", line: "The bell rings once for every mince pie closed." },
  { id: "legal", name: "Legal", line: "The Santa clause has been reviewed and approved." },
  { id: "print", name: "Print room", line: "It isn't a paper jam. It's paper snow." },
  { id: "quiet", name: "Quiet room", line: "Please don't disturb the cat. It's on a call." },
  { id: "boss", name: "Corner office", line: "Out of office. Back once the deliveries are done." },
] as const

type RoomId = (typeof rooms)[number]["id"]

const crackers = [
  {
    joke: "What do you call an elf who runs the office?",
    answer: "The chief elf-ecutive.",
    dare: "Give the person on your left a job title from the North Pole.",
  },
  {
    joke: "Why did the Christmas tree fail its review?",
    answer: "It kept dropping its needles.",
    dare: "Stand like a Christmas tree until someone decorates you.",
  },
  {
    joke: "Why is Santa so good at meetings?",
    answer: "He always sticks to the claus.",
    dare: "Say your next three sentences in your best Santa voice.",
  },
  {
    joke: "What do snowmen eat for lunch at their desks?",
    answer: "Ice-berg-ers.",
    dare: "Draw a snowman with your eyes closed and sign it.",
  },
  {
    joke: "What does a reindeer say before telling a joke?",
    answer: "This one will sleigh you.",
    dare: "Hum a carol until someone names it.",
  },
  {
    joke: "Why did the gingerbread man call IT?",
    answer: "Someone had taken a bite out of his cookies.",
    dare: "Tell the room about your most memorable IT ticket.",
  },
  {
    joke: "What is every elf's favourite spreadsheet feature?",
    answer: "Wrap text.",
    dare: "Wrap the nearest stapler using only what's on your desk.",
  },
  {
    joke: "Why was the advent calendar worried?",
    answer: "Its days were numbered.",
    dare: "Thank someone here for something they did this year.",
  },
]

const visitors = [
  { who: "elf", line: "Delivery for everyone! Please sign here, here and here." },
  { who: "cat", line: "I have a meeting. With a sofa." },
  { who: "snowman", line: "Can someone turn the heating down, please?" },
  { who: "elf", line: "It wasn't me who switched the lights off." },
] as const

export { crackers, office, rooms, visitors }
export type { RoomId }

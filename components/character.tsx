type Who = "elf" | "snowman" | "cat"

function Character({ who, hit = false }: { who: Who; hit?: boolean }) {
  return (
    <svg viewBox="0 0 120 90" aria-hidden="true" className="character">
      {who === "elf" ? (
        <>
          <path d="M34 90c0-22 52-22 52 0z" fill="#249484" />
          <path d="M38 50L18 40l14 20zM82 50l20-10-14 20z" fill="#e0a77f" />
          <circle cx="60" cy="52" r="24" fill="#f2c09a" />
          <path d="M34 42C40 14 64 4 88 8c-8 6-6 18-2 34z" fill="#c22a41" />
          <path d="M32 38h56v8H32z" fill="#ffffff" />
          <circle cx="89" cy="9" r="6" fill="#ffc94d" />
          <path d="M50 64q10 9 20 0" fill="none" stroke="#10282c" strokeWidth="3" strokeLinecap="round" />
        </>
      ) : who === "snowman" ? (
        <>
          <circle cx="60" cy="92" r="30" fill="#ffc94d" />
          <circle cx="60" cy="52" r="24" fill="#ffc94d" />
          <path d="M36 32h48v-6H36zM44 28V8h32v20z" fill="#10282c" />
          <path d="M58 54l-22 6 22 4z" fill="#d9573f" />
          <path d="M40 72h40v8H40z" fill="#c22a41" />
        </>
      ) : (
        <>
          <path d="M30 90c0-24 60-24 60 0z" fill="#dce8e5" />
          <path d="M36 46V16l18 14zM84 46V16L66 30z" fill="#dce8e5" />
          <circle cx="60" cy="50" r="26" fill="#dce8e5" />
          <path d="M55 56h10l-5 6zM32 56l14 2M32 64l14-2M88 56l-14 2M88 64l-14-2" fill="#c22a41" stroke="#10282c" strokeWidth="1.5" />
          <path d="M40 74h40v7H40z" fill="#c22a41" />
          <circle cx="60" cy="82" r="5" fill="#ffc94d" />
        </>
      )}
      {hit ? (
        <path
          d="M60 14l9 13 15-7-2 16 17 5-13 11 9 14-17 1-2 17-14-9-13 11-4-16-17 1 7-15-14-9 15-8-4-16 16 4z"
          fill="#ffffff"
          stroke="#8fd0bd"
          strokeWidth="3"
        />
      ) : (
        <>
          <circle cx="50" cy="48" r="3.2" fill="#10282c" />
          <circle cx="70" cy="48" r="3.2" fill="#10282c" />
        </>
      )}
    </svg>
  )
}

export { Character }
export type { Who }

/**
 * ============================================================================
 *  BIRTHDAY SURPRISE CONFIGURATION — DR. SHIVANI ("PHUGU")
 * ============================================================================
 *  Edit values in this single object to customize names, dates, photos,
 *  music, timeline captions, inside-joke star, and letter text
 *  without ever touching the HTML, CSS, or layout logic.
 * ============================================================================
 */
window.BIRTHDAY_CONFIG = {
  // 1. Recipient & Occasion
  recipientFullName: "Dr. Shivani",
  recipientNickname: "Phugu",
  senderName: "Someone Who Adores You",
  birthdayDisplayDate: "December 25, 2026",

  /**
   * Midnight target in local time: YYYY-MM-DDTHH:mm:ss
   * Parsed explicitly as local midnight so 12:00 AM matches her clock.
   */
  targetMidnight: {
    year: 2026,
    month: 12, // 1-12
    day: 25,
    hour: 0,
    minute: 0,
    second: 0,
  },

  // Set true so if she opens the link after 12:00 AM Dec 25, it auto-unlocks smoothly
  autoUnlockWhenPast: true,

  // 2. Entry Gate (Countdown Screen)
  gate: {
    eyebrow: "25 DECEMBER 2026 · MIDNIGHT SURPRISE",
    title: "Wait for the Stars to Align",
    subtitle:
      "Counting the quiet seconds until 12:00 AM for Dr. Shivani — our Phugu ✨",
    previewButtonLabel: "Preview Early",
    unlockedButtonLabel: "It's 12:00 AM — Open Surprise ✨",
    audioHint: "Turn up your volume or tap Music after opening",
  },

  // 3. Hero Section
  hero: {
    badge: "DECEMBER 25, 2026 · FOR DR. SHIVANI",
    headline: "Happy Birthday, Phugu ✨",
    typewriterSubtitle:
      "Counting down every second just to be the first to wish you at 12:00 AM.",
    scrollPrompt: "Scroll to open your surprise",
  },

  // 4. Hidden Star Easter Egg (Clickable bright star in the Hero sky)
  easterEgg: {
    starTooltip: "Tap this bright star ✨",
    title: "A Secret Star Just for Phugu 🌟",
    message:
      "Duniya ke liye aap Dr. Shivani ho, par mere liye hamesha meri pyari si Phugu — aur meri har dua ka sabse khoobsurat hissa. ❤️",
    footnote: "P.S. You found the hidden wishing star!",
  },

  // 5. Audio File (Drop song.mp3 in this same folder)
  audio: {
    musicSrc: "song.mp3",
    musicLabel: "Midnight Melody",
    // If song.mp3 isn't present yet, a gentle Web Audio music-box lullaby plays instead
    useSynthMusicFallback: true,
  },

  // 6. Interactive Story Timeline (The Midnight Journey)
  timeline: {
    eyebrow: "THE MIDNIGHT JOURNEY",
    heading: "Har Ek Pal Jo 12 Baje Tak Le Aaya",
    subheading: "A little story of tonight, leading right to your smile.",
    entries: [
      {
        time: "11:45 PM",
        title: "Waiting by the Clock",
        caption:
          "Ghadi ki suiyan bhi aaj thodi dheere chal rahi hain... bas intezaar hai kab 12 baje aur sabse pehle aapko wish karoon.",
        icon: "clock",
      },
      {
        time: "11:50 PM",
        title: "Starting the Ride with Your Cake & Gift",
        caption:
          "Dreaming about you. Ye Ashti ki Thand usmai ek hath mai cake and ek hath mai apka gift. Yehi khawab tha aur apki ek meethi si hasi",
        icon: "ride",
      },
      {
        time: "11:55 PM",
        title: "A Quiet Prayer Under the Stars",
        caption:
          "Aasmaan ke taaron ke neeche ek khamosh dua maangi hai — Dr. Shivani, aapki zindagi hamesha khushiyon se bhari rahe.",
        icon: "prayer",
      },
      {
        time: "12:00 AM",
        title: "Finally Your Birthday!",
        caption:
          "Aur lo, 12 baj gaye! Happy Birthday meri Phugu ✨ Yeh saari roshni, yeh saare taare, aaj sirf aapke naam.",
        icon: "midnight",
      },
    ],
  },

  // 7. Memory Gallery (Polaroid Style)
  // Place p1.png, p2.jpg, ... in this folder. Optional `objectPosition` adjusts framing (e.g., "50% 15%" for portraits).
  gallery: {
    eyebrow: "POLAROID MEMORIES",
    heading: "Moments That Stay Forever",
    subheading: "Tap any Polaroid to see it closer with a little note.",
    memories: [
      {
        src: "p1.png",
        title: "First Golden Smile",
        date: "Favorite Frame",
        caption:
          "Woh ek muskaan jo poore din ki thakaan ek pal mein mita deti hai. Keep shining always, Phugu!",
        tilt: "3deg",
        objectPosition: "50% 20%",
        theme: "moon",
      },
      {
        src: "p2.jpg",
        title: "Dr. Shivani on Duty",
        date: "So Proud of You",
        caption:
          "White coat mein bhi aur uske bina bhi — aapki dedication aur kindness sabse alag aur sabse khaas hai.",
        tilt: "2.4deg",
        objectPosition: "50% 20%",
        theme: "stars",
      },
      {
        src: "p3.jpg",
        title: "Coffee & Long Talks",
        date: "Unfiltered Laughs",
        caption:
          "Chai-coffee ke saath woh bina kisi wajah wali hasi aur baatein jo kabhi khatam hi na hon.",
        tilt: "-2.2deg",
        objectPosition: "50% 20%",
        theme: "coffee",
      },
      {
        src: "p4.jpg",
        title: "Evening Sky Vibes",
        date: "Golden Hour",
        caption:
          "Shaam ki hawa aur aapki company — kuch pal bina kahe hi sabse khoobsurat yaad ban jaate hain.",
        tilt: "3deg",
        objectPosition: "50% 20%",
        theme: "sunset",
      },
      {
        src: "p5.jpg",
        title: "Little Celebrations",
        date: "Pure Joy",
        caption:
          "Chhoti-chhoti khushiyon ko bhi tyohaar bana dene ka hunar sirf meri Phugu ke paas hai.",
        tilt: "-2.6deg",
        objectPosition: "50% 20%",
        theme: "spark",
      },
      {
        src: "p6.jpg",
        title: "Always Wishing You Well",
        date: "25 Dec 2026",
        caption:
          "Aane wala har saal aapko woh sab de jo aapne chaha hai — aur usse bhi zyada sukoon aur pyaar.",
        tilt: "1.8deg",
        objectPosition: "50% 20%",
        theme: "lantern",
      },
    ],
  },

  // 7B. Reasons I Adore You (Interactive Pop-the-Hearts Section)
  reasons: {
    eyebrow: "LITTLE THINGS ABOUT YOU",
    heading: "Reasons I Adore You",
    subheading: "Each heart hides one. Pop them all.",
    initialPrompt: "Tap a heart ♡",
    completedMessage: "All six found. There are a million more ❤️",
    items: [
      "Your laugh — the real, unfiltered one that lights up the entire room.",
      "How you remember tiny details I casually mentioned weeks ago.",
      "Aap jis tarah har kisi ka dil se khayal rakhti ho — as a daughter, sister & doctor.",
      "The quiet warmth and comfort I feel whenever you’re around.",
      "You stay brave and kind, even on the busiest and toughest days.",
      "Bas aap jaise ho, waise hi perfect ho — meri pyari Phugu ❤️",
    ],
  },

  // 7C. Two Side-by-Side Scratch-to-Reveal Gift Cards
  // Place gift1.jpg and gift2.jpg in this folder to reveal your real gift photos!
  gifts: {
    eyebrow: "A LITTLE SURPRISE FOR YOU",
    heading: "Scratch to Reveal Your Gifts",
    subheading: "Scratch away the gold on both cards to see what’s waiting.",
    footnote: "Tip: Scratch with your finger/mouse, or press Enter on a card.",
    items: [
      {
        src: "GIFT1.png",
        label: "Gift #1",
        caption: "Pehla chhota sa tohfa — picked just to see your bright smile.",
        objectPosition: "50% 20%",
        theme: "giftbox",
      },
      {
        src: "GIFT2.png",
        label: "Gift #2",
        caption: "Aur yeh doosra surprise — kyunki Phugu deserves double magic.",
        objectPosition: "50% 20%",
        theme: "surprise",
      },
    ],
  },

  // 8. Virtual Birthday Cake
  cake: {
    eyebrow: "MAKE A MIDNIGHT WISH",
    heading: "Your Midnight Birthday Cake",
    prompt: "Close your eyes, make a wish, and blow out the candles.",
    hint: "Tap individual candles or press & hold the button below",
    holdButtonLabel: "Hold to Blow Candles",
    revealedTitle: "May every wish you make tonight come true.",
    revealedSubtitle:
      "Hamesha aise hi muskurate raho, Dr. Shivani — the world is brighter with you in it. 🎂✨",
    relightLabel: "Relight Candles",
    candleCount: 5,
  },

  // 9. Sealed Birthday Letter (Wax-Sealed Envelope + Passcode Gate)
  letter: {
    eyebrow: "A LETTER UNDER THE STARS",
    heading: "Open Your Midnight Letter",
    envelopePrompt: "Tap the wax seal to unlock & open",
    sealMonogram: "P",
    passcode: "2512",
    passcodeTitle: "Secret Midnight Passcode",
    passcodeSubtitle: "Enter the 4-digit passcode to open this letter for Phugu ✨",
    passcodeHint: "Hint: Think of your special birthday date (DDMM)",
    salutation: "Happy Birthday Dear Phugu (Dr. Shivani)",
    paragraphs: [
      "Aaj ka din 25 December, bahot hi khas din hai. Kyu ki aaj Santa clause ka birthday jo hai. Hehehehe... !!!! Mazak kar raha tha aaj mere jivan ke sabse karib insan jo mere dil ke bahot karib hai uss precious insan ka birthday hai.",
      "Aap dil ki bahot achi ho shivani, mujhe nahi pata ki log aapke baremai kya soachte apke dost ky soachte hai lekin mere nazariye se aap jaise insan maine puri life mai nahi dekha.",
      "Aap as a daughter bahot ache ho, ek behan bahot achi ho aur aap ek doctor bhi bahot achi ho. Mai bhagwan se pray karunga ki aapka clinic jaldi se khule aur bahot sare patients aaye aur apka clinic ekdam bullet train ki speed se aagye bade.",
      "Aap mere liye bahot zyada important ho. I know hame kuch dino se kuch thik nahi chal raha hai but mere man mai jo hai mai usko zyada din tak nahi rok sakta. Mai bas chahta hu ki aap bahot zyada tarraki kare aage bade life mai hamesha kush rahe apko chhahiye bhagwan apko sab de.",
      "Akhri mai ek chij jo mujhe pata hai maine bahot din se nahi bola wo ye hai ki mai tumase bahot pyar karta hu. I LOVE YOU SO MUCH PHUGU. Wish you a very happy, exciting, loving, caring and enjoying new year.",
    ],
    closing: "Wishing You With Lots of Love",
    signature: "Your Phugu",
  },

  // 10. Final Surprise Card & Replay
  finale: {
    eyebrow: "UNTIL THE NEXT STARRY NIGHT",
    heading: "Happy Birthday Once Again, Phugu 💛",
    message:
      "Chahe kitni bhi doori ho ya kitna bhi busy din ho, ek dua aur ek smile hamesha aapke saath hai. Stay blessed, Dr. Shivani.",
    hugButtonLabel: "Tap for One Last Hug ✨",
    replayButtonLabel: "Replay Surprise",
    hugResponses: [
      "Sending the warmest midnight hug to you, Phugu! 🤗💛",
      "Aap hamesha aise hi chamakti raho, Dr. Shivani ✨",
      "Ek aur dher saara pyaar aur golden sparkles sirf aapke liye 🌟",
      "May your 2027 be full of magic, laughter & peace ❤️",
    ],
  },
};

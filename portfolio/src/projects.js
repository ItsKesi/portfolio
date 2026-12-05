export const projects = [
  {
    id: "backdrop",
    title: "BackdropAI",
    category: "vision",
    kind: "Computer vision",
    summary:
      "Swaps the background in a live webcam feed for a picture of Mount Everest.",
    stack: ["Python", "MediaPipe", "OpenCV"],
    repo: "https://github.com/ItsKesi/backdrop-ai",
    notes: [
      {
        title: "What I changed",
        text: "The first version only swapped out red pixels. I used MediaPipe to find the person in each frame, so the app works in a regular room. You can still use the original mode with a red backdrop.",
      },
      {
        title: "How it looks",
        text: "I tested it with a live webcam. It follows you when you move, although fast movements can make the edges around your hair and shoulders look soft.",
      },
    ],
  },
  {
    id: "gesture",
    title: "GestureSnap",
    category: "vision",
    kind: "Computer vision",
    summary:
      "Takes a screenshot when you curl your fingers in front of your webcam.",
    stack: ["Python", "MediaPipe", "PyAutoGUI"],
    repo: "https://github.com/ItsKesi/gesturesnap",
    notes: [
      {
        title: "How it works",
        text: "MediaPipe tracks your hand. I check the angles of your finger joints to tell when your fingers are curled.",
      },
      {
        title: "One shot at a time",
        text: "The app saves one screenshot to your computer, then waits for you to open your hand before taking another.",
      },
    ],
  },
  {
    id: "preview",
    title: "GestureSnap Preview",
    category: "vision",
    kind: "Computer vision",
    summary:
      "Shows the screenshot as soon as you take it, while the webcam keeps tracking your hand.",
    stack: ["Python", "OpenCV", "MediaPipe"],
    repo: "https://github.com/ItsKesi/gesturesnap-preview",
    notes: [
      {
        title: "What I added",
        text: "I wanted to see what the app had captured without opening a folder. This version opens a smaller preview right after you take the shot.",
      },
      {
        title: "One thing I noticed",
        text: "If the preview is still open when you take another screenshot, it can show up in the new one.",
      },
    ],
  },
  {
    id: "folio",
    title: "This portfolio",
    category: "web",
    kind: "Web development",
    summary:
      "My portfolio, built with React and a couple of graphics experiments.",
    stack: ["React", "Canvas", "CSS"],
    notes: [
      {
        title: "How I made the portrait",
        text: "I sample the brightness of the sculpture image to decide which characters to draw. You can switch to dots to see the same image another way.",
      },
      {
        title: "The playground",
        text: "The black hole is a set of rings made from text. The slider changes how much the rings bend, and you can pause the animation whenever you like.",
      },
    ],
  },
];

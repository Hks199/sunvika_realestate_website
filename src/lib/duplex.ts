/* ───────── Duplex walkthrough (home page, first section) ─────────
   A room-by-room presentation of a large modern duplex, in the order you would walk it:
   arrival → ground floor → staircase → first floor → evening outside.

   These are SAMPLE photos from Unsplash (free for commercial use under the Unsplash License),
   not a Sunvika property, and the section says so. To show one of your own homes, replace each
   `image` with your photo's address (for example an upload from the admin panel's Media page)
   and update the names and text.

   `move` is the slow camera motion used while the scene is on screen. */

export type DuplexMove = "in" | "out" | "left" | "right" | "up";
export type DuplexScene = {
  id: string;
  name: string;
  floor: "Outside" | "Ground floor" | "Staircase" | "First floor";
  text: string;
  image: string;
  /** Focal point kept in frame on narrow (phone) screens, as CSS object-position. */
  focus?: string;
  move: DuplexMove;
};

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

export const duplexScenes: DuplexScene[] = [
  {
    id: "arrival",
    name: "Arrival",
    floor: "Outside",
    text: "A crisp white duplex set behind a landscaped pool deck.",
    image: unsplash("photo-1613977257363-707ba9348227"),
    move: "in",
  },
  {
    id: "living",
    name: "Double-height living",
    floor: "Ground floor",
    text: "Tall glazing and a floating staircase fill the living room with light.",
    image: unsplash("photo-1600566753086-00f18fb6b3ea"),
    focus: "60% 50%",
    move: "left",
  },
  {
    id: "lounge",
    name: "Family lounge",
    floor: "Ground floor",
    text: "Warm timber, soft seating and an easy flow to the garden.",
    image: unsplash("photo-1600607687939-ce8a6c25118c"),
    move: "right",
  },
  {
    id: "dining",
    name: "Dining",
    floor: "Ground floor",
    text: "An eight-seat dining room made for long family dinners.",
    image: unsplash("photo-1617806118233-18e1de247200"),
    move: "out",
  },
  {
    id: "kitchen",
    name: "Kitchen",
    floor: "Ground floor",
    text: "A clean island kitchen with breakfast seating for four.",
    image: unsplash("photo-1600585152220-90363fe7e115"),
    focus: "40% 50%",
    move: "in",
  },
  {
    id: "staircase",
    name: "To the first floor",
    floor: "Staircase",
    text: "An open-riser stair beside full-height glass and the pool.",
    image: unsplash("photo-1600573472550-8090b5e0745e"),
    move: "up",
  },
  {
    id: "bedroom",
    name: "Master bedroom",
    floor: "First floor",
    text: "A quiet suite with a statement headboard and layered lighting.",
    image: unsplash("photo-1616594039964-ae9021a400a0"),
    move: "left",
  },
  {
    id: "bath",
    name: "Master bath",
    floor: "First floor",
    text: "A freestanding tub, twin basins and a wall of greenery.",
    image: unsplash("photo-1620626011761-996317b8d101"),
    move: "right",
  },
  {
    id: "evening",
    name: "Evening",
    floor: "Outside",
    text: "After dark, warm light spills across the lawn.",
    image: unsplash("photo-1600585154340-be6161a56a0c"),
    move: "out",
  },
];

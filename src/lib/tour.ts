/* ───────── 360° duplex tour (home hero) ─────────
   360° panoramas live in /public/tour (4096 px for desktop, -sm 2048 px for phones).
   These are SAMPLE rooms (CC0 panoramas from Poly Haven, polyhaven.com), not a Sunvika
   property. Swap in 360° photos of your own homes by keeping the same file names, then
   adjust the angles below.

   Angles are degrees across the panorama image: 0 = left edge, 180 = centre, 360 = right
   edge. Pitch is up (+) / down (−) from the horizon. */

export type TourExit = { to: number; yaw: number; pitch: number; label: string };
export type TourRoom = {
  id: string;
  name: string;
  floor: string;
  text: string;
  startYaw: number;
  exits: TourExit[]; // exits[0] is the one the auto-tour walks through
};

export const tourRooms: TourRoom[] = [
  {
    id: "arrival",
    name: "Arrival",
    floor: "Outside",
    text: "A landscaped forecourt and a covered terrace welcome you home.",
    startYaw: 205,
    exits: [{ to: 1, yaw: 205, pitch: -2, label: "Enter the house" }],
  },
  {
    id: "great-room",
    name: "Great room",
    floor: "Ground floor",
    text: "A double-height living space with tall windows and natural light.",
    startYaw: 190,
    exits: [{ to: 2, yaw: 70, pitch: -3, label: "Family lounge" }],
  },
  {
    id: "lounge",
    name: "Family lounge",
    floor: "Ground floor",
    text: "A cosy lounge with deep sofas, made for evenings together.",
    startYaw: 235,
    exits: [{ to: 3, yaw: 65, pitch: -4, label: "Kitchen & family room" }],
  },
  {
    id: "kitchen",
    name: "Open-plan family room",
    floor: "Ground floor",
    text: "Kitchen, day bed and lounge flow together in one bright, open space.",
    startYaw: 300,
    exits: [{ to: 4, yaw: 200, pitch: 0, label: "Upstairs to the master suite" }],
  },
  {
    id: "master-suite",
    name: "Master suite",
    floor: "First floor",
    text: "Glass walls frame the valley view, with a breakfast table by the stove.",
    startYaw: 180,
    exits: [{ to: 5, yaw: 305, pitch: -4, label: "Guest suite" }],
  },
  {
    id: "guest-suite",
    name: "Guest suite",
    floor: "First floor",
    text: "A calm, hotel-style bedroom with its own sea-facing windows.",
    startYaw: 285,
    exits: [
      { to: 6, yaw: 8, pitch: -3, label: "Bathroom" },
      { to: 7, yaw: 215, pitch: -2, label: "Balcony" },
    ],
  },
  {
    id: "bath",
    name: "Master bath",
    floor: "First floor",
    text: "A soaking tub under a skylight, finished in calm, natural tones.",
    startYaw: 190,
    exits: [{ to: 7, yaw: 275, pitch: -2, label: "Out to the balcony" }],
  },
  {
    id: "balcony",
    name: "Sea-view balcony",
    floor: "First floor",
    text: "An open balcony with uninterrupted views to the coast.",
    startYaw: 290,
    exits: [{ to: 8, yaw: 280, pitch: -12, label: "Down to the garden" }],
  },
  {
    id: "evening",
    name: "Evening",
    floor: "Outside",
    text: "The house at dusk, seen from the garden.",
    startYaw: 165,
    exits: [{ to: 0, yaw: 165, pitch: -3, label: "Start the tour again" }],
  },
];

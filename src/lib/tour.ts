/* ───────── 3D villa tour (home hero) ─────────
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
  text: string;
  startYaw: number;
  exits: TourExit[]; // exits[0] is the one the auto-tour walks through
};

export const tourRooms: TourRoom[] = [
  {
    id: "arrival",
    name: "Arrival",
    text: "A landscaped forecourt and a timeless façade welcome you home.",
    startYaw: 150,
    exits: [{ to: 1, yaw: 186, pitch: -4, label: "Enter the house" }],
  },
  {
    id: "entrance",
    name: "Entrance hall",
    text: "Vaulted ceilings, inlaid parquet and natural light from end to end.",
    startYaw: 150,
    exits: [
      { to: 2, yaw: 206, pitch: -2, label: "Living & dining" },
      { to: 0, yaw: 30, pitch: -2, label: "Back outside" },
    ],
  },
  {
    id: "living",
    name: "Living & dining",
    text: "Open-plan living that flows straight onto a sea-view balcony.",
    startYaw: 110,
    exits: [
      { to: 3, yaw: 18, pitch: -2, label: "Master suite" },
      { to: 5, yaw: 168, pitch: -4, label: "Balcony" },
    ],
  },
  {
    id: "bedroom",
    name: "Master suite",
    text: "A calm, hotel-style bedroom with cove lighting and a quiet study corner.",
    startYaw: 175,
    exits: [
      { to: 4, yaw: 345, pitch: -2, label: "Spa bathroom" },
      { to: 2, yaw: 68, pitch: -2, label: "Back to living" },
    ],
  },
  {
    id: "bathroom",
    name: "Spa bathroom",
    text: "Rain shower, soaking tub and a skylight right above the bath.",
    startYaw: 120,
    exits: [{ to: 5, yaw: 282, pitch: -2, label: "Sea-view terrace" }],
  },
  {
    id: "terrace",
    name: "Sea-view terrace",
    text: "Al fresco dining with uninterrupted views all the way to the coast.",
    startYaw: 215,
    exits: [{ to: 0, yaw: 125, pitch: -2, label: "Start the tour again" }],
  },
];

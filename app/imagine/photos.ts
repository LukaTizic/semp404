export type Photo = {
  src: string;
  title: string;
  alt: string;
  width: number;
  height: number;
};

// Served exactly as signed (no Next image optimisation, which would recompress them).
// The first one is the wide feature photo at the top of the page. The rest fill the grid's
// columns top to bottom in this order, arranged so the three columns end close together:
// two tall shots | three wide ones | the night shot and a wide one.
export const photos: Photo[] = [
  {
    src: "/photography/valley-road.jpg",
    title: "Valley road",
    alt: "A road winding through a green valley of autumn trees, with forested hills under wispy clouds and blue sky",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photography/red-canopy.jpg",
    title: "Red canopy",
    alt: "Looking straight down on green treetops broken by bright red and orange crowns",
    width: 1200,
    height: 1600,
  },
  {
    src: "/photography/waterfall.jpg",
    title: "Una waterfall",
    alt: "Small waterfalls on the Una river spilling over mossy rocks into a deep green pool below autumn woods",
    width: 1736,
    height: 2108,
  },
  {
    src: "/photography/autumn-fog.jpg",
    title: "Autumn fog",
    alt: "Fog drifting over a valley of red, orange and yellow trees, with a village and mountains beyond",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photography/forest-from-above.jpg",
    title: "Forest from above",
    alt: "A forest seen from directly above: dark green pines among yellow, orange and purple leaves",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photography/village-in-the-clouds.jpg",
    title: "Village in the clouds",
    alt: "A village road leading to a white church tower among autumn colours, with low cloud on the hill",
    width: 1600,
    height: 1200,
  },
  {
    src: "/photography/night-lights.jpg",
    title: "Night lights",
    alt: "Town lights reflected in a dark river at night, with a small boat in the foreground",
    width: 1568,
    height: 2352,
  },
  {
    src: "/photography/storm-clouds.jpg",
    title: "Storm clouds",
    alt: "Heavy grey clouds rolling over autumn-coloured mountains, with mist on the highest peak and forest below",
    width: 1600,
    height: 1200,
  },
];

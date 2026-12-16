// Cities Aurum Reality operates in. Order matters: it's the order used in copy.
export const CITIES = ["Hyderabad", "Bangalore", "Chennai"] as const;
export type City = (typeof CITIES)[number];

/** "Hyderabad, Bangalore and Chennai" */
export const CITY_LIST = `${CITIES.slice(0, -1).join(", ")} and ${CITIES[CITIES.length - 1]}`;
/** "Hyderabad, Bangalore & Chennai" (titles, where space is tight) */
export const CITY_LIST_SHORT = `${CITIES.slice(0, -1).join(", ")} & ${CITIES[CITIES.length - 1]}`;

export const CITY_REGION: Record<string, string> = {
  Hyderabad: "Telangana",
  Bangalore: "Karnataka",
  Chennai: "Tamil Nadu",
};

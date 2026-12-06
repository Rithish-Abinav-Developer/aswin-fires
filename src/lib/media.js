// Helpers that build URL-safe paths into /public/seed-assets. Folder and file names contain
// spaces, commas and "&", so every segment is encoded with encodeURIComponent.
const seed = (folder, file) => `/seed-assets/${encodeURIComponent(folder)}/${encodeURIComponent(file)}`;

/** Product & project photo */
export const P = (file) => seed("Product and project Image", file);
/** Client logo */
export const L = (file) => seed("client logos", file);
/** Certificate PDF */
export const C = (file) => seed("Certificate", file);
/** Unsplash stock photo (always shown with a dark/brand overlay) */
export const U = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2400&q=80`;

/** Stock imagery used where the content doc asks for a photo we don't have yet. */
export const stock = {
  teamPPE: U("photo-1759922378222-47ad736a174d"),
  cctvRoom: U("photo-1794941206650-161d3e9c760b"),
  cableTrays: U("photo-1785682117611-586d39bfd5f2"),
  hospital: U("photo-1519494026892-80bbd2d6fd0d"),
  substation: U("photo-1780396140802-52309c205050"),
  transformer: U("photo-1509390144018-eeaf65052242"),
  factory: U("photo-1581091212991-8891c7d4bd9b"),
  dataCentre: U("photo-1506399558188-acca6f8cbf41"),
  serverRoom: U("photo-1564457461758-8ff96e439e83"),
  hotel: U("photo-1621293954908-907159247fc8"),
  refinery: U("photo-1786532852011-443cba5dc9fe"),
  residential: U("photo-1786457070788-e1b8b3d5e8f9"),
  campus: U("photo-1562774053-701939374585"),
  warehouse: U("photo-1771530789155-b1f03fbf82b5"),
  inspection: U("photo-1772299121503-cd62a57e3a26"),
  turnstiles: U("photo-1760917678680-dd0481e426f3"),
  cardReader: U("photo-1754494977436-a5c202306fe4"),
};

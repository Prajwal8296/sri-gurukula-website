import {
  school,
  stats,
  programs,
  values,
  facilities,
  sports,
  eventPhotos,
  hostelGroups,
} from "../site";
import type { Content } from "./schema";

export const defaultContent: Content = {
  school,
  hero: {
    headline: "Rooted in values. Ready for the world.",
    lede: "A co-educational day and residential school in Davangere for children aged 5 to 18, blending gurukula tradition with modern CBSE academics since 2008.",
  },
  films: { campus: "", admission: "" },
  stats,
  programs,
  values,
  facilities,
  sports,
  eventPhotos,
  hostelGroups,
};

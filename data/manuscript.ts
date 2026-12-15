import { ManuscriptStore } from "@/types/manuscript";

export const initialManuscriptStore: ManuscriptStore = {
  manuscript: {
    id: 1,
    childrenIds: ["part:1", "chapter:3"],
  },
  parts: {
    1: {
      id: 1,
      title: "Part I: The Crossing",
      chapterIds: [1, 2],
    },
  },
  chapters: {
    1: {
      id: 1,
      title: "Chapter 1: Departure",
      sceneIds: [10, 11],
    },
    2: {
      id: 2,
      title: "Chapter 2: Open Water",
      sceneIds: [12],
    },
    3: {
      id: 3,
      title: "Epilogue: Harbor Lights",
      sceneIds: [13],
    },
  },
  scenes: {
    10: {
      id: 10,
      title: "Packing the Satchel",
      text: "Clara checked the brass compass twice before locking the cabin door.",
      summary: "Clara prepares to leave town before dawn.",
      status: "final",
    },
    11: {
      id: 11,
      title: "Last Ferry",
      text: "Engine vibration hummed through the floorboards as the dock fell away.",
      status: "revised",
    },
    12: {
      id: 12,
      title: "Squall Line",
      text: "Dark clouds rolled over the ridge just as the wind shifted north.",
      status: "draft",
    },
    13: {
      id: 13,
      title: "Return",
      text: "A single lantern burned at the end of the pier.",
      status: "draft",
    },
  },
};

export type SelectedWorkMedia =
  | { type: "video"; src: string }
  | { type: "image"; src: string; alt: string };

export type SelectedWorkItem = {
  id: string;
  jobName: string;
  suburb: string;
  state: "VIC";
  serviceTags: string[];
  scope: string;
  media: SelectedWorkMedia;
};

export const selectedWork: SelectedWorkItem[] = [
  {
    id: "ashton-dual-occupancy",
    jobName: "Ashton Dual Occupancy",
    suburb: "Ashton",
    state: "VIC",
    serviceTags: ["Framing", "Lock-up", "Cladding"],
    scope: "Dual occupancy build — framing, lock-up and cladding.",
    media: {
      type: "video",
      src: "/media/selected-work/ashton-dual-occupancy.mp4",
    },
  },
  {
    id: "doncaster-dual-occupancy",
    jobName: "Doncaster Dual Occupancy",
    suburb: "Doncaster",
    state: "VIC",
    serviceTags: ["Framing", "Lock-up", "Cladding"],
    scope: "Dual occupancy construction — structure through to lock-up.",
    media: {
      type: "video",
      src: "/media/selected-work/doncaster-dual-occupancy.mp4",
    },
  },
];

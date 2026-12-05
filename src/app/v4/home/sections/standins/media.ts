// STAND-IN for lane 4 src/app/v4/media.generated.ts (same type and export names). Every id is
// ready: false until lane 4 lands; ScreenVideo then renders a --card box of the right aspect.

export type MediaId =
  | 'V01'
  | 'V02'
  | 'V03'
  | 'V04'
  | 'V05'
  | 'V06'
  | 'V07'
  | 'V08'
  | 'V09'
  | 'V10'
  | 'V11'
  | 'V12'
  | 'V13'
  | 'V14'
  | 'V15'
  | 'V16'
  | 'V17'
  | 'V18'
  | 'V19'
  | 'V20'
  | 'V21'
  | 'V22'
  | 'V23'
  | 'V24'
  | 'V25';

export type Media = {
  id: MediaId; w: number; h: number; dur: number; ready: boolean;
  webm: string; mp4: string; poster: string; poster360: string; alt: string; bytes: { webm: number; mp4: number };
};

const entry = (id: MediaId, alt: string, w = 720, h = 1566): Media => ({
  id, w, h, dur: 6, ready: false, alt,
  webm: `/v4/video/${id}.webm`, mp4: `/v4/video/${id}.mp4`,
  poster: `/v4/poster/${id}.webp`, poster360: `/v4/poster/${id}-360.webp`,
  bytes: { webm: 0, mp4: 0 },
});

export const MEDIA: Record<MediaId, Media> = {
  V01: entry('V01', "A bench press set logged in the workout tracker: last time filled in, 102.5 kg entered, set done and the rest timer starts."),
  V02: entry('V02', "A set beats the estimated max and the gold record mark lands on the row."),
  V03: entry('V03', "The rest timer runs, then the set and rest show on the lock screen."),
  V04: entry('V04', "Plate math for 142.5 kg shows the plates for each side."),
  V05: entry('V05', "The finished workout opens its report with what moved since last time."),
  V06: entry('V06', "Zeno is asked why the bench has stalled and answers from the last weeks of training."),
  V07: entry('V07', "Zeno is asked to log 3 eggs and 2 slices of toast, asks to confirm, and logs them with Undo."),
  V08: entry('V08', "Zeno builds a 4-day split and the lifter confirms it."),
  V09: entry('V09', "Zeno answers a food question with numbers in the lifter's own units."),
  V10: entry('V10', "The bench press estimated max trend, from 3 months to a year."),
  V11: entry('V11', "The body map shows sets per muscle this week, front then back."),
  V12: entry('V12', "The consistency matrix and the current streak."),
  V13: entry('V13', "The monthly recap, first three panes."),
  V14: entry('V14', "The plans library: open Upper Lower 4x, read why it works and its references, then apply it."),
  V15: entry('V15', "A food search for greek yogurt, a brand label picked, the portion set and the macros update."),
  V16: entry('V16', "A run being recorded live with GPS."),
  V17: entry('V17', "A finished run: route map, splits, grade-adjusted pace and best efforts."),
  V18: entry('V18', "A run route replayed as a video."),
  V19: entry('V19', "The steps goal ring and the year calendar."),
  V20: entry('V20', "The weight trend, then a progress photo comparison."),
  V21: entry('V21', "The supplements tray and a dose being logged."),
  V22: entry('V22', "The powerlifting attempt board on meet day."),
  V23: entry('V23', "A Hevy export imported, exercise names matched, and done."),
  V24: entry('V24', "The web app split editor on a desktop browser.", 1280, 800),
  V25: entry('V25', "The community feed and a group."),
};

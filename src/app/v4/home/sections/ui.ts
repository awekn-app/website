// The ONE seam between lane 2 (home sections, patterns) and lane 1 (v4/ui) and lane 4 (media manifest).
// Lane 1 and lane 4 had not landed when lane 2 was built, so every name below points at a minimal local
// stand-in in ./standins with the PLAN.md names and values. At merge, repoint these exports at
// ../../ui/* and ../../media.generated, set TOKENS_SCOPE to "" (tokens.css is global), and delete ./standins.
export { Button, StoreCTA, Tray, Footnote, TOKENS_SCOPE } from "./standins/Static";
export { Reveal } from "./standins/Reveal";
export { ScreenVideo } from "./standins/ScreenVideo";
export { useCalm, isCalm, observeLive } from "./standins/motion";
export { MEDIA, type MediaId, type Media } from "./standins/media";

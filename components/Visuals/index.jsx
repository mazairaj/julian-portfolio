// Built-in-code images, keyed by the manifest ID in content/images.js.
// Static images are server-rendered SVG/HTML (no client JS). Interactive demos are split into their own
// chunks by the client-side loader in Interactive.jsx, so only the case study that shows one downloads it.
import Interactive from "./Interactive";

import Work1Cover from "./Work1Cover";
import Work1EditorLoop from "./Work1EditorLoop";
import { Work1Flow, Work1Criteria } from "./Work1Figures";
import { Work2Cover, Work2Sequence, Work2Presenter } from "./Work2";
import { Work3Cover, Work3Zoom } from "./Work3";
import { Work2Connection, Work3Layers, Work3Frames } from "./Work23Extras";
import { Work5Cover } from "./Enterprise";
import { Work4Flow, Work5Map } from "./Work45Figures";
import { Work4Risk, Work4Kpi, Work4Cover } from "./Work4Screens";
import { Work4Decide, Work5Library } from "./Work45Decide";

const demo = (id) => {
  const Demo = ({ alt }) => <Interactive id={id} alt={alt} />;
  Demo.displayName = `Demo(${id})`;
  return Demo;
};

export const VISUALS = {
  "work-1": Work1Cover,
  "work-1-home": Work1EditorLoop,
  "work-1-a": Work1Flow,
  "work-1-b": demo("work-1-b"),
  "work-1-c": Work1Criteria,
  "work-1-d": demo("work-1-d"),
  "work-1-e": Work1EditorLoop,
  "work-2": Work2Cover,
  "work-2-a": demo("work-2-a"),
  "work-2-b": Work2Sequence,
  "work-2-c": Work2Presenter,
  "work-2-d": Work2Connection,
  "work-3": Work3Cover,
  "work-3-a": demo("work-3-a"),
  "work-3-b": Work3Zoom,
  "work-3-c": demo("work-3-c"),
  "work-3-d": Work3Layers,
  "work-3-e": Work3Frames,
  "work-4": Work4Cover,
  "work-4-a": Work4Flow,
  "work-4-b": demo("work-4-b"),
  "work-4-c": Work4Risk,
  "work-4-d": demo("work-4-d"),
  "work-4-e": demo("work-4-e"),
  "work-4-f": Work4Kpi,
  "work-4-g": Work4Decide,
  "work-5": Work5Cover,
  "work-5-a": Work5Map,
  "work-5-b": Work5Library,
};

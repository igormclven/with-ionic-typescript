import {
  accessibilityOutline,
  addOutline,
  albumsOutline,
  appsOutline,
  arrowBackOutline,
  arrowForwardOutline,
  arrowUndoOutline,
  batteryFullOutline,
  bookOutline,
  cardOutline,
  cellularOutline,
  checkmarkDoneOutline,
  checkmarkOutline,
  chevronBackOutline,
  chevronDownOutline,
  chevronForwardOutline,
  closeCircleOutline,
  closeOutline,
  codeSlashOutline,
  colorPaletteOutline,
  compassOutline,
  constructOutline,
  contrastOutline,
  copyOutline,
  cubeOutline,
  documentTextOutline,
  extensionPuzzleOutline,
  flashOutline,
  flaskOutline,
  gitBranchOutline,
  gridOutline,
  handLeftOutline,
  homeOutline,
  informationCircleOutline,
  layersOutline,
  leafOutline,
  listOutline,
  logoGithub,
  logoNpm,
  logoReact,
  menuOutline,
  moonOutline,
  openOutline,
  partlySunnyOutline,
  phonePortraitOutline,
  radioButtonOnOutline,
  refreshOutline,
  rocketOutline,
  saveOutline,
  searchOutline,
  shieldCheckmarkOutline,
  sparklesOutline,
  speedometerOutline,
  sunnyOutline,
  terminalOutline,
  textOutline,
  toggleOutline,
  trailSignOutline,
  trashOutline,
  warningOutline,
  wifiOutline,
} from "ionicons/icons";

const ICONS = {
  accessibilidad: accessibilityOutline,
  add: addOutline,
  albums: albumsOutline,
  apps: appsOutline,
  arrowBack: arrowBackOutline,
  arrowForward: arrowForwardOutline,
  arrowUndo: arrowUndoOutline,
  battery: batteryFullOutline,
  book: bookOutline,
  card: cardOutline,
  cellular: cellularOutline,
  checkDone: checkmarkDoneOutline,
  check: checkmarkOutline,
  chevronBack: chevronBackOutline,
  chevronDown: chevronDownOutline,
  chevronForward: chevronForwardOutline,
  closeCircle: closeCircleOutline,
  close: closeOutline,
  code: codeSlashOutline,
  compass: compassOutline,
  construct: constructOutline,
  contrast: contrastOutline,
  copy: copyOutline,
  cube: cubeOutline,
  document: documentTextOutline,
  extension: extensionPuzzleOutline,
  flash: flashOutline,
  flask: flaskOutline,
  git: gitBranchOutline,
  github: logoGithub,
  grid: gridOutline,
  hand: handLeftOutline,
  home: homeOutline,
  info: informationCircleOutline,
  layers: layersOutline,
  leaf: leafOutline,
  list: listOutline,
  menu: menuOutline,
  moon: moonOutline,
  npm: logoNpm,
  open: openOutline,
  palette: colorPaletteOutline,
  partlySunny: partlySunnyOutline,
  phone: phonePortraitOutline,
  react: logoReact,
  radio: radioButtonOnOutline,
  refresh: refreshOutline,
  rocket: rocketOutline,
  save: saveOutline,
  search: searchOutline,
  shield: shieldCheckmarkOutline,
  sparkles: sparklesOutline,
  speedometer: speedometerOutline,
  sunny: sunnyOutline,
  terminal: terminalOutline,
  text: textOutline,
  toggle: toggleOutline,
  trail: trailSignOutline,
  trash: trashOutline,
  warning: warningOutline,
  wifi: wifiOutline,
} as const;

export type GlyphName = keyof typeof ICONS;

function extractInner(dataUri: string): string {
  let svg = dataUri;
  try {
    svg = decodeURIComponent(dataUri);
  } catch {
    // Keep raw URI if decoding fails.
  }
  const match = /<svg[^>]*>([\s\S]*)<\/svg>/i.exec(svg);
  const inner = match?.[1] ?? "";
  return inner
    .replace(
      /class='ionicon-fill-none ionicon-stroke-width'/g,
      'fill="none" stroke="currentColor" stroke-width="32"',
    )
    .replace(/class='ionicon-fill-none'/g, 'fill="none" stroke="currentColor" stroke-width="32"')
    .replace(/class='ionicon-stroke-width'/g, 'stroke-width="32"')
    .replace(/ class='ionicon'/g, "");
}

const GLYPH_PATHS: Record<GlyphName, string> = Object.fromEntries(
  Object.entries(ICONS).map(([name, icon]) => [name, extractInner(icon)]),
) as Record<GlyphName, string>;

export interface GlyphProps {
  name: GlyphName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}

export function Glyph({
  name,
  size = 20,
  className,
  strokeWidth = 32,
}: GlyphProps): React.ReactElement {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      width={size}
      height={size}
      fill="currentColor"
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
      className={className}
      dangerouslySetInnerHTML={{ __html: GLYPH_PATHS[name] }}
    />
  );
}

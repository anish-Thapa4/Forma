import type {
  ComponentPropsWithoutRef,
  ReactElement,
  ReactNode,
  RefObject,
} from "react";
export type Size = "sm" | "md" | "lg";
export type ActionProps = ComponentPropsWithoutRef<"button"> & {
  tooltip?: string;
  tooltipSide?: "side" | "bottom";
};
export type ButtonProps = ActionProps & { variant?: string };
export function Action(props: ActionProps): ReactElement;
export function Button(props: ButtonProps): ReactElement;
export function Checkbox(
  props: ComponentPropsWithoutRef<"input">,
): ReactElement;
export function Radio(props: ComponentPropsWithoutRef<"input">): ReactElement;
export interface ToggleProps {
  shortTooltip?: boolean;
  label: string;
  value: boolean;
  onChange: (value: boolean) => void;
  size?: Size;
}
export function Toggle(props: ToggleProps): ReactElement;
export interface ChoiceProps<T extends string = string> {
  shortTooltip?: boolean;
  label: string;
  values: readonly T[];
  value: T;
  onChange: (value: NoInfer<T>) => void;
}
export interface NavigationProps<
  T extends string = string,
> extends ChoiceProps<T> {
  icons?: readonly ReactNode[];
  sticky?: boolean;
  scrollRef?: RefObject<HTMLElement | null>;
}
export function SelectionGroup<const T extends string>(
  props: NavigationProps<T> & { navigation?: boolean },
): ReactElement;
export function Navigation<const T extends string>(
  props: NavigationProps<T>,
): ReactElement;
export function Segments<const T extends string>(
  props: ChoiceProps<T> & { icons?: readonly ReactNode[] },
): ReactElement;
export interface DropdownProps<
  T extends string = string,
> extends ChoiceProps<T> {
  variant?: "Automatic" | "Compact menu" | "Picker sheet";
  descriptions?: Partial<Record<T, string>>;
}
export function Dropdown<const T extends string>(
  props: DropdownProps<T>,
): ReactElement;
export function Dialog(props: {
  title: string;
  close: () => void;
  variant?: string;
  children: ReactNode | ((dismiss: () => void) => ReactNode);
}): ReactElement;
export function AppShell(props: {
  layout?: "dashboard" | "workspace" | "directory" | "reader";
  navigation?: ReactNode;
  children: ReactNode;
}): ReactElement;
export function Badge(props: { children: ReactNode }): ReactElement;
export function Notice(props: {
  title: string;
  children: ReactNode;
  onDismiss?: () => void;
}): ReactElement;
export function Accordion(props: {
  items: readonly { title: string; content: ReactNode }[];
}): ReactElement;
export function Progress(props: {
  label: string;
  value: number;
  max?: number;
}): ReactElement;
export function Pagination(props: {
  page: number;
  total: number;
  onChange: (page: number) => void;
}): ReactElement;
export function Loading(props: { label?: string; size?: Size }): ReactElement;
export function Skeleton(props: { lines?: number }): ReactElement;
export interface LinkItem {
  label: string;
  href: string;
}
export function Footer(props: {
  label?: string;
  links?: readonly LinkItem[];
  children: ReactNode;
}): ReactElement;
export function Breadcrumbs(props: {
  label?: string;
  items: readonly (LinkItem | { label: string; onClick: () => void })[];
  current: string;
}): ReactElement;
export function EmptyState(props: {
  title: string;
  children?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}): ReactElement;
export type Font =
  | "Instrument Sans"
  | "Bricolage Grotesque"
  | "Manrope"
  | "Source Serif 4"
  | "DM Sans"
  | "Inter";
export const fonts: readonly Font[];
export const accents: Record<
  "purple" | "blue" | "green" | "orange" | "red" | "mono",
  string
>;
export interface Appearance {
  mode: "system" | "light" | "dark";
  design: "Classic" | "Frosted" | "Brutalism" | "Terrace" | "Gazette";
  accent: keyof typeof accents;
  headingFont: Font;
  bodyFont: Font;
  still: boolean;
}
export const defaults: Appearance;
export const options: { [K in keyof Appearance]: readonly Appearance[K][] };
export function apply(appearance: Appearance): void;
export function pack(appearance: Appearance): string;
export function parse(raw: string): Appearance;
export function load(key: string): Appearance;
export function reducedMotion(): boolean;
export function scrollBehavior(): "instant" | "smooth";
export function useIndicator(
  selection: string | null,
): RefObject<HTMLElement | null>;
export function revealOnEntry(node: HTMLElement | null): void | (() => void);

export interface AppStorage<T extends object> {
  readonly key: string;
  read<K extends keyof T & string>(field: K): T[K] | undefined;
  read<K extends keyof T & string>(field: K, fallback: T[K]): T[K];
  save<K extends keyof T & string>(field: K, value: T[K]): boolean;
  subscribe(listener: () => void): () => void;
}
export function createStorage<T extends object = Record<string, unknown>>(
  key: string,
  options?: StorageOptions<T>,
): AppStorage<T>;
export interface StorageOptions<T extends object> {
  cache?: readonly (keyof T & string)[];
  scope?: "local" | "session";
}
export function createSiteStorage<T extends object = Record<string, unknown>>(
  site: string,
  options?: StorageOptions<T> & { section?: string; version?: number },
): AppStorage<T>;
export type SearchFieldProps = Omit<
  ComponentPropsWithoutRef<"input">,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  label: string;
  value: string;
  onChange: (value: string) => void;
  ref?: import("react").Ref<HTMLInputElement>;
};
export function SearchField(props: SearchFieldProps): ReactElement;

import type { IconName } from "./icon-names.js";
export type { IconName };
export interface IconProps {
  name: IconName;
  filled?: boolean;
  size?: number | string;
  label?: string;
  color?: string;
  className?: string;
}
export function Icon(props: IconProps): ReactElement;

export interface SliderProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  format?: (value: number) => string;
  name?: string;
  disabled?: boolean;
}
export function Slider(props: SliderProps): ReactElement;
export function configurePerch(options?: { intensity?: number }): void;
export function Card(props: {
  children: ReactNode;
  label?: string;
  className?: string;
  onMove?: (delta: { x: number; y: number }) => void;
}): ReactElement;
export function ProgressRing(props: {
  label: string;
  value: number;
  max?: number;
  size?: number;
}): ReactElement;
export function RoadmapChecklist(props: {
  label: string;
  items: readonly string[];
  completed: readonly string[];
  onChange: (completed: string[]) => void;
}): ReactElement;
export function TimelineScrubber(props: {
  label: string;
  events: readonly { label: string; content: ReactNode }[];
  value: number;
  onChange: (index: number) => void;
}): ReactElement | null;
export function Quiz(props: {
  question: string;
  choices: readonly string[];
  answer: number;
  explanation?: ReactNode;
}): ReactElement;
export function ArticleHeader(props: {
  title: string;
  eyebrow?: string;
  byline?: string;
}): ReactElement;
export function ReadingToolbar(props: {
  size: number;
  onChange: (size: number) => void;
}): ReactElement;
export function ReadingProgress(props: {
  target: RefObject<HTMLElement | null>;
  label?: string;
}): ReactElement;
export function TableOfContents<const T extends string>(props: {
  items: readonly T[];
  value: NoInfer<T>;
  onChange: (value: NoInfer<T>) => void;
  label?: string;
}): ReactElement;
export function PullQuote(props: {
  children: ReactNode;
  source?: string;
}): ReactElement;
export function ChapterPager<const T extends string>(props: {
  chapters: readonly T[];
  value: NoInfer<T>;
  onChange: (value: NoInfer<T>) => void;
}): ReactElement;
export function InlineTerm(props: {
  term: string;
  children: ReactNode;
}): ReactElement;

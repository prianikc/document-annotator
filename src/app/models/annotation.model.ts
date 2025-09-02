export interface Annotation {
  id: string;
  text: string;
  x: number;  // позиция в %
  y: number;  // позиция в %
  width: number; // ширина в px
  height: number; // высота в px
  color: string;
  zIndex: number;
  page: number;
  scale: number;
}

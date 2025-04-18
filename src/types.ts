type Direction = 'left' | 'right' | 'top' | 'bottom';
type Alignment = 'center' | 'left' | 'right';
export interface PanelOptions {
  alignment: Alignment;
  autoPlayControl: boolean;
  direction: Direction;
  gap: number;
  intervalControl: number;
  itemAmount: number;
  pauseOnHover: boolean;
  startFrom: number;
  transitionDuration: number;
}

export interface BsCountryDisplay {
  displayElement(element: HTMLElement): HTMLElement;
  displayElements(root?: ParentNode): HTMLElement[];
}

export function displayElement(element: HTMLElement): HTMLElement;
export function displayElements(root?: ParentNode): HTMLElement[];

export const dataBscdDisplay: BsCountryDisplay;

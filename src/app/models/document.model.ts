export interface Page {
  number: number;
  imageUrl: string;
}

export interface Document {
  id: string;
  name: string;
  pages: Page[];
}

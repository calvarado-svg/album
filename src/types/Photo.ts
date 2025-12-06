export interface Photo {
  _id: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePath: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface PhotosResponse {
  success: boolean;
  data: Photo[];
  count: number;
}

export interface PhotoResponse {
  success: boolean;
  data: Photo;
}

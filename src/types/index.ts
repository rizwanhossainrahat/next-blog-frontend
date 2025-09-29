export interface IUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  picture: string | null;
  isVerified:boolean;
  createdAt: string; // or Date if you parse it into Date objects
  updatedAt: string; // or Date
  role: "USER" | "ADMIN"; // extend if you have more roles
  status: "ACTIVE" | "INACTIVE" | "BANNED"; // extend if needed
  posts: any[]; // replace `any` with a proper Post type if defined
};

export interface IPost {
    id:number
  title: string;
  content: string;
  thumbnail: string;
  isFeatured: boolean;
  tags: string[];
  authorId:number;
  author:IUser;
  view:number;
}
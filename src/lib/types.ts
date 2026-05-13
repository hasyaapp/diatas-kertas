import profileData from "../../content/profile.json";

export type Profile = typeof profileData;

export type Book = {
  id: string;
  title: string;
  cover_style: {
    background: string;
    pattern: string;
    illustration: string | null;
  };
  order: number;
};

export type Project = {
  id: number;
  book_id: string;
  title: string;
  description: string;
  tools_used: string[];
  image: string;
  order: number;
};

import profileData from "../../content/profile.json";
import booksData from "../../content/books.json";
import projectsData from "../../content/projects.json";
import type { Profile, Book, Project } from "./types";

export type { Profile, Book, Project };

export function getProfile(): Profile {
  return profileData;
}

export function getBooks(): Book[] {
  return (booksData as Book[]).sort((a, b) => a.order - b.order);
}

export function getProjects(): Project[] {
  return (projectsData as Project[]).sort((a, b) => a.order - b.order);
}

export function getProjectsByBook(bookId: string): Project[] {
  return getProjects().filter((p) => p.book_id === bookId);
}

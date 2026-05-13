import { getProfile, getBooks, getProjects } from "@/lib/data";
import { PaperStore } from "@/components/PaperStore";

export default function Home() {
  const profile = getProfile();
  const books = getBooks();
  const projects = getProjects();

  return (
    <PaperStore profile={profile} books={books} projects={projects} />
  );
}

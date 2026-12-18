import axios from "axios";
import Card from "./Card";

const API_URL = "https://hp-api.onrender.com/api/characters";

const featuredNames = [
  "Harry Potter",
  "Hermione Granger",
  "Ron Weasley",
  "Draco Malfoy",
  "Cedric Diggory",
  "Cho Chang",
  "Severus Snape",
  "Rubeus Hagrid",
  "Luna Lovegood",
  "Ginny Weasley",
  "Sirius Black",
  "Remus Lupin",
];

export default async function CardList() {
  let featuredCharacters;

  try {
    const { data } = await axios.get(API_URL, { timeout: 15000 });

    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("The API did not return a character list.");
    }

    const charactersByName = new Map(
      data.map((character) => [character.name, character])
    );

    featuredCharacters = featuredNames
      .map((name) => charactersByName.get(name))
      .filter(Boolean);
  } catch (error) {
    console.error("Harry Potter API request failed:", error.message);

    return (
      <p className="rounded-lg bg-[#F6EDDC] p-4 text-[#241C17]">
        The character archive couldn’t load. Please refresh and try again.
      </p>
    );
  }

  if (featuredCharacters.length === 0) {
    return <p>No featured characters are available right now.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-x-7 gap-y-4 sm:grid-cols-2 xl:grid-cols-3 min-[1440px]:grid-cols-4">
      {featuredCharacters.map((character) => (
        <Card key={character.id} character={character} />
      ))}
    </div>
  );
}
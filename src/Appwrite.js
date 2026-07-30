// src/Appwrite.js

// 1️⃣ Environment variables first, just like the course
const Project_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const Database_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const Collection_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

console.log(Project_ID, Database_ID, Collection_ID);

// 2️⃣ Import Appwrite SDK
import { Client, Databases, ID } from "appwrite";

// 3️⃣ Initialize Appwrite client
const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1") // replace with your endpoint
  .setProject(Project_ID);

const databases = new Databases(client);

// 4️⃣ Function to update search count
export const updateSearchCount = async (searchTerm, movie) => {
  try {
    // Check if the movie document already exists
    const existingDocs = await databases.listDocuments(Database_ID, Collection_ID, [
      {
        key: "imdbID",
        value: movie.imdbID,
      },
    ]);

    if (existingDocs.documents.length > 0) {
      // Movie exists → increment searchCount
      const doc = existingDocs.documents[0];
      await databases.updateDocument(
        Database_ID,
        Collection_ID,
        doc.$id,
        { searchCount: (doc.searchCount || 0) + 1 }
      );
      console.log(`Updated search count for ${movie.Title}`);
    } else {
      // Movie doesn't exist → create a new document
      await databases.createDocument(Database_ID, Collection_ID, ID.unique(), {
        imdbID: movie.imdbID,
        title: movie.Title,
        poster: movie.Poster || "",
        searchCount: 1,
      });
      console.log(`Created new movie entry for ${movie.Title}`);
    }
  } catch (error) {
    console.error("Error updating search count:", error);
  }
};
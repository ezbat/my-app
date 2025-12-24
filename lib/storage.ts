import { openDB } from 'idb';

const DB_NAME = 'WardrobeDB';
const STORE_NAME = 'clothes';

export async function initDB() {
  return openDB(DB_NAME, 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id', autoIncrement: true });
      }
    },
  });
}

export async function addCloth(cloth: { name: string; color: string; category: string; image: string }) {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  await tx.store.add(cloth);
  await tx.done;
}

export async function getAllClothes() {
  const db = await initDB();
  return db.getAll(STORE_NAME);
}

export async function deleteCloth(id: number) {
  const db = await initDB();
  const tx = db.transaction(STORE_NAME, 'readwrite');
  await tx.store.delete(id);
  await tx.done;
}
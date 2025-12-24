const DB_NAME = "wardrobe-db"
const STORE_NAME = "images"
const DB_VERSION = 1

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

// 💾 KAYDET
export async function saveImage(id: string, data: string): Promise<void> {
  const db = await openDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite")
    const store = tx.objectStore(STORE_NAME)

    store.put(data, id)

    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error)
  })
}

// 📥 OKU
export async function getImage(id: string): Promise<string | null> {
  const db = await openDB()

  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly")
    const store = tx.objectStore(STORE_NAME)

    const req = store.get(id)

    req.onsuccess = () => {
      resolve(req.result ?? null)
    }

    req.onerror = () => reject(req.error)
  })
}

// The student's own data: profile, projects with attachments, résumé.
// shortcut: kept on this device only (localStorage for records, IndexedDB for files); move to the API in Phase 2.
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

export interface Attachment {
  id: string
  name: string
  size: number
  type: string
}
export interface Project {
  id: string
  title: string
  description: string
  skills: string[]
  link: string
  files: Attachment[]
}
export interface Profile {
  name: string
  course: string
  year: number
}
interface Data {
  profile: Profile | null
  projects: Project[]
  resume: (Attachment & { uploadedAt: string }) | null
}

export const MAX_FILE = 10 * 1024 * 1024
export const MAX_RESUME = 5 * 1024 * 1024
export const RESUME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]

const KEY = 'internpath.v1'
const empty: Data = { profile: null, projects: [], resume: null }

function load(): Data {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return empty
  }
}

// --- files in IndexedDB ---
const db = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open('internpath', 1)
    req.onupgradeneeded = () => req.result.createObjectStore('files')
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
async function tx<T>(mode: IDBTransactionMode, run: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await db()
  return new Promise((resolve, reject) => {
    const req = run(d.transaction('files', mode).objectStore('files'))
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}
async function saveFile(file: File): Promise<Attachment> {
  const id = crypto.randomUUID()
  await tx('readwrite', (s) => s.put(file, id))
  return { id, name: file.name, size: file.size, type: file.type }
}
const dropFile = (id: string) => tx('readwrite', (s) => s.delete(id)).catch(() => undefined)

/** Open a stored file in a new tab. */
export async function openFile(a: Attachment) {
  const blob = await tx<Blob | undefined>('readonly', (s) => s.get(a.id))
  if (!blob) throw new Error('This file is no longer stored on this device.')
  const url = URL.createObjectURL(blob)
  window.open(url, '_blank', 'noopener')
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}

export const fileSize = (n: number) =>
  n < 1024 * 1024 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`

function useData() {
  const [data, setData] = useState<Data>(load)
  useEffect(() => localStorage.setItem(KEY, JSON.stringify(data)), [data])

  return {
    ...data,
    skills: [...new Set(data.projects.flatMap((p) => p.skills))],
    setProfile: (profile: Profile) => setData((d) => ({ ...d, profile })),
    async addProject(p: Omit<Project, 'id' | 'files'>, files: File[]) {
      const tooBig = files.find((f) => f.size > MAX_FILE)
      if (tooBig) throw new Error(`${tooBig.name} is over 10 MB. Attach a smaller file or add a link instead.`)
      const saved = await Promise.all(files.map(saveFile))
      setData((d) => ({ ...d, projects: [...d.projects, { ...p, id: crypto.randomUUID(), files: saved }] }))
    },
    removeProject(id: string) {
      setData((d) => {
        d.projects.find((p) => p.id === id)?.files.forEach((f) => dropFile(f.id))
        return { ...d, projects: d.projects.filter((p) => p.id !== id) }
      })
    },
    async setResume(file: File) {
      if (!RESUME_TYPES.includes(file.type)) throw new Error('Upload your résumé as a PDF or Word file.')
      if (file.size > MAX_RESUME) throw new Error('Your résumé is over 5 MB. Export a smaller PDF and try again.')
      const saved = await saveFile(file)
      setData((d) => {
        if (d.resume) dropFile(d.resume.id)
        return { ...d, resume: { ...saved, uploadedAt: new Date().toISOString() } }
      })
    },
    removeResume() {
      setData((d) => {
        if (d.resume) dropFile(d.resume.id)
        return { ...d, resume: null }
      })
    },
    clearAll() {
      setData((d) => {
        d.projects.forEach((p) => p.files.forEach((f) => dropFile(f.id)))
        if (d.resume) dropFile(d.resume.id)
        return empty
      })
    },
  }
}

type Store = ReturnType<typeof useData>
const Ctx = createContext<Store | null>(null)
export function StoreProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useData()}>{children}</Ctx.Provider>
}
export function useStore() {
  const s = useContext(Ctx)
  if (!s) throw new Error('useStore outside StoreProvider')
  return s
}

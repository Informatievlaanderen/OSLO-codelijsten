import fs from 'fs'
import path from 'path'
import readline from 'readline'

/**
 * Mapping of enterprise numbers (ondernemingsnummer / KBO) to GRAR identifiers.
 *
 * Source: extract VKBO - KBO-nummer + GRAG_id - 2026-12-02
 */

let enterpriseMap: Map<string, number> | null = null
let vestigingMap: Map<string, number> | null = null
/** Reverse lookup: GRAR ID → enterprise numbers */
let reverseEnterpriseMap: Map<number, string[]> | null = null
/** Reverse lookup: GRAR ID → vestiging numbers */
let reverseVestigingMap: Map<number, string[]> | null = null
let loadPromise: Promise<void> | null = null

function getDataDir(): string {
  // In development, CSVs are in server/data/ relative to project root
  const devPath = path.resolve(process.cwd(), 'server/data')
  if (fs.existsSync(path.join(devPath, 'onderneming.csv'))) {
    return devPath
  }
  // In production (Docker), CSVs are at /app/data/
  return path.resolve(process.cwd(), 'data')
}

function parseCsvLine(line: string): { grarId: number; ondNr: string } | null {
  const commaIdx = line.indexOf(',')
  if (commaIdx === -1) return null
  const grarIdStr = line.slice(0, commaIdx).replace(/^"|"$/g, '')
  const ondNr = line.slice(commaIdx + 1).replace(/^"|"$/g, '')
  const grarId = parseInt(grarIdStr, 10)
  if (isNaN(grarId)) return null
  return { grarId, ondNr }
}

async function loadCsv(filePath: string): Promise<Map<string, number>> {
  const map = new Map<string, number>()
  const fileStream = fs.createReadStream(filePath, { highWaterMark: 1024 * 1024 })
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity })

  let firstLine = true
  for await (const line of rl) {
    if (firstLine) {
      firstLine = false
      continue
    }
    const parsed = parseCsvLine(line)
    if (parsed) {
      const existing = map.get(parsed.ondNr)
      if (existing === undefined || parsed.grarId > existing) {
        map.set(parsed.ondNr, parsed.grarId)
      }
    }
  }
  return map
}

function addToReverse(map: Map<number, string[]>, grarId: number, ondNr: string): void {
  const existing = map.get(grarId)
  if (existing) {
    existing.push(ondNr)
  } else {
    map.set(grarId, [ondNr])
  }
}

function ensureLoaded(): Promise<void> {
  if (enterpriseMap && vestigingMap) return Promise.resolve()
  if (!loadPromise) {
    loadPromise = (async () => {
      const dataDir = getDataDir()
      enterpriseMap = await loadCsv(path.join(dataDir, 'onderneming.csv'))
      vestigingMap = await loadCsv(path.join(dataDir, 'vestiging.csv'))

      // Build reverse lookups
      reverseEnterpriseMap = new Map()
      for (const [ondNr, grarId] of enterpriseMap) {
        addToReverse(reverseEnterpriseMap, grarId, ondNr)
      }
      reverseVestigingMap = new Map()
      for (const [ondNr, grarId] of vestigingMap) {
        addToReverse(reverseVestigingMap, grarId, ondNr)
      }
    })()
  }
  return loadPromise
}

export async function getGrarId(ondernemingsnummer: string): Promise<number | undefined> {
  await ensureLoaded()
  return enterpriseMap!.get(ondernemingsnummer)
}

export async function getGrarIdForVestiging(ondernemingsnummer: string): Promise<number | undefined> {
  await ensureLoaded()
  return vestigingMap!.get(ondernemingsnummer)
}

export interface VkboReverseEntry {
  /** The enterprise or vestiging number */
  id: string
  /** 'onderneming' or 'vestiging' */
  type: 'onderneming' | 'vestiging'
}

export async function getVkboByGrarId(grarId: number): Promise<VkboReverseEntry[]> {
  await ensureLoaded()
  const result: VkboReverseEntry[] = []
  const enterpriseNrs = reverseEnterpriseMap!.get(grarId)
  if (enterpriseNrs) {
    for (const id of enterpriseNrs) {
      result.push({ id, type: 'onderneming' })
    }
  }
  const vestigingNrs = reverseVestigingMap!.get(grarId)
  if (vestigingNrs) {
    for (const id of vestigingNrs) {
      result.push({ id, type: 'vestiging' })
    }
  }
  return result
}
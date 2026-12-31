import { describe, expect, it, vi } from 'vitest'
import { sealDataFile, toDataFile } from './backup'
import { createVault } from './crypto'
import { holdsOtherRegister, readText } from './folderStore'

// The database needs a browser; reading the folder does not touch it
vi.mock('../db/db', () => ({}))

const fields = { name: { label: null } }
const quick = { m: 256, t: 1, p: 1 }

type Dir = Parameters<typeof holdsOtherRegister>[0]

function folder(content: string | DOMException): Dir {
  return {
    getFileHandle: () =>
      typeof content === 'string' ? Promise.resolve({ getFile: () => Promise.resolve(new Blob([content])) }) : Promise.reject(content),
  } as unknown as Dir
}

describe('the storage folder', () => {
  it('is empty only when the file is not there', async () => {
    expect(await readText(folder(new DOMException('', 'NotFoundError')), 'ting.json')).toBeNull()
  })

  it('stops on a file that will not read, or the next write would erase it', async () => {
    await expect(readText(folder(new DOMException('', 'NotReadableError')), 'ting.json')).rejects.toThrow()
  })

  it('tells a register under another key from this one and from an empty folder', async () => {
    const mine = await createVault('passord for enhet a', quick)
    const theirs = await createVault('passord for enhet b', quick)
    const file = JSON.stringify(await sealDataFile(theirs.open, theirs.vault, toDataFile([], [], fields, 1)))
    expect(await holdsOtherRegister(folder(file), mine.open)).toBe(true)
    expect(await holdsOtherRegister(folder(file), theirs.open)).toBe(false)
    expect(await holdsOtherRegister(folder(new DOMException('', 'NotFoundError')), mine.open)).toBe(false)
  })
})

import type { IGridExampleFile } from '../../grid/GridLivePreview'

const SOURCES = import.meta.glob('./examples/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true }) as Record<string, string>
const FOLDER = './examples/'

const findSource = (path: string) => ['.tsx', '.ts'].map(extension => path + extension).find(name => SOURCES[FOLDER + name] !== undefined)

/**
 * An example's file, then the files it imports.
 *
 * @param path Under `examples`, without the extension.
 */
export const getExampleFiles = (path: string, files: IGridExampleFile[] = []): IGridExampleFile[] => {
    const name = findSource(path)
    if (!name) {
        throw new Error(`There is no example '${path}'.`)
    }
    if (files.some(file => file.name === name)) {
        return files
    }
    const code = SOURCES[FOLDER + name]
    files.push({ name, code })
    for (const [, imported] of code.matchAll(/from '(\.[^']+)'/g)) {
        getExampleFiles(new URL(imported, `file:///${name}`).pathname.slice(1), files)
    }
    return files
}

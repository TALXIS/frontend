import type { IRecord } from "@talxis/client-libraries";
import type { IMap } from "../../../runtime/MapRuntime";
import type { IMapPath, IPathsStore } from "../Paths";

/** The columns the paths are read from. */
export interface IPathsFieldMapping {
    /** Records with the same value share a line; a lookup compares by its id. */
    group: string;
    /** The order of a line's stops; the provider's order when left out. */
    sequence?: string;
    /** The line's colour, from a choice's option or a CSS colour as text. */
    color?: string;
}

export interface IRecordPathsStoreConstructorParameters {
    map: IMap;
    fieldMapping: IPathsFieldMapping;
}

export class RecordPathsStore implements IPathsStore {
    private _map: IMap;
    private _fieldMapping: IPathsFieldMapping;

    constructor(parameters: IRecordPathsStoreConstructorParameters) {
        this._map = parameters.map;
        this._fieldMapping = parameters.fieldMapping;
    }

    public async loadPaths(): Promise<IMapPath[]> {
        this._assertColumnsLoaded();
        return [...this._getGroups()]
            .filter(([, stops]) => stops.length > 1)
            .map(([id, stops]) => this._createPath(id, this._sort(stops)));
    }

    private _getGroups(): Map<string, IRecord[]> {
        const groups = new Map<string, IRecord[]>();
        for (const record of this._map.provider.getRecords()) {
            const id = this._getGroupId(record);
            if (!id || !this._map.getPoint(record)) {
                continue;
            }
            const stops = groups.get(id);
            if (stops) {
                stops.push(record);
            }
            else {
                groups.set(id, [record]);
            }
        }
        return groups;
    }

    private _getGroupId(record: IRecord): string {
        const value = record.getValue(this._fieldMapping.group);
        return Array.isArray(value) ? value.map(reference => reference.id.guid).join() : String(value ?? '');
    }

    private _createPath(id: string, stops: IRecord[]): IMapPath {
        return {
            id,
            points: stops.map(stop => this._map.getPoint(stop)!),
            color: stops.map(stop => this._getColor(stop)).find(Boolean),
        };
    }

    private _getColor(record: IRecord): string | undefined {
        const columnName = this._fieldMapping.color;
        if (!columnName) {
            return undefined;
        }
        const value = record.getValue(columnName);
        const options = this._map.provider.getColumnsMap()[columnName]?.metadata?.OptionSet;
        return options ? options.find(option => String(option.Value) === String(value))?.Color : value;
    }

    private _sort(stops: IRecord[]): IRecord[] {
        return this._fieldMapping.sequence ? [...stops].sort((a, b) => this._compare(this._getSequence(a), this._getSequence(b))) : stops;
    }

    private _getSequence(record: IRecord): number | string | undefined {
        const value = record.getValue(this._fieldMapping.sequence!);
        if (value === null || value === undefined || value === '') {
            return undefined;
        }
        const number = Number(value);
        return isNaN(number) ? String(value) : number;
    }

    //stops without a sequence come last
    private _compare(a: number | string | undefined, b: number | string | undefined): number {
        if (a === undefined || b === undefined) {
            return Number(a === undefined) - Number(b === undefined);
        }
        return typeof a === 'number' && typeof b === 'number' ? a - b : String(a).localeCompare(String(b), undefined, { numeric: true });
    }

    private _assertColumnsLoaded(): void {
        const columns = this._map.provider.getColumnsMap();
        const missing = Object.values(this._fieldMapping).filter(columnName => columnName && !columns[columnName]);
        if (missing.length > 0) {
            throw new Error(`The columns the map's paths are read from are not loaded: ${missing.join(', ')}. Add them to the provider's columns, marked isPersistent so that every view keeps them.`);
        }
    }
}

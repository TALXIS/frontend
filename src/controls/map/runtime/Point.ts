import type { IRecord } from "@talxis/client-libraries";
import type { ICoordinates, IPoint } from "../interfaces";

export interface IPointParameters extends ICoordinates {
    /** Tells the points apart, so no two on the map may share one. */
    id: string;
    /** The record behind it, which its popup shows. */
    record?: IRecord;
}

/** Something the map shows at a position, with or without a record behind it. */
export class Point implements IPoint {
    public readonly id: string;
    public readonly latitude: number;
    public readonly longitude: number;
    private _record?: IRecord;

    constructor(parameters: IPointParameters) {
        this.id = parameters.id;
        this.latitude = parameters.latitude;
        this.longitude = parameters.longitude;
        this._record = parameters.record;
    }

    public getRecord(): IRecord | undefined {
        return this._record;
    }
}

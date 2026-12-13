import {ItemDataModel} from "./itemdata.mjs";

const fields = foundry.data.fields;

export class WeaponDataModel extends ItemDataModel {
    static _systemType = "weapon";

    static defineSchema() {
        return {
            ...super.defineSchema(),
            cost: new fields.StringField({initial: ""}),
            weight: new fields.StringField({initial: ""}),
            weapon: new fields.ObjectField({initial: {}}),
        };
    }
}
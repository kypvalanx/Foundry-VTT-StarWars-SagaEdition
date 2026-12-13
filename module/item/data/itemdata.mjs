import SystemDataModel from "./abstract.mjs";

const itemFunctionClasses = [];

const fields = foundry.data.fields;
const objectArray = () => new fields.ArrayField(
    new fields.ObjectField(),
    {initial: []}
);

export class ItemDataModel extends SystemDataModel.mixin(...itemFunctionClasses){
    static defineSchema() {
        return {
            subtype: new fields.StringField({nullable: true}),
            finalName: new fields.StringField({initial: ""}),
            description: new fields.StringField({initial: ""}),
            textDescription: new fields.StringField({initial: ""}),
            sourceString: new fields.StringField({initial: ""}),
            attributes: new fields.ObjectField({initial: {}}),
            quantity: new fields.NumberField({initial: 1}),
            changes: objectArray(),
            choices: objectArray(),
            modes: objectArray(),
            providedItems: objectArray(),
            possibleProviders: new fields.ArrayField(new fields.StringField(), {nullable: true}),
            payload: new fields.StringField({initial: ""}),
            buildInstructions: objectArray(),
            supplier: new fields.ObjectField({initial: {}}),
            activeCategory: new fields.StringField({nullable: true, initial: null}),

            levelsTaken: objectArray(),
        };
    }
}
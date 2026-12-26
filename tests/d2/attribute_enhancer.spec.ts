import { expect } from "chai";
import { enhanceItems } from "../../src/d2/attribute_enhancer";
import { constants } from "../../src/data/versions/105_constant_data";
import * as types from "../../src/d2/types";

describe("attribute enhancer", () =>
{
  it("formats signed poison damage placeholders", () =>
  {
    const item = {
      magic_attributes: [{
        id: 57,
        name: "poisonmindam",
        values: [187, 187, 50],
      }],
    } as types.IItem;

    enhanceItems([item], constants);

    expect(item.displayed_magic_attributes[0].description)
      .to.eq("+36 poison damage over 2 seconds");
  });

  it("formats class skill placeholders with the skill value", () =>
  {
    const item = {
      magic_attributes: [{
        id: 83,
        name: "item_addclassskills",
        values: [1, 1],
      }],
    } as types.IItem;

    enhanceItems([item], constants);

    expect(item.displayed_magic_attributes[0].description)
      .to.eq("+1 to Sorceress Skill Levels");
  });
});

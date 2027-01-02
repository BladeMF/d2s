import { expect } from "chai";
import { read } from "../../src/d2/d2s";
import { setConstantData } from "../../src/d2/constants";
import { constants } from "../../src/data/versions/105_constant_data";
import * as fs from "fs";
import * as path from "path";

describe("Horazon's Splendor", () =>
{
  it("resolves Warlock set IDs from the shifted v105 table", async () =>
  {
    setConstantData(105, constants);
    const inputstream = fs.readFileSync(
      path.join(__dirname, "../../examples/chars/105/Mule-Warlock.d2s")
    );
    const save = await read(inputstream);
    const gloves = save.items.find((item) => item.type === "xlg");

    expect(gloves?.set_id).to.eq(137);
    expect(gloves?.set_name).to.eq("Horazon's Hold");
    expect(gloves?.type_name).to.eq("Demonhide Gloves");
  });
});

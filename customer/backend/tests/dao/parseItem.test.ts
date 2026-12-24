import { describe, expect, it } from "vitest";
import { z } from "zod";
import { parseItem } from "../../dao/parseItem";
import { ValidationError } from "../../models/errors";

const schema = z.object({ id: z.string(), count: z.number().default(0) });

describe("parseItem", () => {
  it("returns the schema's output for a matching item", () => {
    expect(parseItem(schema, { id: "a" }, "T")).toEqual({ id: "a", count: 0 });
  });

  it("throws a ValidationError naming the table, with zod's issues as details", () => {
    const err = (() => {
      try {
        return parseItem(schema, { id: 1 }, "Residents-Prod");
      } catch (e) {
        return e;
      }
    })();
    expect(err).toBeInstanceOf(ValidationError);
    expect(err).toMatchObject({ message: "Failed to validate item against schema for table Residents-Prod" });
    expect((err as ValidationError).details).toEqual(expect.arrayContaining([expect.objectContaining({ path: ["id"] })]));
  });
});

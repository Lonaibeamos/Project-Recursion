import { fibs, fibsRec } from "../src/fibonacci";

describe("Fibonacci Sequence Generators", () => {
  describe("fibs (Iterative)", () => {
    test("returns correct array for example input of 8", () => {
      expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });

    describe("fibsRec (Recursive)", () => {
      test("returns correct array for example input of 8", () => {
        console.log("This was printed recursively");
        expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
      });
    });

    test("handles base edge cases correctly", () => {
      expect(fibs(0)).toEqual([]);
      expect(fibs(1)).toEqual([0]);
      expect(fibs(2)).toEqual([0, 1]);
    });
  });

  describe("fibsRec (Recursive)", () => {
    test("returns correct array for example input of 8", () => {
      expect(fibsRec(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
    });

    test("handles base edge cases correctly", () => {
      expect(fibsRec(0)).toEqual([]);
      expect(fibsRec(1)).toEqual([0]);
      expect(fibsRec(2)).toEqual([0, 1]);
    });
  });

  test("both functions yield identical output for the same input", () => {
    const input = 10;
    expect(fibs(input)).toEqual(fibsRec(input));
  });
});

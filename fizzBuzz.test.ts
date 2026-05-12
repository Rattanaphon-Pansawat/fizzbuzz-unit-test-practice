import { fizzBuzz } from "./fizzBuzz";

describe("FizzBuzz TDD Session", () => {
  it("ต้องคินค่า 1 เมื่อ input เป็น 1", () => {
    const result = fizzBuzz(1);
    expect(result).toBe("1");
  });
});

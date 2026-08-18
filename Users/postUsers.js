const { describe } = require("mocha");
const { expect } = require("chai");

describe("Add User Feature", function () {
  // POSITIVE CASE
  it("Add User Success - Should return 201 and success message", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzg3MDM2ODAyLCJleHAiOjE3ODcwNDA0MDJ9.PA4_kukIAoOfW-VufNPM5GOKiirY8jO-cLGrJkF5nvQ`,
        },
        method: "POST",
        body: JSON.stringify({
          username: "LutContoh",
          age: 28,
        }),
      }
    );

    // Assert 1: Status Code
    expect(response.status).to.equal(201);

    // Assert 2: Response Body
    const data = await response.json();
    expect(data.message).to.eql("User successfully added, Hi LutContoh!");
  });

  // NEGATIVE CASE
  it("Add User Without Token - Should return 401 Unauthorized", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/add-user",
      {
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
          username: "LutContoh",
          age: 28,
        }),
      }
    );

    // Assert 1: Status Code
    expect(response.status).to.equal(401);

    // Assert 2: Response Body
    const data = await response.json();
    expect(data.message).to.eql("Token required!");
  });
});

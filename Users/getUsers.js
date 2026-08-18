const { describe } = require("mocha");
const { expect } = require("chai");

describe("Get User API Test", function () {
  // POSITIVE CASE
  it("Get User - Should return 200 and success message", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImFkbWluIiwiaWF0IjoxNzg3MDM0ODAyLCJleHAiOjE3ODcwMzg0MDJ9.1ZvlllxRiKgJyyd6NXHebjiINeWtetcqqEOUART-dGk`,
        },
      }
    );

    // Assert 1: Status Code
    expect(response.status).to.equal(200);

    // Assert 2: Response Body
    const data = await response.json();
    expect(data).to.not.be.empty;
  });

  // NEGATIVE CASE
  it("Get User - Should fail", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/users",
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    // Assert 1: Status Code
    expect(response.status).to.equal(401);

    // Assert 2: Response Body
    const data = await response.json();
    expect(data.message).to.eql("Token required!");
  });
});

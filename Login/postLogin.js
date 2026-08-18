const { describe } = require("mocha");
const { expect } = require("chai");

describe("Login Feature", function () {
  // POSITIVE CASE
  it("Login Valid - Should return 200 and success message", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({
          username: "admin",
          password: "admin",
        }),
      }
    );

    // Assert 1: Status Code
    expect(response.status).to.equal(200);

    // Assert 2: Response Body
    const data = await response.json();
    expect(data.message).to.eql("Login successful");
  });

  // NEGATIVE CASE
  it("Invalid Login - Should return 401 and error message", async function () {
    const response = await fetch(
      "https://belajar-bareng.onrender.com/api/login",
      {
        headers: { "Content-Type": "application/json" },
        method: "POST",
        body: JSON.stringify({
          username: "admin",
          password: "wrongpassword.",
        }),
      }
    );

    // Assert 1: Status Code
    expect(response.status).to.equal(401);

    // Assert 2: Response Body
    const data = await response.json();
    expect(data.message).to.eql("Invalid username or password!");
  });
});

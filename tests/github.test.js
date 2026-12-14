
import { describe, it, expect, vi, afterEach } from "vitest";
import { githubGet } from "../src/tools/github.js";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("githubGet", () => {

  it("should return GitHub API data successfully", async () => {
    const mockData = {
      login: "poorvap240",
      public_repos: 10
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(JSON.stringify(mockData), {
          status: 200,
          headers: { "Content-Type": "application/json" }
        })
      )
    );

    const result = await githubGet("/users/poorvap240");

    expect(result).toEqual(mockData);
  });


  it("should handle 404 errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Not Found", { status: 404 })
      )
    );

    await expect(
      githubGet("/users/invalid-user")
    ).rejects.toThrow("GitHub resource not found");
  });


  it("should handle rate limit errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response("Rate limit exceeded", {
          status: 403,
          headers: { "x-ratelimit-remaining": "0" }
        })
      )
    );

    await expect(
      githubGet("/users/poorvap240")
    ).rejects.toThrow("GitHub API rate limit exceeded");
  });


  it("should handle network errors", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network failure"))
    );

    await expect(
      githubGet("/users/poorvap240")
    ).rejects.toThrow("Network error");
  });


  it("should handle timeout errors", async () => {
    const timeoutError = new Error("Request timed out");
    timeoutError.name = "TimeoutError";

    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(timeoutError)
    );

    await expect(
      githubGet("/users/poorvap240")
    ).rejects.toThrow("GitHub API request timed out");
  });

});

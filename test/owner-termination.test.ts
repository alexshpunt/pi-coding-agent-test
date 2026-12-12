import { expect, test } from "vitest";

import { checkOwnerTermination } from "../src/runtime/owned-pty.js";

test("accepts a failed taskkill when the owner subsequently closes", async () =>
{
    let closeOwner = (): void =>
    {};
    const ended = new Promise<void>((resolve) =>
    {
        closeOwner = resolve;
    });
    const termination = checkOwnerTermination(255, ended, new Error("taskkill failed"));
    closeOwner();
    await expect(termination).resolves.toBeUndefined();
});

test("reports a failed taskkill when the owner remains alive", async () =>
{
    const failure = new Error("taskkill failed");
    await expect(checkOwnerTermination(
        255,
        new Promise<void>(() =>
        {}),
        failure,
    )).rejects.toBe(failure);
}, 3_000);

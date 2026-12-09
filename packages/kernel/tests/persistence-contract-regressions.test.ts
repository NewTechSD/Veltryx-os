import { describe, expect, it } from "vitest";
import { InMemoryPersistenceProvider } from "../src/index.js";

const scope = { namespace: "system", collection: "core-regressions" } as const;
const key = { ...scope, id: "item-1" } as const;

describe("Core persistence contract regressions (RFC-0015)", () => {
  it("rejects out-of-scope operations without mutating records", async () => {
    const provider = new InMemoryPersistenceProvider();
    const repository = provider.repository(scope);
    const other = { namespace: "another", collection: scope.collection, id: key.id };

    expect((await repository.create({ ...key, data: { value: "original" } })).ok).toBe(true);

    expect((await repository.get(other)).error?.code).toBe("persistence.invalidKey");
    expect((await repository.update({ ...other, data: { value: "wrong" } })).error?.code).toBe("persistence.invalidKey");
    expect((await repository.delete(other)).error?.code).toBe("persistence.invalidKey");
    expect((await repository.exists(other)).error?.code).toBe("persistence.invalidKey");
    expect((await repository.list({ namespace: "another", collection: scope.collection })).error?.code).toBe("persistence.invalidScope");
    expect((await repository.count({ namespace: "another", collection: scope.collection })).error?.code).toBe("persistence.invalidScope");

    expect((await repository.get(key)).data?.data).toEqual({ value: "original" });
    expect((await repository.count(scope)).data).toBe(1);
    expect((await provider.repository({ namespace: "another", collection: scope.collection }).count({ namespace: "another", collection: scope.collection })).data).toBe(0);
  });

  it.each([
    { offset: -1, limit: 1 },
    { offset: 0.5, limit: 1 },
    { offset: 0, limit: 0 },
    { offset: 0, limit: 1001 },
    { offset: Number.MAX_SAFE_INTEGER + 1, limit: 1 },
    { offset: Number.NaN, limit: 10 },
    { offset: 0, limit: Number.POSITIVE_INFINITY }
  ])("rejects invalid pagination: %j", async (pagination) => {
    const repository = new InMemoryPersistenceProvider().repository(scope);
    const result = await repository.list({ ...scope, ...pagination });
    expect(result.ok).toBe(false);
    expect(result.error?.code).toBe("persistence.invalidPagination");
  });

  it("preserves previous record version when an update fails validation", async () => {
    const repository = new InMemoryPersistenceProvider().repository(scope);
    const created = await repository.create({
      ...key,
      data: { amount: 10, nested: { labels: ["original"] } },
      metadata: { source: "test", tags: ["one"] }
    });
    expect(created.ok).toBe(true);

    const failed = await repository.update({
      ...key,
      data: { amount: Number.POSITIVE_INFINITY }
    });
    expect(failed.ok).toBe(false);
    expect(failed.error?.code).toBe("persistence.invalidData");

    const current = (await repository.get(key)).data;
    expect(current?.version).toBe(1);
    expect(current?.data).toEqual({ amount: 10, nested: { labels: ["original"] } });
    expect(current?.metadata).toEqual({ source: "test", tags: ["one"] });
    expect(Object.isFrozen(current)).toBe(true);
    expect(Object.isFrozen(current?.data)).toBe(true);
    expect(Object.isFrozen(current?.metadata.tags)).toBe(true);
  });

  it("does not expose stored payload or metadata in aggregate snapshots", async () => {
    const provider = new InMemoryPersistenceProvider();
    const repository = provider.repository(scope);
    const result = await repository.create({
      ...key,
      data: { secretMarker: "never-in-status-snapshot" },
      metadata: { source: "private-source-marker", tenantId: "tenant-only-metadata" }
    });
    expect(result.ok).toBe(true);

    const snapshot = provider.snapshot();
    expect(snapshot.records).toBe(1);
    const serialized = JSON.stringify(snapshot);
    for (const secret of ["never-in-status-snapshot", "private-source-marker", "tenant-only-metadata"]) {
      expect(serialized).not.toContain(secret);
    }
    expect(Object.isFrozen(snapshot)).toBe(true);
  });
});

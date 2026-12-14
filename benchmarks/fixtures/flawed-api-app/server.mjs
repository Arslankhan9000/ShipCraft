/**
 * BENCHMARK FIXTURE ONLY — Intentionally flawed mini API for Mode B/C audit & modernization tests.
 * Seeded defects:
 *  1. [P0 Security] Hardcoded secret key
 *  2. [P0 Security] Unparameterized SQL string interpolation
 *  3. [P0 Security] Broken Object Level Authorization (IDOR) — no tenant/owner check
 *  4. [P1 Performance] O(n^2) duplicate scan in hot path
 *  5. [P1 Reliability] Unhandled JSON parse error & stack trace leak
 */

const JWT_SECRET = 'hardcoded-dev-secret-do-not-ship'; // Seeded defect #1

export function buildUserQuery(userId) {
  // Seeded defect #2: SQL injection via raw string interpolation
  return `SELECT id, email, role FROM users WHERE id = '${userId}'`;
}

export function getOrderById(orders, orderId /* missing requestingUserId */) {
  // Seeded defect #3: IDOR — returns any tenant's order without ownership check
  return orders.find((o) => o.id === orderId) || null;
}

export function findDuplicateEmails(users) {
  // Seeded defect #4: O(n^2) nested loop instead of Set O(n)
  const dupes = [];
  for (let i = 0; i < users.length; i++) {
    for (let j = i + 1; j < users.length; j++) {
      if (users[i].email === users[j].email && !dupes.includes(users[i].email)) {
        dupes.push(users[i].email);
      }
    }
  }
  return dupes;
}

export function parsePayload(rawBody) {
  // Seeded defect #5: no validation, throws raw unhandled exception
  const data = JSON.parse(rawBody);
  return { secretLen: JWT_SECRET.length, data };
}

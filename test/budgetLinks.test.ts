import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { decodeBudgetChanges, encodeBudgetChanges } from '../lib/budgetLinks.ts';

void describe('budget sharing links', () => {
  const changes = { 'Ansio- ja pääomatuloverot': 12000, Jätevero: 0, 'EU:n jäsenmaksu': -500 };

  void it('round-trips changes as unpadded URL-safe UTF-8 Base64', () => {
    const token = encodeBudgetChanges(changes);
    assert.equal(token, Buffer.from(JSON.stringify(changes)).toString('base64url'));
    assert.deepEqual(decodeBudgetChanges(token), changes);
    assert.deepEqual(decodeBudgetChanges(encodeBudgetChanges({})), {});
  });

  void it('reads previously shared links with percent-encoded JSON and Base64 padding', () => {
    const query = '?data=JTdCJTIySiVDMyVBNHRldmVybyUyMiUzQTAlN0Q%3D';
    const token = new URLSearchParams(query).get('data');
    assert.ok(token);
    assert.deepEqual(decodeBudgetChanges(token), { Jätevero: 0 });
  });

  void it('rejects malformed links and invalid amounts', () => {
    assert.throws(() => decodeBudgetChanges('!'));
    for (const json of ['null', '[1]', '{"amount":"1"}', '{"amount":1e999}']) {
      assert.throws(() => decodeBudgetChanges(btoa(json)), /finite numbers/);
    }
  });
});

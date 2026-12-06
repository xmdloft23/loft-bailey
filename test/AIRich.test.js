import test from 'node:test';
import assert from 'node:assert/strict';
import { AIRich, richSupported } from '../lib/AIRich.js';

test('richSupported detects rich-response protobuf support', () => {
  assert.equal(richSupported(), true);
});

test('AIRich verification metadata contains correctly sized base64 proofs', () => {
  const metadata = AIRich.generateVerificationMetadata();
  assert.equal(metadata.proofs.length, 1);

  const [proof] = metadata.proofs;
  assert.equal(proof.version, 1);
  assert.equal(proof.useCase, 1);
  assert.equal(Buffer.from(proof.signature, 'base64').length, 64);
  assert.deepEqual(
    proof.certificateChain.map((item) => Buffer.from(item, 'base64').length),
    [684, 892]
  );
});

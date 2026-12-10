import { lookup } from 'node:dns/promises';
import net from 'node:net';
import type { LookupAddress } from 'node:dns';

const blockedAddresses = new net.BlockList();

for (const [network, prefix] of [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.0.0.0', 24],
  ['192.0.2.0', 24],
  ['192.88.99.0', 24],
  ['192.168.0.0', 16],
  ['198.18.0.0', 15],
  ['198.51.100.0', 24],
  ['203.0.113.0', 24],
  ['224.0.0.0', 4],
  ['240.0.0.0', 4],
] as const) {
  blockedAddresses.addSubnet(network, prefix, 'ipv4');
}

for (const [network, prefix] of [
  ['2001:db8::', 32],
  ['2001:20::', 28],
  ['2001:10::', 28],
  ['2001:2::', 48],
  ['2001::', 32],
  ['2002::', 16],
  ['3fff::', 20],
  ['fc00::', 7],
  ['fe80::', 10],
  ['ff00::', 8],
] as const) {
  blockedAddresses.addSubnet(network, prefix, 'ipv6');
}

export function isPublicIpAddress(address: string): boolean {
  const family = net.isIP(address);
  if (family === 4) return !blockedAddresses.check(address, 'ipv4');
  if (family !== 6 || !/^[23][\da-f]{0,3}:/i.test(address)) return false;
  return !blockedAddresses.check(address, 'ipv6');
}

export async function resolvePublicWebhookAddress(
  hostname: string,
  resolve: (hostname: string) => Promise<LookupAddress[]> = async (host) =>
    lookup(host, { all: true, verbatim: true })
): Promise<LookupAddress | null> {
  const addresses = await resolve(hostname);
  if (addresses.length === 0 || addresses.some(({ address }) => !isPublicIpAddress(address))) {
    return null;
  }
  return addresses[0];
}

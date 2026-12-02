/**
 * Helpers for LAN / hotspot address detection and formatting.
 */

export function isPrivateIp(ip: string): boolean {
  if (!ip) return false;
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((p) => isNaN(p))) return false;
  // 10.0.0.0/8
  if (parts[0] === 10) return true;
  // 172.16.0.0/12
  if (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31) return true;
  // 192.168.0.0/16
  if (parts[0] === 192 && parts[1] === 168) return true;
  // 127.0.0.0/8 loopback
  if (parts[0] === 127) return true;
  return false;
}

export function formatLanAddress(ip: string, port: number): string {
  return `http://${ip}:${port}`;
}

export function pickPreferredLanIp(ips: string[]): string | null {
  if (!ips || ips.length === 0) return null;
  // Prefer 192.168.x.x (typical hotspot / home WiFi)
  const preferred = ips.find((ip) => ip.startsWith('192.168.'));
  if (preferred) return preferred;
  // Then 10.x
  const ten = ips.find((ip) => ip.startsWith('10.'));
  if (ten) return ten;
  // Then 172.16-31
  const oneSevenTwo = ips.find((ip) => {
    const p = ip.split('.');
    return p[0] === '172' && Number(p[1]) >= 16 && Number(p[1]) <= 31;
  });
  if (oneSevenTwo) return oneSevenTwo;
  return ips[0] || null;
}

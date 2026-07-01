declare module 'lucide-react';

declare module 'viem' {
  export type Address = `0x${string}`;
  export function parseUnits(value: string, decimals: number): bigint;
  export function formatUnits(value: bigint, decimals: number): string;
}

declare module 'viem/chains' {
  export const sepolia: any;
}

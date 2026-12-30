import type { Warmtenet2025 } from './ennatuurlijkNetworks2025.ts'

export const LELYSTAD_WARANDE = 'Lelystad Warande'

/** Aandeel aardgas, gewogen met de GJ-afzet van elk net. */
export function weightedAverageGasPct(networks: readonly Warmtenet2025[]): number {
  let afzet = 0
  let weighted = 0
  for (const network of networks) {
    afzet += network.afzetGj
    weighted += network.totaalGasPct * network.afzetGj
  }
  return weighted / afzet
}

export function networksWithGasAtLeast(
  networks: readonly Warmtenet2025[],
  percent: number,
): number {
  return networks.filter((network) => network.totaalGasPct >= percent).length
}

export function networksWithGasAtMost(
  networks: readonly Warmtenet2025[],
  percent: number,
): number {
  return networks.filter((network) => network.totaalGasPct <= percent).length
}

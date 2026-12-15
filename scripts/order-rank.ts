import {LexoRank} from 'lexorank'

export function createOrderRanks(count: number) {
  let rank = LexoRank.min()
  return Array.from({length: count}, () => {
    rank = rank.genNext().genNext()
    return rank.toString()
  })
}

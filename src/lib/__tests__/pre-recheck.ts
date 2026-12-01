// A fixture for the "dealer offers not checked" tests (SPEC-MONEY §10.4, T11, T19): the dataset as
// it stood before the December 2026 dealer-offer re-check, with the December offers and every
// model's offersCheckedThrough taken out. On 1 December the November offers have ended and nothing
// re-checked them, which is the state those tests are about. The live data was re-checked on
// 2026-12-01 (src/data/checked/dealer-offers-2026-12.*), so it no longer shows that state then.

import type { DealerPromo, EconDataset } from '../../data/econ/types.ts';

const RECHECK_MONTH = '2026-12';

export function beforeDecemberRecheck(data: EconDataset): EconDataset {
  const strip = <M extends { promos: DealerPromo[]; offersCheckedThrough?: string }>(m: M): M => {
    const { offersCheckedThrough: _gone, ...rest } = m;
    return { ...rest, promos: m.promos.filter((p) => !p.validFrom.startsWith(RECHECK_MONTH)) } as M;
  };
  return {
    ...data,
    meta: { ...data.meta, pricesCheckedOn: data.meta.checkedOn },
    gasModels: data.gasModels.map(strip),
    evModels: data.evModels.map(strip),
  };
}

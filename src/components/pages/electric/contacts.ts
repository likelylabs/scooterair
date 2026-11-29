// The phones the data holds for one county (Jurisdiction.contact), as the opening of /electric/ and
// home's price sheet print them (merge ruling M66): the label, what the line is for (purpose), and
// the number in the form phoneShown gives. Build time only (it reads src/data); the browser gets the
// result in the page's payload.

import { econData } from '../../../data/econ/index.ts';
import type { JurisdictionId } from '../../../data/econ/types.ts';
import { readerText } from '../../../i18n/ui.ts';
import { phoneShown, type ContactView, type OpenData } from './opening-view.ts';

export function contactViews(locale: OpenData['locale'], id: JurisdictionId): ContactView[] {
  const j = econData.jurisdictions[id];
  return (j.contact ?? []).map((x) => ({
    label: readerText(x.label[locale]),
    phone: x.phone,
    ...(x.ext ? { ext: x.ext } : {}),
    ...(x.purpose ? { purpose: x.purpose } : {}),
    shown: phoneShown(locale, x.phone, j.statusNote['zh-TW']),
  }));
}

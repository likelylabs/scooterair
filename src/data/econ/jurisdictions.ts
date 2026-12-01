// The 22 cities and counties, each with how far its 2026 programme could be checked and the
// official page a reader should open. Only 'verified' and 'partly-verified' jurisdictions have
// local programmes in ./programmes/; central programmes apply everywhere.

import { t } from './l10n.ts';
import type { EconMeta, Jurisdiction, JurisdictionId } from './types.ts';

const CHECKED = '2026-11-25';
const MEID = 'https://meid.nat.gov.tw/lev/subsidy/city';
const meidLink = { label: t('經濟部產業發展署：中央及各縣市補助資訊', 'MOEA: central and local subsidy information'), url: MEID };

export const econMeta: EconMeta = {
  checkedOn: CHECKED,
  // the December 2026 re-check of list prices and dealer offers (src/data/checked/dealer-offers-2026-12.*)
  pricesCheckedOn: '2026-12-01',
  programmeYearEnd: '2026-12-31',
  nextYear: t(
    '截至 2026 年 11 月 25 日，經濟部購車補助沒有後續方案，各縣市也沒有公布 2027 年（民國 116 年）的金額；環境部 11 月 11 日預告草案，擬將空污補助延長到 2030 年底，但草案還沒有生效，新北市與桃園市表示正在研擬。',
    'As of November 25, 2026, the MOEA purchase subsidy had no successor and no city or county had announced 2027 amounts; on November 11, MOENV pre-announced a draft that would extend its air subsidy to the end of 2030, not yet in force; and New Taipei and Taoyuan said they were drafting plans.',
  ),
  horizonMonths: 60,
  // the MEID approved-model file the 'not-in-file' models were looked up in (meid-approved-models-csv)
  moeaListDate: '2026-11-06',
};

const notVerified = (
  id: JurisdictionId,
  name: Jurisdiction['name'],
  kind: Jurisdiction['kind'],
  statusNote: Jurisdiction['statusNote'],
  research: string[],
  extraLinks: Jurisdiction['officialLinks'] = [],
  contact?: Jurisdiction['contact'],
): Jurisdiction => ({
  id,
  name,
  kind,
  status: 'not-verified',
  statusNote,
  officialLinks: [...extraLinks, meidLink],
  checkedOn: CHECKED,
  research,
  ...(contact ? { contact } : {}),
});

export const jurisdictions: Record<JurisdictionId, Jurisdiction> = {
  taipei: {
    id: 'taipei',
    name: t('台北市', 'Taipei City'),
    kind: 'special-municipality',
    status: 'verified',
    statusNote: t(
      '已查閱環保局 2026 年補助計畫（2026 年 6 月 1 日修正）、QA 及 11 月 20 日新聞稿；即時剩餘名額取自線上申辦系統。小型輕型的市府金額未公布。沒有算進去的：2023 年時，電動機車停在台北市的市有停車格免費（每次約省 20 元），現在是否還有請再確認。環保局的補助頁沒有列補助專線，請用線上申辦系統；頁尾的電話是環保局代表號 02-27208889 和 1999 市民當家熱線。',
      'We read the Taipei City Department of Environmental Protection’s 2026 plan (amended June 1, 2026), its Q&A and the November 20 press release; remaining spots come from the online application system. The city amount for small light-class (小型輕型) scooters is not published. Not counted here: in 2023 Taipei let electric scooters park free in city-owned spaces (about NT$20 a time); check that it is still offered. The bureau’s subsidy page lists no subsidy phone line, so use the online application system; its footer gives only the bureau’s main number, (02) 2720-8889, and the 1999 citizen hotline.',
    ),
    officialLinks: [
      { label: t('台北市環保局：2024 至 2026 年電動機車補助', 'Taipei DEP: electric scooter subsidy 2024–2026'), url: 'https://www.dep.gov.taipei/News_Content.aspx?n=CE8746C01243996C&sms=18E59B21BD8494A1&s=9B373391D9A680F0' },
      { label: t('線上申辦系統（2026 年 12 月 31 日起改為 www.subsidy.gov.taipei）', 'Online application (moves to www.subsidy.gov.taipei from December 31, 2026)'), url: 'https://www.envimac.com.tw/MotorSubsidy/' },
    ],
    checkedOn: CHECKED,
    research: ['taipei', 'maintenance-fees#parking-taipei', 'checked/county-phones#county-phones-1'],
    noSubsidyLine: {
      asOf: '2026-11-28',
      instead: t('請用線上申辦系統', 'use the online application system'),
      sources: ['taipei-dep-ev-subsidy-plan'],
      research: ['checked/county-phones#county-phones-1'],
    },
  },
  'new-taipei': {
    id: 'new-taipei',
    name: t('新北市', 'New Taipei City'),
    kind: 'special-municipality',
    status: 'verified',
    statusNote: t(
      '已查閱環保局 2026 年補助金額一覽表與首頁剩餘名額。早鳥加碼已額滿；早鳥、雙汰舊加碼能否與中低收入戶金額併領，計畫未寫明。有問題可以用官方 LINE，或打汰舊補助專線（02）2965-1501；補助網頁尾的總機是（02）2953-2111 分機 1048，服務時間週一至週五 08:30～12:00、13:30～17:00（國定假日除外）。',
      'We read the Environmental Protection Department’s 2026 amount table and the remaining-spot counters on its home page. The early-bird add-on is full; the plan does not say whether the add-ons stack with the low-income amounts. For questions, use the official LINE account or the scrap-and-replace subsidy line, (02) 2965-1501; the subsidy site’s switchboard is (02) 2953-2111 ext. 1048, Monday to Friday 8:30–12:00 and 13:30–17:00 (not on public holidays).',
    ),
    officialLinks: [
      { label: t('新北市機車汰舊換新補助網：2026 年補助金額', 'New Taipei subsidy site: 2026 amounts'), url: 'https://motor.ntpc.gov.tw/Home/News?id=1132' },
      { label: t('新北市機車汰舊換新補助網（申請）', 'New Taipei subsidy site (apply)'), url: 'https://motor.ntpc.gov.tw/' },
    ],
    checkedOn: CHECKED,
    research: ['new-taipei', 'checked/county-phones#county-phones-3', 'checked/county-phones#county-phones-4'],
    contact: [
      { label: t('新北市環保局汰舊補助專線', 'New Taipei EPD scrap-and-replace subsidy line'), phone: '02-29651501', sources: ['ntpc-motor-notice-1115'] },
      {
        label: t('新北市機車汰舊換新補助網總機', 'New Taipei subsidy site switchboard'),
        phone: '02-29532111',
        ext: '1048',
        hours: t('週一至週五 08:30～12:00、13:30～17:00（國定假日除外）', 'Monday to Friday, 8:30–12:00 and 13:30–17:00 (not on public holidays)'),
        purpose: 'switchboard',
        sources: ['ntpc-motor-2026-plan'],
      },
    ],
  },
  taoyuan: {
    id: 'taoyuan',
    name: t('桃園市', 'Taoyuan City'),
    kind: 'special-municipality',
    status: 'partly-verified',
    statusNote: t(
      '已查閱環保局 2026 年公告（2026 年 11 月 26 日再次核對）：換購最高 15,000 元、新購最高 4,000 元，一般補助共 6,000 名，2027 年 1 月 10 日前申請。公告只寫「最高」金額，所以計算把它當上限。還剩多少名額、能不能和中央補助一起領，請上線上申請系統，或打洽詢專線 03-3359117，或 03-3386021 分機 1218、1241。',
      'We read the Department of Environmental Protection’s 2026 notice (checked again on November 26, 2026): up to NT$15,000 to scrap and replace, up to NT$4,000 for a new scooter, 6,000 general spots, apply by January 10, 2027. The notice gives only maximums, so the calculator shows them as ceilings. For spots left and whether it stacks with central money, use the online system or call the inquiry line at (03) 335-9117 or (03) 338-6021 ext. 1218 or 1241.',
    ),
    officialLinks: [
      { label: t('桃園市環保局：2026 年電動機車補助公告', 'Taoyuan DEP: 2026 electric scooter subsidy notice'), url: 'https://recycle.tyoem.gov.tw/A_news_Page.aspx?id=368' },
      { label: t('桃園市線上申請系統', 'Taoyuan online application system'), url: 'https://tydeposs.cc/' },
    ],
    remoteDistricts: t('復興區', 'Fuxing District'),
    checkedOn: CHECKED,
    research: ['taoyuan', 'checked/county-phones#county-phones-5'],
    contact: [
      { label: t('桃園市環保局洽詢專線', 'Taoyuan DEP inquiry line'), phone: '03-3359117', sources: ['taoyuan-epb-2026-programme'] },
      { label: t('桃園市環保局', 'Taoyuan DEP'), phone: '03-3386021', ext: '1218', sources: ['taoyuan-epb-2026-programme'] },
    ],
  },
  taichung: {
    id: 'taichung',
    name: t('台中市', 'Taichung City'),
    kind: 'special-municipality',
    status: 'verified',
    statusNote: t(
      '第二輪已查閱環保局 2026 年計畫（6 月 29 日修正）與補助金額表。原始公告與是否已用罄未能確認；經費依申請順序核撥至用完。計畫頁和附件都沒有列補助專線，頁尾只有環保局總機 04-22289111。',
      'In the second round we read the bureau’s 2026 plan (amended June 29) and amount table. The original announcement and whether the budget has run out could not be checked; money is paid in order until it runs out. The plan page and its attachments give no subsidy phone line; the footer gives only the bureau’s switchboard, (04) 2228-9111.',
    ),
    officialLinks: [
      { label: t('台中市環保局補助網站：2026 年補助計畫修正公告', 'Taichung subsidy site: 2026 plan amendment notice'), url: 'https://green.epb.taichung.gov.tw/page/news/show.aspx?num=1865' },
      { label: t('台中市環保局補助網站（登入後線上申請；請留意預算用完的公告）', 'Taichung subsidy site (sign in to apply online; watch for notices that the budget has run out)'), url: 'https://green.epb.taichung.gov.tw/' },
      { label: t('台中市環保局：115 年度補助公告', 'Taichung EPB: 2026 subsidy notice'), url: 'https://www.epb.taichung.gov.tw/3218587/post' },
    ],
    checkedOn: CHECKED,
    research: ['taichung-r2', 'checked/county-phones#county-phones-6'],
    noSubsidyLine: {
      asOf: '2026-11-28',
      instead: t('請登入補助網站，在網路上申請', 'sign in to the subsidy site and apply online'),
      sources: ['taichung-epb-2026-announcement'],
      research: ['checked/county-phones#county-phones-6'],
    },
  },
  tainan: {
    id: 'tainan',
    name: t('台南市', 'Tainan City'),
    kind: 'special-municipality',
    status: 'verified',
    statusNote: t(
      '已查閱環保局 2026 年補助方案 PDF（含修正對照表）。預算 5,830 萬 500 元是否已用完無法查證；市府申請網站網址未能確認。環保局新聞稿列的承辦人分機是 06-2686751 分機 1521（空氣及噪音管理科）。',
      'We read the Environmental Protection Bureau’s 2026 program PDF (with its amendment table). Whether the NT$58,300,500 budget has run out could not be checked, and the city’s claim website could not be confirmed. The bureau’s press release gives a case officer’s extension, (06) 268-6751 ext. 1521 (Air and Noise Management Section).',
    ),
    officialLinks: [
      { label: t('台南市 2026 年補助方案（PDF）', 'Tainan 2026 program (PDF)'), url: 'https://w3fs.tainan.gov.tw/002/FS01/82/relfile/11857/8827147/c5ee4820-89d6-483d-8b2b-79b9d415ea30.pdf' },
      meidLink,
    ],
    remoteDistricts: t('左鎮區、楠西區、南化區、龍崎區', 'Zuozhen, Nanxi, Nanhua and Longqi districts'),
    checkedOn: CHECKED,
    research: ['tainan', 'other-levers', 'checked/county-phones#county-phones-7'],
    contact: [{ label: t('台南市環保局空氣及噪音管理科（新聞稿上的承辦人分機）', 'Tainan EPB Air and Noise Management Section (a case officer’s extension on its press release)'), phone: '06-2686751', ext: '1521', sources: ['tainan-epb-2026-release'] }],
  },
  kaohsiung: {
    id: 'kaohsiung',
    name: t('高雄市', 'Kaohsiung City'),
    kind: 'special-municipality',
    status: 'verified',
    statusNote: t(
      '已查閱環保局 2026 年公告與附表；環保局網頁顯示補助金額已於 2026 年 8 月 11 日用罄，剩餘 0 元。已經申請的人，要查申請和審查進度，可以打免付費電話 0800-073-073。',
      'We read the Environmental Protection Bureau’s 2026 notice and schedule; its web page shows the money ran out on August 11, 2026, with NT$0 left. If you have already applied, you can check your application and its review on the toll-free line 0800-073-073.',
    ),
    officialLinks: [
      { label: t('高雄市環保局：2026 年補助申請數量（已用罄）', 'Kaohsiung EPB: 2026 application totals (money used up)'), url: 'https://khepa.kcg.gov.tw/01_news_page.asp?news=20260413172251989' },
      { label: t('高雄市 2026 年補助方案公告（PDF）', 'Kaohsiung 2026 program notice (PDF)'), url: 'https://khepa.kcg.gov.tw/upload/Case120260331101942.pdf' },
    ],
    checkedOn: CHECKED,
    research: ['kaohsiung', 'checked/county-phones#county-phones-8'],
    contact: [{ label: t('高雄市環保局（免付費）', 'Kaohsiung EPB (toll-free)'), phone: '0800-073-073', purpose: 'application-status', sources: ['kaohsiung-epb-2026-programme'] }],
  },
  keelung: {
    id: 'keelung',
    name: t('基隆市', 'Keelung City'),
    kind: 'provincial-city',
    status: 'verified',
    statusNote: t(
      '已查閱環保局 2026 年補助計畫原文（2026 年 11 月 26 日）。買車、掛牌和報廢都要在 2026 年 11 月 30 日前完成，12 月 15 日前把文件寄到環保局。每年名額只有個位數到一百多名，還剩多少沒有公布，可能已經用完；買車前請先打 02-24660327 問。另一個公益青年免費電動機車方案自 2026 年 1 月起暫停。',
      'We read the bureau’s 2026 plan itself (November 26, 2026). Buying, plating and scrapping must all be done by November 30, 2026, and the papers must reach the bureau by December 15. There are only a handful to about 130 spots a year and how many are left is not published, so they may be gone; call (02) 2466-0327 before you buy. The separate free scooter program for young volunteers has been suspended since January 2026.',
    ),
    officialLinks: [
      { label: t('基隆市 2026 年電動機車補助計畫（PDF）', 'Keelung 2026 electric scooter subsidy plan (PDF)'), url: 'https://www.klepb.klcg.gov.tw/wSite/public/Attachment/02605/f1771897904865.pdf' },
      { label: t('基隆市環保局官網', 'Keelung EPB website'), url: 'https://www.klepb.klcg.gov.tw/' },
      meidLink,
    ],
    checkedOn: '2026-11-26',
    research: ['counties-north-central-r2'],
    contact: [{ label: t('基隆市環保局', 'Keelung City Environmental Protection Bureau'), phone: '02-24660327', sources: ['keelung-epb-2026-plan'] }],
  },
  'hsinchu-city': {
    id: 'hsinchu-city',
    name: t('新竹市', 'Hsinchu City'),
    kind: 'provincial-city',
    status: 'partly-verified',
    statusNote: t(
      '只有汰舊換購補助；市府金額取自經濟部縣市補助表。市府新聞稿寫的 22,600 至 50,500 元已經包含中央補助，計算另外加上中央補助，所以兩個數字不一樣。中低收入戶的市府金額沒有分開寫，沒有算進去；每年名額很少。市府新聞稿列的洽詢電話是 03-5368920 分機 2014、2002。',
      'Scrap-and-replace only; city amounts come from the MOEA county table. The NT$22,600–50,500 in the city’s press release already includes central money; the calculator adds central money separately, so the two are not the same figure. The low-income city amount is not given separately and is not counted; spots are few each year. The city’s press release gives a line for questions: (03) 536-8920 ext. 2014 or 2002.',
    ),
    officialLinks: [{ label: t('新竹市政府官網', 'Hsinchu City Government website'), url: 'https://www.hccg.gov.tw' }, meidLink],
    checkedOn: CHECKED,
    research: ['counties-north-central-r2', 'checked/small-counties#small-counties-4'],
    contact: [{ label: t('新竹市環保局（市府新聞稿列的洽詢電話）', 'Hsinchu City EPB (the inquiry line in the city’s press release)'), phone: '03-5368920', ext: '2014', sources: ['hsinchu-city-2026-press'] }],
    unreachable: { hosts: ['www.hccepb.gov.tw', 'www.hccg.gov.tw (403)'], on: '2026-11-28', research: ['checked/county-phones#county-phones-1', 'checked/small-counties#small-counties-3'] },
  },
  'hsinchu-county': {
    id: 'hsinchu-county',
    name: t('新竹縣', 'Hsinchu County'),
    kind: 'county',
    status: 'partly-verified',
    // research: the county bureau's own site would not open, so the amounts were not confirmed there
    statusNote: t('金額取自經濟部縣市補助表（2026 年 7 月 21 日版），沒能向縣環保局再確認。每年名額有限，還剩多少請打電話問新竹縣環保局：03-5519345 轉 5209。', 'Amounts come from the MOEA county table (July 21, 2026) and could not be confirmed with the county bureau. Spots are limited each year; to ask how many are left, call the Hsinchu County EPB at (03) 551-9345 ext. 5209.'),
    officialLinks: [meidLink],
    checkedOn: CHECKED,
    research: ['counties-north-central-r2'],
    contact: [{ label: t('新竹縣環保局', 'Hsinchu County Environmental Protection Bureau'), phone: '03-5519345', ext: '5209', sources: ['meid-lev-2026-subsidy-table'] }],
  },
  miaoli: {
    id: 'miaoli',
    name: t('苗栗縣', 'Miaoli County'),
    kind: 'county',
    status: 'partly-verified',
    statusNote: t('經濟部縣市補助表只列一項：汰舊換購加碼 2,500 元（400 名）；沒有新購補助。', 'The MOEA county table lists one item only: a NT$2,500 scrap-and-replace top-up (400 spots); no new-purchase money.'),
    officialLinks: [{ label: t('苗栗縣環保局', 'Miaoli EPB'), url: 'https://www.mlepb.gov.tw' }, meidLink],
    checkedOn: CHECKED,
    research: ['counties-north-central-r2'],
  },
  changhua: {
    id: 'changhua',
    name: t('彰化縣', 'Changhua County'),
    kind: 'county',
    status: 'verified',
    statusNote: t('已查閱環保局 2026 年補助計畫原文（2026 年 11 月 26 日）：換購 12,000 元、新購 5,000 元，報廢、買車和掛牌都要在 2026 年內完成，2027 年 1 月 10 日前申請。沒有寫名額，照申請先後發，預算用完就停。補助專區的頁面、計畫和申請表，都沒有列洽詢電話。', 'We read the bureau’s 2026 plan itself (November 26, 2026): NT$12,000 to scrap and replace, NT$5,000 for a new scooter; scrap, buy and plate within 2026 and apply by January 10, 2027. No number of spots is set: money is paid in order of application until the budget runs out. The subsidy page, the plan and the form give no phone number for questions.'),
    officialLinks: [
      { label: t('彰化縣 2026 年補助計畫（PDF）', 'Changhua 2026 subsidy plan (PDF)'), url: 'https://www.chepb.gov.tw/GetFile.ashx?ID=5172896083492455725' },
      { label: t('彰化縣環保局', 'Changhua EPB'), url: 'https://www.chepb.gov.tw' },
    ],
    checkedOn: '2026-11-26',
    research: ['counties-north-central-r2', 'checked/county-phones#county-phones-10'],
    noSubsidyLine: {
      asOf: '2026-11-28',
      instead: t('請照環保局補助專區的計畫和申請表辦理', 'follow the plan and form in the bureau’s subsidy section'),
      sources: ['changhua-epb-subsidy-page'],
      research: ['checked/county-phones#county-phones-10'],
    },
  },
  nantou: {
    id: 'nantou',
    name: t('南投縣', 'Nantou County'),
    kind: 'county',
    status: 'partly-verified',
    statusNote: t('換購 16,000 元、新購 5,000 元、單純報廢 2,500 元，取自環保局 2026 年 4 月 8 日的新聞和經濟部縣市補助表。單純報廢的機車須是 2007 年 6 月 30 日以前出廠的燃油機車。環保局沒有公布申請期限和名額，申請前請打補助專線問：049-2238573（總機 049-2237530）。', 'NT$16,000 to scrap and replace, NT$5,000 for a new scooter and NT$2,500 to scrap only, from the bureau’s news item of April 8, 2026, and the MOEA county table. To scrap only, the scooter must be a gasoline one built by June 30, 2007. The bureau has not published a deadline or number of spots; call its subsidy line at (049) 223-8573 (switchboard (049) 223-7530) before you apply.'),
    officialLinks: [
      { label: t('南投縣環保局：2026 年補助新聞', 'Nantou EPB: 2026 subsidy news'), url: 'https://www.ntepb.gov.tw/news/Details.aspx?Parser=9,3,19,,,,15939' },
      meidLink,
    ],
    checkedOn: CHECKED,
    research: ['counties-north-central-r2'],
    contact: [
      { label: t('南投縣環保局補助專線', 'Nantou County Environmental Protection Bureau subsidy line'), phone: '049-2238573', sources: ['nantou-epb-2026-news'] },
      { label: t('南投縣環保局總機', 'Nantou County Environmental Protection Bureau switchboard'), phone: '049-2237530', purpose: 'switchboard', sources: ['nantou-epb-2026-news'] },
    ],
  },
  yunlin: {
    id: 'yunlin',
    name: t('雲林縣', 'Yunlin County'),
    kind: 'county',
    status: 'verified',
    statusNote: t('已查閱環保局公告與經濟部縣市補助表；每年名額只有三百多名，剩下多少沒有查證；2026 至 2028 年的完整計畫放在申請網站上，我們沒能打開確認。', 'We read the bureau’s notice and the MOEA county table; spots are only about 350 a year and how many remain was not checked; the full 2026–2028 plan is on the application site, which we could not open to confirm.'),
    officialLinks: [
      { label: t('雲林縣環保局：2026 年機車補助', 'Yunlin EPB: 2026 scooter subsidies'), url: 'https://www.ylepb.gov.tw/latestevent/index-1.asp?Parser=9%2C3%2C16%2C%2C%2C%2C1946' },
      { label: t('雲林縣補助申請網站', 'Yunlin application site'), url: 'https://ylepb-rmei.easylife.net.tw/' },
    ],
    checkedOn: CHECKED,
    research: ['counties-north-central-r2'],
  },
  'chiayi-city': {
    id: 'chiayi-city',
    name: t('嘉義市', 'Chiayi City'),
    kind: 'provincial-city',
    status: 'partly-verified',
    statusNote: t(
      '嘉義市環保局 2026 年 8 月 14 日公告：補助經費 900 萬元已全數核配完畢，當天起停止受理申請，所以計算不算嘉義市的錢。原本的金額（換購 12,000 元、新購 8,000 元）取自經濟部產業發展署的縣市補助表。公告和計畫都沒有列補助電話。',
      'On August 14, 2026, the Chiayi City EPB announced that the NT$9 million had all been allocated and stopped taking applications that day, so the calculator counts no Chiayi City money. The amounts were NT$12,000 to scrap and replace and NT$8,000 for a new scooter, from the MOEA’s county table. Neither the notice nor the plan gives a subsidy phone line.',
    ),
    officialLinks: [{ label: t('嘉義市環保局：2026 年補助停止受理公告', 'Chiayi City EPB: 2026 subsidy closed to applications'), url: 'https://epb.chiayi.gov.tw/News_Content.aspx?n=4116&s=948741' }, meidLink],
    checkedOn: '2026-11-28',
    research: ['counties-south-east-islands', 'checked/county-phones#county-phones-9'],
    noSubsidyLine: {
      asOf: '2026-11-28',
      instead: t('文件請到環保局網站的補助資訊專區下載，或向環境品質管理科索取', 'download the papers from the bureau’s subsidy section, or ask its Environmental Quality Management Section for them'),
      sources: ['chiayi-city-epb-2026-stop'],
      research: ['checked/county-phones#county-phones-9'],
    },
  },
  'chiayi-county': {
    id: 'chiayi-county',
    name: t('嘉義縣', 'Chiayi County'),
    kind: 'county',
    status: 'partly-verified',
    // research: the county site would not open for us
    statusNote: t(
      '換購 14,000 元、新購 8,000 元取自經濟部產業發展署的縣市補助表。中央社 2026 年 4 月 13 日報導縣府說明：受理到 2027 年 1 月 8 日，要報廢的機車須在 2026 年 12 月 31 日前完成報廢，經費有限。縣府沒有公布中低收入戶另外的金額；中低收入戶不必線上預約。想知道有沒有多的錢，請打 05-3622234 問。',
      'Scrap-and-replace NT$14,000 and new purchase NT$8,000 come from the MOEA’s county table. CNA reported the county’s release on April 13, 2026: claims until January 8, 2027, the scooter you scrap must be scrapped by December 31, 2026, money limited. The county has not published a separate amount for low-income households; they need not book online. To ask whether there is more money, call (05) 362-2234.',
    ),
    officialLinks: [meidLink],
    checkedOn: CHECKED,
    research: ['counties-south-east-islands'],
    contact: [{ label: t('嘉義縣政府', 'Chiayi County Government'), phone: '05-3622234', sources: ['meid-lev-subsidy-portal'] }],
    unreachable: { hosts: ['www.cyhg.gov.tw', 'www.cyepb.gov.tw'], on: '2026-11-28', research: ['checked/county-phones#county-phones-1'] },
  },
  pingtung: {
    id: 'pingtung',
    name: t('屏東縣', 'Pingtung County'),
    kind: 'county',
    status: 'partly-verified',
    statusNote: t(
      '換購 6,000 元、新購 3,000 元取自經濟部產業發展署的縣市補助表（媒體另報新購 4,000 元，計算採較低的官方表列金額）。偏遠鄉鎮可以多領，但 2026 年的鄉鎮名單我們沒找到，所以沒有算進去；住在山區或離島鄉鎮的人，請打補助專線 08-7352068 問。',
      'Scrap-and-replace NT$6,000 and new purchase NT$3,000 come from the MOEA’s county table (a news report says NT$4,000 for new purchases; we use the lower official figure). Remote townships can get more, but we could not find the 2026 list of townships, so it is not counted; if you live in a mountain or island township, call the subsidy line at (08) 735-2068.',
    ),
    officialLinks: [meidLink],
    checkedOn: CHECKED,
    research: ['counties-south-east-islands'],
    contact: [{ label: t('屏東縣補助專線', 'Pingtung County subsidy line'), phone: '08-7352068', sources: ['meid-lev-subsidy-portal'] }],
    unreachable: { hosts: ['www.pthg.gov.tw', 'www.ptepb.gov.tw'], on: '2026-11-28', research: ['checked/small-counties#small-counties-1'] },
  },
  yilan: {
    id: 'yilan',
    name: t('宜蘭縣', 'Yilan County'),
    kind: 'county',
    status: 'verified',
    statusNote: t('已查閱環保局 2026 年補助計畫 PDF；新聞的 27,300 與 19,000 元是中低收入戶重型含中央補助的最佳情況。剩餘預算未查證。補助專線：03-9901529。', 'We read the bureau’s 2026 plan PDF; the press figures of NT$27,300 and 19,000 are the best case (low income, heavy class) including central money. Remaining budget not checked. Subsidy line: (03) 990-1529.'),
    officialLinks: [
      { label: t('宜蘭縣 2026 年補助計畫（PDF）', 'Yilan 2026 plan (PDF)'), url: 'https://www.ilepb.gov.tw/OpenAttch_id.ashx?guid=2d5c813f-06cb-41c7-a6a8-b86c74d7d1bf' },
      { label: t('宜蘭縣補助申請系統', 'Yilan application system'), url: 'https://ilepb-subsidy.easylife.net.tw' },
    ],
    checkedOn: CHECKED,
    research: ['counties-north-central-r2', 'checked/county-phones#county-phones-11'],
    contact: [{ label: t('宜蘭縣環保局補助專線（機車定檢及補助專線）', 'Yilan EPB subsidy line (scooter inspection and subsidy line)'), phone: '03-9901529', sources: ['yilan-epb-2026-notice', 'yilan-epb-2026-plan'] }],
  },
  hualien: notVerified(
    'hualien',
    t('花蓮縣', 'Hualien County'),
    'county',
    t(
      '中央補助已經算進去。縣裡今年有沒有補助，我們查不到；環保局網站和經濟部的表上，最新的都是 2025 年的（已經結束），這不代表一定沒有。要問縣裡的補助，請打電話給花蓮縣環保局：03-8239935。',
      'Central subsidies are already counted. We could not find out whether the county has its own subsidy this year; on the bureau’s site and the MOEA table the newest one is for 2025, which has ended, and that does not prove there is none. To ask about county money, call the Hualien County EPB at (03) 823-9935.',
    ),
    ['counties-south-east-islands', 'counties-remaining-r2'],
    [
      { label: t('花蓮縣環保局：表格下載', 'Hualien EPB: forms'), url: 'https://www.hlepb.gov.tw/cht/index.php?code=list&ids=131' },
      { label: t('花蓮縣環保局首頁「重要業務→電動機車補助」（或電話 03-8239935）', 'Hualien EPB home page, electric scooter subsidy section (or call (03) 823-9935)'), url: 'https://www.hlepb.gov.tw/cht/index.php' },
    ],
    [{ label: t('花蓮縣環保局', 'Hualien County Environmental Protection Bureau'), phone: '03-8239935', sources: [], research: ['counties-south-east-islands', 'counties-remaining-r2'] }],
  ),
  taitung: {
    ...notVerified(
    'taitung',
    t('台東縣', 'Taitung County'),
    'county',
    // research: the bureau's own site would not open for us
    t('中央補助已經算進去。縣裡今年有沒有補助，我們查不到；經濟部的縣市補助表沒有列，這不代表一定沒有。要問縣裡的補助，請打電話或上官網問台東縣環保局。', 'Central subsidies are already counted. We could not find out whether the county has its own subsidy this year; the MOEA county table does not list one, and that does not prove there is none. To ask about county money, call or visit the website of the Taitung County Environmental Protection Bureau.'),
    ['counties-south-east-islands', 'counties-remaining-r2'],
    [{ label: t('台東縣環保局官網', 'Taitung EPB website'), url: 'https://ttepb.taitung.gov.tw/' }],
    ),
    unreachable: { hosts: ['ttepb.taitung.gov.tw', 'www.ttepb.gov.tw', 'www.taitung.gov.tw'], on: '2026-11-28', research: ['checked/small-counties#small-counties-1'] },
  },
  penghu: {
    ...notVerified(
    'penghu',
    t('澎湖縣', 'Penghu County'),
    'county',
    // research: the bureau's own site would not open for us
    t('中央補助已經算進去。縣裡今年有沒有補助，我們查不到；經濟部的縣市補助表沒有列，這不代表一定沒有。要問縣裡的補助，請上官網問澎湖縣環保局。環境部的烏賊車檢舉網站列了澎湖縣環保局的電話 06-9221778，那是檢舉用的。', 'Central subsidies are already counted. We could not find out whether the county has its own subsidy this year; the MOEA county table does not list one, and that does not prove there is none. To ask about county money, use the website of the Penghu County Environmental Protection Bureau. MOENV’s smoky vehicle reporting site lists the bureau’s phone as (06) 922-1778, for reports.'),
    ['counties-south-east-islands', 'counties-remaining-r2', 'checked/report-smoky#report-smoky-5'],
    [{ label: t('澎湖縣環保局官網', 'Penghu EPB website'), url: 'https://www.phepb.gov.tw/' }],
    // report-smoky-5 gives 06-9221778 only as the line for reporting smoky vehicles in Penghu, so it is
    // not a contact here (a contact would be printed as a line to ask about the subsidy); it is printed
    // as a reporting line on /act/#report.
    ),
    unreachable: { hosts: ['www.phepb.gov.tw', 'phepb.gov.tw', 'law.penghu.gov.tw', 'www.penghu.gov.tw'], on: '2026-11-28', research: ['checked/small-counties#small-counties-1'] },
  },
  kinmen: {
    id: 'kinmen',
    name: t('金門縣', 'Kinmen County'),
    kind: 'county',
    status: 'verified',
    statusNote: t(
      '已查閱環保局 2026 年補助要點與附表。購車與報廢須在 2026 年 11 月 30 日前完成；要點排除曾申請環境部相關補助者，所以能不能同時領環境部的獎勵，要點沒有寫清楚；申請前請打 082-336823 問環保局。',
      'We read the Environmental Protection Bureau’s 2026 guidelines and schedule. Purchase and scrapping must be completed by November 30, 2026; the guidelines exclude anyone who has applied for related MOENV subsidies, which leaves it unclear whether you can also claim the MOENV reward; call the bureau at (082) 336-823 before you apply.',
    ),
    officialLinks: [{ label: t('金門縣環保局：2026 年補助要點', 'Kinmen EPB: 2026 guidelines'), url: 'https://kepb.kinmen.gov.tw/cp.aspx?n=D39D1B9DF3A45294' }],
    checkedOn: CHECKED,
    research: ['counties-south-east-islands'],
    contact: [{ label: t('金門縣環保局', 'Kinmen County Environmental Protection Bureau'), phone: '082-336823', sources: ['kinmen-epb-2026-guidelines'] }],
  },
  lienchiang: {
    ...notVerified(
    'lienchiang',
    t('連江縣', 'Lienchiang County (Matsu)'),
    'county',
    // research: the county government's own site would not open for us
    t('中央補助已經算進去。縣裡今年有沒有補助，我們查不到；經濟部的縣市補助表沒有列，這不代表一定沒有。要問縣裡的補助，請打電話或上官網問連江縣政府。', 'Central subsidies are already counted. We could not find out whether the county has its own subsidy this year; the MOEA county table does not list one, and that does not prove there is none. To ask about county money, call or visit the website of the Lienchiang County Government.'),
    ['counties-south-east-islands', 'counties-remaining-r2'],
    [{ label: t('連江縣政府官網', 'Lienchiang County Government website'), url: 'https://www.matsu.gov.tw/' }],
    ),
    unreachable: { hosts: ['www.matsu.gov.tw', 'www.lienchiang.gov.tw', 'lcepb.matsu.gov.tw', 'www.matsuepb.gov.tw'], on: '2026-11-28', research: ['checked/small-counties#small-counties-1'] },
  },
};

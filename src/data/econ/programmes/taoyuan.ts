// Taoyuan City 2026 (DEP notice 2026-01-06). research/econ/taoyuan.json
// Base amounts are published only as maximums ("最高") and are not split by vehicle class, so
// they are marked isMaximum: the engine shows them as ceilings and widens the net price range.

import type { Condition, Programme } from '../types.ts';
import { age, builtBy, fixed, flag, quota, residency, scrap, t, twoStroke } from './helpers.ts';

const PAYER = t('桃園市政府環境保護局', 'Taoyuan City Department of Environmental Protection');
const SRC = ['taoyuan-epb-2026-programme'] as const;
const STATUS_2027 = t('市府以問卷研擬 2027 年方案，尚未公布。', 'The city is drafting a 2027 program from a survey; nothing announced.');
const APPLY = t('補助期間至 2026 年 12 月 31 日，最晚 2027 年 1 月 10 日前申請。', 'Purchases to December 31, 2026; apply by January 10, 2027, at the latest.');
// ty-eligibility: ROC nationals registered by 2024-12-31, or residence-permit holders living in
// Taoyuan who meet the spouse-registration condition. We cannot test the second route, so for a
// foreign national the lines are excluded as ambiguous (and the amount reported), not as "no".
const roc: Condition = {
  kind: 'household',
  flag: 'foreignNational',
  value: false,
  ambiguous: true,
  why: t('外籍人士須持居留證、住在桃園市並符合配偶設籍條件才能申請，計算無法判斷，未計入；請向環保局確認', 'foreign nationals qualify only with a residence permit, living in Taoyuan and meeting the spouse-registration condition, which we cannot check, so it is not counted (ask the bureau)'),
};
// roc is appended last to every line (in p() below), so a foreign buyer's other conditions are
// tested first and only lines they would otherwise get are reported as ambiguous.
const general: Condition[] = [residency(undefined, '2024-12-31'), age(18)];
const GENERAL = '年滿 18 歲、2024 年 12 月 31 日前設籍桃園市（或持居留證並符合配偶設籍條件）。';
const GENERAL_EN = 'Aged 18+ and registered in Taoyuan by December 31, 2024 (or a residence-permit holder meeting the spouse rule).';
const STACK_NOTE = t('桃園市公告沒有說明能否與中央補助併領；計算照其他縣市的做法同時計入中央補助，請向環保局確認。', 'The Taoyuan notice does not say whether its money stacks with central subsidies; like other cities we count both, so confirm with the bureau.');
// research: we could not open the online system, so what is left was not checked (why: 'not-checked')
const generalQuota = quota('unknown', '2026-11-26', t('一般性補助共 6,000 名；還剩多少請上線上系統查，或打電話問環保局。', '6,000 general spots; check what is left on the online system, or call the bureau.'), { total: 6000, why: 'not-checked' });
// The text starts with the number, never with its label word (「名額：名額1,000名」; check-data).
const projectQuota = (n: number, per = '') =>
  quota('unknown', '2026-11-26', t(`${n.toLocaleString('en')} 名${per}；還剩多少請打電話問環保局。`, `${n.toLocaleString('en')} spots${per ? ' per team' : ''}; call the bureau to ask what is left.`), { total: n, why: 'not-checked' });

const p = (x: Partial<Programme> & Pick<Programme, 'id' | 'name' | 'amount' | 'conditions' | 'conditionText' | 'quota' | 'research'>): Programme => ({
  jurisdiction: 'taoyuan',
  payer: 'local',
  payerName: PAYER,
  kind: 'top-up',
  side: 'electric',
  validFrom: '2026-01-01',
  validTo: '2026-12-31',
  applicationDeadline: '2027-01-10',
  applicationNote: APPLY,
  status2027: STATUS_2027,
  sources: [...SRC],
  confidence: 'verified',
  note: STACK_NOTE,
  calculator: true,
  ...x,
  conditions: [...x.conditions, roc],
});

const topup = (id: string, name: [string, string], value: number, conds: Condition[], text: [string, string], q: Programme['quota'], research: string, groups?: string[]) =>
  p({
    id,
    name: t(name[0], name[1]),
    amount: fixed(value),
    conditions: [...general, ...conds],
    conditionText: t(`${GENERAL}${text[0]}`, `${GENERAL_EN} ${text[1]}`),
    quota: q,
    research: [`taoyuan#${research}`, 'taoyuan#ty-max-total'],
    ...(groups ? { exclusiveGroups: groups } : {}),
  });

export const taoyuanProgrammes: Programme[] = [
  p({
    id: 'ty-new',
    name: t('桃園市新購電動機車', 'Taoyuan new electric scooter'),
    kind: 'purchase-subsidy',
    amount: fixed(4000, true),
    conditions: [...general],
    conditionText: t(`${GENERAL}公告只寫「最高 4,000 元」，未依車種分級。`, `${GENERAL_EN} The notice says only “up to NT$4,000” and does not split by class.`),
    exclusiveGroups: ['ty-base'],
    quota: generalQuota,
    research: ['taoyuan#ty-new', 'taoyuan#ty-quota', 'taoyuan#ty-eligibility'],
  }),
  p({
    id: 'ty-scrap-phase1to5',
    name: t('桃園市汰換 1 至 5 期機車換購電動', 'Taoyuan scrap a Phase 1–5 scooter and buy electric'),
    kind: 'purchase-subsidy',
    amount: fixed(12000, true),
    conditions: [...general, scrap, builtBy('2016-12-31')],
    conditionText: t(`${GENERAL}汰換 2016 年（民國 105 年）12 月 31 日以前出廠的 1 至 5 期機車；公告只寫「最高 12,000 元」。`, `${GENERAL_EN} Scrap a Phase 1–5 scooter built by December 31, 2016; the notice says only “up to NT$12,000.”`),
    exclusiveGroups: ['ty-base'],
    quota: generalQuota,
    research: ['taoyuan#ty-scrap-1to5', 'taoyuan#ty-quota'],
  }),
  p({
    id: 'ty-scrap-two-stroke',
    name: t('桃園市汰換二行程機車換購電動', 'Taoyuan scrap a two-stroke and buy electric'),
    kind: 'purchase-subsidy',
    amount: fixed(15000, true),
    conditions: [...general, scrap, twoStroke],
    conditionText: t(`${GENERAL}汰換二行程機車；公告只寫「最高 15,000 元」。`, `${GENERAL_EN} Scrap a two-stroke scooter; the notice says only “up to NT$15,000.”`),
    exclusiveGroups: ['ty-base'],
    quota: generalQuota,
    research: ['taoyuan#ty-scrap2stroke', 'taoyuan#ty-quota'],
  }),
  topup(
    'ty-lowincome-or-fuxing',
    ['桃園市中低收入戶或復興區居民加碼', 'Taoyuan lower-middle-income or Fuxing District top-up'],
    10000,
    [{ kind: 'any-of', conditions: [{ kind: 'income', levels: ['middle-low'], ambiguous: ['low'] }, flag('remoteDistrict')] }],
    ['中低收入戶或復興區居民。公告只寫「中低收入戶」，低收入戶是否適用請向環保局確認。', 'Lower-middle-income households or Fuxing District residents. The notice says only “lower-middle-income”; ask the bureau whether low-income households qualify.'],
    quota('unknown', '2026-11-26', t('沒有公布名額；申請前請先打電話問環保局。', 'No number of spots is published; call the bureau before you apply.'), { why: 'unpublished' }),
    'ty-topup-lowincome-fuxing',
  ),
  topup('ty-child', ['桃園市婦幼 E 騎 GO（育有 0 至 12 歲幼童）', 'Taoyuan family program (child aged 0–12)'], 6000, [flag('childUnder12')], ['育有 0 至 12 歲幼童的家庭。', 'A household raising a child aged 0–12.'], projectQuota(2500), 'ty-topup-women-children'),
  topup('ty-age-36-45', ['桃園市青壯騎行（36 至 45 歲）', 'Taoyuan age 36–45 program'], 4000, [age(36, 45)], ['申請人 36 至 45 歲。', 'Applicant aged 36–45.'], projectQuota(2500), 'ty-topup-age36-45', ['ty-age']),
  topup('ty-age-18-35', ['桃園市青春馭電（18 至 35 歲）', 'Taoyuan age 18–35 program'], 1000, [age(18, 35)], ['申請人 18 至 35 歲。', 'Applicant aged 18–35.'], projectQuota(1000), 'ty-add-youth', ['ty-age']),
  topup('ty-indigenous', ['桃園市原住民樂購', 'Taoyuan indigenous program'], 1000, [flag('indigenous')], ['具原住民身分。', 'Indigenous status.'], projectQuota(1000), 'ty-add-indigenous'),
  topup('ty-delivery', ['桃園市外送騎士', 'Taoyuan delivery-rider program'], 3000, [flag('deliveryRider')], ['外送服務人員，檢附證明文件。', 'Delivery workers, with proof.'], projectQuota(1000), 'ty-topup-delivery'),
  topup('ty-watch', ['桃園市守望相助隊', 'Taoyuan neighborhood-watch program'], 5000, [flag('neighbourhoodWatch')], ['參與巡守工作的守望相助隊隊員；每隊 5 個名額。', 'Neighborhood-watch team members; 5 spots per team.'], projectQuota(5, '（每隊）'), 'ty-topup-neighborhood-watch'),
];

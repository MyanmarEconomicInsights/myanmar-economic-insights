import { CATEGORIES, CATEGORY_ORDER } from '@/lib/categories';
import { SITE_ALT_NAME, SITE_NAME, SITE_SHORT } from '@/lib/site';
import { CAT_MY, getLang } from '@/lib/i18n';

export const metadata = { title: 'About' };

export default async function About() {
  if ((await getLang()) === 'my') return (
    <div className="panel prose" style={{ maxWidth: 780, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>အကြောင်း</h1>
      <p>{SITE_NAME} ({SITE_SHORT}) သည် ပြည်သူများနှင့် လုပ်ငန်းများ လက်တွေ့ကြုံတွေ့နေရသော မြန်မာ့စီးပွားရေးကို စောင့်ကြည့်ပါသည်။ နေ့စဉ် အကျဉ်းချုပ်တစ်ခု တင်ပြီး အပတ်စဉ် စီးပွားရေး (Business Weekly) ကို သောကြာနေ့တိုင်း ထုတ်ဝေပါသည်။</p>
      <p>MEI သည် Myanmar Policy Institute (MPI) ၏ AI အသုံးပြုထားသော စမ်းသပ်စီမံကိန်း ဖြစ်ပါသည်။ ဤမြန်မာဘာသာ ဗားရှင်းသည် Beta ဖြစ်ပြီး AI ဖြင့် ဘာသာပြန်ထားပါသည်။</p>
      <p>သတင်းအချက်အလက်များကို ကဏ္ဍ ငါးခုဖြင့် စီစဉ်ထားပါသည်:</p>
      <ul>{CATEGORY_ORDER.map((k) => <li key={k}><strong>{CAT_MY[k].name}။</strong> {CAT_MY[k].about}</li>)}</ul>
      <p>နေ့စဉ်အကျဉ်းချုပ်နှင့် အပတ်စဉ်ထုတ်တိုင်းတွင် ကဏ္ဍတစ်ခုစီအတွက် ခေါင်းစီးကိန်းဂဏန်း တစ်ခုစီနှင့် အဘယ်ကြောင့် ပြောင်းလဲသည်ကို အတိုချုပ် ဖော်ပြပါသည်။</p>
      <p>ကိန်းဂဏန်းတိုင်းကို ရင်းမြစ်အမည်နှင့် ရက်စွဲဖြင့် ဖော်ပြပါသည်။ ရင်းမြစ်မရှိသော ကိန်းဂဏန်းကို ခန့်မှန်းမဖော်ပြဘဲ ချန်လှပ်ထားပါသည်။</p>
      <h2 id="mpi">မြန်မာ့ မူဝါဒရေးရာ အင်စတီကျု (MPI) အကြောင်း</h2>
      <p>Myanmar Policy Institute သည် မြန်မာနိုင်ငံ၏ သက်ဆိုင်သူများ၊ အရပ်ဘက်လူ့အဖွဲ့အစည်းများနှင့် ရပ်ရွာအခြေပြု အဖွဲ့အစည်းများနှင့် ထိတွေ့ဆောင်ရွက်သော လွတ်လပ်သည့် အကျိုးအမြတ်မယူ အဖွဲ့အစည်း ဖြစ်သည်။ ဒီမိုကရေစီ ပိုမိုခိုင်မာရေးအတွက် တာဝန်ရှိသူများနှင့် အရပ်ဘက်အဖွဲ့အစည်းများကို ချိတ်ဆက်ပေးခြင်း၊ အလှူရှင်များ၊ လူသားချင်းစာနာမှု အဖွဲ့များနှင့် ဒေသခံ မိတ်ဖက်များကြား ဆွေးနွေးမှုများ ဆောင်ရွက်ပေးခြင်း၊ မူဝါဒ ဆွေးနွေးမှုများကို ပံ့ပိုးသည့် သုတေသနနှင့် မူဝါဒ သုံးသပ်ချက်များ ပြုလုပ်ခြင်း စသည့် နယ်ပယ် ၃ ခုတွင် လုပ်ဆောင်သည်။ ပိုမိုသိရှိရန်: <a href="https://www.myanmarpolicy.org/home" target="_blank" rel="noopener noreferrer">myanmarpolicy.org</a></p>
      <h2 id="pilot">MEI — စမ်းသပ်စီမံကိန်း</h2>
      <p>Myanmar Economic Insights သည် AI အပါအဝင် နည်းပညာသစ်များဖြင့် မြန်မာ့စီးပွားရေးကို ပိုမိုအာရုံစိုက်သော တင်ပြမှု၊ ပိုရှင်းလင်းသော ရုပ်ပုံများဖြင့် စာဖတ်သူများထံ ပိုမိုမြန်ဆန်စွာ ပေးနိုင်မလားဟု စမ်းသပ်သည့် MPI ၏ စမ်းသပ်စီမံကိန်း ဖြစ်သည်။ အကြောင်းအရာများကို အမည်ဖော်ပြထားပြီး လင့်ခ်ချိတ်ထားသော သတင်းရင်းမြစ်များမှ AI ဖြင့် ရေးသားပြီး လူဖြင့် တစ်စိတ်တစ်ပိုင်း စစ်ဆေးသည်။ စစ်တပ်အဆို၊ လက်နက်ကိုင်အဖွဲ့ အဆိုနှင့် ရင်းမြစ်တစ်ခုတည်းမှ အချက်များကို ဖော်ပြပြီး ကိန်းဂဏန်းများကို ခန့်မှန်းခြင်း မပြုပါ။</p>
    </div>
  );
  return (
    <div className="panel prose" style={{ maxWidth: 780, margin: '0 auto' }}>
      <h1 style={{ marginTop: 0 }}>About</h1>
      <p>{SITE_NAME} ({SITE_SHORT}), also published as {SITE_ALT_NAME}, tracks Myanmar&rsquo;s economy as people and businesses experience it. A short summary is posted each day, and the Business Weekly comes out every Friday.</p>
      <p>MEI is an AI-powered pilot project of the Myanmar Policy Institute (MPI). A Burmese (Myanmar-language) version is now in Beta at <a href="/my" data-lang-switch>/my</a>.</p>
      <p>Coverage is organised into five categories:</p>
      <ul>{CATEGORY_ORDER.map((k) => <li key={k}><strong>{CATEGORIES[k].name}.</strong> {CATEGORIES[k].about}</li>)}</ul>
      <p>Each daily summary and weekly issue gives one headline number for each area, with a short note on why it moved.</p>
      <p>Every figure is published with a named source and date. When a figure can&rsquo;t be sourced, it is left out rather than estimated.</p>
      <h2 id="mpi">About the Myanmar Policy Institute (MPI)</h2>
      <p>The Myanmar Policy Institute is an independent nonprofit organization that engages with Myanmar&rsquo;s stakeholders, civil society and community-based organizations. It works in three areas: building coalitions for deeper democracy, connecting decision-makers with civil society; facilitating dialogue among donors, humanitarian actors and local partners to strengthen community resilience; and research and policy analysis that inform action and shape policy discussions. More: <a href="https://www.myanmarpolicy.org/home" target="_blank" rel="noopener noreferrer">myanmarpolicy.org</a></p>
      <h2 id="pilot">MEI as a pilot</h2>
      <p>Myanmar Economic Insights is an MPI pilot project testing how new technology, including AI, can give readers more focused presentation, clearer visuals and faster tracking of Myanmar&rsquo;s economy. Content is drafted with AI from named, linked news sources and reviewed in part by people. We label military claims, armed-group claims and single-source items, and we never estimate figures.</p>
    </div>
  );
}

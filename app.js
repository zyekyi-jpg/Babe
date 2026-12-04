// ===== Myanmar EPI Schedule (WHO SEARO Factsheet 2024) =====
const MYANMAR_VACCINES = [
  { id: 'v_birth', ageMonths: 0, ageLabel: 'မွေးကင်းစ (၂၄ နာရီအတွင်း)', name: 'BCG (တီဘီ) + HepB (အသည်းရောင်ဘီ မွေးစ)' },
  { id: 'v_2m', ageMonths: 2, ageLabel: 'အသက် ၂ လ', name: 'Penta-1 (DTP-Hib-HepB) + OPV-1 + PCV-1 + Rota-1' },
  { id: 'v_4m', ageMonths: 4, ageLabel: 'အသက် ၄ လ', name: 'Penta-2 + OPV-2 + PCV-2 + Rota-2 + IPV-1' },
  { id: 'v_6m', ageMonths: 6, ageLabel: 'အသက် ၆ လ', name: 'Penta-3 + OPV-3 + PCV-3 (+ Vitamin A စတင်နိုင်)' },
  { id: 'v_9m', ageMonths: 9, ageLabel: 'အသက် ၉ လ', name: 'MR-1 (ဝက်သက်-ဂျိုက်သိုး) + JE (ဂျပန်ဦးနှောက်ရောင်)' },
  { id: 'v_18m', ageMonths: 18, ageLabel: 'အသက် ၁ နှစ်ခွဲ (၁၈ လ)', name: 'MR-2 + Penta/DPT Booster' }
];

// Default Emergency Pediatric Hospitals in Myanmar
const DEFAULT_EMERGENCY_HOSPITALS = [
  { id: 'emg_ygh', name: 'ရန်ကုန်ကလေးဆေးရုံကြီး (ဟယ်လ်ပင်လမ်း)', phone: '01222807', isDefault: true },
  { id: 'emg_yankin', name: 'ရန်ကင်းကလေးဆေးရုံကြီး (ရန်ကုန်)', phone: '01542971', isDefault: true },
  { id: 'emg_mdy', name: 'မန္တလေး ခုတင်-၅၅၀ ကလေးဆေးရုံကြီး', phone: '024036051', isDefault: true },
  { id: 'emg_amb', name: 'အရေးပေါ် လူနာတင်ယာဉ် (Myanmar Rescue)', phone: '192', isDefault: true }
];

const MILESTONES_DATA = [
  { id: 'm_2m', age: '၂ လ', text: 'လူကြီးမျက်နှာကိုကြည့်ပြီး ပြန်ပြုံးပြနိုင်ခြင်း၊ အသံလာရာဘက် လှည့်ကြည့်ခြင်း' },
  { id: 'm_4m', age: '၄ လ', text: 'မှောက်လျက်ထားလျှင် ခေါင်းကို ၉၀ ဒီဂရီ မတ်မတ်ထောင်နိုင်ခြင်း၊ အသံထွက်ရယ်မောခြင်း' },
  { id: 'm_6m', age: '၆ လ', text: 'ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်ခြင်း၊ အမှီအတွယ်ဖြင့် ထိုင်နိုင်ခြင်း' },
  { id: 'm_9m', age: '၉ လ', text: 'အကူအညီမပါဘဲ ခါးမတ်မတ်ထိုင်နိုင်ခြင်း၊ လေးဖက်ထောက်သွားခြင်း၊ မေမေ/ဖေဖေ ခေါ်စပြုခြင်း' },
  { id: 'm_12m', age: '၁ နှစ်', text: 'ပရိဘောဂများကို ကိုင်၍ မတ်တပ်ရပ်နိုင်ခြင်း၊ လက်တွဲ၍ လမ်းလျှောက်နိုင်ခြင်း' },
  { id: 'm_18m', age: '၁ နှစ်ခွဲ', text: 'တစ်ယောက်တည်း လမ်းကောင်းကောင်းလျှောက်နိုင်ခြင်း၊ စကားလုံး ၅–၁၀ လုံးခန့် ပြောနိုင်ခြင်း' },
  { id: 'm_24m', age: '၂ နှစ်', text: 'ပြေးနိုင်ခြင်း၊ ဘောလုံးကန်နိုင်ခြင်း၊ စကားလုံး ၂ လုံးတွဲ (ဥပမာ - ရေသောက်မယ်) ပြောနိုင်ခြင်း' }
];


// Weekly Care & Stimulation Tips by Month/Week
const WEEKLY_CARE_TIPS = [
  { maxW: 4, title: 'မွေးကင်းစ (၁–၄ ပတ်သား) ပြုစုမှု', play: 'ကလေးမျက်နှာနှင့် ၈–၁၂ လက်မအကွာမှ မေမေ/ဖေဖေ မျက်နှာပြပြီး ညင်သာစွာ စကားပြောပေးပါ။', health: 'ချက်ကြိုးခြောက်သည်အထိ သန့်ရှင်းခြောက်သွေ့အောင်ထားပါ။ တစ်နေ့ ဆီး ၆ ကြိမ်အထက် သွား/မသွား စစ်ဆေးပါ။' },
  { maxW: 8, title: 'အသက် ၅–၈ ပတ်သား ပြုစုမှု', play: 'အဖြူအမည်း သို့မဟုတ် အရောင်တောက်သော အရုပ်လေးများကို ဘယ်/ညာ ဖြည်းညှင်းစွာ ရွှေ့ပြပြီး မျက်လုံးလိုက်ကြည့်စေပါ။', health: '၂ လပြည့် ကာကွယ်ဆေးထိုးရန် ကြိုတင်ပြင်ဆင်ပါ။ နေ့စဉ် မိနစ်အနည်းငယ် မှောက်လျက် (Tummy Time) လေ့ကျင့်ပေးပါ။' },
  { maxW: 16, title: 'အသက် ၂–၄ လသား ပြုစုမှု', play: 'ခြူသံမြည်သော အရုပ်လေးများ လက်ထဲထည့်ကိုင်စေခြင်း၊ ရယ်မောအောင် ချော့မြှူကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'သွားရည်ကျများလာတတ်ပါသည်။ သန့်ရှင်းသော အဝတ်နုလေးဖြင့် ညင်သာစွာ သုတ်ပေးပါ။' },
  { maxW: 26, title: 'အသက် ၄–၆ လသား ပြုစုမှု', play: 'မှန်ထဲတွင် ကိုယ့်ပုံရိပ်ကိုယ် ပြန်ကြည့်စေခြင်း၊ ပက်လက်မှ မှောက်လျက်သို့ လှိမ့်နိုင်အောင် အားပေးခြင်း လုပ်ဆောင်ပါ။', health: '၆ လပြည့်လျှင် ဖြည့်စွက်စာ စတင်ကျွေးရန် အာဟာရပြင်ဆင်ပါ။' },
  { maxW: 40, title: 'အသက် ၆–၉ လသား ပြုစုမှု', play: 'မျက်နှာဖုံးကွယ်တမ်း (Peek-a-boo) ကစားခြင်းနှင့် အတုံးလေးများ တစ်ခုနှင့်တစ်ခု တီးခေါက်ကစားခြင်း ပြုလုပ်ပေးပါ။', health: 'ကလေး လေးဖက်ထောက်သွားနိုင်ပြီဖြစ်၍ အိမ်တွင်းရှိ ချွန်ထက်သော အရာများနှင့် ပလပ်ပေါက်များကို လုံခြုံအောင် ဖုံးအုပ်ထားပါ။' },
  { maxW: 60, title: 'အသက် ၉–၁၄ လသား ပြုစုမှု', play: 'ပုံပြင်စာအုပ် အထူလေးများ အတူတူဖတ်ပြခြင်း၊ ဘောလုံးအပျော့လေး လှိမ့်ပေးပြီး ပြန်ယူခိုင်းခြင်း ကစားပေးပါ။', health: 'သွားစပေါက်လာပြီဖြစ်၍ နူးညံ့သော ကလေးသွားပွတ်တံဖြင့် သွားသန့်ရှင်းရေး စတင်ပေးပါ။' },
  { maxW: 999, title: 'အသက် ၁ နှစ်ခွဲနှင့် အထက် ပြုစုမှု', play: 'အရောင်နှင့် ပုံသဏ္ဌာန် ခွဲခြားသည့် ဘလောက်တုံးလေးများ ဆက်ကစားခြင်း၊ သီချင်းဆိုပြခြင်း ပြုလုပ်ပါ။', health: 'နေ့စဉ် အာဟာရမျှတသော ထမင်းဟင်းနှင့် အသီးအနှံများ ကျွေးမွေးပါ။' }
];

// Wonder Weeks (Developmental Leap Weeks)
const WONDER_WEEKS = [
  { week: 5, title: 'အာရုံခံစားမှုများ ပြောင်းလဲချိန် (Leap 1)', desc: 'ပတ်ဝန်းကျင် အလင်း/အသံများကို ပိုသိလာ၍ ဂျီကျတတ်ပါသည်။ ပွေ့ဖက်နှစ်သိမ့်ပေးပါ။' },
  { week: 8, title: 'ပုံစံများကို မှတ်မိစပြုချိန် (Leap 2)', desc: 'လက်ချောင်းလေးများကို စူးစမ်းလာပြီး မိခင်အနား ပိုကပ်တတ်ပါသည်။' },
  { week: 12, title: 'ချောမွေ့သော လှုပ်ရှားမှုများ (Leap 3)', desc: 'ခေါင်းနှင့် ခြေလက် လှုပ်ရှားမှု ပိုသွက်လာပြီး အိပ်ချိန် အနည်းငယ် ပြောင်းလဲနိုင်ပါသည်။' },
  { week: 19, title: 'အဖြစ်အပျက်များကို ဆက်စပ်သိမြင်ချိန် (Leap 4)', desc: 'အရုပ်လှမ်းယူခြင်း၊ အသံတုပြုခြင်းများ စတင်လာပြီး ညဘက် နိုးတတ်ပါသည်။' },
  { week: 26, title: 'အကွာအဝေးနှင့် ဆက်နွှယ်မှု သိမြင်ချိန် (Leap 5)', desc: 'မေမေ/ဖေဖေ ခွဲခွာသွားမည်ကို စိုးရိမ်စိတ် (Separation Anxiety) စတင်တတ်ပါသည်။' },
  { week: 37, title: 'အမျိုးအစားခွဲခြား သိမြင်ချိန် (Leap 6)', desc: 'အစားအစာနှင့် အရုပ်များကို ခွဲခြားစူးစမ်းလာပြီး စိတ်ဆတ်တတ်ပါသည်။' },
  { week: 46, title: 'အစီအစဉ်တကျ လုပ်ဆောင်တတ်ချိန် (Leap 7)', desc: 'အရာဝတ္ထုများကို နေရာချခြင်း၊ စကားလုံးများ နားလည်စပြုခြင်း ဖြစ်ပေါ်ပါသည်။' }
];

// Age-Based Care Guide
const AGE_CARE_GUIDES = [
  { minM: 0, maxM: 3, title: 'မွေးကင်းစ – ၃ လအထိ', sleep: 'တစ်နေ့ ၁၄–၁၇ နာရီ (၂–၃ နာရီခြား တစ်ကြိမ် နိုးတတ်သည်)', feed: 'မိခင်နို့ တစ်မျိုးတည်းသာ (Exclusive Breastfeeding) တိုက်ကျွေးပါ။ ရေတိုက်ရန် မလိုပါ။', tip: 'ပက်လက်အနေအထားဖြင့်သာ သိပ်ပါ။ မနက်ခင်း နေရောင်ခြည် နွေးနွေးလေး ၁၀–၁၅ မိနစ် ပြပေးပါ။' },
  { minM: 3, maxM: 6, title: 'အသက် ၃ လ – ၆ လ', sleep: 'တစ်နေ့ ၁၂–၁၅ နာရီ (နေ့ခင်း ၃–၄ ကြိမ် တစ်ရေးအိပ်)', feed: 'မိခင်နို့ သို့မဟုတ် ဖော်မြူလာနို့ ဆက်လက်တိုက်ကျွေးပါ။', tip: 'Tummy Time မှောက်လျက်လေ့ကျင့်ခန်းကို တစ်နေ့ စုစုပေါင်း မိနစ် ၂၀–၃၀ ခန့် ပြုလုပ်ပေးပါ။' },
  { minM: 6, maxM: 9, title: 'အသက် ၆ လ – ၉ လ', sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ (နေ့ခင်း ၂ ကြိမ် တစ်ရေးအိပ်)', feed: 'မိခင်နို့အပြင် ဖြည့်စွက်စာ (ဆန်ပြုတ်ပျော့ပျော့၊ ကြက်ဥအနှစ်၊ အသီးအရွက်ကြိတ်) စတင်ကျွေးပါ။', tip: 'အစားအစာအသစ် တစ်မျိုးကျွေးတိုင်း ၃ ရက်စောင့်ကြည့်ပြီး ဓာတ်မတည့်မှု စစ်ဆေးပါ။ ပျားရည်နှင့် ဆား/သကြား ရှောင်ပါ။' },
  { minM: 9, maxM: 12, title: 'အသက် ၉ လ – ၁၂ လ', sleep: 'တစ်နေ့ ၁၂–၁၄ နာရီ', feed: 'တစ်နေ့ ထမင်းပျော့/ဖြည့်စွက်စာ ၃ ကြိမ် + သရေစာ ၁–၂ ကြိမ် ကျွေးနိုင်ပါပြီ။', tip: 'လက်ချောင်းလေးများဖြင့် ကိုင်စားနိုင်သော (Finger Foods) အသီးအနှံပျော့ပျော့လေးများ ကျွေးပေးပါ။' },
  { minM: 12, maxM: 36, title: 'အသက် ၁ နှစ် နှင့် အထက်', sleep: 'တစ်နေ့ ၁၁–၁၄ နာရီ (နေ့ခင်း ၁ ကြိမ် တစ်ရေးအိပ်)', feed: 'မိသားစု ထမင်းဟင်း (အစပ်အရသာ လျှော့၍) စားသုံးနိုင်ပါပြီ။ နွားနို့ စတင်တိုက်နိုင်ပါသည်။', tip: 'သွားစတင်တိုက်ပေးပါ။ စကားများများ ပြောပေးပြီး ပုံပြင်ဖတ်ပြပါ။' }
];

// Primary Baby Teeth (20 deciduous teeth)
const UPPER_TEETH = [
  { id: 'ut_r5', label: 'အံ၂' }, { id: 'ut_r4', label: 'အံ၁' }, { id: 'ut_r3', label: 'စွယ်' }, { id: 'ut_r2', label: 'ဘေး' }, { id: 'ut_r1', label: 'ရှေ့' },
  { id: 'ut_l1', label: 'ရှေ့' }, { id: 'ut_l2', label: 'ဘေး' }, { id: 'ut_l3', label: 'စွယ်' }, { id: 'ut_l4', label: 'အံ၁' }, { id: 'ut_l5', label: 'အံ၂' }
];
const LOWER_TEETH = [
  { id: 'lt_r5', label: 'အံ၂' }, { id: 'lt_r4', label: 'အံ၁' }, { id: 'lt_r3', label: 'စွယ်' }, { id: 'lt_r2', label: 'ဘေး' }, { id: 'lt_r1', label: 'ရှေ့' },
  { id: 'lt_l1', label: 'ရှေ့' }, { id: 'lt_l2', label: 'ဘေး' }, { id: 'lt_l3', label: 'စွယ်' }, { id: 'lt_l4', label: 'အံ၁' }, { id: 'lt_l5', label: 'အံ၂' }
];

// WHO 2006 Child Growth Standards (median)
const WHO_WEIGHT_BOY = { 0:3.3,1:4.5,2:5.6,3:6.4,4:7.0,5:7.5,6:7.9,7:8.3,8:8.6,9:8.9,10:9.2,11:9.4,12:9.6,15:10.3,18:10.9,21:11.5,24:12.2 };
const WHO_WEIGHT_GIRL = { 0:3.2,1:4.2,2:5.1,3:5.8,4:6.4,5:6.9,6:7.3,7:7.6,8:7.9,9:8.2,10:8.5,11:8.7,12:8.9,15:9.6,18:10.2,21:10.9,24:11.5 };
const WHO_LENGTH_BOY = { 0:49.9,2:58.4,4:63.9,6:67.6,9:72.0,12:75.7,18:82.3,24:87.8 };
const WHO_LENGTH_GIRL = { 0:49.1,2:57.1,4:62.1,6:65.7,9:70.1,12:74.0,18:80.7,24:86.4 };
const WHO_HEAD_BOY = { 0:34.5,2:39.1,4:41.6,6:43.3,9:45.0,12:46.1,18:47.4,24:48.3 };
const WHO_HEAD_GIRL = { 0:33.9,2:38.3,4:40.7,6:42.2,9:43.8,12:44.9,18:46.2,24:47.2 };

// ===== Permanent Store & Settings =====
let store = JSON.parse(localStorage.getItem('babycare_mm_store')) || {
  activeChildId: null,
  children: [],
  emergencyContacts: [],
  momCareLogs: [],
  momWaterByDate: {},
  lastBackupAt: null,
  settings: { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null }
};
if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
if (!store.emergencyContacts) store.emergencyContacts = [];
if (!store.momCareLogs) store.momCareLogs = [];
if (!store.momWaterByDate) store.momWaterByDate = {};

let tempPhotoBase64 = null;
let milestoneCardImg = null;
let activeGrowthMetric = 'weight';
let activeDailyChartMetric = 'sleep';
let toastTimeoutId = null;

// PIN Lock State
let pinEntryBuffer = '';
let pinSetupMode = false;

// Timers
let nursingTimer = { leftSec: 0, rightSec: 0, activeSide: null, intervalId: null };
let sleepTimer = { startTime: null, elapsedSec: 0, intervalId: null };
let tummyTimer = { startTime: null, elapsedSec: 0, intervalId: null };

// Offline Web Audio White Noise Engine + Auto-Off Timer
let audioCtx = null;
let activeNoiseNode = null;
let activeGainNode = null;
let activeNoiseType = null;
let noiseAutoOffEnd = null;
let noiseAutoOffInterval = null;

function showToast(msg) {
  if (navigator.vibrate) {
    try { navigator.vibrate(35); } catch (e) {}
  }
  const el = document.getElementById('toastBanner');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimeoutId);
  toastTimeoutId = setTimeout(() => {
    el.classList.remove('show');
  }, 2400);
}

function saveStore() {
  try {
    localStorage.setItem('babycare_mm_store', JSON.stringify(store));
  } catch (e) {
    alert('ဖုန်း Storage ပြည့်နေပါသည်။ Backup ထုတ်ပြီး ပုံအရွယ်အစား လျှော့ပါ။');
  }
}

function getLocalDateStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().split('T')[0];
}

function getLocalDateTimeStr(dateObj = new Date()) {
  const offset = dateObj.getTimezoneOffset() * 60000;
  return new Date(dateObj.getTime() - offset).toISOString().slice(0, 16);
}

// ===== 4-Digit PIN Lock Logic =====
function checkPinOnStartup() {
  if (store.settings.pinCode && store.settings.pinCode.length === 4) {
    pinSetupMode = false;
    pinEntryBuffer = '';
    document.getElementById('pinPromptText').textContent = 'ဂဏန်း ၄ လုံး PIN နံပါတ် ရိုက်ထည့်ပါ';
    document.getElementById('pinErrorMsg').textContent = '';
    updatePinDotsUI();
    document.getElementById('pinLockOverlay').style.display = 'flex';
  }
}

function configurePinLock() {
  closeSettings();
  if (store.settings.pinCode) {
    if (confirm('PIN Lock ကို ပိတ်ရန် သေချာပါသလား?')) {
      store.settings.pinCode = null;
      saveStore();
      applySettingsUI();
      showToast('🔓 PIN Lock ပိတ်လိုက်ပါပြီ');
    }
    return;
  }
  pinSetupMode = true;
  pinEntryBuffer = '';
  document.getElementById('pinPromptText').textContent = 'PIN Lock အသစ် (ဂဏန်း ၄ လုံး) သတ်မှတ်ပါ';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
  document.getElementById('pinLockOverlay').style.display = 'flex';
}

function pressPinKey(digit) {
  if (pinEntryBuffer.length >= 4) return;
  pinEntryBuffer += digit;
  updatePinDotsUI();

  if (pinEntryBuffer.length === 4) {
    setTimeout(() => {
      if (pinSetupMode) {
        store.settings.pinCode = pinEntryBuffer;
        saveStore();
        applySettingsUI();
        document.getElementById('pinLockOverlay').style.display = 'none';
        showToast('🔒 ဂဏန်း ၄ လုံး PIN Lock ဖွင့်ပြီးပါပြီ');
      } else {
        if (pinEntryBuffer === store.settings.pinCode) {
          document.getElementById('pinLockOverlay').style.display = 'none';
        } else {
          document.getElementById('pinErrorMsg').textContent = '❌ PIN နံပါတ် မှားယွင်းနေပါသည်';
          pinEntryBuffer = '';
          updatePinDotsUI();
        }
      }
    }, 120);
  }
}

function clearPinInput() {
  pinEntryBuffer = '';
  document.getElementById('pinErrorMsg').textContent = '';
  updatePinDotsUI();
}

function backspacePinInput() {
  pinEntryBuffer = pinEntryBuffer.slice(0, -1);
  updatePinDotsUI();
}

function updatePinDotsUI() {
  const spans = document.querySelectorAll('#pinDotsDisplay span');
  spans.forEach((sp, idx) => {
    sp.classList.toggle('filled', idx < pinEntryBuffer.length);
  });
}

function applySettingsUI() {
  const s = store.settings;
  document.body.classList.toggle('dark', !!s.dark);
  const darkToggle = document.getElementById('darkToggle');
  if (darkToggle) darkToggle.checked = !!s.dark;

  const pinBtn = document.getElementById('pinSettingBtn');
  if (pinBtn) {
    pinBtn.textContent = s.pinCode ? 'ဖွင့်ထားသည် (ပိတ်ရန်)' : 'ဖွင့်မည်';
    pinBtn.style.background = s.pinCode ? 'var(--success)' : 'var(--primary)';
  }

  document.getElementById('unitKg')?.classList.toggle('active', s.weightUnit === 'kg');
  document.getElementById('unitLb')?.classList.toggle('active', s.weightUnit === 'lb');
  document.getElementById('unitCm')?.classList.toggle('active', s.lengthUnit === 'cm');
  document.getElementById('unitIn')?.classList.toggle('active', s.lengthUnit === 'in');

  const elW = document.getElementById('lblWeight');
  const elH = document.getElementById('lblHeight');
  const elHd = document.getElementById('lblHead');
  if (elW) elW.textContent = s.weightUnit === 'lb' ? 'ကိုယ်အလေးချိန် (lb)' : 'ကိုယ်အလေးချိန် (kg)';
  if (elH) elH.textContent = s.lengthUnit === 'in' ? 'အရပ်အမြင့် (in)' : 'အရပ်အမြင့် (cm)';
  if (elHd) elHd.textContent = s.lengthUnit === 'in' ? 'ဦးခေါင်းလုံးပတ် (in)' : 'ဦးခေါင်းလုံးပတ် (cm)';

  const backupTxt = document.getElementById('lastBackupStatusText');
  if (backupTxt) {
    backupTxt.textContent = store.lastBackupAt
      ? `နောက်ဆုံး Backup သိမ်းခဲ့သည့်ရက်: ${store.lastBackupAt}`
      : 'Backup မသိမ်းရသေးပါ (မှတ်တမ်းများ အမြဲတမ်း သိမ်းဆည်းထားပါသည်)';
  }
}

function toDisplayWeight(kg) {
  if (kg == null) return '';
  return store.settings.weightUnit === 'lb' ? +(kg * 2.20462).toFixed(2) : +kg.toFixed(2);
}
function fromInputWeight(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.weightUnit === 'lb' ? +(n / 2.20462).toFixed(3) : n;
}
function toDisplayLength(cm) {
  if (cm == null) return '';
  return store.settings.lengthUnit === 'in' ? +(cm / 2.54).toFixed(1) : +cm.toFixed(1);
}
function fromInputLength(val) {
  if (!val && val !== 0) return null;
  const n = parseFloat(val);
  if (isNaN(n)) return null;
  return store.settings.lengthUnit === 'in' ? +(n * 2.54).toFixed(2) : n;
}
function formatWeight(kg) {
  if (kg == null) return '-';
  return store.settings.weightUnit === 'lb' ? `${toDisplayWeight(kg)} lb` : `${(+kg).toFixed(2)} kg`;
}
function formatLength(cm) {
  if (cm == null) return '-';
  return store.settings.lengthUnit === 'in' ? `${toDisplayLength(cm)} in` : `${(+cm).toFixed(1)} cm`;
}


// ===== Native Android Capacitor Bridge (Notifications, Back Button, StatusBar) =====
function initCapacitorNative() {
  const Cap = window.Capacitor;
  if (!Cap || !Cap.Plugins) return;

  // 1. Android Hardware Back Button Handler
  if (Cap.Plugins.App) {
    Cap.Plugins.App.addListener('backButton', () => {
      const openModal = document.querySelector('.modal.open');
      if (openModal) {
        openModal.classList.remove('open');
      } else {
        Cap.Plugins.App.exitApp();
      }
    });
  }

  // 2. Status Bar Color Sync
  if (Cap.Plugins.StatusBar) {
    try {
      Cap.Plugins.StatusBar.setBackgroundColor({ color: '#0284c7' });
    } catch (e) {}
  }
}

async function requestNativeNotificationPerm() {
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      const res = await Cap.Plugins.LocalNotifications.requestPermissions();
      if (res.display === 'granted') {
        await Cap.Plugins.LocalNotifications.schedule({
          notifications: [{
            id: 1001,
            title: '👶 ရင်သွေးမှတ်တမ်း သတိပေးချက်',
            body: 'Android Notification စနစ် အောင်မြင်စွာ ဖွင့်ပြီးပါပြီ!',
            schedule: { at: new Date(Date.now() + 2000) }
          }]
        });
        showToast('🔔 Android အသံမြည် သတိပေးချက် ဖွင့်ပြီးပါပြီ');
        return;
      }
    } catch (e) {}
  }
  if ('Notification' in window) {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') {
      new Notification('👶 ရင်သွေးမှတ်တမ်း', { body: 'Browser သတိပေးချက် စနစ် အလုပ်လုပ်နေပါပြီ!' });
      showToast('🔔 သတိပေးချက် စနစ် ဖွင့်ပြီးပါပြီ');
    } else {
      alert('ဖုန်း Settings ထဲတွင် Notification ခွင့်ပြုချက် ဖွင့်ပေးပါ။');
    }
  }
}

async function scheduleNativeReminder(idNum, title, body, triggerDate) {
  if (!triggerDate || triggerDate <= new Date()) return;
  const Cap = window.Capacitor;
  if (Cap && Cap.Plugins && Cap.Plugins.LocalNotifications) {
    try {
      await Cap.Plugins.LocalNotifications.schedule({
        notifications: [{
          id: idNum,
          title,
          body,
          schedule: { at: triggerDate }
        }]
      });
    } catch (e) {}
  }
}

// ===== Init =====
function init() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => {});
  }
  initCapacitorNative();
  checkPinOnStartup();
  applySettingsUI();

  const today = getLocalDateStr();
  const nowLocal = getLocalDateTimeStr();
  ['gDate', 'mDate', 'fDate', 'jDate', 'docDate', 'expDate'].forEach(id => {
    if (document.getElementById(id)) document.getElementById(id).value = today;
  });
  if (document.getElementById('dTime')) document.getElementById('dTime').value = nowLocal;
  if (document.getElementById('hTime')) document.getElementById('hTime').value = nowLocal;
  if (document.getElementById('todayDateBadge')) document.getElementById('todayDateBadge').textContent = today;

  const savedSleepStart = localStorage.getItem('babycare_active_sleep_start');
  if (savedSleepStart) {
    sleepTimer.startTime = parseInt(savedSleepStart, 10);
    startSleepIntervalUI();
  }

  setInterval(() => {
    renderPredictors();
    renderMedCooldown();
  }, 60000);

  if (store.children.length === 0) {
    openChildModal(true);
  } else {
    if (!store.activeChildId) store.activeChildId = store.children[0].id;
    renderAll();
    checkVaccineReminders();
    checkBackupReminder();
  }
  onDailyTypeChange();
  drawMilestoneCardCanvas();
}

function getActiveChild() {
  return store.children.find(c => c.id === store.activeChildId);
}

function calculateAgeText(dobStr) {
  const dob = new Date(dobStr);
  const now = new Date();
  let months = (now.getFullYear() - dob.getFullYear()) * 12 + (now.getMonth() - dob.getMonth());
  let days = now.getDate() - dob.getDate();
  if (days < 0) { months--; days += 30; }
  if (months < 0) return 'မမွေးဖွားသေးပါ';
  const years = Math.floor(months / 12);
  const remMonths = months % 12;
  if (years > 0) return `${years} နှစ် ${remMonths} လ (${days} ရက်)`;
  if (remMonths === 0) return `မွေးကင်းစ (${days} ရက်သား)`;
  return `${remMonths} လ နှင့် ${days} ရက်`;
}

function getAgeInMonths(dobStr, targetDateStr = null) {
  const dob = new Date(dobStr);
  const target = targetDateStr ? new Date(targetDateStr) : new Date();
  const diffDays = (target - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, +(diffDays / 30.4375).toFixed(1));
}

function getAgeInWeeks(dobStr) {
  const dob = new Date(dobStr);
  const diffDays = (new Date() - dob) / (1000 * 60 * 60 * 24);
  return Math.max(0, Math.floor(diffDays / 7));
}

function addMonthsToDate(dobStr, months) {
  const d = new Date(dobStr);
  d.setMonth(d.getMonth() + months);
  return d.toISOString().split('T')[0];
}

// ===== Child Photo Upload =====
function handleChildPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const size = 200;
      canvas.width = size;
      canvas.height = size;
      const ctx = canvas.getContext('2d');
      const minSide = Math.min(img.width, img.height);
      const sx = (img.width - minSide) / 2;
      const sy = (img.height - minSide) / 2;
      ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
      tempPhotoBase64 = canvas.toDataURL('image/jpeg', 0.8);
      updatePhotoPreviewUI(tempPhotoBase64);
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function updatePhotoPreviewUI(photoData) {
  const preview = document.getElementById('cPhotoPreview');
  const placeholder = document.getElementById('cPhotoPlaceholder');
  const removeBtn = document.getElementById('btnRemovePhoto');
  if (photoData) {
    preview.src = photoData;
    preview.style.display = 'block';
    placeholder.style.display = 'none';
    removeBtn.style.display = 'inline-block';
  } else {
    preview.src = '';
    preview.style.display = 'none';
    placeholder.style.display = 'flex';
    removeBtn.style.display = 'none';
  }
}

function removeChildPhoto() {
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
}

// ===== Child Management =====
function openChildModal(isFirst = false) {
  document.getElementById('editChildId').value = '';
  document.getElementById('modalTitle').innerText = isFirst ? '👶 ပထမဆုံး ကလေးအချက်အလက် ထည့်သွင်းပါ' : '👶 ကလေးအသစ် ထည့်သွင်းရန်';
  document.getElementById('cName').value = '';
  document.getElementById('cDob').value = getLocalDateStr();
  document.getElementById('cGender').value = 'boy';
  document.getElementById('cBlood').value = 'မသိရသေး';
  document.getElementById('cBirthWeight').value = '';
  document.getElementById('cAllergy').value = '';
  document.getElementById('deleteChildBtn').style.display = 'none';
  tempPhotoBase64 = null;
  updatePhotoPreviewUI(null);
  document.getElementById('childModal').classList.add('open');
}

function editCurrentChild() {
  const child = getActiveChild();
  if (!child) return;
  document.getElementById('editChildId').value = child.id;
  document.getElementById('modalTitle').innerText = '✏️ ကလေးအချက်အလက် ပြင်ဆင်ရန်';
  document.getElementById('cName').value = child.name;
  document.getElementById('cDob').value = child.dob;
  document.getElementById('cGender').value = child.gender;
  document.getElementById('cBlood').value = child.blood;
  document.getElementById('cBirthWeight').value = child.birthWeight || '';
  document.getElementById('cAllergy').value = child.allergy || '';
  document.getElementById('deleteChildBtn').style.display = store.children.length > 1 ? 'block' : 'none';
  tempPhotoBase64 = child.photo || null;
  updatePhotoPreviewUI(tempPhotoBase64);
  document.getElementById('childModal').classList.add('open');
}

function closeChildModal() {
  if (store.children.length === 0) {
    alert('ကျေးဇူးပြု၍ ကလေးအမည်နှင့် မွေးသက္ကရာဇ်ကို ဦးစွာထည့်သွင်းပါ။');
    return;
  }
  document.getElementById('childModal').classList.remove('open');
}

function saveChild() {
  const name = document.getElementById('cName').value.trim();
  const dob = document.getElementById('cDob').value;
  if (!name || !dob) {
    alert('ကလေးအမည်နှင့် မွေးသက္ကရာဇ် မဖြစ်မနေ ဖြည့်စွက်ပါ။');
    return;
  }
  if (new Date(dob) > new Date()) {
    alert('မွေးသက္ကရာဇ်သည် အနာဂတ်ရက် မဖြစ်ရပါ။');
    return;
  }
  const editId = document.getElementById('editChildId').value;
  const gender = document.getElementById('cGender').value;
  const blood = document.getElementById('cBlood').value;
  const birthWeight = parseFloat(document.getElementById('cBirthWeight').value) || null;
  const allergy = document.getElementById('cAllergy').value.trim() || 'မရှိပါ';

  if (editId) {
    const child = store.children.find(c => c.id === editId);
    Object.assign(child, { name, dob, gender, blood, birthWeight, allergy, photo: tempPhotoBase64 });
  } else {
    const newChild = {
      id: 'c_' + Date.now(),
      name, dob, gender, blood, birthWeight, allergy,
      photo: tempPhotoBase64,
      milkStashMl: 0,
      stockItems: [],
      vaccinesDone: {},
      growthLogs: birthWeight ? [{ id: 'g_birth', date: dob, weight: birthWeight, height: null, head: null }] : [],
      dailyLogs: [],
      milestonesDone: {},
      teethErupted: {},
      foodTrials: [],
      doctorVisits: [],
      jaundiceLogs: [],
      memoryNotes: [],
      healthLogs: []
    };
    store.children.push(newChild);
    store.activeChildId = newChild.id;
  }
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  renderAll();
  checkVaccineReminders();
  showToast('✅ ကလေးအချက်အလက် သိမ်းဆည်းပြီးပါပြီ');
}

function deleteCurrentChild() {
  if (!confirm('ဤကလေး၏ မှတ်တမ်းအားလုံးကို ဖျက်ပစ်ရန် သေချာပါသလား?')) return;
  store.children = store.children.filter(c => c.id !== store.activeChildId);
  store.activeChildId = store.children[0]?.id || null;
  saveStore();
  document.getElementById('childModal').classList.remove('open');
  if (store.children.length === 0) openChildModal(true);
  else renderAll();
}

function switchChild() {
  store.activeChildId = document.getElementById('childSelect').value;
  saveStore();
  renderAll();
  checkVaccineReminders();
}

function switchTab(tabName, btn) {
  document.querySelectorAll('.tab-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + tabName).classList.add('active');
  btn.classList.add('active');
  if (tabName === 'growth') renderGrowth();
  if (tabName === 'daily') renderDaily();
  if (tabName === 'milestones') { renderMilestones(); drawMilestoneCardCanvas(); }
  if (tabName === 'health') { renderHealth(); updateDoseHint(); }
}

// ===== Supply & Stock Tracker (Diaper, Formula, Medicine) =====
function addStockItem() {
  const child = getActiveChild();
  const name = document.getElementById('stkName').value.trim();
  const qty = parseInt(document.getElementById('stkQty').value, 10);
  const unit = document.getElementById('stkUnit').value.trim() || 'ခု';
  const minQty = parseInt(document.getElementById('stkMin').value, 10) || 5;
  if (!name || isNaN(qty)) {
    alert('ပစ္စည်းအမည်နှင့် လက်ကျန်အရေအတွက် ဖြည့်ပါ။');
    return;
  }
  child.stockItems = child.stockItems || [];
  child.stockItems.unshift({ id: 'stk_' + Date.now(), name, qty, unit, minQty });
  saveStore();
  document.getElementById('stkName').value = '';
  document.getElementById('stkQty').value = '';
  renderStockItems();
  renderExpenses();
  showToast(`📦 ${name} လက်ကျန်စာရင်း ထည့်ပြီးပါပြီ`);
}

function adjustStockQty(id, delta) {
  const child = getActiveChild();
  const item = (child.stockItems || []).find(s => s.id === id);
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  saveStore();
  renderStockItems();
  renderExpenses();
}

function deleteStockItem(id) {
  if (!confirm('ဤပစ္စည်းစာရင်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.stockItems = (child.stockItems || []).filter(s => s.id !== id);
  saveStore();
  renderStockItems();
  renderExpenses();
}

function renderStockItems() {
  const child = getActiveChild();
  if (!child) return;
  const items = child.stockItems || [];
  const lowItems = items.filter(i => i.qty <= i.minQty);

  const alertBanner = document.getElementById('stockAlertBanner');
  if (alertBanner) {
    alertBanner.innerHTML = lowItems.length === 0 ? '' : `
      <div class="reminder-banner" style="background:#fee2e2; border-color:#f87171; color:#991b1b;">
        <strong>📦 လက်ကျန်နည်းနေပြီ (ကြိုဝယ်ရန်):</strong> ${lowItems.map(i => `${i.name} (${i.qty} ${i.unit} သာကျန်)`).join(' · ')}
      </div>`;
  }

  const listEl = document.getElementById('stockItemList');
  if (!listEl) return;
  listEl.innerHTML = items.length === 0 ? '' : items.map(s => {
    const isLow = s.qty <= s.minQty;
    return `
      <div class="list-item" style="align-items:center;">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">${s.name} ${isLow ? '<span class="badge badge-danger">နည်းနေပြီ</span>' : ''}</div>
          <div style="font-size:0.82rem; color:var(--muted);">လက်ကျန်: <strong>${s.qty} ${s.unit}</strong></div>
        </div>
        <div style="display:flex; gap:5px; align-items:center;">
          <button class="btn-sm" style="background:var(--warning);" onclick="adjustStockQty('${s.id}', -1)">-1</button>
          <button class="btn-sm" style="background:var(--success);" onclick="adjustStockQty('${s.id}', 1)">+1</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteStockItem('${s.id}')">✕</button>
        </div>
      </div>`;
  }).join('');
}

// ===== Monthly Photo Milestone Card Generator =====
function handleMilestoneCardPhoto(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      milestoneCardImg = img;
      drawMilestoneCardCanvas();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
  event.target.value = '';
}

function drawMilestoneCardCanvas() {
  const canvas = document.getElementById('milestoneCardCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  const child = getActiveChild();

  // Gradient Frame Background
  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, '#e0f2fe');
  grad.addColorStop(0.5, '#fdf2f8');
  grad.addColorStop(1, '#fef3c7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Decorative Border
  ctx.strokeStyle = '#0284c7';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, W - 28, H - 28);

  // Photo Box on Left
  const px = 38, py = 45, pSize = 230;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(px - 6, py - 6, pSize + 12, pSize + 12);

  if (milestoneCardImg) {
    const minSide = Math.min(milestoneCardImg.width, milestoneCardImg.height);
    const sx = (milestoneCardImg.width - minSide) / 2;
    const sy = (milestoneCardImg.height - minSide) / 2;
    ctx.drawImage(milestoneCardImg, sx, sy, minSide, minSide, px, py, pSize, pSize);
  } else {
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(px, py, pSize, pSize);
    ctx.fillStyle = '#0369a1';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('👶 ဓာတ်ပုံရွေးပါ', px + pSize / 2, py + pSize / 2);
  }

  // Right Side Text Details
  ctx.textAlign = 'left';
  const tx = 295;
  const titleTxt = document.getElementById('mcTitle')?.value.trim() || 'လပြည့် အမှတ်တရ';
  const noteTxt = document.getElementById('mcNote')?.value.trim() || 'ကျန်းမာပျော်ရွှင်စွာ ကြီးပြင်းလာပါပြီ';
  const cName = child ? child.name : 'ရင်သွေးလေး';
  const latestW = (child?.growthLogs || []).filter(g => g.weight != null).slice(-1)[0];
  const latestH = (child?.growthLogs || []).filter(g => g.height != null).slice(-1)[0];

  ctx.fillStyle = '#be185d';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(titleTxt, tx, 80);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(`👶 ${cName}`, tx, 120);

  ctx.fillStyle = '#334155';
  ctx.font = '16px sans-serif';
  if (child) ctx.fillText(`🎂 မွေးနေ့: ${child.dob}`, tx, 155);
  if (latestW) ctx.fillText(`⚖️ ကိုယ်အလေးချိန်: ${latestW.weight} kg`, tx, 185);
  if (latestH) ctx.fillText(`📏 အရပ်အမြင့်: ${latestH.height} cm`, tx, 215);

  // Bottom Note Box
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(38, 305, W - 76, 75);
  ctx.fillStyle = '#0369a1';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText(`✨ ${noteTxt}`, 54, 348);
}

function downloadMilestoneCard() {
  drawMilestoneCardCanvas();
  const canvas = document.getElementById('milestoneCardCanvas');
  const dataUrl = canvas.toDataURL('image/png');
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = `milestone-card-${getLocalDateStr()}.png`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  showToast('📸 Milestone Card ပုံ သိမ်းဆည်းပြီးပါပြီ');
}

// ===== Mom Care & Postpartum Check-in =====
function addMomWaterGlass() {
  const today = getLocalDateStr();
  store.momWaterByDate[today] = (store.momWaterByDate[today] || 0) + 1;
  saveStore();
  renderMomCare();
  showToast(`💧 မေမေ ရေ ${store.momWaterByDate[today]} ခွက်မြောက် သောက်ပြီးပါပြီ`);
}

function saveMomCheckin() {
  const mood = document.getElementById('momMood').value;
  const note = document.getElementById('momNote').value.trim();
  store.momCareLogs.unshift({
    id: 'mom_' + Date.now(),
    time: getLocalDateTimeStr().replace('T', ' '),
    mood,
    note
  });
  saveStore();
  document.getElementById('momNote').value = '';
  renderMomCare();
  showToast('🌸 မိခင်ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteMomCheckin(id) {
  store.momCareLogs = (store.momCareLogs || []).filter(m => m.id !== id);
  saveStore();
  renderMomCare();
}

function renderMomCare() {
  const today = getLocalDateStr();
  const count = store.momWaterByDate[today] || 0;
  const waterEl = document.getElementById('momWaterCountDisplay');
  if (waterEl) waterEl.textContent = `${count} / 8 ခွက်`;

  const listEl = document.getElementById('momCheckinList');
  if (!listEl) return;
  const logs = store.momCareLogs || [];
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 10).map(m => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${m.mood} · <span style="color:var(--muted); font-size:0.78rem;">${m.time}</span></div>
        ${m.note ? `<div style="font-size:0.82rem; color:var(--muted);">${m.note}</div>` : ''}
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMomCheckin('${m.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== Emergency Hospital & Doctor Directory =====
function addEmergencyContact() {
  const name = document.getElementById('emgName').value.trim();
  const phone = document.getElementById('emgPhone').value.trim();
  if (!name || !phone) {
    alert('ဆရာဝန်/ဆေးရုံအမည်နှင့် ဖုန်းနံပါတ် ဖြည့်ပါ။');
    return;
  }
  store.emergencyContacts.unshift({ id: 'emg_' + Date.now(), name, phone, isDefault: false });
  saveStore();
  document.getElementById('emgName').value = '';
  document.getElementById('emgPhone').value = '';
  renderEmergencyContacts();
  showToast('🚑 အရေးပေါ် ဖုန်းနံပါတ် ထည့်ပြီးပါပြီ');
}

function deleteEmergencyContact(id) {
  store.emergencyContacts = (store.emergencyContacts || []).filter(c => c.id !== id);
  saveStore();
  renderEmergencyContacts();
}

function renderEmergencyContacts() {
  const listEl = document.getElementById('emergencyContactList');
  if (!listEl) return;
  const allContacts = [...(store.emergencyContacts || []), ...DEFAULT_EMERGENCY_HOSPITALS];
  listEl.innerHTML = allContacts.map(c => `
    <div class="list-item" style="align-items:center;">
      <div>
        <div style="font-weight:700; font-size:0.88rem;">${c.name}</div>
        <div style="font-size:0.82rem; color:var(--muted);">📞 ${c.phone}</div>
      </div>
      <div style="display:flex; gap:6px; align-items:center;">
        <a href="tel:${c.phone}" class="call-btn">📞 ဖုန်းခေါ်ရန်</a>
        ${!c.isDefault ? `<button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteEmergencyContact('${c.id}')">ဖျက်</button>` : ''}
      </div>
    </div>`).join('');
}

// ===== Global Search & Age-Based Care Guide Modals =====
function openSearchModal() {
  document.getElementById('globalSearchInput').value = '';
  document.getElementById('globalSearchResults').innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
  document.getElementById('searchModal').classList.add('open');
  setTimeout(() => document.getElementById('globalSearchInput').focus(), 100);
}
function closeSearchModal() {
  document.getElementById('searchModal').classList.remove('open');
}

function runGlobalSearch() {
  const q = document.getElementById('globalSearchInput').value.trim().toLowerCase();
  const resEl = document.getElementById('globalSearchResults');
  if (!q) {
    resEl.innerHTML = `<div class="empty-state"><p>ရှာဖွေလိုသော စကားလုံး ရိုက်ထည့်ပါ</p></div>`;
    return;
  }
  const child = getActiveChild();
  if (!child) return;

  let results = [];
  (child.dailyLogs || []).forEach(d => {
    if ((d.type + ' ' + d.detail + ' ' + d.time).toLowerCase().includes(q)) {
      results.push({ tag: '🍼 နေ့စဉ်', title: `${d.type} (${d.time})`, sub: d.detail });
    }
  });
  (child.healthLogs || []).forEach(h => {
    if ((h.med + ' ' + (h.displayTemp || '') + ' ' + h.time).toLowerCase().includes(q)) {
      results.push({ tag: '💊 ဆေး/အဖျား', title: `${h.time} ${h.displayTemp || ''}`, sub: h.med });
    }
  });
  (child.foodTrials || []).forEach(f => {
    if ((f.name + ' ' + f.note + ' ' + f.date).toLowerCase().includes(q)) {
      results.push({ tag: '🥣 အစားအစာ', title: `${f.name} (${f.date})`, sub: f.note || f.reaction });
    }
  });
  (child.doctorVisits || []).forEach(v => {
    if ((v.docName + ' ' + v.diag + ' ' + v.date).toLowerCase().includes(q)) {
      results.push({ tag: '🩺 ဆေးခန်း', title: `${v.date} · ${v.docName}`, sub: v.diag });
    }
  });
  (child.memoryNotes || []).forEach(m => {
    if ((m.note + ' ' + m.date).toLowerCase().includes(q)) {
      results.push({ tag: '📝 အမှတ်တရ', title: m.date, sub: m.note });
    }
  });

  resEl.innerHTML = results.length === 0
    ? `<div class="empty-state"><p>"${q}" နှင့် ကိုက်ညီသော မှတ်တမ်း မတွေ့ပါ</p></div>`
    : results.map(r => `
      <div class="list-item">
        <div>
          <span class="badge badge-info">${r.tag}</span>
          <strong style="font-size:0.86rem; margin-left:4px;">${r.title}</strong>
          <div style="font-size:0.82rem; color:var(--muted); margin-top:2px;">${r.sub || '-'}</div>
        </div>
      </div>`).join('');
}

function openGuideModal() {
  const child = getActiveChild();
  const ageM = child ? getAgeInMonths(child.dob) : 0;
  const container = document.getElementById('ageGuideContent');
  container.innerHTML = AGE_CARE_GUIDES.map(g => {
    const isCurrent = ageM >= g.minM && ageM < g.maxM;
    return `
      <div class="guide-card ${isCurrent ? 'current-age' : ''}">
        <div style="font-weight:700; color:var(--primary); margin-bottom:4px;">
          ${g.title} ${isCurrent ? '<span class="badge badge-success">လက်ရှိအသက်အရွယ်</span>' : ''}
        </div>
        <div><strong>😴 အိပ်စက်ချိန်:</strong> ${g.sleep}</div>
        <div style="margin-top:3px;"><strong>🍼 အာဟာရ:</strong> ${g.feed}</div>
        <div style="margin-top:3px;"><strong>💡 အကြံပြုချက်:</strong> ${g.tip}</div>
      </div>`;
  }).join('');
  document.getElementById('guideModal').classList.add('open');
}
function closeGuideModal() {
  document.getElementById('guideModal').classList.remove('open');
}


function renderWeeklyCareTip(child) {
  const el = document.getElementById('weeklyCareTipCard');
  if (!el || !child) return;
  const ageW = getAgeInWeeks(child.dob);
  const tip = WEEKLY_CARE_TIPS.find(t => ageW <= t.maxW) || WEEKLY_CARE_TIPS[WEEKLY_CARE_TIPS.length - 1];
  el.innerHTML = `
    <div class="weekly-tip-card">
      <div style="font-weight:700; margin-bottom:3px;">💡 ${tip.title} (အသက် ${ageW} ပတ်)</div>
      <div><strong>🧸 ကစားနည်း:</strong> ${tip.play}</div>
      <div style="margin-top:2px;"><strong>🩺 ကျန်းမာရေး:</strong> ${tip.health}</div>
    </div>`;
}

// ===== Wonder Weeks, Doctor Follow-up & Backup Reminders =====
function renderWonderWeeksBanner(child) {
  const el = document.getElementById('wonderWeekBanner');
  if (!el || !child) return;
  const ageWeeks = getAgeInWeeks(child.dob);
  const activeLeap = WONDER_WEEKS.find(w => Math.abs(w.week - ageWeeks) <= 1);
  if (!activeLeap) {
    el.innerHTML = '';
    return;
  }
  el.innerHTML = `
    <div class="wonder-banner">
      <strong>🧠 Wonder Week အသိပေးချက် (အသက် ${ageWeeks} ပတ်):</strong> ${activeLeap.title}<br>
      <span style="font-size:0.8rem;">${activeLeap.desc}</span>
    </div>`;
}

function renderDoctorFollowupBanner(child) {
  const el = document.getElementById('doctorFollowupBanner');
  if (!el || !child) return;
  const today = getLocalDateStr();
  const upcoming = (child.doctorVisits || []).filter(v => v.followup && v.followup >= today);
  if (upcoming.length === 0) {
    el.innerHTML = '';
    return;
  }
  upcoming.sort((a, b) => new Date(a.followup) - new Date(b.followup));
  const nextV = upcoming[0];
  el.innerHTML = `
    <div class="reminder-banner" style="background:var(--primary-light); border-color:var(--primary); color:var(--text);">
      <strong>🩺 ဆေးခန်းပြန်ပြရမည့် ရက်ချိန်း:</strong> ${nextV.followup} (${nextV.docName || 'ဆေးခန်း'})
    </div>`;
}

function checkBackupReminder() {
  const banner = document.getElementById('backupReminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  const totalRecords = (child?.dailyLogs?.length || 0) + (child?.growthLogs?.length || 0) + (child?.healthLogs?.length || 0);
  if (totalRecords < 5) {
    banner.innerHTML = '';
    return;
  }
  const lastB = store.lastBackupAt ? new Date(store.lastBackupAt) : null;
  const daysSince = lastB ? (Date.now() - lastB.getTime()) / (1000 * 60 * 60 * 24) : 999;
  if (daysSince >= 7) {
    banner.innerHTML = `
      <div class="reminder-banner" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
        <span>💾 မှတ်တမ်းများ စိတ်ချရစေရန် Backup သိမ်းထားပါ။</span>
        <button class="btn-sm" style="background:var(--warning); color:white;" onclick="openSettings()">Backup သိမ်းမည်</button>
      </div>`;
  } else {
    banner.innerHTML = '';
  }
}

// ===== Render All =====
function renderAll() {
  applySettingsUI();
  const select = document.getElementById('childSelect');
  select.innerHTML = store.children.map(c =>
    `<option value="${c.id}" ${c.id === store.activeChildId ? 'selected' : ''}>${c.gender === 'boy' ? '👦' : '👧'} ${c.name}</option>`
  ).join('');

  const child = getActiveChild();
  if (!child) return;

  const nextVac = MYANMAR_VACCINES.find(v => !child.vaccinesDone[v.id]);
  const nextVacText = nextVac
    ? `${nextVac.ageLabel} (${addMonthsToDate(child.dob, nextVac.ageMonths)})`
    : 'ကာကွယ်ဆေးအားလုံး ထိုးပြီးပါပြီ ✅';

  const avatarHtml = child.photo
    ? `<img src="${child.photo}" class="avatar-img" alt="${child.name}" />`
    : `<div class="avatar-fallback">${child.gender === 'boy' ? '👦' : '👧'}</div>`;

  document.getElementById('profileSummaryCard').innerHTML = `
    <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
      ${avatarHtml}
      <div style="flex:1;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div style="font-size:1.12rem; font-weight:700;">${child.name}</div>
          <span class="badge badge-info">သွေး: ${child.blood}</span>
        </div>
        <div style="font-size:0.83rem; color:var(--muted);">အသက် - ${calculateAgeText(child.dob)}</div>
        <div style="font-size:0.78rem; color:var(--muted);">မွေးနေ့ - ${child.dob}</div>
      </div>
    </div>
    <div style="font-size:0.82rem; background:var(--bg); padding:8px 10px; border-radius:10px; border:1px solid var(--border);">
      <div><strong>💉 နောက်ထိုးရမည့် ကာကွယ်ဆေး:</strong> <span style="color:var(--primary); font-weight:700;">${nextVacText}</span></div>
      <div style="margin-top:2px;"><strong>⚠️ ဓာတ်မတည့်မှု:</strong> ${child.allergy}</div>
    </div>
  `;

  renderWonderWeeksBanner(child);
  renderWeeklyCareTip(child);
  renderDoctorFollowupBanner(child);
  renderDaily();
  renderVaccines();
  renderGrowth();
  renderMilestones();
  renderHealth();
  updateDoseHint();
}

// ===== Last Breast Side Indicator =====
function updateLastBreastIndicator() {
  const el = document.getElementById('lastBreastHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.dailyLogs || []).filter(l => l.type === 'မိခင်နို့တိုက်');
  if (logs.length === 0) {
    el.textContent = '🤱 ပထမဆုံး အကြိမ် နို့တိုက်မှတ်တမ်း စတင်နိုင်ပါသည်';
    return;
  }
  const latest = logs[0];
  const det = latest.detail || '';
  const hasLeft = det.includes('ဘယ်');
  const hasRight = det.includes('ညာ');
  if (hasLeft && !hasRight) {
    el.textContent = `👈 နောက်ဆုံးတိုက်ခဲ့သည်: ဘယ်ဘက် (${latest.time.slice(11,16)}) → ဒီတစ်ခါ ညာဘက် တိုက်ရန် အကြံပြုပါသည်`;
  } else if (hasRight && !hasLeft) {
    el.textContent = `👉 နောက်ဆုံးတိုက်ခဲ့သည်: ညာဘက် (${latest.time.slice(11,16)}) → ဒီတစ်ခါ ဘယ်ဘက် တိုက်ရန် အကြံပြုပါသည်`;
  } else {
    el.textContent = `🤱 နောက်ဆုံးနို့တိုက်ချိန်: ${latest.time.slice(11,16)} (${det})`;
  }
}

// ===== Smart Predictors: Next Feeding & SweetSpot Nap =====
function getRecommendedWakeWindowMin(ageMonths) {
  if (ageMonths < 1) return 50;
  if (ageMonths < 2) return 60;
  if (ageMonths < 3) return 80;
  if (ageMonths < 5) return 105;
  if (ageMonths < 7) return 135;
  if (ageMonths < 10) return 180;
  if (ageMonths < 15) return 210;
  return 270;
}

function renderPredictors() {
  const child = getActiveChild();
  if (!child) return;

  const feedEl = document.getElementById('nextFeedingBanner');
  if (feedEl) {
    const feedLogs = (child.dailyLogs || []).filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
    if (feedLogs.length === 0) {
      feedEl.className = 'feeding-countdown-card';
      feedEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">🍼 နောက်ဆုံးနို့တိုက်ချိန်</div>
        <div style="font-size:0.86rem; font-weight:700; margin-top:2px;">မှတ်တမ်းမရှိသေးပါ</div>
      `;
    } else {
      const sorted = feedLogs.slice().sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      const lastDate = new Date(sorted[0].time.replace(' ', 'T'));
      const diffMin = Math.max(0, Math.floor((Date.now() - lastDate.getTime()) / 60000));
      const hrs = Math.floor(diffMin / 60);
      const mins = diffMin % 60;
      const isOverdue = hrs >= 3;
      feedEl.className = isOverdue ? 'feeding-countdown-card overdue' : 'feeding-countdown-card';
      feedEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">${isOverdue ? '⏰ နို့တိုက်ချိန်တန်ပြီ' : '🍼 နို့တိုက်ပြီးချိန်'}</div>
        <div style="font-size:0.9rem; font-weight:700; margin-top:2px;">${hrs > 0 ? `${hrs}နာရီ ` : ''}${mins}မိနစ် ကြာပြီ</div>
        <div style="font-size:0.72rem; color:var(--muted);">နောက်ဆုံး: ${sorted[0].time.slice(11, 16)}</div>
      `;
    }
  }

  const napEl = document.getElementById('sweetSpotNapBanner');
  if (napEl) {
    const wakeLogs = (child.dailyLogs || []).filter(l => l.type === 'နိုးထချိန်' || l.type === 'အိပ်ချိန်');
    const ageM = getAgeInMonths(child.dob);
    const wakeWinMin = getRecommendedWakeWindowMin(ageM);

    if (wakeLogs.length === 0) {
      napEl.className = 'nap-predictor-card';
      napEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">😴 SweetSpot အိပ်ချိန်</div>
        <div style="font-size:0.86rem; font-weight:700; margin-top:2px;">~${wakeWinMin} မိနစ်ခြား သိပ်ပါ</div>
        <div style="font-size:0.72rem; color:var(--muted);">နိုးထချိန် မှတ်ထားပါ</div>
      `;
    } else {
      const sorted = wakeLogs.slice().sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      const lastWakeDate = new Date(sorted[0].time.replace(' ', 'T'));
      const nextNapDate = new Date(lastWakeDate.getTime() + wakeWinMin * 60000);
      const minsLeft = Math.round((nextNapDate.getTime() - Date.now()) / 60000);
      const nextTimeStr = `${String(nextNapDate.getHours()).padStart(2, '0')}:${String(nextNapDate.getMinutes()).padStart(2, '0')}`;
      const isNapTime = minsLeft <= 10;

      napEl.className = isNapTime ? 'nap-predictor-card nap-now' : 'nap-predictor-card';
      napEl.innerHTML = `
        <div style="font-size:0.74rem; color:var(--muted); font-weight:700;">${isNapTime ? '🌙 ပြန်သိပ်သင့်ချိန်!' : '😴 SweetSpot အိပ်ချိန်'}</div>
        <div style="font-size:0.9rem; font-weight:700; margin-top:2px;">${nextTimeStr} ဝန်းကျင်</div>
        <div style="font-size:0.72rem; color:var(--muted);">${minsLeft > 0 ? `နောက် ${minsLeft} မိနစ်အတွင်း` : 'အိပ်ချိန်ရောက်နေပါပြီ'}</div>
      `;
    }
  }
}

// ===== One-Tap Instant Log with Toast & Vibration =====
function instantLog(type, detailText) {
  const child = getActiveChild();
  if (!child) return;
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type,
    time: nowStr,
    detail: detailText,
    rawDetail: detailText
  });
  saveStore();
  renderDaily();
  showToast(`✅ ${type} မှတ်တမ်းဝင်သွားပါပြီ (${nowStr.slice(11, 16)})`);
}

// ===== Timers: Nursing, Sleep, Tummy Time, Pumping & White Noise =====
function switchTimerMode(mode) {
  const map = {
    nursing: ['btnTimerNursing', 'nursingTimerBox'],
    sleep: ['btnTimerSleep', 'sleepTimerBox'],
    tummy: ['btnTimerTummy', 'tummyTimerBox'],
    pump: ['btnTimerPump', 'pumpTimerBox'],
    noise: ['btnTimerNoise', 'noiseTimerBox']
  };
  Object.keys(map).forEach(m => {
    document.getElementById(map[m][0])?.classList.toggle('active', mode === m);
    const box = document.getElementById(map[m][1]);
    if (box) box.style.display = mode === m ? 'block' : 'none';
  });
  if (mode === 'pump') updateMilkStashUI();
  if (mode === 'nursing') updateLastBreastIndicator();
}

function formatMMSS(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function toggleNursingSide(side) {
  if (nursingTimer.activeSide === side) {
    clearInterval(nursingTimer.intervalId);
    nursingTimer.activeSide = null;
    updateNursingTimerUI();
    return;
  }
  clearInterval(nursingTimer.intervalId);
  nursingTimer.activeSide = side;
  nursingTimer.intervalId = setInterval(() => {
    if (nursingTimer.activeSide === 'left') nursingTimer.leftSec++;
    if (nursingTimer.activeSide === 'right') nursingTimer.rightSec++;
    updateNursingTimerUI();
  }, 1000);
  updateNursingTimerUI();
}

function updateNursingTimerUI() {
  document.getElementById('leftTimerDisplay').textContent = formatMMSS(nursingTimer.leftSec);
  document.getElementById('rightTimerDisplay').textContent = formatMMSS(nursingTimer.rightSec);
  const btnL = document.getElementById('btnLeftTimer');
  const btnR = document.getElementById('btnRightTimer');
  btnL.classList.toggle('running', nursingTimer.activeSide === 'left');
  btnR.classList.toggle('running', nursingTimer.activeSide === 'right');
  document.getElementById('leftTimerState').textContent = nursingTimer.activeSide === 'left' ? '⏸ ရပ်မည်' : '▶ စတင်';
  document.getElementById('rightTimerState').textContent = nursingTimer.activeSide === 'right' ? '⏸ ရပ်မည်' : '▶ စတင်';
}

function resetNursingTimer() {
  clearInterval(nursingTimer.intervalId);
  nursingTimer = { leftSec: 0, rightSec: 0, activeSide: null, intervalId: null };
  updateNursingTimerUI();
}

function saveNursingTimer() {
  if (nursingTimer.leftSec === 0 && nursingTimer.rightSec === 0) {
    alert('ဘယ်ဘက် သို့မဟုတ် ညာဘက် ခလုတ်ကို နှိပ်ပြီး အချိန်အရင်မှတ်ပါ။');
    return;
  }
  const child = getActiveChild();
  const lMin = Math.max(1, Math.round(nursingTimer.leftSec / 60));
  const rMin = Math.max(1, Math.round(nursingTimer.rightSec / 60));
  let parts = [];
  if (nursingTimer.leftSec > 0) parts.push(`ဘယ် ${lMin} မိနစ် (${formatMMSS(nursingTimer.leftSec)})`);
  if (nursingTimer.rightSec > 0) parts.push(`ညာ ${rMin} မိနစ် (${formatMMSS(nursingTimer.rightSec)})`);

  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'မိခင်နို့တိုက်',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: parts.join(' + '),
    durationMin: Math.round((nursingTimer.leftSec + nursingTimer.rightSec) / 60)
  });
  saveStore();
  resetNursingTimer();
  renderDaily();
  showToast('🤱 နို့တိုက်ချိန် မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function toggleSleepTimer() {
  if (!sleepTimer.startTime) {
    sleepTimer.startTime = Date.now();
    localStorage.setItem('babycare_active_sleep_start', String(sleepTimer.startTime));
    startSleepIntervalUI();
    showToast('😴 အိပ်စက်ချိန် စတင်မှတ်သားနေပါပြီ');
  }
}

function startSleepIntervalUI() {
  document.getElementById('btnToggleSleep').style.display = 'none';
  document.getElementById('btnSaveSleep').style.display = 'block';
  document.getElementById('sleepStatusText').textContent = '🌙 ကလေး အိပ်ပျော်နေပါသည်...';
  const tick = () => {
    const sec = Math.floor((Date.now() - sleepTimer.startTime) / 1000);
    sleepTimer.elapsedSec = sec;
    const h = String(Math.floor(sec / 3600)).padStart(2, '0');
    const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    document.getElementById('sleepTimerDisplay').textContent = `${h}:${m}:${s}`;
  };
  tick();
  clearInterval(sleepTimer.intervalId);
  sleepTimer.intervalId = setInterval(tick, 1000);
}

function saveSleepTimer() {
  if (!sleepTimer.startTime) return;
  clearInterval(sleepTimer.intervalId);
  const totalMin = Math.max(1, Math.round((Date.now() - sleepTimer.startTime) / 60000));
  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  const durText = hrs > 0 ? `${hrs} နာရီ ${mins} မိနစ်` : `${mins} မိနစ်`;

  const child = getActiveChild();
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'အိပ်ချိန်',
    time: nowStr,
    detail: `ကြာချိန် - ${durText} (နိုးထချိန်)`,
    sleepMin: totalMin
  });
  saveStore();

  localStorage.removeItem('babycare_active_sleep_start');
  sleepTimer = { startTime: null, elapsedSec: 0, intervalId: null };
  document.getElementById('sleepTimerDisplay').textContent = '00:00:00';
  document.getElementById('sleepStatusText').textContent = 'အိပ်ချိန် စတင်မှတ်သားရန် ခလုတ်နှိပ်ပါ';
  document.getElementById('btnToggleSleep').style.display = 'block';
  document.getElementById('btnSaveSleep').style.display = 'none';
  renderDaily();
  showToast(`😴 အိပ်ချိန် (${durText}) သိမ်းပြီးပါပြီ`);
}

// Tummy Time Timer
function toggleTummyTimer() {
  const btn = document.getElementById('btnToggleTummy');
  if (tummyTimer.intervalId) {
    clearInterval(tummyTimer.intervalId);
    tummyTimer.intervalId = null;
    btn.textContent = '▶ ဆက်လုပ်မည်';
    return;
  }
  btn.textContent = '⏸ ခဏရပ်မည်';
  tummyTimer.intervalId = setInterval(() => {
    tummyTimer.elapsedSec++;
    document.getElementById('tummyTimerDisplay').textContent = formatMMSS(tummyTimer.elapsedSec);
  }, 1000);
}

function saveTummyTimer() {
  if (tummyTimer.elapsedSec === 0) {
    alert('Tummy Time စတင်မည် ခလုတ်ကို အရင်နှိပ်ပါ။');
    return;
  }
  clearInterval(tummyTimer.intervalId);
  const mins = Math.max(1, Math.round(tummyTimer.elapsedSec / 60));
  const child = getActiveChild();
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'Tummy Time',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: `ကြာချိန် ${mins} မိနစ် (${formatMMSS(tummyTimer.elapsedSec)})`,
    tummyMin: mins
  });
  saveStore();
  tummyTimer = { startTime: null, elapsedSec: 0, intervalId: null };
  document.getElementById('tummyTimerDisplay').textContent = '00:00';
  document.getElementById('btnToggleTummy').textContent = '▶ စတင်မည်';
  renderDaily();
  showToast(`🤸 Tummy Time (${mins} မိနစ်) သိမ်းပြီးပါပြီ`);
}

// Pumping & Milk Stash
function updateMilkStashUI() {
  const child = getActiveChild();
  const el = document.getElementById('milkStashDisplay');
  if (el && child) el.textContent = `${child.milkStashMl || 0} ml`;
}

function savePumpingLog() {
  const child = getActiveChild();
  const lMl = parseFloat(document.getElementById('pumpLeftMl').value) || 0;
  const rMl = parseFloat(document.getElementById('pumpRightMl').value) || 0;
  const total = lMl + rMl;
  if (total <= 0) {
    alert('ဘယ်ဘက် သို့မဟုတ် ညာဘက် နို့ညှစ်ပမာဏ (ml) ဖြည့်ပါ။');
    return;
  }
  const addStash = document.getElementById('pumpAddToStash').checked;
  if (addStash) {
    child.milkStashMl = (child.milkStashMl || 0) + total;
  }
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'နို့ညှစ်မှတ်တမ်း',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: `စုစုပေါင်း ${total} ml (ဘယ် ${lMl}ml + ညာ ${rMl}ml)${addStash ? ' · Stash ထဲသိမ်းပြီး' : ''}`
  });
  saveStore();
  document.getElementById('pumpLeftMl').value = '';
  document.getElementById('pumpRightMl').value = '';
  updateMilkStashUI();
  renderDaily();
  showToast(`🧴 နို့ညှစ်မှတ်တမ်း (${total} ml) သိမ်းပြီးပါပြီ`);
}

function useStashMilk() {
  const child = getActiveChild();
  if (!child || (child.milkStashMl || 0) <= 0) {
    alert('ရေခဲသေတ္တာထဲတွင် နို့ဘူးလက်ကျန် မရှိပါ။');
    return;
  }
  const usedStr = prompt(`လက်ကျန် ${child.milkStashMl} ml ထဲမှ ဘယ်နှစ် ml တိုက်မလဲ?`, '90');
  const used = parseFloat(usedStr);
  if (isNaN(used) || used <= 0) return;
  child.milkStashMl = Math.max(0, child.milkStashMl - used);
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: 'နို့ဘူးတိုက်',
    time: getLocalDateTimeStr().replace('T', ' '),
    detail: `Stash နို့ဘူး ${used} ml တိုက်ပြီး`,
    bottleMl: used
  });
  saveStore();
  updateMilkStashUI();
  renderDaily();
  showToast(`🍼 Stash နို့ဘူး (${used} ml) မှတ်တမ်းသွင်းပြီးပါပြီ`);
}

// Offline White Noise Player + Sleep Timer
function updateNoiseAutoOffTimer() {
  clearInterval(noiseAutoOffInterval);
  const cdEl = document.getElementById('noiseCountdownText');
  const mins = parseInt(document.getElementById('noiseSleepDuration')?.value || '0', 10);
  if (!activeNoiseType || mins <= 0) {
    noiseAutoOffEnd = null;
    if (cdEl) cdEl.textContent = '';
    return;
  }
  noiseAutoOffEnd = Date.now() + mins * 60000;
  const tick = () => {
    const remSec = Math.max(0, Math.round((noiseAutoOffEnd - Date.now()) / 1000));
    if (remSec <= 0) {
      stopWhiteNoise();
      showToast('⏲️ သတ်မှတ်ချိန်ပြည့်၍ ချော့သိပ်အသံစက် ပိတ်လိုက်ပါပြီ');
      return;
    }
    const m = String(Math.floor(remSec / 60)).padStart(2, '0');
    const s = String(remSec % 60).padStart(2, '0');
    if (cdEl) cdEl.textContent = `(${m}:${s} ကျန်)`;
  };
  tick();
  noiseAutoOffInterval = setInterval(tick, 1000);
}

function toggleWhiteNoise(type) {
  if (activeNoiseType === type) {
    stopWhiteNoise();
    return;
  }
  stopWhiteNoise();
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();
    const bufferSize = 2 * audioCtx.sampleRate;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    const lullabyNotes = [261.63, 329.63, 392.00, 329.63, 349.23, 440.00, 392.00, 261.63];
    const lullabyDur = 4 * audioCtx.sampleRate;
    const finalBuf = type === 'lullaby' ? audioCtx.createBuffer(1, lullabyDur, audioCtx.sampleRate) : buffer;
    const targetData = finalBuf.getChannelData(0);

    for (let i = 0; i < targetData.length; i++) {
      const white = Math.random() * 2 - 1;
      if (type === 'rain' || type === 'shhh') {
        targetData[i] = white * 0.5;
      } else if (type === 'ocean') {
        targetData[i] = (lastOut + (0.02 * white)) / 1.02;
        lastOut = targetData[i];
        targetData[i] *= 2.5 * (0.6 + 0.4 * Math.sin(i / (audioCtx.sampleRate * 0.8)));
      } else if (type === 'heart') {
        const beatPos = (i % Math.floor(audioCtx.sampleRate * 0.85)) / audioCtx.sampleRate;
        const thump = (beatPos < 0.08 || (beatPos > 0.16 && beatPos < 0.24)) ? Math.sin(beatPos * 180) * 0.8 : 0;
        targetData[i] = thump + white * 0.03;
      } else if (type === 'lullaby') {
        const stepLen = Math.floor(lullabyDur / lullabyNotes.length);
        const noteIdx = Math.min(lullabyNotes.length - 1, Math.floor(i / stepLen));
        const localPos = (i % stepLen) / stepLen;
        const env = Math.sin(Math.PI * localPos) * Math.exp(-localPos * 1.4);
        const freq = lullabyNotes[noteIdx];
        targetData[i] = (Math.sin(2 * Math.PI * freq * (i / audioCtx.sampleRate)) * 0.45 +
                         Math.sin(2 * Math.PI * freq * 2 * (i / audioCtx.sampleRate)) * 0.1) * env;
      }
    }

    const source = audioCtx.createBufferSource();
    source.buffer = finalBuf;
    source.loop = true;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = type === 'lullaby' ? 2400 : (type === 'shhh' ? 1800 : (type === 'rain' ? 950 : 400));

    const gainNode = audioCtx.createGain();
    gainNode.gain.value = parseFloat(document.getElementById('noiseVolume')?.value || 0.35);

    source.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);
    source.start();

    activeNoiseNode = source;
    activeGainNode = gainNode;
    activeNoiseType = type;
    document.querySelectorAll('.noise-btn').forEach(b => b.classList.remove('playing'));
    document.getElementById('noise-' + type)?.classList.add('playing');
    updateNoiseAutoOffTimer();
  } catch (e) {
    alert('အသံစက် ဖွင့်မရပါ။ ဖုန်းအသံ ဖွင့်ထားခြင်း ရှိ/မရှိ စစ်ဆေးပါ။');
  }
}

function updateNoiseVolume() {
  if (activeGainNode) {
    activeGainNode.gain.value = parseFloat(document.getElementById('noiseVolume').value);
  }
}

function stopWhiteNoise() {
  clearInterval(noiseAutoOffInterval);
  noiseAutoOffEnd = null;
  const cdEl = document.getElementById('noiseCountdownText');
  if (cdEl) cdEl.textContent = '';

  if (activeNoiseNode) {
    try { activeNoiseNode.stop(); } catch (e) {}
    activeNoiseNode = null;
  }
  if (audioCtx) {
    try { audioCtx.close(); } catch (e) {}
    audioCtx = null;
  }
  activeNoiseType = null;
  document.querySelectorAll('.noise-btn').forEach(b => b.classList.remove('playing'));
}

// ===== 24-Hour Visual Timeline Grid =====
function render24hTimeline(logs, dateStr) {
  const container = document.getElementById('timeline24hGrid');
  if (!container) return;
  const dayLogs = logs.filter(l => l.time.startsWith(dateStr));

  let cellsHtml = '';
  for (let h = 0; h < 24; h++) {
    const hh = String(h).padStart(2, '0');
    const hourLogs = dayLogs.filter(l => l.time.slice(11, 13) === hh);
    const hasFeed = hourLogs.some(l => l.type.includes('နို့'));
    const hasSleep = hourLogs.some(l => l.type.includes('အိပ်') || l.type.includes('နိုး'));
    const hasDiaper = hourLogs.some(l => l.type.includes('ဆီး/ဝမ်း'));

    cellsHtml += `
      <div class="t24-cell">
        <div>${hh}</div>
        <div class="t24-dots">
          ${hasFeed ? '<span class="t24-dot dot-feed"></span>' : ''}
          ${hasSleep ? '<span class="t24-dot dot-sleep"></span>' : ''}
          ${hasDiaper ? '<span class="t24-dot dot-diaper"></span>' : ''}
        </div>
      </div>`;
  }
  container.innerHTML = cellsHtml;
}

// ===== Daily Care, Hydration Target, Day/Night Sleep & Permanent Storage =====
function quickPreset(type) {
  cancelEditDaily();
  const sel = document.getElementById('dType');
  sel.value = type;
  document.getElementById('dTime').value = getLocalDateTimeStr();
  onDailyTypeChange();
  document.getElementById('dDetail').focus();
}

function onDailyTypeChange() {
  const type = document.getElementById('dType')?.value;
  const sideGroup = document.getElementById('breastSideGroup');
  const diaperGroup = document.getElementById('diaperTypeGroup');
  const detailLabel = document.getElementById('dDetailLabel');
  if (!sideGroup) return;

  sideGroup.style.display = type === 'မိခင်နို့တိုက်' ? 'block' : 'none';
  if (diaperGroup) diaperGroup.style.display = type === 'ဆီး/ဝမ်း' ? 'block' : 'none';
  onDiaperKindChange();

  if (detailLabel) {
    if (type === 'မိခင်နို့တိုက်') detailLabel.textContent = 'ကြာချိန် (မိနစ်)';
    else if (type === 'နို့ဘူးတိုက်') detailLabel.textContent = 'ပမာဏ (ml)';
    else if (type === 'အိပ်ချိန်') detailLabel.textContent = 'ကြာချိန် (ဥပမာ - 90 မိနစ် သို့မဟုတ် 2 နာရီ)';
    else if (type === 'ဆီး/ဝမ်း') detailLabel.textContent = 'ထပ်ဆောင်း မှတ်ချက်';
    else detailLabel.textContent = 'အသေးစိတ်';
  }
}

function onDiaperKindChange() {
  const kind = document.getElementById('dDiaperKind')?.value || '';
  const colorWrap = document.getElementById('diaperColorWrap');
  if (colorWrap) {
    colorWrap.style.display = kind.includes('ဝမ်း') ? 'block' : 'none';
  }
}

function editDailyLog(id) {
  const child = getActiveChild();
  const log = child.dailyLogs.find(d => d.id === id);
  if (!log) return;

  document.getElementById('editDailyId').value = log.id;
  document.getElementById('dailyFormTitle').textContent = '✏️ မှတ်တမ်း ပြင်ဆင်ရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'inline-block';
  document.getElementById('saveDailyBtn').textContent = 'ပြင်ဆင်ချက် သိမ်းမည်';
  document.getElementById('dType').value = log.type;
  document.getElementById('dTime').value = log.time.replace(' ', 'T').slice(0, 16);
  onDailyTypeChange();
  document.getElementById('dDetail').value = log.rawDetail || log.detail || '';
  document.getElementById('dailyFormCard').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditDaily() {
  document.getElementById('editDailyId').value = '';
  document.getElementById('dailyFormTitle').textContent = '🍼 အသေးစိတ် မှတ်တမ်းသွင်းရန်';
  document.getElementById('cancelEditDailyBtn').style.display = 'none';
  document.getElementById('saveDailyBtn').textContent = 'မှတ်တမ်းထည့်မည်';
  document.getElementById('dDetail').value = '';
}

function addDailyLog() {
  const child = getActiveChild();
  const editId = document.getElementById('editDailyId').value;
  const type = document.getElementById('dType').value;
  const time = document.getElementById('dTime').value.replace('T', ' ');
  const rawDetail = document.getElementById('dDetail').value.trim();
  let detail = rawDetail;
  const side = document.getElementById('dSide')?.value || '';
  const diaperKind = document.getElementById('dDiaperKind')?.value || '';
  const diaperColor = document.getElementById('dDiaperColor')?.value || '';

  if (!time) {
    alert('အချိန်ကို ရွေးချယ်ပါ။');
    return;
  }

  let sleepMin = 0;
  let bottleMl = 0;
  if (type === 'မိခင်နို့တိုက်' && side && !editId) {
    detail = `${side} — ${detail || ''}`.trim();
  } else if (type === 'ဆီး/ဝမ်း' && !editId) {
    const colorPart = diaperKind.includes('ဝမ်း') ? ` (${diaperColor})` : '';
    detail = `${diaperKind}${colorPart}${detail ? ' — ' + detail : ''}`;
  } else if (type === 'နို့ဘူးတိုက်') {
    const m = detail.match(/(\d+(\.\d+)?)/);
    if (m) bottleMl = parseFloat(m[1]);
  } else if (type === 'အိပ်ချိန်') {
    const hMatch = detail.match(/(\d+)\s*(နာရီ|h|hr)/i);
    const mMatch = detail.match(/(\d+)\s*(မိနစ်|m|min)/i);
    if (hMatch) sleepMin += parseInt(hMatch[1], 10) * 60;
    if (mMatch) sleepMin += parseInt(mMatch[1], 10);
    if (!hMatch && !mMatch) {
      const num = parseFloat(detail);
      if (!isNaN(num)) sleepMin = num <= 12 ? Math.round(num * 60) : Math.round(num);
    }
  }

  if (editId) {
    const idx = child.dailyLogs.findIndex(d => d.id === editId);
    if (idx !== -1) {
      child.dailyLogs[idx] = { ...child.dailyLogs[idx], type, time, detail, rawDetail, sleepMin, bottleMl };
    }
    cancelEditDaily();
    showToast('✅ မှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
  } else {
    child.dailyLogs.unshift({ id: 'd_' + Date.now(), type, time, detail, rawDetail, sleepMin, bottleMl });
    document.getElementById('dDetail').value = '';
    showToast(`✅ ${type} မှတ်တမ်းသိမ်းပြီးပါပြီ`);
  }

  child.dailyLogs.sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
  saveStore();
  renderDaily();
}

function deleteDaily(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.dailyLogs = child.dailyLogs.filter(d => d.id !== id);
  saveStore();
  renderDaily();
  showToast('🗑️ မှတ်တမ်း ဖျက်ပြီးပါပြီ');
}

function clearDailyDateFilter() {
  const el = document.getElementById('dailyFilterDate');
  if (el) el.value = '';
  renderDaily();
}

function renderDaily() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.dailyLogs || [];
  const today = getLocalDateStr();
  const yestObj = new Date();
  yestObj.setDate(yestObj.getDate() - 1);
  const yesterday = getLocalDateStr(yestObj);

  const filterDate = document.getElementById('dailyFilterDate')?.value || '';
  const targetDateForGrid = filterDate || today;

  renderPredictors();
  updateLastBreastIndicator();
  render24hTimeline(logs, targetDateForGrid);
  renderStockItems();
  renderExpenses();

  const todayLogs = logs.filter(l => l.time.startsWith(today));
  const yestLogs = logs.filter(l => l.time.startsWith(yesterday));

  const milkLogs = todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်');
  const yestMilkCount = yestLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
  const totalMl = milkLogs.reduce((acc, l) => acc + (l.bottleMl || 0), 0);

  // Daily Hydration & Milk Target Progress
  const hydBox = document.getElementById('hydrationTargetBox');
  if (hydBox) {
    const wLogs = (child.growthLogs || []).filter(g => g.weight != null);
    const latestW = wLogs.length ? wLogs[wLogs.length - 1].weight : (child.birthWeight || 4.0);
    const targetMl = Math.min(950, Math.round(latestW * 150));
    const estTotalMl = totalMl + (todayLogs.filter(l => l.type === 'မိခင်နို့တိုက်').length * 80);
    const pct = Math.min(100, Math.round((estTotalMl / targetMl) * 100));
    hydBox.innerHTML = `
      <div class="hydration-bar-wrap">
        <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700;">
          <span>💧 တစ်နေ့တာ နို့/ရေဓာတ် ပန်းတိုင် (${latestW} kg အရ)</span>
          <span style="color:var(--primary);">~${estTotalMl} / ${targetMl} ml (${pct}%)</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
      </div>`;
  }

  // Sleep & Day vs Night Sleep Analytics
  const sleepLogs = todayLogs.filter(l => l.type === 'အိပ်ချိန်');
  const totalSleepMin = sleepLogs.reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const yestSleepMin = yestLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((acc, l) => acc + (l.sleepMin || 0), 0);
  const sH = Math.floor(totalSleepMin / 60);
  const sM = totalSleepMin % 60;

  let daySleepMin = 0, nightSleepMin = 0;
  sleepLogs.forEach(s => {
    const hr = parseInt(s.time.slice(11, 13), 10);
    if (hr >= 7 && hr < 19) daySleepMin += (s.sleepMin || 0);
    else nightSleepMin += (s.sleepMin || 0);
  });
  const dnBox = document.getElementById('dayNightSleepBox');
  if (dnBox) {
    dnBox.innerHTML = `
      <div class="day-night-box">
        <span>☀️ <strong>နေ့ခင်းအိပ် (Naps):</strong> ${(daySleepMin / 60).toFixed(1)} နာရီ</span>
        <span>🌙 <strong>ညဘက်အိပ် (Night):</strong> ${(nightSleepMin / 60).toFixed(1)} နာရီ</span>
      </div>`;
  }

  const diaperLogs = todayLogs.filter(l => l.type === 'ဆီး/ဝမ်း');
  const wetCount = diaperLogs.filter(l => l.detail.includes('ဆီး')).length;
  const dirtyCount = diaperLogs.filter(l => l.detail.includes('ဝမ်း')).length;
  const yestWetCount = yestLogs.filter(l => l.type === 'ဆီး/ဝမ်း' && l.detail.includes('ဆီး')).length;

  const solidLogs = todayLogs.filter(l => l.type === 'ဖြည့်စွက်စာ');

  const glanceEl = document.getElementById('todayGlanceGrid');
  if (glanceEl) {
    glanceEl.innerHTML = `
      <div class="glance-item glance-pink">
        <div class="glance-label">🍼 နို့တိုက်အကြိမ်</div>
        <div class="glance-val">${milkLogs.length} ကြိမ်</div>
        <div class="glance-sub">${totalMl > 0 ? `${totalMl} ml · ` : ''}မနေ့က ${yestMilkCount} ကြိမ်</div>
      </div>
      <div class="glance-item glance-purple">
        <div class="glance-label">😴 အိပ်ချိန်စုစုပေါင်း</div>
        <div class="glance-val">${totalSleepMin > 0 ? `${sH}နာရီ ${sM}မိနစ်` : `${sleepLogs.length} ကြိမ်`}</div>
        <div class="glance-sub">မနေ့က ${(yestSleepMin / 60).toFixed(1)} နာရီ</div>
      </div>
      <div class="glance-item glance-amber">
        <div class="glance-label">🧷 ဆီး / ဝမ်း</div>
        <div class="glance-val">${diaperLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဆီး ${wetCount} (မနေ့က ${yestWetCount}) · ဝမ်း ${dirtyCount}</div>
      </div>
      <div class="glance-item glance-green">
        <div class="glance-label">🥣 ဖြည့်စွက်စာ</div>
        <div class="glance-val">${solidLogs.length} ကြိမ်</div>
        <div class="glance-sub">ဒီနေ့ ကျွေးပြီး</div>
      </div>
    `;
  }

  const insightEl = document.getElementById('dailyInsightBox');
  if (insightEl) {
    const currentHour = new Date().getHours();
    if (currentHour >= 14 && yestWetCount >= 4 && wetCount <= 1) {
      insightEl.innerHTML = `<div class="reminder-banner" style="margin-bottom:0;">💧 <strong>သတိပြုရန်:</strong> ဒီနေ့ ဆီးသွားသည့်အကြိမ်ရေ ယမန်နေ့ထက် နည်းနေပါသည်။ ကလေး ရေဓာတ်ပြည့်ဝစေရန် နို့/ရေ ပိုတိုက်ပေးပါ။</div>`;
    } else {
      insightEl.innerHTML = '';
    }
  }

  const totalCountEl = document.getElementById('totalDailyCount');
  if (totalCountEl) totalCountEl.textContent = logs.length;

  const visibleLogs = filterDate ? logs.filter(l => l.time.startsWith(filterDate)) : logs;

  document.getElementById('dailyList').innerHTML = visibleLogs.length === 0
    ? `<div class="empty-state"><div class="icon">🍼</div><p>${filterDate ? filterDate + ' ရက်စွဲတွင် မှတ်တမ်းမရှိပါ' : 'နေ့စဉ် မှတ်တမ်း မရှိသေးပါ'}</p></div>`
    : visibleLogs.map(d => `
      <div class="list-item">
        <div style="flex:1;">
          <div style="font-weight:700; font-size:0.9rem;">${d.type} · <span style="color:var(--primary);">${d.time}</span></div>
          <div style="font-size:0.85rem; color:var(--muted);">${d.detail || '-'}</div>
        </div>
        <div style="display:flex; gap:4px;">
          <button class="btn-sm" style="background:var(--primary-light); color:var(--primary);" onclick="editDailyLog('${d.id}')">ပြင်</button>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDaily('${d.id}')">ဖျက်</button>
        </div>
      </div>`).join('');

  drawSleepChart(logs);
}


function switchDailyChartMetric(metric) {
  activeDailyChartMetric = metric;
  document.getElementById('dChartTabSleep')?.classList.toggle('active', metric === 'sleep');
  document.getElementById('dChartTabFeed')?.classList.toggle('active', metric === 'feed');
  document.getElementById('dChartTabDiaper')?.classList.toggle('active', metric === 'diaper');
  renderDaily();
}

function drawSleepChart(logs) {
  const canvas = document.getElementById('sleepChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const metric = activeDailyChartMetric || 'sleep';
  const barColor = metric === 'sleep'
    ? (isDark ? '#a78bfa' : '#7c3aed')
    : metric === 'feed'
      ? (isDark ? '#f472b6' : '#ec4899')
      : (isDark ? '#fbbf24' : '#f59e0b');
  const unitSuffix = metric === 'sleep' ? 'h' : 'x';
  const rangeVal = document.getElementById('sleepChartRange')?.value || '7';

  const getMetricValue = (filteredLogs) => {
    if (metric === 'sleep') {
      const mins = filteredLogs.filter(l => l.type === 'အိပ်ချိန်').reduce((a, l) => a + (l.sleepMin || 0), 0);
      return +(mins / 60).toFixed(1);
    } else if (metric === 'feed') {
      return filteredLogs.filter(l => l.type === 'မိခင်နို့တိုက်' || l.type === 'နို့ဘူးတိုက်').length;
    } else {
      return filteredLogs.filter(l => l.type === 'ဆီး/ဝမ်း').length;
    }
  };

  let buckets = [];
  if (rangeVal === 'all') {
    const monthKeys = [...new Set(logs.map(l => l.time.slice(0, 7)))].sort();
    buckets = monthKeys.length > 0
      ? monthKeys.map(m => ({ label: m.slice(2), val: getMetricValue(logs.filter(l => l.time.startsWith(m))) }))
      : [{ label: getLocalDateStr().slice(2, 7), val: 0 }];
  } else {
    const numDays = parseInt(rangeVal, 10) || 7;
    for (let i = numDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = getLocalDateStr(d);
      const label = numDays <= 14 ? key.slice(5) : key.slice(8);
      buckets.push({ label, val: getMetricValue(logs.filter(l => l.time.startsWith(key))) });
    }
  }

  const avgVal = buckets.length ? (buckets.reduce((s, b) => s + b.val, 0) / buckets.length).toFixed(1) : 0;
  const sumEl = document.getElementById('dailyChartSummaryText');
  if (sumEl) {
    const labelMap = { sleep: 'ပျမ်းမျှ အိပ်ချိန်', feed: 'ပျမ်းမျှ နို့တိုက်အကြိမ်', diaper: 'ပျမ်းမျှ ဆီး/ဝမ်း အကြိမ်' };
    sumEl.textContent = `📊 ${labelMap[metric]}: ${avgVal}${unitSuffix} / ရက်`;
  }

  const maxV = Math.max(metric === 'sleep' ? 12 : 8, ...buckets.map(d => d.val));
  const padL = 28, padR = 14, padT = 22, padB = 26;
  const chartW = W - padL - padR;
  const chartH = H - padT - padB;
  const slotW = chartW / buckets.length;
  const barW = Math.max(4, slotW * 0.55);

  ctx.strokeStyle = isDark ? '#334155' : '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(padL, padT + chartH);
  ctx.lineTo(padL + chartW, padT + chartH);
  ctx.stroke();

  buckets.forEach((d, i) => {
    const x = padL + i * slotW + (slotW - barW) / 2;
    const bh = (d.val / maxV) * chartH;
    const y = padT + chartH - bh;

    ctx.fillStyle = barColor;
    ctx.fillRect(x, y, barW, bh);

    ctx.fillStyle = textColor;
    ctx.font = buckets.length > 15 ? '8px sans-serif' : '10px sans-serif';
    ctx.textAlign = 'center';
    if (buckets.length <= 15 || i % 2 === 0) {
      ctx.fillText(d.label, x + barW / 2, H - 8);
    }
    if (d.val > 0 && buckets.length <= 15) {
      ctx.fillText(`${d.val}${unitSuffix}`, x + barW / 2, y - 4);
    }
  });
}

// ===== 1. Vaccines =====
function renderVaccines() {
  const child = getActiveChild();
  if (!child) return;
  let doneCount = 0;
  const html = MYANMAR_VACCINES.map(v => {
    const isDone = !!child.vaccinesDone[v.id];
    if (isDone) doneCount++;
    const dueDate = addMonthsToDate(child.dob, v.ageMonths);
    const isOverdue = !isDone && new Date(dueDate) < new Date();
    const isSoon = !isDone && !isOverdue && (new Date(dueDate) - new Date()) / (1000*60*60*24) <= 14;
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${isDone ? 'checked' : ''} onchange="toggleVaccine('${v.id}')" />
          <div>
            <div style="font-weight:700; font-size:0.9rem;">${v.ageLabel}</div>
            <div style="font-size:0.82rem; color:var(--muted);">${v.name}</div>
            <div style="font-size:0.8rem; margin-top:2px;">
              ${isDone
                ? `<span class="badge badge-success">✅ ထိုးပြီး ${child.vaccinesDone[v.id]}</span>`
                : isOverdue
                  ? `<span class="badge badge-danger">⏰ ကျော်လွန် - ${dueDate}</span>`
                  : isSoon
                    ? `<span class="badge badge-warning">📅 မကြာမီ - ${dueDate}</span>`
                    : `<span class="badge badge-info">📅 ${dueDate}</span>`}
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
  document.getElementById('vaccineList').innerHTML = html;
  document.getElementById('vacProgressBadge').textContent = `${doneCount}/${MYANMAR_VACCINES.length}`;
}

function toggleVaccine(vacId) {
  const child = getActiveChild();
  if (child.vaccinesDone[vacId]) delete child.vaccinesDone[vacId];
  else child.vaccinesDone[vacId] = getLocalDateStr();
  saveStore();
  renderAll();
  checkVaccineReminders();
  showToast('💉 ကာကွယ်ဆေးမှတ်တမ်း ပြင်ဆင်ပြီးပါပြီ');
}

function checkVaccineReminders() {
  const banner = document.getElementById('reminderBanner');
  if (!banner) return;
  const child = getActiveChild();
  if (!child) { banner.innerHTML = ''; return; }

  const dueSoon = MYANMAR_VACCINES.filter(v => {
    if (child.vaccinesDone[v.id]) return false;
    const due = new Date(addMonthsToDate(child.dob, v.ageMonths));
    return (due - new Date()) / (1000 * 60 * 60 * 24) <= 14;
  });

  if (dueSoon.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const items = dueSoon.map(v => {
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const overdue = new Date(due) < new Date();
    return `${overdue ? '⚠️ ကျော်လွန်' : '📅'} ${v.ageLabel} (${due})`;
  }).join(' · ');
  banner.innerHTML = `<div class="reminder-banner"><strong>ကာကွယ်ဆေး သတိပေးချက်:</strong> ${items}</div>`;
}

// ===== 2. Growth (Weight, Height & Head Size Charts) =====
function switchGrowthChartMetric(metric) {
  activeGrowthMetric = metric;
  document.getElementById('gChartTabWeight').classList.toggle('active', metric === 'weight');
  document.getElementById('gChartTabHeight').classList.toggle('active', metric === 'height');
  document.getElementById('gChartTabHead').classList.toggle('active', metric === 'head');
  renderGrowth();
}

function addGrowth() {
  const child = getActiveChild();
  const date = document.getElementById('gDate').value;
  const weight = fromInputWeight(document.getElementById('gWeight').value);
  const height = fromInputLength(document.getElementById('gHeight').value);
  const head = fromInputLength(document.getElementById('gHead').value);

  if (!date || (weight == null && height == null && head == null)) {
    alert('ရက်စွဲနှင့် တိုင်းတာချက် အနည်းဆုံး တစ်ခု ထည့်သွင်းပါ။');
    return;
  }
  child.growthLogs.push({ id: 'g_' + Date.now(), date, weight, height, head });
  child.growthLogs.sort((a, b) => new Date(a.date) - new Date(b.date));
  saveStore();
  document.getElementById('gWeight').value = '';
  document.getElementById('gHeight').value = '';
  document.getElementById('gHead').value = '';
  renderGrowth();
  updateDoseHint();
  showToast('📏 ကြီးထွားမှု မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteGrowth(id) {
  if (!confirm('ဤတိုင်းတာမှု မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.growthLogs = child.growthLogs.filter(g => g.id !== id);
  saveStore();
  renderGrowth();
  updateDoseHint();
}

function getClosestRef(table, ageM) {
  const keys = Object.keys(table).map(Number).sort((a, b) => a - b);
  let closest = keys[0], minDiff = Math.abs(ageM - closest);
  for (const k of keys) {
    const d = Math.abs(ageM - k);
    if (d < minDiff) { minDiff = d; closest = k; }
  }
  return { age: closest, value: table[closest] };
}

function evaluateWHO(child, logs) {
  const latestWithWeight = logs.slice().reverse().find(l => l.weight != null);
  if (!latestWithWeight) {
    return `<div class="empty-state"><div class="icon">📏</div><p>WHO စံနှုန်းစစ်ဆေးရန် ကိုယ်အလေးချိန် ထည့်သွင်းပါ</p></div>`;
  }
  const ageM = getAgeInMonths(child.dob, latestWithWeight.date);
  const isBoy = child.gender === 'boy';
  const wRef = getClosestRef(isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL, ageM);
  const expected = wRef.value;

  let statusHtml = '';
  if (latestWithWeight.weight < expected * 0.80) {
    statusHtml = `<span class="badge badge-danger">⚠️ ကိုယ်အလေးချိန် နည်းနေသည် (WHO -2SD အောက်)</span>`;
  } else if (latestWithWeight.weight > expected * 1.25) {
    statusHtml = `<span class="badge badge-warning">⚠️ ကိုယ်အလေးချိန် များနေသည် (WHO +2SD အထက်)</span>`;
  } else {
    statusHtml = `<span class="badge badge-success">✅ ပုံမှန်ကြီးထွားမှုရှိသည် (WHO စံနှုန်းအတွင်း)</span>`;
  }

  const latestHeight = logs.slice().reverse().find(l => l.height != null);
  const latestHead = logs.slice().reverse().find(l => l.head != null);
  let extra = '';
  if (latestHeight) {
    const hRef = getClosestRef(isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL, getAgeInMonths(child.dob, latestHeight.date));
    extra += `<div style="margin-top:4px;">အရပ်: <strong>${formatLength(latestHeight.height)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hRef.value)} @ ${hRef.age} လ)</div>`;
  }
  if (latestHead) {
    const hdRef = getClosestRef(isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL, getAgeInMonths(child.dob, latestHead.date));
    extra += `<div style="margin-top:4px;">ဦးခေါင်းလုံးပတ်: <strong>${formatLength(latestHead.head)}</strong> (WHO ပျမ်းမျှ ~${formatLength(hdRef.value)} @ ${hdRef.age} လ)</div>`;
  }

  return `
    <div style="background:var(--bg); padding:10px; border-radius:10px; font-size:0.85rem;">
      <div>${statusHtml}</div>
      <div style="margin-top:5px;">နောက်ဆုံးတိုင်းတာချက် (${latestWithWeight.date}) — အသက် ~${ageM.toFixed(1)} လ</div>
      <div>ကိုယ်အလေးချိန်: <strong>${formatWeight(latestWithWeight.weight)}</strong> | WHO ပျမ်းမျှ (${wRef.age} လ): <strong>${formatWeight(expected)}</strong></div>
      ${extra}
    </div>`;
}

function renderGrowth() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.growthLogs || [];
  document.getElementById('whoAssessment').innerHTML = evaluateWHO(child, logs);

  document.getElementById('growthList').innerHTML = logs.length === 0
    ? `<div class="empty-state"><div class="icon">📊</div><p>တိုင်းတာမှု မှတ်တမ်း မရှိသေးပါ</p></div>`
    : logs.slice().reverse().map(g => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">📅 ${g.date} (အသက် ${getAgeInMonths(child.dob, g.date)} လ)</div>
          <div style="font-size:0.85rem;">
            ${g.weight != null ? `⚖️ ${formatWeight(g.weight)}` : ''}
            ${g.height != null ? ` | 📏 ${formatLength(g.height)}` : ''}
            ${g.head != null ? ` | 🗣️ ${formatLength(g.head)}` : ''}
          </div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteGrowth('${g.id}')">ဖျက်</button>
      </div>`).join('');

  drawGrowthCanvas(logs, child);
}

function drawGrowthCanvas(logs, child) {
  const canvas = document.getElementById('growthChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const axisColor = isDark ? '#475569' : '#cbd5e1';
  const lineColor = activeGrowthMetric === 'weight' ? '#0284c7' : (activeGrowthMetric === 'height' ? '#16a34a' : '#8b5cf6');
  const pointColor = '#ec4899';
  const refColor = isDark ? '#64748b' : '#94a3b8';

  const validLogs = logs.filter(l => l[activeGrowthMetric] != null);
  if (validLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '13px sans-serif';
    ctx.fillText('ဂရပ်ပြသရန် တိုင်းတာမှု မှတ်တမ်းထည့်ပါ', 55, H / 2);
    return;
  }

  const pad = 36;
  const w = W - pad * 2;
  const h = H - pad * 2;
  const vals = validLogs.map(l => l[activeGrowthMetric]);
  const margin = activeGrowthMetric === 'weight' ? 1.5 : 4;
  const minV = Math.max(0, Math.floor(Math.min(...vals) - margin));
  const maxV = Math.ceil(Math.max(...vals) + margin);

  ctx.strokeStyle = axisColor;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pad, pad);
  ctx.lineTo(pad, pad + h);
  ctx.lineTo(pad + w, pad + h);
  ctx.stroke();

  if (child) {
    const isBoy = child.gender === 'boy';
    const table = activeGrowthMetric === 'weight'
      ? (isBoy ? WHO_WEIGHT_BOY : WHO_WEIGHT_GIRL)
      : activeGrowthMetric === 'height'
        ? (isBoy ? WHO_LENGTH_BOY : WHO_LENGTH_GIRL)
        : (isBoy ? WHO_HEAD_BOY : WHO_HEAD_GIRL);

    ctx.strokeStyle = refColor;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    validLogs.forEach((l, i) => {
      const ageM = getAgeInMonths(child.dob, l.date);
      const ref = getClosestRef(table, ageM).value;
      const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
      const y = pad + h - ((ref - minV) / (maxV - minV || 1)) * h;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
    ctx.setLineDash([]);
  }

  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  validLogs.forEach((l, i) => {
    const x = pad + (validLogs.length === 1 ? w / 2 : (i / (validLogs.length - 1)) * w);
    const y = pad + h - ((l[activeGrowthMetric] - minV) / (maxV - minV || 1)) * h;
    ctx.fillStyle = pointColor;
    ctx.beginPath();
    ctx.arc(x, y, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '11px sans-serif';
    const labelStr = activeGrowthMetric === 'weight'
      ? formatWeight(l.weight).replace(' ', '')
      : formatLength(l[activeGrowthMetric]).replace(' ', '');
    ctx.fillText(labelStr, x - 16, y - 8);
  });
}

// ===== 4. Milestones, Baby Teeth Chart & Solid Food Allergy =====
function toggleTooth(toothId) {
  const child = getActiveChild();
  if (!child) return;
  child.teethErupted = child.teethErupted || {};
  if (child.teethErupted[toothId]) {
    delete child.teethErupted[toothId];
    showToast('🦷 သွားမှတ်တမ်း ဖြုတ်လိုက်ပါပြီ');
  } else {
    child.teethErupted[toothId] = getLocalDateStr();
    showToast('🦷 သွားအသစ် စပေါက်ကြောင်း မှတ်သားပြီးပါပြီ');
  }
  saveStore();
  renderMilestones();
}

function renderBabyTeethChart(child) {
  const container = document.getElementById('babyTeethChart');
  const badge = document.getElementById('teethCountBadge');
  if (!container) return;
  const erupted = child.teethErupted || {};
  const count = Object.keys(erupted).length;
  if (badge) badge.textContent = `${count}/20 ချောင်း`;

  const renderRow = (list) => list.map(t => {
    const dateStr = erupted[t.id];
    return `
      <button type="button" class="tooth-btn ${dateStr ? 'erupted' : ''}" onclick="toggleTooth('${t.id}')" title="${dateStr || 'မပေါက်သေးပါ'}">
        <span>${dateStr ? '🦷' : '○'}</span>
        <span>${t.label}</span>
      </button>`;
  }).join('');

  container.innerHTML = `
    <div class="teeth-arch-label">▲ အပေါ်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
    <div class="teeth-row">${renderRow(UPPER_TEETH)}</div>
    <div class="teeth-row">${renderRow(LOWER_TEETH)}</div>
    <div class="teeth-arch-label">▼ အောက်သွားတန်း (ညာ ◄ ► ဘယ်)</div>
  `;
}

function renderMilestones() {
  const child = getActiveChild();
  if (!child) return;

  renderBabyTeethChart(child);

  document.getElementById('milestoneList').innerHTML = MILESTONES_DATA.map(m => {
    const done = !!child.milestonesDone[m.id];
    return `
      <div class="list-item">
        <div style="display:flex; gap:10px; align-items:flex-start; flex:1;">
          <input type="checkbox" class="check-box" ${done ? 'checked' : ''} onchange="toggleMilestone('${m.id}')" />
          <div>
            <div style="font-weight:700;">${m.age}</div>
            <div style="font-size:0.85rem; color:var(--muted);">${m.text}</div>
          </div>
        </div>
      </div>`;
  }).join('');

  const foods = child.foodTrials || [];
  document.getElementById('foodTrialList').innerHTML = foods.length === 0 ? '' : foods.map(f => {
    const badge = f.reaction === 'allergy'
      ? `<span class="badge badge-danger">🚨 ဓာတ်မတည့်ပါ</span>`
      : f.reaction === 'mild'
        ? `<span class="badge badge-warning">⚠️ အနည်းငယ်မတည့်</span>`
        : `<span class="badge badge-success">✅ အဆင်ပြေ</span>`;
    return `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.9rem;">🥣 ${f.name} · ${badge}</div>
          <div style="font-size:0.8rem; color:var(--muted);">${f.date}${f.note ? ' — ' + f.note : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteFoodTrial('${f.id}')">ဖျက်</button>
      </div>`;
  }).join('');

  document.getElementById('memoryList').innerHTML = (child.memoryNotes || []).map(n => `
    <div class="list-item">
      <div><strong>✨ ${n.date}:</strong> ${n.note}</div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteMemory('${n.id}')">ဖျက်</button>
    </div>`).join('') || '';
}

function toggleMilestone(id) {
  const child = getActiveChild();
  if (child.milestonesDone[id]) delete child.milestonesDone[id];
  else child.milestonesDone[id] = true;
  saveStore();
  renderMilestones();
  showToast('🌟 ဖွံ့ဖြိုးမှု မှတ်တိုင် သိမ်းပြီးပါပြီ');
}

function addFoodTrial() {
  const child = getActiveChild();
  const date = document.getElementById('fDate').value;
  const name = document.getElementById('fName').value.trim();
  const reaction = document.getElementById('fReaction').value;
  const note = document.getElementById('fNote').value.trim();
  if (!date || !name) {
    alert('ရက်စွဲနှင့် အစားအစာအမည် ဖြည့်ပါ။');
    return;
  }
  child.foodTrials = child.foodTrials || [];
  child.foodTrials.unshift({ id: 'ft_' + Date.now(), date, name, reaction, note });
  saveStore();
  document.getElementById('fName').value = '';
  document.getElementById('fNote').value = '';
  renderMilestones();
  showToast('🥣 ဖြည့်စွက်စာ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteFoodTrial(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.foodTrials = (child.foodTrials || []).filter(f => f.id !== id);
  saveStore();
  renderMilestones();
}

function addMemoryNote() {
  const child = getActiveChild();
  const date = document.getElementById('mDate').value;
  const note = document.getElementById('mNote').value.trim();
  if (!date || !note) {
    alert('နေ့စွဲနှင့် အကြောင်းအရာ ဖြည့်ပါ။');
    return;
  }
  child.memoryNotes = child.memoryNotes || [];
  child.memoryNotes.unshift({ id: 'mem_' + Date.now(), date, note });
  saveStore();
  document.getElementById('mNote').value = '';
  renderMilestones();
  showToast('📝 အမှတ်တရ မှတ်စု သိမ်းပြီးပါပြီ');
}

function deleteMemory(id) {
  if (!confirm('ဤအမှတ်တရ မှတ်စုကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.memoryNotes = (child.memoryNotes || []).filter(n => n.id !== id);
  saveStore();
  renderMilestones();
}

// ===== 5. Health, Doctor Visits, Medication Cooldown & Jaundice =====
function addDoctorVisit() {
  const child = getActiveChild();
  const date = document.getElementById('docDate').value;
  const docName = document.getElementById('docName').value.trim();
  const diag = document.getElementById('docDiag').value.trim();
  const followup = document.getElementById('docFollowup').value;
  if (!date || (!docName && !diag)) {
    alert('ရက်စွဲနှင့် ဆရာဝန်အမည် သို့မဟုတ် ရောဂါမှတ်ချက် ဖြည့်ပါ။');
    return;
  }
  child.doctorVisits = child.doctorVisits || [];
  child.doctorVisits.unshift({ id: 'doc_' + Date.now(), date, docName, diag, followup });
  saveStore();
  document.getElementById('docName').value = '';
  document.getElementById('docDiag').value = '';
  document.getElementById('docFollowup').value = '';
  renderHealth();
  renderDoctorFollowupBanner(child);
  showToast('🩺 ဆေးခန်းမှတ်တမ်း သိမ်းပြီးပါပြီ');
}

function deleteDoctorVisit(id) {
  if (!confirm('ဤဆေးခန်းမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.doctorVisits = (child.doctorVisits || []).filter(v => v.id !== id);
  saveStore();
  renderHealth();
  renderDoctorFollowupBanner(child);
}

function renderMedCooldown() {
  const banner = document.getElementById('medCooldownBanner');
  if (!banner) return;
  const child = getActiveChild();
  const medLogs = (child?.healthLogs || []).filter(h => h.cooldownHrs && h.cooldownHrs > 0 && h.med);
  if (medLogs.length === 0) {
    banner.innerHTML = '';
    return;
  }
  const latest = medLogs[0];
  const givenDate = new Date(latest.time.replace(' ', 'T'));
  const nextDoseDate = new Date(givenDate.getTime() + latest.cooldownHrs * 3600000);
  const diffMin = Math.round((nextDoseDate.getTime() - Date.now()) / 60000);
  const nextTimeStr = `${String(nextDoseDate.getHours()).padStart(2, '0')}:${String(nextDoseDate.getMinutes()).padStart(2, '0')}`;

  if (diffMin > 0) {
    const h = Math.floor(diffMin / 60);
    const m = diffMin % 60;
    banner.innerHTML = `
      <div class="cooldown-card">
        <div style="font-size:0.8rem; font-weight:700; color:var(--primary);">⏳ သောက်ဆေး Cooldown စောင့်ကြည့်ချက်</div>
        <div style="font-size:0.92rem; font-weight:700; margin-top:2px;">နောက်တစ်ကြိမ် ဆေးတိုက်ရန် ${h > 0 ? `${h} နာရီ ` : ''}${m} မိနစ် လိုပါသေးသည် (${nextTimeStr} မှတိုက်ရန်)</div>
        <div style="font-size:0.78rem; color:var(--muted);">နောက်ဆုံးတိုက်ခဲ့သည့်ဆေး: ${latest.med} (${latest.time.slice(11, 16)})</div>
      </div>`;
  } else {
    banner.innerHTML = `
      <div class="cooldown-card ready">
        <div style="font-size:0.82rem; font-weight:700; color:var(--success);">✅ ဆေးတိုက်ရန် သတ်မှတ်အချိန် (${latest.cooldownHrs} နာရီ) ပြည့်ပါပြီ</div>
        <div style="font-size:0.8rem; color:var(--muted);">လိုအပ်ပါက (${latest.med}) ထပ်မံတိုက်ကျွေးနိုင်ပါပြီ</div>
      </div>`;
  }
}

function addJaundiceLog() {
  const child = getActiveChild();
  const date = document.getElementById('jDate').value;
  const level = document.getElementById('jLevel').value;
  const note = document.getElementById('jNote').value.trim();
  if (!date) {
    alert('စစ်ဆေးသည့် ရက်စွဲ ရွေးပါ။');
    return;
  }
  child.jaundiceLogs = child.jaundiceLogs || [];
  child.jaundiceLogs.unshift({ id: 'j_' + Date.now(), date, level, note });
  saveStore();
  document.getElementById('jNote').value = '';
  renderHealth();
  showToast('☀️ အသားဝါ မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteJaundice(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.jaundiceLogs = (child.jaundiceLogs || []).filter(j => j.id !== id);
  saveStore();
  renderHealth();
}

function addHealthLog() {
  const child = getActiveChild();
  const time = document.getElementById('hTime').value.replace('T', ' ');
  let tempVal = parseFloat(document.getElementById('hTemp').value);
  const unit = (document.getElementById('hTempUnit') || { value: 'C' }).value;
  const med = document.getElementById('hMed').value.trim();
  const cooldownHrs = parseInt(document.getElementById('hCooldownHrs')?.value || '0', 10);

  if ((!tempVal && tempVal !== 0) && !med) {
    alert('ကိုယ်အပူချိန် သို့မဟုတ် ဆေးမှတ်တမ်း တစ်ခုခုဖြည့်ပါ။');
    return;
  }
  let tempF = null, tempC = null, displayTemp = null;
  if (!isNaN(tempVal)) {
    if (unit === 'C') {
      tempC = tempVal;
      tempF = +(tempVal * 9 / 5 + 32).toFixed(1);
      displayTemp = `${tempVal}°C (${tempF}°F)`;
    } else {
      tempF = tempVal;
      tempC = +((tempVal - 32) * 5 / 9).toFixed(1);
      displayTemp = `${tempVal}°F (${tempC}°C)`;
    }
  }
  child.healthLogs.unshift({ id: 'h_' + Date.now(), time, temp: tempF, tempC, unit, displayTemp, med, cooldownHrs });
  saveStore();
  document.getElementById('hTemp').value = '';
  document.getElementById('hMed').value = '';
  renderHealth();
  if (cooldownHrs > 0 && med) { scheduleNativeReminder(Date.now() % 100000, '💊 ဆေးတိုက်ချိန်တန်ပါပြီ', `${child.name} အတွက် ${med} တိုက်ကျွေးရန် အချိန်ရောက်ပါပြီ`, new Date(Date.now() + cooldownHrs * 3600000)); }
  showToast('💊 ကျန်းမာရေး မှတ်တမ်းသိမ်းပြီးပါပြီ');
}

function deleteHealth(id) {
  if (!confirm('ဤမှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.healthLogs = child.healthLogs.filter(h => h.id !== id);
  saveStore();
  renderHealth();
}

function renderHealth() {
  const child = getActiveChild();
  if (!child) return;

  renderMedCooldown();
  renderMomCare();
  renderEmergencyContacts();

  const docs = child.doctorVisits || [];
  const docEl = document.getElementById('doctorVisitList');
  if (docEl) {
    docEl.innerHTML = docs.length === 0 ? '' : docs.map(v => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">🩺 ${v.date} · ${v.docName || 'ဆေးခန်း'}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${v.diag || '-'} ${v.followup ? `· <span class="badge badge-info">ပြန်ပြရန်: ${v.followup}</span>` : ''}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteDoctorVisit('${v.id}')">ဖျက်</button>
      </div>`).join('');
  }

  const jLogs = child.jaundiceLogs || [];
  const jEl = document.getElementById('jaundiceList');
  if (jEl) {
    jEl.innerHTML = jLogs.length === 0 ? '' : jLogs.map(j => `
      <div class="list-item">
        <div>
          <div style="font-weight:700; font-size:0.88rem;">☀️ ${j.date} · ${j.level}</div>
          <div style="font-size:0.82rem; color:var(--muted);">${j.note || '-'}</div>
        </div>
        <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteJaundice('${j.id}')">ဖျက်</button>
      </div>`).join('');
  }

  document.getElementById('healthList').innerHTML = (child.healthLogs || []).length === 0
    ? `<div class="empty-state"><div class="icon">🤒</div><p>နေမကောင်းမှတ်တမ်း မရှိသေးပါ</p></div>`
    : (child.healthLogs || []).map(h => {
      const highFever = (h.temp && parseFloat(h.temp) >= 100.4) || (h.tempC && parseFloat(h.tempC) >= 38.0);
      const tempShow = h.displayTemp || (h.temp ? `${h.temp}°F` : '');
      return `
        <div class="list-item">
          <div>
            <div style="font-weight:700; font-size:0.9rem;">
              🕒 ${h.time}
              ${tempShow ? `<span class="badge ${highFever ? 'badge-danger' : 'badge-warning'}">🌡️ ${tempShow}</span>` : ''}
            </div>
            <div style="font-size:0.86rem; margin-top:2px;">${h.med || '-'} ${h.cooldownHrs ? `(${h.cooldownHrs} နာရီခြား)` : ''}</div>
          </div>
          <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteHealth('${h.id}')">ဖျက်</button>
        </div>`;
    }).join('');
  drawFeverChart(child?.healthLogs || []);
}

function drawFeverChart(logs) {
  const canvas = document.getElementById('feverChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const isDark = document.body.classList.contains('dark');
  const textColor = isDark ? '#94a3b8' : '#64748b';
  const tempLogs = logs.filter(l => l.temp != null || l.tempC != null).slice(0, 12).reverse();
  if (tempLogs.length === 0) {
    ctx.fillStyle = textColor;
    ctx.font = '12px sans-serif';
    ctx.fillText('ကိုယ်အပူချိန် မှတ်တမ်းထည့်ပါက အတက်အကျ ဂရပ်ပြသပါမည်', 32, H / 2);
    return;
  }
  const vals = tempLogs.map(l => l.tempC != null ? l.tempC : +((l.temp - 32) * 5 / 9).toFixed(1));
  const minV = Math.min(36.0, Math.floor(Math.min(...vals) - 0.5));
  const maxV = Math.max(39.5, Math.ceil(Math.max(...vals) + 0.5));
  const padL = 34, padR = 18, padT = 22, padB = 24;
  const cW = W - padL - padR, cH = H - padT - padB;

  const y38 = padT + cH - ((38.0 - minV) / (maxV - minV || 1)) * cH;
  ctx.strokeStyle = '#ef4444';
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(padL, y38); ctx.lineTo(padL + cW, y38); ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = '#ef4444'; ctx.font = '9px sans-serif'; ctx.fillText('38°C အဖျား', padL + 4, y38 - 3);

  ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5; ctx.beginPath();
  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  tempLogs.forEach((l, i) => {
    const x = padL + (tempLogs.length === 1 ? cW / 2 : (i / (tempLogs.length - 1)) * cW);
    const y = padT + cH - ((vals[i] - minV) / (maxV - minV || 1)) * cH;
    ctx.fillStyle = vals[i] >= 38.0 ? '#dc2626' : '#16a34a';
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = isDark ? '#f1f5f9' : '#1e293b';
    ctx.font = '10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`${vals[i]}°`, x, y - 7);
    ctx.fillStyle = textColor;
    ctx.fillText(l.time.slice(11, 16), x, H - 7);
  });
}

function updateDoseHint() {
  const el = document.getElementById('doseHint');
  if (!el) return;
  const child = getActiveChild();
  const logs = (child?.growthLogs || []).filter(l => l.weight != null);
  const latest = logs[logs.length - 1];
  if (!latest || !latest.weight) {
    el.textContent = 'ကိုယ်အလေးချိန် မှတ်တမ်းထည့်ပါ';
    return;
  }
  const w = latest.weight;
  const low = (w * 10).toFixed(0);
  const high = (w * 15).toFixed(0);
  const mlLow = ((w * 10) / 120 * 5).toFixed(1);
  const mlHigh = ((w * 15) / 120 * 5).toFixed(1);
  el.innerHTML = `<strong>${formatWeight(w)}</strong> → ခန့်မှန်း ${low}–${high} mg (120mg/5ml ဆေးရည် ${mlLow}–${mlHigh} ml) တစ်ကြိမ်`;
}

// ===== 6. Doctor Report, CSV Export & Direct Share =====
function buildReportHTML(child) {
  const vacRows = MYANMAR_VACCINES.map(v => `
    <tr>
      <td>${v.ageLabel}</td>
      <td>${v.name}</td>
      <td>${child.vaccinesDone[v.id] ? '✅ ထိုးပြီး (' + child.vaccinesDone[v.id] + ')' : '⏳ မထိုးရသေး'}</td>
    </tr>`).join('');

  const growthRows = (child.growthLogs || []).map(g => `
    <tr>
      <td>${g.date}</td>
      <td>${g.weight != null ? g.weight + ' kg' : '-'}</td>
      <td>${g.height != null ? g.height + ' cm' : '-'}</td>
      <td>${g.head != null ? g.head + ' cm' : '-'}</td>
    </tr>`).join('');

  const foodRows = (child.foodTrials || []).map(f => `
    <tr>
      <td>${f.date}</td>
      <td>${f.name}</td>
      <td>${f.reaction === 'allergy' ? '🚨 ဓာတ်မတည့်' : (f.reaction === 'mild' ? '⚠️ အနည်းငယ်မတည့်' : '✅ အဆင်ပြေ')}</td>
    </tr>`).join('');

  const healthRows = (child.healthLogs || []).map(h => `
    <tr>
      <td>${h.time}</td>
      <td>${h.displayTemp || (h.temp ? h.temp + '°F' : '-')}</td>
      <td>${h.med || '-'}</td>
    </tr>`).join('');

  const teethCount = Object.keys(child.teethErupted || {}).length;

  return `
    <h2 style="color:#0284c7; margin-bottom:6px;">👶 ရင်သွေးမှတ်တမ်း - ဆရာဝန်ပြသရန် အကျဉ်းချုပ်</h2>
    <p><strong>အမည်:</strong> ${child.name} | <strong>ကျား/မ:</strong> ${child.gender === 'boy' ? 'သား' : 'သမီး'} | <strong>မွေးနေ့:</strong> ${child.dob} (${calculateAgeText(child.dob)})</p>
    <p style="margin-bottom:10px;"><strong>သွေးအုပ်စု:</strong> ${child.blood} | <strong>မွေးစ ကိုယ်အလေးချိန်:</strong> ${child.birthWeight || '-'} kg | <strong>သွားပေါက်:</strong> ${teethCount}/20 ချောင်း | <strong>ဓာတ်မတည့်မှု:</strong> ${child.allergy}</p>

    <h4>၁။ ကာကွယ်ဆေးထိုး မှတ်တမ်း (မြန်မာ EPI)</h4>
    <table><tr><th>အသက်</th><th>ကာကွယ်ဆေး</th><th>အခြေအနေ</th></tr>${vacRows}</table>

    <h4>၂။ ကြီးထွားမှု တိုင်းတာချက် မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>ကိုယ်အလေးချိန်</th><th>အရပ်</th><th>ဦးခေါင်းလုံးပတ်</th></tr>${growthRows || '<tr><td colspan="4">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>၃။ ဖြည့်စွက်စာနှင့် ဓာတ်မတည့်မှု မှတ်တမ်း</h4>
    <table><tr><th>ရက်စွဲ</th><th>အစားအစာ</th><th>အခြေအနေ</th></tr>${foodRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>

    <h4>၄။ အဖျားနှင့် ဆေးတိုက်မှတ်တမ်း</h4>
    <table><tr><th>အချိန်</th><th>ကိုယ်အပူချိန်</th><th>ဆေး / လက္ခဏာ</th></tr>${healthRows || '<tr><td colspan="3">မှတ်တမ်းမရှိပါ</td></tr>'}</table>
  `;
}

function buildPlainSummaryText(child) {
  const doneVacs = MYANMAR_VACCINES.filter(v => child.vaccinesDone[v.id]).map(v => `${v.ageLabel} (${child.vaccinesDone[v.id]})`).join(', ') || 'မရှိသေး';
  const latestG = (child.growthLogs || []).slice(-1)[0];
  const gText = latestG ? `${latestG.date}: ${latestG.weight || '-'}kg / ${latestG.height || '-'}cm` : 'မရှိသေး';
  const allergies = (child.foodTrials || []).filter(f => f.reaction !== 'ok').map(f => f.name).join(', ') || child.allergy;
  return `👶 ရင်သွေးမှတ်တမ်း - ${child.name}
မွေးနေ့: ${child.dob} (${calculateAgeText(child.dob)})
သွေးအုပ်စု: ${child.blood} | ဓာတ်မတည့်မှု: ${allergies}
💉 ထိုးပြီးကာကွယ်ဆေး: ${doneVacs}
📏 နောက်ဆုံးကြီးထွားမှု: ${gText}`;
}

function openReportModal() {
  const child = getActiveChild();
  if (!child) return;
  document.getElementById('reportPreviewContent').innerHTML = buildReportHTML(child);
  document.getElementById('reportModal').classList.add('open');
}

function closeReportModal() {
  document.getElementById('reportModal').classList.remove('open');
}

async function shareReport() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.share) {
    try {
      await navigator.share({ title: `${child.name} - ကျန်းမာရေးမှတ်တမ်း`, text });
      return;
    } catch (e) {}
  }
  copyReportText();
}

function triggerAndroidSafeDownload(contentStr, mimeType, fileName) {
  const encoded = encodeURIComponent(contentStr);
  const dataUri = `data:${mimeType};charset=utf-8,${encoded}`;
  const a = document.createElement('a');
  a.href = dataUri;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function downloadReportFile() {
  const child = getActiveChild();
  if (!child) return;
  const fullHtml = `<!DOCTYPE html><html lang="my"><head><meta charset="UTF-8"><title>${child.name} - ကျန်းမာရေးမှတ်တမ်း</title>
  <style>body{font-family:'Pyidaungsu',sans-serif;padding:20px;color:#1e293b}table{width:100%;border-collapse:collapse;margin:8px 0 16px;font-size:13px}th,td{border:1px solid #cbd5e1;padding:7px;text-align:left}th{background:#f1f5f9}</style>
  </head><body>${buildReportHTML(child)}</body></html>`;
  triggerAndroidSafeDownload(fullHtml, 'text/html', `${child.name}-report-${getLocalDateStr()}.html`);
  alert('အစီရင်ခံစာ HTML ဖိုင်သိမ်းဆည်းပြီးပါပြီ (Downloads ဖိုဒါထဲတွင် ကြည့်နိုင်ပါသည်)။');
}

function exportCSVReport() {
  const child = getActiveChild();
  if (!child) return;
  let rows = [['Category', 'Date/Time', 'Item/Type', 'Details']];
  (child.dailyLogs || []).forEach(d => rows.push(['Daily', d.time, d.type, d.detail || '']));
  (child.growthLogs || []).forEach(g => rows.push(['Growth', g.date, 'Measurement', `Weight:${g.weight || ''}kg Height:${g.height || ''}cm Head:${g.head || ''}cm`]));
  (child.healthLogs || []).forEach(h => rows.push(['Health', h.time, h.displayTemp || '', h.med || '']));
  (child.foodTrials || []).forEach(f => rows.push(['Food', f.date, f.name, `${f.reaction} ${f.note || ''}`]));
  (child.doctorVisits || []).forEach(v => rows.push(['DoctorVisit', v.date, v.docName || '', `${v.diag || ''} Followup:${v.followup || ''}`]));

  const csvContent = '\uFEFF' + rows.map(r => r.map(c => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n');
  triggerAndroidSafeDownload(csvContent, 'text/csv', `${child.name}-records-${getLocalDateStr()}.csv`);
  showToast('📊 Excel (.CSV) ဖိုင် ထုတ်ယူပြီးပါပြီ');
}

function copyReportText() {
  const child = getActiveChild();
  if (!child) return;
  const text = buildPlainSummaryText(child);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    alert('အစီရင်ခံစာ စာသားကို Copy ကူးပြီးပါပြီ။');
  }
}

// ===== Settings & Backup =====
function openSettings() {
  applySettingsUI();
  document.getElementById('settingsModal').classList.add('open');
}
function closeSettings() {
  document.getElementById('settingsModal').classList.remove('open');
}

function toggleDarkMode() {
  store.settings.dark = document.getElementById('darkToggle').checked;
  saveStore();
  applySettingsUI();
  renderGrowth();
  renderDaily();
}

function setWeightUnit(unit) {
  store.settings.weightUnit = unit;
  saveStore();
  applySettingsUI();
  renderGrowth();
  updateDoseHint();
}
function setLengthUnit(unit) {
  store.settings.lengthUnit = unit;
  saveStore();
  applySettingsUI();
  renderGrowth();
}

function markBackupDone() {
  store.lastBackupAt = getLocalDateStr();
  saveStore();
  applySettingsUI();
  checkBackupReminder();
}

async function shareBackup() {
  const dataStr = JSON.stringify(store);
  if (navigator.share) {
    try {
      await navigator.share({ title: `BabyCare Backup (${getLocalDateStr()})`, text: dataStr });
      markBackupDone();
      return;
    } catch (e) {}
  }
  copyBackupText();
}

function exportBackup() {
  const dataStr = JSON.stringify(store, null, 2);
  triggerAndroidSafeDownload(dataStr, 'application/json', `babycare-backup-${getLocalDateStr()}.json`);
  markBackupDone();
  alert('Backup ဖိုင် သိမ်းဆည်းရန် လုပ်ဆောင်ပြီးပါပြီ။');
}

function copyBackupText() {
  const dataStr = JSON.stringify(store);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(dataStr)
      .then(() => {
        markBackupDone();
        alert('Backup ကုဒ်အားလုံးကို Copy ကူးပြီးပါပြီ။ Notes သို့မဟုတ် Saved Messages ထဲတွင် Paste ချပြီး သိမ်းထားနိုင်ပါသည်။');
      })
      .catch(() => fallbackCopyText(dataStr));
  } else {
    fallbackCopyText(dataStr);
  }
}

function fallbackCopyText(str) {
  const box = document.getElementById('pasteBackupBox');
  const ta = document.getElementById('backupTextarea');
  box.style.display = 'block';
  ta.value = str;
  ta.select();
  document.execCommand('copy');
  markBackupDone();
  alert('Backup ကုဒ်ကို အောက်ပါအကွက်ထဲတွင် ပြသထားပြီး Copy ကူးပြီးပါပြီ။');
}

function togglePasteBackupBox() {
  const box = document.getElementById('pasteBackupBox');
  box.style.display = box.style.display === 'none' ? 'block' : 'none';
  if (box.style.display === 'block') {
    document.getElementById('backupTextarea').value = '';
    document.getElementById('backupTextarea').focus();
  }
}

function applyImportedStore(data) {
  if (!data || !data.children || !Array.isArray(data.children)) {
    alert('Backup ဖိုင်ပုံစံ မမှန်ကန်ပါ။');
    return;
  }
  if (!confirm('လက်ရှိ မှတ်တမ်းအားလုံးကို Backup ဒေတာဖြင့် အစားထိုးမည်။ သေချာပါသလား?')) return;
  store = data;
  if (!store.settings) store.settings = { dark: false, weightUnit: 'kg', lengthUnit: 'cm', pinCode: null };
  if (!store.emergencyContacts) store.emergencyContacts = [];
  if (!store.momCareLogs) store.momCareLogs = [];
  if (!store.momWaterByDate) store.momWaterByDate = {};
  if (!store.activeChildId && store.children.length) store.activeChildId = store.children[0].id;
  saveStore();
  applySettingsUI();
  closeSettings();
  if (store.children.length === 0) openChildModal(true);
  else renderAll();
  alert('ဒေတာ ပြန်သွင်းခြင်း အောင်မြင်ပါပြီ ✅');
}

function importBackup(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      applyImportedStore(JSON.parse(e.target.result));
    } catch (err) {
      alert('ဖိုင် ဖတ်မရပါ။ မှန်ကန်သော JSON Backup ဖိုင် ဟုတ်/မဟုတ် စစ်ဆေးပါ။');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function importBackupFromText() {
  const raw = document.getElementById('backupTextarea').value.trim();
  if (!raw) {
    alert('Backup JSON စာသားကို အရင် Paste ချပါ။');
    return;
  }
  try {
    applyImportedStore(JSON.parse(raw));
  } catch (err) {
    alert('ကုဒ်ပုံစံ မမှန်ကန်ပါ။ စာသား အစအဆုံး အပြည့်အစုံ ပါ/မပါ ပြန်စစ်ပါ။');
  }
}


// ===== Baby Expense & Budget Tracker =====
function addExpenseLog() {
  const child = getActiveChild();
  if (!child) return;
  const category = document.getElementById('expCat').value;
  const amount = parseFloat(document.getElementById('expAmount').value);
  const date = document.getElementById('expDate').value || getLocalDateStr();
  const note = document.getElementById('expNote').value.trim();

  if (isNaN(amount) || amount <= 0) {
    alert('ကုန်ကျငွေ ပမာဏ မှန်ကန်စွာ ဖြည့်ပါ။');
    return;
  }
  child.expenseLogs = child.expenseLogs || [];
  child.expenseLogs.unshift({ id: 'exp_' + Date.now(), date, category, amount, note });
  saveStore();
  document.getElementById('expAmount').value = '';
  document.getElementById('expNote').value = '';
  renderExpenses();
  showToast(`💰 အသုံးစရိတ် (${amount.toLocaleString()} ကျပ်) သိမ်းပြီးပါပြီ`);
}

function deleteExpenseLog(id) {
  if (!confirm('ဤအသုံးစရိတ် မှတ်တမ်းကို ဖျက်ရန် သေချာပါသလား?')) return;
  const child = getActiveChild();
  child.expenseLogs = (child.expenseLogs || []).filter(e => e.id !== id);
  saveStore();
  renderExpenses();
}

function renderExpenses() {
  const child = getActiveChild();
  if (!child) return;
  const logs = child.expenseLogs || [];
  const thisMonth = getLocalDateStr().slice(0, 7);
  const monthLogs = logs.filter(e => e.date.startsWith(thisMonth));
  const monthTotal = monthLogs.reduce((s, e) => s + (e.amount || 0), 0);

  const badge = document.getElementById('monthlyExpenseBadge');
  if (badge) badge.textContent = `ဒီလ: ${monthTotal.toLocaleString()} ကျပ်`;

  const catTotals = {};
  monthLogs.forEach(e => {
    catTotals[e.category] = (catTotals[e.category] || 0) + e.amount;
  });
  const breakBox = document.getElementById('expenseBreakdownBox');
  if (breakBox) {
    const keys = Object.keys(catTotals);
    breakBox.innerHTML = keys.length === 0 ? '' : `<div class="expense-summary-pills">${keys.map(k => `<span class="exp-pill">${k}: ${catTotals[k].toLocaleString()} ကျပ်</span>`).join('')}</div>`;
  }

  const listEl = document.getElementById('expenseList');
  if (!listEl) return;
  listEl.innerHTML = logs.length === 0 ? '' : logs.slice(0, 15).map(e => `
    <div class="list-item">
      <div>
        <div style="font-weight:700; font-size:0.86rem;">${e.category} · <span style="color:var(--primary);">${e.amount.toLocaleString()} ကျပ်</span></div>
        <div style="font-size:0.78rem; color:var(--muted);">${e.date}${e.note ? ' — ' + e.note : ''}</div>
      </div>
      <button class="btn-sm" style="background:#fee2e2; color:var(--danger);" onclick="deleteExpenseLog('${e.id}')">ဖျက်</button>
    </div>`).join('');
}

// ===== .ICS Calendar Export for Vaccines & Doctor Follow-ups =====
function exportVaccinesToICS() {
  const child = getActiveChild();
  if (!child) return;
  let lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//YinthwayHmatTan//Myanmar BabyCare v5//MY',
    'CALSCALE:GREGORIAN'
  ];

  const formatICSDate = (dateStr) => dateStr.replace(/-/g, '');

  MYANMAR_VACCINES.forEach(v => {
    if (child.vaccinesDone[v.id]) return;
    const due = addMonthsToDate(child.dob, v.ageMonths);
    const dt = formatICSDate(due);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${child.id}-${v.id}@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:💉 ${child.name} - ကာကွယ်ဆေးထိုးရန် (${v.ageLabel})`,
      `DESCRIPTION:${v.name} ထိုးရမည့်ရက်စွဲ ဖြစ်ပါသည်။`,
      'BEGIN:VALARM',
      'TRIGGER:-P1D',
      'ACTION:DISPLAY',
      'DESCRIPTION:မနက်ဖြန် ကာကွယ်ဆေးထိုးရန် ရှိပါသည်',
      'END:VALARM',
      'END:VEVENT'
    );
  });

  (child.doctorVisits || []).forEach(doc => {
    if (!doc.followup) return;
    const dt = formatICSDate(doc.followup);
    lines.push(
      'BEGIN:VEVENT',
      `UID:${doc.id}-followup@yinthwayhmattan`,
      `DTSTART;VALUE=DATE:${dt}`,
      `DTEND;VALUE=DATE:${dt}`,
      `SUMMARY:🩺 ${child.name} - ဆေးခန်းပြန်ပြရန် (${doc.docName || 'ဆေးခန်း'})`,
      `DESCRIPTION:${doc.diag || 'ဆရာဝန် ရက်ချိန်း'}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  triggerAndroidSafeDownload(lines.join('\r\n'), 'text/calendar', `${child.name}-vaccines-calendar.ics`);
  showToast('📅 ပြက္ခဒိန် (.ICS) ဖိုင် ထုတ်ပြီးပါပြီ! ဖွင့်ပြီး Calendar ထဲ Save ပါ');
}

// ===== Smart Family Sync (Merge Father & Mother Logs without overwriting) =====
function mergeArraysById(existingArr = [], incomingArr = []) {
  const map = new Map();
  existingArr.forEach(item => { if (item && item.id) map.set(item.id, item); });
  incomingArr.forEach(item => { if (item && item.id && !map.has(item.id)) map.set(item.id, item); });
  return Array.from(map.values());
}

function mergeFamilyStore(incoming) {
  if (!incoming || !incoming.children || !Array.isArray(incoming.children)) {
    alert('Backup ဖိုင်ပုံစံ မမှန်ကန်ပါ။');
    return;
  }
  let addedLogsCount = 0;

  incoming.children.forEach(incChild => {
    let localChild = store.children.find(c =>
      c.id === incChild.id || (c.name === incChild.name && c.dob === incChild.dob)
    );
    if (!localChild) {
      store.children.push(incChild);
      addedLogsCount += (incChild.dailyLogs?.length || 0);
    } else {
      const prevDaily = localChild.dailyLogs?.length || 0;
      localChild.dailyLogs = mergeArraysById(localChild.dailyLogs, incChild.dailyLogs)
        .sort((a, b) => new Date(b.time.replace(' ', 'T')) - new Date(a.time.replace(' ', 'T')));
      addedLogsCount += Math.max(0, localChild.dailyLogs.length - prevDaily);

      localChild.growthLogs = mergeArraysById(localChild.growthLogs, incChild.growthLogs)
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      localChild.healthLogs = mergeArraysById(localChild.healthLogs, incChild.healthLogs);
      localChild.foodTrials = mergeArraysById(localChild.foodTrials, incChild.foodTrials);
      localChild.doctorVisits = mergeArraysById(localChild.doctorVisits, incChild.doctorVisits);
      localChild.jaundiceLogs = mergeArraysById(localChild.jaundiceLogs, incChild.jaundiceLogs);
      localChild.memoryNotes = mergeArraysById(localChild.memoryNotes, incChild.memoryNotes);
      localChild.expenseLogs = mergeArraysById(localChild.expenseLogs, incChild.expenseLogs);
      localChild.stockItems = mergeArraysById(localChild.stockItems, incChild.stockItems);
      localChild.vaccinesDone = { ...(localChild.vaccinesDone || {}), ...(incChild.vaccinesDone || {}) };
      localChild.milestonesDone = { ...(localChild.milestonesDone || {}), ...(incChild.milestonesDone || {}) };
      localChild.teethErupted = { ...(localChild.teethErupted || {}), ...(incChild.teethErupted || {}) };
    }
  });

  store.emergencyContacts = mergeArraysById(store.emergencyContacts, incoming.emergencyContacts);
  store.momCareLogs = mergeArraysById(store.momCareLogs, incoming.momCareLogs);

  saveStore();
  closeSettings();
  renderAll();
  alert(`👨‍👩‍👧 မိသားစု မှတ်တမ်း ပေါင်းစည်းခြင်း အောင်မြင်ပါပြီ! (မှတ်တမ်းအသစ် ${addedLogsCount} ခု ထပ်တိုးပေါင်းထည့်ပြီးပါပြီ)`);
}

function mergeFamilyBackupFile(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      mergeFamilyStore(JSON.parse(e.target.result));
    } catch (err) {
      alert('ဖိုင် ဖတ်မရပါ။ မှန်ကန်သော JSON Backup ဖိုင် ဟုတ်/မဟုတ် စစ်ဆေးပါ။');
    }
  };
  reader.readAsText(file);
  event.target.value = '';
}

function mergeFamilyBackupFromText() {
  const raw = document.getElementById('backupTextarea').value.trim();
  if (!raw) {
    alert('Backup JSON စာသားကို အရင် Paste ချပါ။');
    return;
  }
  try {
    mergeFamilyStore(JSON.parse(raw));
  } catch (err) {
    alert('ကုဒ်ပုံစံ မမှန်ကန်ပါ။');
  }
}


// ===== Voice-to-Log Quick Entry (Burmese & English Speech Recognition) =====
function parseSpokenLogText(spokenRaw) {
  const txt = spokenRaw.trim();
  const lower = txt.toLowerCase();
  const numMatch = txt.match(/(\d+(\.\d+)?)/);
  const numVal = numMatch ? parseFloat(numMatch[1]) : null;

  if (lower.includes('နို့ဘူး') || lower.includes('မီလီ') || lower.includes('ml') || lower.includes('bottle')) {
    const ml = numVal || 90;
    return { type: 'နို့ဘူးတိုက်', detail: `${ml} ml (အသံမှတ်တမ်း)`, bottleMl: ml };
  }
  if (lower.includes('မိခင်နို့') || lower.includes('နို့တိုက်') || lower.includes('breast') || lower.includes('nurse')) {
    const side = lower.includes('ဘယ်') ? 'ဘယ်' : (lower.includes('ညာ') ? 'ညာ' : 'နှစ်ဘက်');
    const mins = numVal ? `${numVal} မိနစ်` : 'အမြန်မှတ်တမ်း';
    return { type: 'မိခင်နို့တိုက်', detail: `${side} — ${mins} (အသံမှတ်တမ်း)`, bottleMl: 0 };
  }
  if (lower.includes('ဝမ်း') || lower.includes('poop') || lower.includes('dirty')) {
    return { type: 'ဆီး/ဝမ်း', detail: 'ဝမ်း (Dirty) (အဝါရောင် (ပုံမှန်)) (အသံမှတ်တမ်း)', bottleMl: 0 };
  }
  if (lower.includes('ဆီး') || lower.includes('pee') || lower.includes('wet')) {
    return { type: 'ဆီး/ဝမ်း', detail: 'ဆီး (Wet) (အသံမှတ်တမ်း)', bottleMl: 0 };
  }
  if (lower.includes('နိုး') || lower.includes('wake')) {
    return { type: 'နိုးထချိန်', detail: 'ကလေး အိပ်ရာနိုးပြီ (အသံမှတ်တမ်း)', bottleMl: 0 };
  }
  if (lower.includes('အိပ်') || lower.includes('sleep')) {
    const sleepMin = numVal ? (numVal <= 12 ? Math.round(numVal * 60) : Math.round(numVal)) : 60;
    return { type: 'အိပ်ချိန်', detail: `ကြာချိန် - ${sleepMin} မိနစ် (အသံမှတ်တမ်း)`, sleepMin };
  }
  if (lower.includes('ဖြည့်စွက်စာ') || lower.includes('ထမင်း') || lower.includes('ဆန်ပြုတ်') || lower.includes('food')) {
    return { type: 'ဖြည့်စွက်စာ', detail: `${txt} (အသံမှတ်တမ်း)`, bottleMl: 0 };
  }
  return { type: 'မိခင်နို့တိုက်', detail: `${txt} (အသံမှတ်တမ်း)`, bottleMl: 0 };
}

function startVoiceQuickLog() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const banner = document.getElementById('voiceStatusBanner');
  const btn = document.getElementById('voiceLogBtn');

  if (!SpeechRec) {
    const manualSpoken = prompt('အသံစနစ် မပံ့ပိုးပါသဖြင့် စာရိုက်ထည့်ပါ (ဥပမာ - နို့ဘူး 90 ml သို့မဟုတ် ဆီးသွားပြီ):');
    if (manualSpoken && manualSpoken.trim()) {
      const parsed = parseSpokenLogText(manualSpoken);
      saveVoiceParsedEntry(parsed, manualSpoken);
    }
    return;
  }

  const recognition = new SpeechRec();
  recognition.lang = 'my-MM';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  btn?.classList.add('voice-listening');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = '🎙️ နားထောင်နေပါသည်... (ဥပမာ - "နို့ဘူး ၉၀ မီလီ"၊ "ဆီးသွားပြီ"၊ "အိပ်ပြီ")';
  }

  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    const parsed = parseSpokenLogText(transcript);
    saveVoiceParsedEntry(parsed, transcript);
  };

  recognition.onerror = () => {
    if (banner) banner.textContent = '⚠️ အသံမဖမ်းမိပါ။ ထပ်မံကြိုးစားကြည့်ပါ။';
    btn?.classList.remove('voice-listening');
  };

  recognition.onend = () => {
    btn?.classList.remove('voice-listening');
  };

  try {
    recognition.start();
  } catch (e) {
    btn?.classList.remove('voice-listening');
  }
}

function saveVoiceParsedEntry(parsed, rawText) {
  const child = getActiveChild();
  if (!child) return;
  const nowStr = getLocalDateTimeStr().replace('T', ' ');
  child.dailyLogs.unshift({
    id: 'd_' + Date.now(),
    type: parsed.type,
    time: nowStr,
    detail: parsed.detail,
    rawDetail: rawText,
    sleepMin: parsed.sleepMin || 0,
    bottleMl: parsed.bottleMl || 0
  });
  saveStore();
  renderDaily();
  const banner = document.getElementById('voiceStatusBanner');
  if (banner) {
    banner.style.display = 'block';
    banner.textContent = `✅ မှတ်တမ်းသွင်းပြီး: "${rawText}" → ${parsed.type}`;
  }
  showToast(`🎙️ ${parsed.type} မှတ်တမ်းသွင်းပြီးပါပြီ`);
}

// ===== Offline QR Code & Compact Family Sync =====
let qrCameraStream = null;
let qrScanTimer = null;

function buildCompactSyncPayload() {
  const child = getActiveChild();
  if (!child) return '{}';
  const compact = {
    v: 6,
    c: {
      id: child.id,
      name: child.name,
      dob: child.dob,
      gender: child.gender,
      blood: child.blood,
      allergy: child.allergy,
      dailyLogs: (child.dailyLogs || []).slice(0, 15),
      growthLogs: (child.growthLogs || []).slice(-5),
      healthLogs: (child.healthLogs || []).slice(0, 5),
      vaccinesDone: child.vaccinesDone || {}
    }
  };
  return 'BC6:' + JSON.stringify(compact);
}

// Deterministic 2D Matrix QR-style Encoder for Offline Visual Transfer
function drawDeterministicMatrixQR(canvas, text) {
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, size, size);

  const modules = 33;
  const cell = Math.floor((size - 24) / modules);
  const offset = Math.floor((size - cell * modules) / 2);

  // Convert text to bit stream
  let bits = [];
  for (let i = 0; i < text.length; i++) {
    const code = text.charCodeAt(i) & 0xff;
    for (let b = 7; b >= 0; b--) bits.push((code >> b) & 1);
  }
  if (bits.length === 0) bits = [1, 0, 1, 0];

  const isFinder = (r, c) => {
    return (r < 7 && c < 7) || (r < 7 && c >= modules - 7) || (r >= modules - 7 && c < 7);
  };

  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const dark = r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4);
        ctx.fillStyle = dark ? '#0f172a' : '#ffffff';
        ctx.fillRect(offset + (c0 + c) * cell, offset + (r0 + r) * cell, cell, cell);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, modules - 7);
  drawFinder(modules - 7, 0);

  let bitIdx = 0;
  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      if (isFinder(r, c)) continue;
      const bit = bits[bitIdx % bits.length] ^ ((r + c) % 2);
      bitIdx++;
      ctx.fillStyle = bit ? '#0f172a' : '#ffffff';
      ctx.fillRect(offset + c * cell, offset + r * cell, cell, cell);
    }
  }
}

function openQrSyncModal() {
  closeSettings();
  const payload = buildCompactSyncPayload();
  const canvas = document.getElementById('familyQrCanvas');
  if (canvas) drawDeterministicMatrixQR(canvas, payload);
  const infoEl = document.getElementById('qrPayloadInfo');
  if (infoEl) infoEl.textContent = `လတ်တလော မှတ်တမ်းအနှစ်ချုပ် (${payload.length} bytes) အဆင်သင့်ဖြစ်ပါပြီ`;
  document.getElementById('qrScanStatus').textContent = '';
  document.getElementById('qrSyncModal').classList.add('open');
}

function closeQrSyncModal() {
  if (qrScanTimer) { clearInterval(qrScanTimer); qrScanTimer = null; }
  if (qrCameraStream) {
    qrCameraStream.getTracks().forEach(t => t.stop());
    qrCameraStream = null;
  }
  const vid = document.getElementById('qrVideoPreview');
  if (vid) vid.style.display = 'none';
  document.getElementById('qrSyncModal').classList.remove('open');
}

function copyCompactSyncCode() {
  const payload = buildCompactSyncPayload();
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(payload).then(() => showToast('📋 Sync ကုဒ် Copy ကူးပြီးပါပြီ'));
  } else {
    prompt('အောက်ပါ Sync ကုဒ်ကို Copy ကူးပါ-', payload);
  }
}

async function scanQrWithCamera() {
  const statusEl = document.getElementById('qrScanStatus');
  const video = document.getElementById('qrVideoPreview');

  if (!('BarcodeDetector' in window) || !navigator.mediaDevices?.getUserMedia) {
    const pasted = prompt('တစ်ဖက်ဖုန်းမှ Copy ကူးထားသော Sync ကုဒ် (BC6:...) သို့မဟုတ် JSON ကို Paste ချပါ-');
    if (pasted) processIncomingSyncText(pasted);
    return;
  }

  try {
    qrCameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    video.srcObject = qrCameraStream;
    video.style.display = 'block';
    await video.play();
    statusEl.textContent = '📷 တစ်ဖက်ဖုန်း၏ QR Code ကို ကင်မရာရှေ့တွင် ပြပါ...';

    const detector = new BarcodeDetector({ formats: ['qr_code'] });
    qrScanTimer = setInterval(async () => {
      try {
        const barcodes = await detector.detect(video);
        if (barcodes && barcodes.length > 0) {
          const rawVal = barcodes[0].rawValue;
          closeQrSyncModal();
          processIncomingSyncText(rawVal);
        }
      } catch (e) {}
    }, 500);
  } catch (err) {
    statusEl.textContent = '⚠️ ကင်မရာ ဖွင့်ခွင့်မရပါ။ Sync ကုဒ် Copy/Paste ဖြင့် အသုံးပြုပါ။';
  }
}

function processIncomingSyncText(rawText) {
  const cleaned = rawText.trim();
  try {
    if (cleaned.startsWith('BC6:')) {
      const obj = JSON.parse(cleaned.slice(4));
      if (obj && obj.c) {
        mergeFamilyStore({ children: [obj.c] });
        return;
      }
    }
    mergeFamilyStore(JSON.parse(cleaned));
  } catch (e) {
    alert('Sync ကုဒ် ပုံစံ မမှန်ကန်ပါ။');
  }
}

window.onload = init;

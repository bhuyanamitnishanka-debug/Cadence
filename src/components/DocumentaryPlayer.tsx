import { ChangeEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Clapperboard,
  Download,
  Film,
  Languages,
  Maximize2,
  Music,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Sparkles,
  Upload,
  Volume2,
  VolumeX,
} from 'lucide-react';

type LangCode = 'en' | 'hi' | 'or';
type SourceMode = 'film' | 'cinematic' | 'animated' | 'custom';

type SceneType =
  | 'intro'
  | 'morning'
  | 'river'
  | 'stone'
  | 'tracking'
  | 'hunt'
  | 'sharing'
  | 'night'
  | 'snow'
  | 'longwalk'
  | 'shelter'
  | 'healing'
  | 'spring'
  | 'strangers'
  | 'meeting'
  | 'remains';

interface StoryChapter {
  index: number;
  startSec: number;
  timeRange: string;
  title: Record<LangCode, string>;
  caption: Record<LangCode, string>;
  skyTop: string;
  skyBottom: string;
  groundColor: string;
  mountainFar: string;
  mountainNear: string;
  sceneType: SceneType;
}

const CHAPTER_DURATION_SEC = 45;
const DEFAULT_VIDEO_SRC = './assets/aistudio/neanderthal-story_050f0ee7.mp4';
const CINEMATIC_VIDEO_SRC = './assets/aistudio/cadence-neanderthal-narrated-cinematic_d3e4aa18.mp4';
const ORIGINAL_SCORE_SRC = './assets/aistudio/cadence-original-score_4e5394f5.wav';
const NARRATION_TRACK_SRC = './assets/aistudio/cadence-narration_18254c56.wav';

interface CinematicScene {
  index: number;
  timeRange: string;
  startSec: number;
  title: string;
  summary: string;
}

const CINEMATIC_SCENES: CinematicScene[] = [
  {
    index: 0,
    timeRange: '00:00 – 00:09',
    startSec: 0,
    title: 'Before History Had a Name',
    summary: 'Opening framing card introducing deep prehistoric time before written records.',
  },
  {
    index: 1,
    timeRange: '00:09 – 00:19',
    startSec: 9,
    title: 'Ira of the Valley',
    summary: 'An imagined Neanderthal girl and her small band some fifty thousand years ago.',
  },
  {
    index: 2,
    timeRange: '00:19 – 00:29',
    startSec: 19,
    title: 'Learning the Land',
    summary: 'Reading valley pathways, fresh tracks, water sources, and seasonal terrain.',
  },
  {
    index: 3,
    timeRange: '00:29 – 00:39',
    startSec: 29,
    title: 'Tools and Cooperation',
    summary: 'Stone-knapping lessons and collective survival built on shared effort.',
  },
  {
    index: 4,
    timeRange: '00:39 – 00:49',
    startSec: 39,
    title: 'Knowledge Passed On',
    summary: 'Intergenerational care, hearth maintenance, and plant knowledge across the band.',
  },
  {
    index: 5,
    timeRange: '00:49 – 00:59',
    startSec: 49,
    title: 'A Changing World',
    summary: 'Climate shifts, long migrations, and encounters with modern human groups.',
  },
  {
    index: 6,
    timeRange: '00:59 – 01:09',
    startSec: 59,
    title: 'What the Evidence Can Tell Us',
    summary: 'Distinguishing imagined narrative characters from stones, bones, hearths, and ancient DNA.',
  },
  {
    index: 7,
    timeRange: '01:09 – 01:17',
    startSec: 69,
    title: 'Cadence Closing Sequence',
    summary: 'Cadence Documentary Theatre closing card connecting ancient memory to modern inquiry.',
  },
];

const LANG_OPTIONS: { code: LangCode; label: string }[] = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'हिन्दी' },
  { code: 'or', label: 'ଓଡ଼ିଆ' },
];

const UI_TEXT: Record<
  LangCode,
  {
    originalFilm: string;
    cinematicShort: string;
    animatedStoryboard: string;
    uploadVideo: string;
    replaceVideo: string;
    voiceOn: string;
    voiceMute: string;
    previous: string;
    next: string;
    play: string;
    pause: string;
    restoreOriginal: string;
    fullScreen: string;
    chaptersHeading: string;
    chaptersNote: string;
    odiaFallbackNote: string;
    cinematicHeading: string;
    cinematicNote: string;
    cinematicAudioHeading: string;
    scoreLabel: string;
    narrationLabel: string;
    downloadWav: string;
    cinematicProductionNote: string;
  }
> = {
  en: {
    originalFilm: 'Original Film',
    cinematicShort: 'Cinematic Short (1:17)',
    animatedStoryboard: 'Animated Storyboard',
    uploadVideo: 'Upload Video',
    replaceVideo: 'Replace Video',
    voiceOn: 'AI Voice: ON',
    voiceMute: 'AI Voice: MUTED',
    previous: 'Previous',
    next: 'Next',
    play: 'Play',
    pause: 'Pause',
    restoreOriginal: 'Restore original film',
    fullScreen: 'Full screen',
    chaptersHeading: 'Chapters & Scene Jump Index',
    chaptersNote:
      'Imagined narrative grounded in archaeological evidence · Synced subtitles & AI voiceover',
    odiaFallbackNote:
      'No native Odia system voice found on this device — showing full Odia subtitles with Hindi speech fallback.',
    cinematicHeading: '8-Scene Cinematic Outline (01:17)',
    cinematicNote:
      'Baked-in audio track · Browser AI voiceover is paused automatically to avoid overlap',
    cinematicAudioHeading: 'Standalone Audio Stems (WAV)',
    scoreLabel: 'Original Instrumental Score',
    narrationLabel: 'Narration Track (English)',
    downloadWav: 'Download WAV',
    cinematicProductionNote:
      'Production disclosure: This 77.5-second narrated short uses an offline synthetic English voice and an original computer-generated instrumental score. Story characters are imagined illustrations informed by archaeological and genetic research—not literal historical portraits.',
  },
  hi: {
    originalFilm: 'मूल फ़िल्म',
    cinematicShort: 'सिनेमैटिक शॉर्ट (1:17)',
    animatedStoryboard: 'एनिमेटेड स्टोरीबोर्ड',
    uploadVideo: 'वीडियो अपलोड',
    replaceVideo: 'वीडियो बदलें',
    voiceOn: 'AI आवाज़: चालू',
    voiceMute: 'AI आवाज़: म्यूट',
    previous: 'पिछला',
    next: 'अगला',
    play: 'चलाएँ',
    pause: 'रोकें',
    restoreOriginal: 'मूल फ़िल्म लौटाएँ',
    fullScreen: 'पूर्ण स्क्रीन',
    chaptersHeading: 'अध्याय और दृश्य सूची',
    chaptersNote:
      'पुरातत्व प्रमाणों पर आधारित काल्पनिक कहानी · उपशीर्षक और AI वॉइस नैरेशन सहित',
    odiaFallbackNote:
      'इस डिवाइस पर ओडिया वॉइस उपलब्ध नहीं है — ओडिया उपशीर्षक के साथ हिन्दी वॉइस उपयोग की जा रही है।',
    cinematicHeading: '8-दृश्य सिनेमैटिक रूपरेखा (01:17)',
    cinematicNote:
      'वीडियो में पहले से ऑडियो मौजूद है · ओवरलैप रोकने के लिए ब्राउज़र AI आवाज़ स्वतः रोकी गई है',
    cinematicAudioHeading: 'अलग ऑडियो ट्रैक (WAV)',
    scoreLabel: 'मूल वाद्य संगीत (Score)',
    narrationLabel: 'नैरेशन ट्रैक (अंग्रेज़ी)',
    downloadWav: 'WAV डाउनलोड',
    cinematicProductionNote:
      'प्रोडक्शन सूचना: इस 77.5-सेकंड के शॉर्ट वीडियो में ऑफ़लाइन सिंथेटिक अंग्रेज़ी आवाज़ और कंप्यूटर-जनित मूल वाद्य संगीत का उपयोग किया गया है। कहानी के पात्र पुरातत्व व आनुवंशिक शोध से प्रेरित काल्पनिक चित्रण हैं।',
  },
  or: {
    originalFilm: 'ମୂଳ ଫିଲ୍ମ',
    cinematicShort: 'ସିନେମାଟିକ୍ ସର୍ଟ (1:17)',
    animatedStoryboard: 'ଆନିମେଟେଡ୍ ଷ୍ଟୋରିବୋର୍ଡ',
    uploadVideo: 'ଭିଡିଓ ଅପଲୋଡ୍',
    replaceVideo: 'ଭିଡିଓ ବଦଳାନ୍ତୁ',
    voiceOn: 'AI ସ୍ୱର: ଅନ୍',
    voiceMute: 'AI ସ୍ୱର: ମ୍ୟୁଟ୍',
    previous: 'ପୂର୍ବବର୍ତ୍ତୀ',
    next: 'ପରବର୍ତ୍ତୀ',
    play: 'ଚଲାନ୍ତୁ',
    pause: 'ଅଟକାନ୍ତୁ',
    restoreOriginal: 'ମୂଳ ଫିଲ୍ମ ଫେରାନ୍ତୁ',
    fullScreen: 'ପୂର୍ଣ୍ଣ ସ୍କ୍ରିନ୍',
    chaptersHeading: 'ଅଧ୍ୟାୟ ଏବଂ ଦୃଶ୍ୟ ସୂଚୀ',
    chaptersNote:
      'ପ୍ରତ୍ନତତ୍ତ୍ୱ ପ୍ରମାଣ ଉପରେ ଆଧାରିତ କାଳ୍ପନିକ କାହାଣୀ · ସବ୍‌ଟାଇଟଲ୍ ଓ AI ଭଏସ୍ ନ୍ୟାରେସନ୍ ସହିତ',
    odiaFallbackNote:
      'ଏହି ଡିଭାଇସ୍‌ରେ ଓଡ଼ିଆ ଭଏସ୍ ଉପଲବ୍ଧ ନାହିଁ — ସମ୍ପୂର୍ଣ୍ଣ ଓଡ଼ିଆ ସବ୍‌ଟାଇଟଲ୍ ସହିତ ହିନ୍ଦୀ ସ୍ୱର ବାଜୁଛି।',
    cinematicHeading: '8-ଦୃଶ୍ୟ ସିନେମାଟିକ୍ ସୂଚୀ (01:17)',
    cinematicNote:
      'ଭିଡିଓରେ ପୂର୍ବରୁ ଅଡିଓ ଅଛି · ଦ୍ୱିତୀୟ ସ୍ୱର ନ ବାଜିବା ପାଇଁ ବ୍ରାଉଜର୍ AI ଭଏସ୍ ସ୍ୱୟଂ ବନ୍ଦ ରହେ',
    cinematicAudioHeading: 'ପୃଥକ୍ ଅଡିଓ ଟ୍ରାକ୍ (WAV)',
    scoreLabel: 'ମୂଳ ବାଦ୍ୟ ସଙ୍ଗୀତ (Score)',
    narrationLabel: 'ନ୍ୟାରେସନ୍ ଟ୍ରାକ୍ (ଇଂରାଜୀ)',
    downloadWav: 'WAV ଡାଉନଲୋଡ୍',
    cinematicProductionNote:
      'ପ୍ରଡକ୍ସନ୍ ସୂଚନା: ଏହି 77.5-ସେକେଣ୍ଡ୍‌ର ସିନେମାଟିକ୍ ସର୍ଟରେ ଅଫଲାଇନ୍ ସିନ୍ଥେଟିକ୍ ଇଂରାଜୀ ସ୍ୱର ଏବଂ କମ୍ପ୍ୟୁଟର୍-ସୃଷ୍ଟ ମୂଳ ବାଦ୍ୟ ସଙ୍ଗୀତ ବ୍ୟବହାର ହୋଇଛି। ଚରିତ୍ରଗୁଡ଼ିକ ପ୍ରତ୍ନତତ୍ତ୍ୱ ଓ ଜେନେଟିକ୍ ଗବେଷଣା ଉପରେ ଆଧାରିତ କାଳ୍ପନିକ ଚିତ୍ରଣ।',
  },
};

const STORY_CHAPTERS: StoryChapter[] = [
  {
    index: 0,
    startSec: 0,
    timeRange: '00:00 – 00:45',
    title: {
      en: 'Ira of the Valley',
      hi: 'घाटी की इरा',
      or: 'ଉପତ୍ୟକାର ଇରା',
    },
    caption: {
      en: 'This is an imagined story, built around what archaeology suggests. Meet Ira, a Neanderthal girl, some fifty thousand years ago.',
      hi: 'यह एक काल्पनिक कहानी है, जो पुरातत्व के प्रमाणों पर आधारित है। मिलिए इरा से—लगभग पचास हजार साल पहले की एक निएंडरथल लड़की।',
      or: 'ଏହା ପ୍ରତ୍ନତତ୍ତ୍ୱର ପ୍ରମାଣ ଉପରେ ଆଧାରିତ ଏକ କାଳ୍ପନିକ କାହାଣୀ। ପ୍ରାୟ ପଚାଶ ହଜାର ବର୍ଷ ପୂର୍ବର ଜଣେ ନିଏଣ୍ଡରଥାଲ୍ ବାଳିକା ଇରାଙ୍କୁ ଭେଟନ୍ତୁ।',
    },
    skyTop: '#d4864b',
    skyBottom: '#e5a46c',
    groundColor: '#4c462e',
    mountainFar: '#8c6b47',
    mountainNear: '#6d5034',
    sceneType: 'intro',
  },
  {
    index: 1,
    startSec: 45,
    timeRange: '00:45 – 01:30',
    title: {
      en: 'Morning',
      hi: 'सुबह',
      or: 'ସକାଳ',
    },
    caption: {
      en: 'Ira wakes beside the last warm embers. Her grandmother, Ama, feeds the fire with dry wood. Their band is small. Everyone has work to do.',
      hi: 'इरा आग के आखिरी गर्म अंगारों के पास जागती है। उसकी दादी, आमा, सूखी लकड़ियों से आग को जलाए रखती हैं। उनका कबीला छोटा है और हर किसी के पास काम है।',
      or: 'ଇରା ନିଆଁର ଶେଷ ଉଷୁମ ଅଙ୍ଗାର ପାଖରେ ନିଦରୁ ଉଠେ। ତା’ର ଜେଜେମାଆ ଆମା ଶୁଖିଲା କାଠ ପକାଇ ନିଆଁ ଜଳାଇ ରଖନ୍ତି। ସେମାନଙ୍କ ଦଳ ଛୋଟ ଏବଂ ସମସ୍ତଙ୍କର କାମ ଅଛି।',
    },
    skyTop: '#db8a4c',
    skyBottom: '#e6a063',
    groundColor: '#463f2a',
    mountainFar: '#866341',
    mountainNear: '#65492f',
    sceneType: 'morning',
  },
  {
    index: 2,
    startSec: 90,
    timeRange: '01:30 – 02:15',
    title: {
      en: 'The River',
      hi: 'नदी',
      or: 'ନଦୀ',
    },
    caption: {
      en: 'They walk to the river for water and good stone. Ama turns each cobble over in her hands. Not every stone will break the way she wants.',
      hi: 'वे पानी और अच्छे पत्थरों की तलाश में नदी तक जाते हैं। आमा हर पत्थर को अपने हाथों में घुमाकर परखती हैं—हर पत्थर वैसा नहीं टूटता जैसा वह चाहती हैं।',
      or: 'ସେମାନେ ପାଣି ଏବଂ ଭଲ ପଥର ଖୋଜିବାକୁ ନଦୀ କୂଳକୁ ଯାଆନ୍ତି। ଆମା ପ୍ରତିଟି ପଥରକୁ ହାତରେ ଓଲଟାଇ ପରଖନ୍ତି—ସବୁ ପଥର ତାଙ୍କ ଇଚ୍ଛା ଅନୁସାରେ ଭାଙ୍ଗେ ନାହିଁ।',
    },
    skyTop: '#6aa2be',
    skyBottom: '#98c3d6',
    groundColor: '#36583b',
    mountainFar: '#7fa193',
    mountainNear: '#5e8475',
    sceneType: 'river',
  },
  {
    index: 3,
    startSec: 135,
    timeRange: '02:15 – 03:00',
    title: {
      en: 'The Stone Lesson',
      hi: 'पत्थर का सबक',
      or: 'ପଥରର ଶିକ୍ଷା',
    },
    caption: {
      en: 'Ama shapes a core before striking the flake. Ira tries. Her first stone shatters. Ama laughs, and hands her another.',
      hi: 'तेज धार निकालने से पहले आमा पत्थर के मूल हिस्से को आकार देती हैं। इरा कोशिश करती है, पर उसका पहला पत्थर बिखर जाता है। आमा हँसती हैं और उसे दूसरा पत्थर देती हैं।',
      or: 'ତୀକ୍ଷ୍ଣ ଧାର ବାହାର କରିବା ପୂର୍ବରୁ ଆମା ପଥରକୁ ଆକାର ଦିଅନ୍ତି। ଇରା ଚେଷ୍ଟା କରେ, କିନ୍ତୁ ତା’ର ପ୍ରଥମ ପଥର ଭାଙ୍ଗି ଚୁରମାର ହୋଇଯାଏ। ଆମା ହସିଦେଇ ଆଉ ଏକ ପଥର ଦିଅନ୍ତି।',
    },
    skyTop: '#71aac6',
    skyBottom: '#a0c8da',
    groundColor: '#375a3d',
    mountainFar: '#84a597',
    mountainNear: '#628778',
    sceneType: 'stone',
  },
  {
    index: 4,
    startSec: 180,
    timeRange: '03:00 – 03:45',
    title: {
      en: 'Reading the Ground',
      hi: 'ज़मीन के निशान पढ़ना',
      or: 'ମାଟିର ଚିହ୍ନ ପଢ଼ିବା',
    },
    caption: {
      en: "Ira's father kneels beside fresh tracks. Deer passed here not long ago. Knowing the land is as vital as any spear.",
      hi: 'इरा के पिता ताज़ा पदचिह्नों के पास झुकते हैं। कुछ ही देर पहले यहाँ से हिरण गुज़रे हैं। ज़मीन की समझ किसी भी भाले जितनी ही ज़रूरी है।',
      or: 'ଇରାର ବାପା ତାଜା ପାଦଚିହ୍ନ ପାଖରେ ଆଣ୍ଠେଇ ବସନ୍ତି। କିଛି ସମୟ ପୂର୍ବରୁ ଏଠାରୁ ହରିଣ ଯାଇଛନ୍ତି। ମାଟିକୁ ଚିହ୍ନିବା ଯେକୌଣସି ବର୍ଚ୍ଛା ଭଳି ଅତ୍ୟନ୍ତ ଜରୁରୀ।',
    },
    skyTop: '#6ca4c0',
    skyBottom: '#95c0d4',
    groundColor: '#335339',
    mountainFar: '#7d9e90',
    mountainNear: '#5c8172',
    sceneType: 'tracking',
  },
  {
    index: 5,
    startSec: 225,
    timeRange: '03:45 – 04:30',
    title: {
      en: 'The Hunt',
      hi: 'शिकार',
      or: 'ଶିକାର',
    },
    caption: {
      en: 'The hunters move together and keep low. Each one watches the others as closely as the prey. A hunt can feed them for days, or end with nothing.',
      hi: 'शिकारी झुककर एक साथ आगे बढ़ते हैं। हर कोई शिकार के साथ-साथ अपने साथियों पर भी नज़र रखता है। एक शिकार उन्हें कई दिनों तक भोजन दे सकता है, या खाली हाथ लौटना पड़ सकता है।',
      or: 'ଶିକାରୀମାନେ ନଇଁକି ଏକାଠି ଆଗକୁ ବଢ଼ନ୍ତି। ପ୍ରତ୍ୟେକେ ଶିକାର ସହିତ ନିଜ ସାଥୀମାନଙ୍କ ଉପରେ ମଧ୍ୟ ନଜର ରଖନ୍ତି। ଗୋଟିଏ ଶିକାର ସେମାନଙ୍କୁ ଅନେକ ଦିନ ଖାଦ୍ୟ ଦେଇପାରେ।',
    },
    skyTop: '#649cb8',
    skyBottom: '#8db8cc',
    groundColor: '#2f4e35',
    mountainFar: '#76988b',
    mountainNear: '#567a6c',
    sceneType: 'hunt',
  },
  {
    index: 6,
    startSec: 270,
    timeRange: '04:30 – 05:15',
    title: {
      en: 'Sharing',
      hi: 'साझा भोजन',
      or: 'ବାଣ୍ଟି ଖାଇବା',
    },
    caption: {
      en: 'Tonight there is meat, marrow and roasted roots. The oldest and youngest eat too. Sharing keeps the whole band alive.',
      hi: 'आज रात भोजन में मांस, बोन-मैरो (हड्डी का मज्जा) और भुनी हुई जड़ें हैं। सबसे बुजुर्ग और सबसे छोटे भी खाते हैं। मिल-बाँटकर खाना पूरे कबीले को जीवित रखता है।',
      or: 'ଆଜି ରାତିରେ ମାଂସ, ବୋନ୍-ମ୍ୟାରୋ ଏବଂ ପୋଡ଼ା କନ୍ଦମୂଳ ଅଛି। ସବୁଠାରୁ ବୟସ୍କ ଏବଂ ଛୋଟ ପିଲାମାନେ ମଧ୍ୟ ଖାଆନ୍ତି। ବାଣ୍ଟି ଖାଇବା ପୂରା ଦଳକୁ ବଞ୍ଚାଇ ରଖେ।',
    },
    skyTop: '#d38044',
    skyBottom: '#e09a5f',
    groundColor: '#4a412b',
    mountainFar: '#836140',
    mountainNear: '#63472d',
    sceneType: 'sharing',
  },
  {
    index: 7,
    startSec: 315,
    timeRange: '05:15 – 06:00',
    title: {
      en: 'Night Stories',
      hi: 'रात की कहानियाँ',
      or: 'ରାତିର କାହାଣୀ',
    },
    caption: {
      en: 'We do not know what their language sounded like. So imagine gestures, voices and shadows. Ira falls asleep listening.',
      hi: 'हम नहीं जानते कि उनकी भाषा कैसी सुनाई देती थी। इसलिए इशारों, आवाज़ों और परछाइयों की कल्पना कीजिए। इरा सुनते-सुनते सो जाती है।',
      or: 'ସେମାନଙ୍କ ଭାଷା କିପରି ଶୁଣାଯାଉଥିଲା ଆମେ ଜାଣୁନା। ତେଣୁ ଇଙ୍ଗିତ, ସ୍ୱର ଏବଂ ଛାଇର କଳ୍ପନା କରନ୍ତୁ। ଇରା ଶୁଣୁଶୁଣୁ ଶୋଇପଡ଼େ।',
    },
    skyTop: '#0b1428',
    skyBottom: '#162544',
    groundColor: '#1b2620',
    mountainFar: '#212f45',
    mountainNear: '#182233',
    sceneType: 'night',
  },
  {
    index: 8,
    startSec: 360,
    timeRange: '06:00 – 06:45',
    title: {
      en: 'First Snow',
      hi: 'पहली बर्फबारी',
      or: 'ପ୍ରଥମ ବରଫପାତ',
    },
    caption: {
      en: 'The cold arrives early this year. Hides are scraped and wrapped around shoulders. The herds are moving, and the band must follow.',
      hi: 'इस साल ठंड जल्दी आ गई है। जानवरों की खाल को साफ करके कंधों पर लपेटा जाता है। हिरणों के झुंड आगे बढ़ रहे हैं, और कबीले को भी उनके पीछे चलना होगा।',
      or: 'ଏବର୍ଷ ଶୀତ ଶୀଘ୍ର ଆସିଯାଇଛି। ପଶୁଙ୍କ ଚମଡ଼ାକୁ ସଫା କରି କାନ୍ଧରେ ଘୋଡ଼ାଯାଏ। ପଶୁପଲ ଆଗକୁ ବଢ଼ୁଛନ୍ତି, ଏବଂ ଦଳକୁ ମଧ୍ୟ ସେମାନଙ୍କ ପଛେ ପଛେ ଯିବାକୁ ହେବ।',
    },
    skyTop: '#93aec4',
    skyBottom: '#bdd0de',
    groundColor: '#dbe5ec',
    mountainFar: '#a8bac9',
    mountainNear: '#8da1b2',
    sceneType: 'snow',
  },
  {
    index: 9,
    startSec: 405,
    timeRange: '06:45 – 07:30',
    title: {
      en: 'The Long Walk',
      hi: 'लंबा सफर',
      or: 'ଲମ୍ବା ଯାତ୍ରା',
    },
    caption: {
      en: 'Ama walks more slowly than before. No one leaves her behind. Fossil bones show some Neanderthals survived serious injuries.',
      hi: 'आमा पहले से धीमे चलती हैं, लेकिन कोई उन्हें पीछे नहीं छोड़ता। जीवाश्म हड्डियाँ दिखाती हैं कि निएंडरथल मानव गंभीर चोटों के बाद भी अपनों की देखभाल से जीवित रहते थे।',
      or: 'ଆମା ଆଗ ଅପେକ୍ଷା ଧୀରେ ଚାଲନ୍ତି, କିନ୍ତୁ କେହି ତାଙ୍କୁ ପଛରେ ଛାଡ଼ନ୍ତି ନାହିଁ। ଜୀବାଶ୍ମ ହାଡ଼ରୁ ଜଣାପଡ଼େ ଯେ ନିଏଣ୍ଡରଥାଲ୍ ମାନବମାନେ ଗୁରୁତର ଆଘାତ ପରେ ମଧ୍ୟ ବଞ୍ଚି ରହୁଥିଲେ।',
    },
    skyTop: '#8aa5bc',
    skyBottom: '#b4c7d6',
    groundColor: '#d4dfe8',
    mountainFar: '#9eb1c1',
    mountainNear: '#8398aa',
    sceneType: 'longwalk',
  },
  {
    index: 10,
    startSec: 450,
    timeRange: '07:30 – 08:15',
    title: {
      en: 'Shelter',
      hi: 'गुफा की शरण',
      or: 'ଗୁମ୍ଫାର ଆଶ୍ରୟ',
    },
    caption: {
      en: 'A rock shelter breaks the wind. Old ash shows others have rested here before. Ira helps to wake a new fire.',
      hi: 'चट्टान की एक गुफा बर्फीली हवा को रोकती है। पुरानी राख बताती है कि पहले भी लोग यहाँ रुके थे। इरा नई आग जलाने में मदद करती है।',
      or: 'ପଥରର ଏକ ଗୁମ୍ଫା ଥଣ୍ଡା ପବନକୁ ଅଟକାଏ। ପୁରୁଣା ପାଉଁଶ ସୂଚାଏ ଯେ ପୂର୍ବରୁ ମଧ୍ୟ ଅନ୍ୟମାନେ ଏଠାରେ ବିଶ୍ରାମ ନେଇଥିଲେ। ଇରା ନୂଆ ନିଆଁ ଜଳାଇବାରେ ସାହାଯ୍ୟ କରେ।',
    },
    skyTop: '#241812',
    skyBottom: '#3c281e',
    groundColor: '#2f2119',
    mountainFar: '#32241c',
    mountainNear: '#231812',
    sceneType: 'shelter',
  },
  {
    index: 11,
    startSec: 495,
    timeRange: '08:15 – 09:00',
    title: {
      en: 'Healing',
      hi: 'औषधीय उपचार',
      or: 'ଔଷଧୀୟ ଚିକିତ୍ସା',
    },
    caption: {
      en: "Her father's arm is hurt. Ama brings plants she has known all her life. How much Neanderthals knew of medicine is still studied.",
      hi: 'इरा के पिता के हाथ में चोट लगी है। आमा वे औषधीय पौधे लाती हैं जिन्हें वह जीवन भर से जानती हैं। निएंडरथल मानव चिकित्सा के बारे में कितना जानते थे, इस पर आज भी शोध जारी है।',
      or: 'ଇରାର ବାପାଙ୍କ ହାତରେ ଆଘାତ ଲାଗିଛି। ଆମା ସେହି ଔଷଧୀୟ ଗଛପତ୍ର ଆଣନ୍ତି ଯାହାକୁ ସେ ସାରା ଜୀବନ ଜାଣିଆସିଛନ୍ତି। ନିଏଣ୍ଡରଥାଲ୍ ମାନବଙ୍କ ଚିକିତ୍ସା ଜ୍ଞାନ ଉପରେ ଆଜି ବି ଗବେଷଣା ଚାଲିଛି।',
    },
    skyTop: '#261a14',
    skyBottom: '#3f2b20',
    groundColor: '#32231a',
    mountainFar: '#35261e',
    mountainNear: '#261a14',
    sceneType: 'healing',
  },
  {
    index: 12,
    startSec: 540,
    timeRange: '09:00 – 09:45',
    title: {
      en: 'Spring',
      hi: 'वसंत का आगमन',
      or: 'ବସନ୍ତର ଆଗମନ',
    },
    caption: {
      en: 'The ice loosens and the birds return. Ira now shapes a flake of her own. It is not perfect, but it cuts.',
      hi: 'बर्फ पिघलने लगती है और पक्षी लौट आते हैं। इरा अब खुद पत्थर का एक तेज औजार बनाती है। यह पूरी तरह सही नहीं है, लेकिन यह काट सकता है।',
      or: 'ବରଫ ତରଳିବାକୁ ଲାଗେ ଏବଂ ପକ୍ଷୀମାନେ ଫେରିଆସନ୍ତି। ଇରା ଏବେ ନିଜେ ପଥରର ଏକ ଧାରୁଆ ଅସ୍ତ୍ର ତିଆରି କରେ। ଏହା ସମ୍ପୂର୍ଣ୍ଣ ନିଖୁଣ ନହେଲେ ବି କାଟିପାରେ।',
    },
    skyTop: '#6fa7c2',
    skyBottom: '#9dc6d9',
    groundColor: '#395e3f',
    mountainFar: '#82a596',
    mountainNear: '#608878',
    sceneType: 'spring',
  },
  {
    index: 13,
    startSec: 585,
    timeRange: '09:45 – 10:30',
    title: {
      en: 'Strangers',
      hi: 'अजनबी लोग',
      or: 'ଅଜଣା ଲୋକ',
    },
    caption: {
      en: 'One morning there is smoke across the valley. These people look a little different. They are modern humans. Both sides watch, and wait.',
      hi: 'एक सुबह घाटी के पार धुआँ उठता दिखाई देता है। ये लोग थोड़े अलग दिखते हैं—ये आधुनिक मानव (Homo sapiens) हैं। दोनों समूह एक-दूसरे को देखते हैं और प्रतीक्षा करते हैं।',
      or: 'ଦିନେ ସକାଳେ ଉପତ୍ୟକା ଆରପଟେ ଧୂଆଁ ଦେଖାଯାଏ। ଏହି ଲୋକମାନେ ଟିକେ ଅଲଗା ଦେଖାଯାଆନ୍ତି—ସେମାନେ ଆଧୁନିକ ମଣିଷ। ଉଭୟ ପକ୍ଷ ପରସ୍ପରକୁ ଦେଖନ୍ତି ଏବଂ ଅପେକ୍ଷା କରନ୍ତି।',
    },
    skyTop: '#d7864a',
    skyBottom: '#e5a36a',
    groundColor: '#4a432d',
    mountainFar: '#886743',
    mountainNear: '#684d32',
    sceneType: 'strangers',
  },
  {
    index: 14,
    startSec: 630,
    timeRange: '10:30 – 11:15',
    title: {
      en: 'Meeting',
      hi: 'मिलन',
      or: 'ମିଳନ',
    },
    caption: {
      en: 'Such meetings really happened, though not exactly like this. Some led to children of both peoples. Their descendants carried Neanderthal DNA onward.',
      hi: 'ऐसी मुलाकातें वास्तव में हुई थीं। कुछ मिलनों से दोनों मानव समूहों की संतानें हुईं, जिनके वंशजों ने निएंडरथल DNA को आगे की पीढ़ियों तक पहुँचाया।',
      or: 'ଏପରି ସାକ୍ଷାତ ପ୍ରକୃତରେ ଘଟିଥିଲା। କିଛି ମିଳନରୁ ଉଭୟ ଗୋଷ୍ଠୀର ସନ୍ତାନ ଜନ୍ମ ହେଲେ, ଯେଉଁମାନଙ୍କ ବଂଶଧରମାନେ ନିଏଣ୍ଡରଥାଲ୍ DNA କୁ ଆଗକୁ ବହନ କଲେ।',
    },
    skyTop: '#0d172c',
    skyBottom: '#182848',
    groundColor: '#1d2821',
    mountainFar: '#24344d',
    mountainNear: '#1a2538',
    sceneType: 'meeting',
  },
  {
    index: 15,
    startSec: 675,
    timeRange: '11:15 – 12:00',
    title: {
      en: 'What Remains',
      hi: 'जो शेष रह गया',
      or: 'ଯାହା ଅବଶିଷ୍ଟ ରହିଲା',
    },
    caption: {
      en: 'Neanderthals vanished about forty thousand years ago. Stones, bones, hearths and genes remain. In many people alive today, a little of that story continues.',
      hi: 'लगभग चालीस हजार साल पहले निएंडरथल विलुप्त हो गए। उनके पत्थर, हड्डियाँ, चूल्हे और जीन शेष रह गए। आज जीवित करोड़ों लोगों में उस कहानी का एक अंश अब भी जारी है।',
      or: 'ପ୍ରାୟ ଚାଳିଶ ହଜାର ବର୍ଷ ପୂର୍ବେ ନିଏଣ୍ଡରଥାଲ୍ ମାନବ ବିଲୁପ୍ତ ହୋଇଗଲେ। ପଥର, ହାଡ଼, ଚୁଲି ଏବଂ ଜିନ୍ ରହିଗଲା। ଆଜି ବଞ୍ଚିଥିବା ଅନେକ ମଣିଷଙ୍କ ଭିତରେ ସେହି କାହାଣୀର ଅଂଶ ଏବେ ବି ଜୀବିତ ଅଛି।',
    },
    skyTop: '#091121',
    skyBottom: '#121f39',
    groundColor: '#18221e',
    mountainFar: '#1d2a3f',
    mountainNear: '#141d2c',
    sceneType: 'remains',
  },
];

const TOTAL_DURATION_SEC = STORY_CHAPTERS.length * CHAPTER_DURATION_SEC;

function formatClock(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function getSpeechLangTag(lang: LangCode): string {
  if (lang === 'hi') return 'hi-IN';
  if (lang === 'or') return 'or-IN';
  return 'en-IN';
}

interface HomininFigureProps {
  x: number;
  y: number;
  scale?: number;
  role: 'ama' | 'ira' | 'father' | 'hunter' | 'sapiens';
  hasSpear?: boolean;
  hasFlint?: boolean;
  injuredArm?: boolean;
  wearingHide?: boolean;
  facingLeft?: boolean;
  walkingPhase?: number;
}

function HomininFigure({
  x,
  y,
  scale = 1,
  role,
  hasSpear,
  hasFlint,
  injuredArm,
  wearingHide,
  facingLeft,
  walkingPhase = 0,
}: HomininFigureProps) {
  const isSapiens = role === 'sapiens';
  const skinColor = isSapiens ? '#945f3f' : '#734a31';
  const tunicColor = wearingHide
    ? '#d2c6b6'
    : isSapiens
      ? '#3d5141'
      : role === 'ama'
        ? '#4d3726'
        : '#5f422d';
  const hairColor = role === 'ama' ? '#9ca3af' : '#1c1815';
  const dir = facingLeft ? -1 : 1;
  const stride = Math.sin(walkingPhase) * 4.5;

  return (
    <g transform={`translate(${x}, ${y}) scale(${dir * scale}, ${scale})`}>
      {hasSpear && (
        <g transform={`rotate(${stride * 0.4}, 14, -18)`}>
          <line
            x1="15"
            y1="-72"
            x2="24"
            y2="40"
            stroke="#3a2416"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon
            points="15,-82 10.5,-69 19.5,-69"
            fill="#cbd5e1"
            stroke="#334155"
            strokeWidth="0.7"
          />
        </g>
      )}

      <ellipse cx="0" cy="43" rx={isSapiens ? 14 : 16} ry="3.5" fill="#000000" opacity="0.28" />

      <path
        d={`M-4,12 L${-9 - stride},41 L${-2 - stride},41 L3,13 Z`}
        fill={skinColor}
        opacity="0.88"
      />
      <path
        d={`M3,12 L${9 + stride},41 L${16 + stride},41 L10,13 Z`}
        fill={skinColor}
      />

      <path
        d={
          isSapiens
            ? 'M-11,-22 Q0,-26 11,-22 L13,17 L-13,17 Z'
            : 'M-14.5,-22 Q0,-28 14.5,-22 L17,17 L-17,17 Z'
        }
        fill={tunicColor}
        stroke="#241911"
        strokeWidth="1.2"
      />
      <path
        d={wearingHide ? 'M-15,-21 Q0,-13 15,-21 L16,5 Q0,10 -16,5 Z' : 'M-13,-22 Q0,-16 13,-22'}
        fill={wearingHide ? '#e2d8ca' : 'none'}
        stroke={wearingHide ? '#a7967f' : '#a89680'}
        strokeWidth={wearingHide ? '1.2' : '3'}
        strokeLinecap="round"
      />

      <path
        d={`M-11,-18 L${-19 + stride * 0.7},5 L${-14 + stride * 0.7},7 L-7,-14 Z`}
        fill={skinColor}
        opacity="0.88"
      />

      {injuredArm ? (
        <g>
          <path
            d="M11,-16 L18,-1 L3,6 L1,-1 Z"
            fill="#84a98c"
            stroke="#2d6a4f"
            strokeWidth="1.1"
          />
          <path d="M-1,-16 L11,-4" stroke="#d8cfc0" strokeWidth="1.8" opacity="0.85" />
        </g>
      ) : (
        <path
          d={`M11,-18 L${20 - stride * 0.7},2 L${15 - stride * 0.7},5 L8,-14 Z`}
          fill={skinColor}
        />
      )}

      {hasFlint && (
        <polygon
          points={`17,${-1 - stride * 0.5} 24,${2 - stride * 0.5} 20,${8 - stride * 0.5} 14,${4 - stride * 0.5}`}
          fill="#94a3b8"
          stroke="#1e293b"
          strokeWidth="0.8"
        />
      )}

      <circle cx="0" cy="-35" r={isSapiens ? 9.5 : 10.5} fill={skinColor} />
      <path
        d="M-10,-36 C-12,-48 12,-48 10,-36 C11,-30 8,-25 4,-26 C1,-32 -6,-32 -9,-27 Z"
        fill={hairColor}
      />
      {role === 'ama' && <circle cx="-11" cy="-39" r="4.5" fill={hairColor} />}
      {!isSapiens && (
        <path d="M2,-37 L11.5,-36" stroke="#241911" strokeWidth="2.4" strokeLinecap="round" />
      )}
      <circle cx="6.2" cy="-33.2" r="1.1" fill="#1c1815" />
    </g>
  );
}

function DeerSilhouette({
  x,
  y,
  scale = 1,
  tint = '#5e3d28',
}: {
  x: number;
  y: number;
  scale?: number;
  tint?: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="32" cy="40" rx="22" ry="3" fill="#000000" opacity="0.22" />
      <path
        d="M12,18 L12,38 M22,19 L21,38 M42,19 L43,38 M50,18 L52,38"
        stroke={tint}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <ellipse cx="32" cy="14" rx="22" ry="10" fill={tint} />
      <path d="M47,9 L58,-10 L65,-9 L55,14 Z" fill={tint} />
      <ellipse cx="64" cy="-11" rx="8" ry="4.5" fill={tint} />
      <path
        d="M60,-15 L56,-26 M58,-20 L53,-22 M62,-15 L60,-27 M61,-21 L65,-24"
        stroke="#3e2718"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M10,12 L5,18" stroke={tint} strokeWidth="3" strokeLinecap="round" />
    </g>
  );
}

function AnimatedValleyScene({
  chapter,
  currentTimeSec,
  isPlaying,
}: {
  chapter: StoryChapter;
  currentTimeSec: number;
  isPlaying: boolean;
}) {
  const localSec = Math.max(0, currentTimeSec - chapter.startSec);
  const progressRatio = Math.min(1, localSec / CHAPTER_DURATION_SEC);
  const walkPhase = isPlaying ? currentTimeSec * 3.4 : 0;

  const isNight =
    chapter.sceneType === 'night' ||
    chapter.sceneType === 'meeting' ||
    chapter.sceneType === 'remains';
  const isSnow = chapter.sceneType === 'snow' || chapter.sceneType === 'longwalk';
  const isCave = chapter.sceneType === 'shelter' || chapter.sceneType === 'healing';
  const hasRiver =
    chapter.sceneType === 'river' ||
    chapter.sceneType === 'stone' ||
    chapter.sceneType === 'tracking' ||
    chapter.sceneType === 'hunt' ||
    chapter.sceneType === 'spring';
  const hasFire =
    chapter.sceneType === 'morning' ||
    chapter.sceneType === 'sharing' ||
    chapter.sceneType === 'night' ||
    chapter.sceneType === 'shelter' ||
    chapter.sceneType === 'healing' ||
    chapter.sceneType === 'meeting' ||
    chapter.sceneType === 'remains';
  const hasDeer =
    chapter.sceneType === 'tracking' ||
    chapter.sceneType === 'hunt' ||
    chapter.sceneType === 'spring';
  const hasSmoke = chapter.sceneType === 'strangers';
  const showSapiens = chapter.sceneType === 'strangers' || chapter.sceneType === 'meeting';

  const celestialX = 150 + progressRatio * 500;
  const celestialY = 92 - Math.sin(progressRatio * Math.PI) * 34;
  const flicker = isPlaying ? Math.sin(currentTimeSec * 12) * 3.5 : 0;
  const gradId = `sky-grad-${chapter.index}`;

  return (
    <svg
      viewBox="0 0 800 450"
      className="h-full w-full select-none"
      role="img"
      aria-label={`Animated scene for chapter ${chapter.index + 1}: ${chapter.title.en}`}
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={chapter.skyTop} />
          <stop offset="100%" stopColor={chapter.skyBottom} />
        </linearGradient>
      </defs>

      <rect width="800" height="450" fill={`url(#${gradId})`} />

      {isNight &&
        [
          [75, 42],
          [160, 78],
          [245, 36],
          [320, 90],
          [425, 48],
          [510, 82],
          [615, 38],
          [705, 72],
          [745, 118],
          [115, 128],
        ].map(([sx, sy], idx) => (
          <circle
            key={idx}
            cx={sx}
            cy={sy}
            r={idx % 3 === 0 ? 1.8 : 1.2}
            fill="#f8fafc"
            opacity={0.45 + (idx % 3) * 0.18}
          />
        ))}

      {!isCave && (
        <g>
          <circle
            cx={celestialX}
            cy={celestialY}
            r="38"
            fill={isNight ? '#e2e8f0' : '#fef08a'}
            opacity="0.18"
          />
          <circle
            cx={celestialX}
            cy={celestialY}
            r="24"
            fill={isNight ? '#f1f5f9' : '#fef08a'}
          />
        </g>
      )}

      {hasSmoke && (
        <g opacity="0.55" fill="#d6d3d1">
          <circle cx="628" cy={196 - (isPlaying ? (currentTimeSec * 8) % 24 : 0)} r="10" />
          <circle cx="636" cy={168 - (isPlaying ? (currentTimeSec * 8) % 24 : 0)} r="14" />
          <circle cx="648" cy={140 - (isPlaying ? (currentTimeSec * 8) % 24 : 0)} r="18" />
        </g>
      )}

      <polygon
        points="0,300 135,140 295,300 470,112 665,300 760,185 800,245 800,320 0,320"
        fill={chapter.mountainFar}
        opacity="0.82"
      />
      <polygon
        points="0,308 180,192 340,308 555,165 735,308 800,260 800,335 0,335"
        fill={chapter.mountainNear}
        opacity="0.92"
      />

      {isSnow && (
        <g fill="#f1f5f9" opacity="0.82">
          <polygon points="470,112 435,152 465,142 480,158 505,148" />
          <polygon points="135,140 108,176 132,168 158,176" />
          <polygon points="555,165 524,198 554,190 584,200" />
        </g>
      )}

      {hasRiver &&
        [36, 86, 690, 742].map((tx, idx) => (
          <g key={tx} fill="#23422b" opacity="0.85">
            <polygon points={`${tx},${232 + (idx % 2) * 8} ${tx - 20},298 ${tx + 20},298`} />
            <polygon points={`${tx},${212 + (idx % 2) * 8} ${tx - 15},265 ${tx + 15},265`} />
          </g>
        ))}

      <rect x="0" y="295" width="800" height="155" fill={chapter.groundColor} />

      {hasRiver && (
        <g>
          <path
            d="M0,335 Q200,322 400,336 T800,332 L800,368 Q600,378 400,364 T0,372 Z"
            fill="#3a86a8"
          />
          <path
            d="M40,348 Q120,344 190,349 M310,352 Q400,346 490,352 M590,346 Q675,342 750,348"
            fill="none"
            stroke="#bae6fd"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.65"
            transform={`translate(${isPlaying ? Math.sin(currentTimeSec * 1.4) * 10 : 0}, 0)`}
          />
        </g>
      )}

      {isCave && (
        <path
          d="M0,0 H800 V450 H695 C705,115 95,115 105,450 H0 Z"
          fill="#150e0a"
        />
      )}

      {hasFire && (
        <g transform="translate(405, 316)">
          <circle
            cx="0"
            cy="-10"
            r={62 + flicker * 1.8}
            fill="#fb923c"
            opacity={isNight ? '0.2' : '0.14'}
          />
          <ellipse cx="0" cy="14" rx="28" ry="6" fill="#291c15" />
          <path d="M-20,12 L18,6" stroke="#3e2718" strokeWidth="6" strokeLinecap="round" />
          <path d="M-16,6 L20,12" stroke="#4e3220" strokeWidth="6" strokeLinecap="round" />
          <path
            d={`M-16,10 Q-8,${-28 - flicker} 0,${-38 - flicker * 1.4} Q8,${-22 - flicker} 16,10 Z`}
            fill="#f97316"
          />
          <path
            d={`M-9,10 Q-3,${-16 - flicker * 0.6} 0,${-23 - flicker} Q4,${-14 - flicker * 0.6} 9,10 Z`}
            fill="#fde047"
          />
        </g>
      )}

      {hasDeer && (
        <g transform={`translate(${isPlaying ? Math.sin(currentTimeSec * 0.5) * 14 : 0}, 0)`}>
          <DeerSilhouette x={555} y={278} scale={0.92} />
          <DeerSilhouette x={640} y={288} scale={0.82} tint="#4d3221" />
        </g>
      )}

      {isSnow && (
        <g fill="#f8fafc" opacity="0.8">
          {Array.from({ length: 28 }, (_, idx) => {
            const sx = (idx * 97 + (isPlaying ? currentTimeSec * 22 : 0)) % 800;
            const sy = (idx * 61 + (isPlaying ? currentTimeSec * 42 : 0)) % 360;
            return <circle key={idx} cx={sx} cy={sy} r={idx % 2 === 0 ? 2.4 : 1.7} />;
          })}
        </g>
      )}

      <g>
        {chapter.sceneType !== 'remains' && (
          <HomininFigure
            x={195 + (chapter.sceneType === 'longwalk' ? progressRatio * 20 : 0)}
            y={285}
            scale={1.08}
            role="ama"
            wearingHide={isSnow}
            hasFlint={chapter.sceneType === 'river' || chapter.sceneType === 'stone'}
            walkingPhase={walkPhase}
          />
        )}
        {chapter.sceneType !== 'remains' && (
          <HomininFigure
            x={265 + (chapter.sceneType === 'longwalk' ? progressRatio * 20 : 0)}
            y={299}
            scale={0.8}
            role="ira"
            wearingHide={isSnow}
            hasFlint={chapter.sceneType === 'stone' || chapter.sceneType === 'spring'}
            walkingPhase={walkPhase + 0.9}
          />
        )}
        <HomininFigure
          x={chapter.sceneType === 'remains' ? 315 : 335}
          y={282}
          scale={1.16}
          role="father"
          wearingHide={isSnow}
          hasSpear={
            chapter.sceneType === 'tracking' ||
            chapter.sceneType === 'hunt' ||
            chapter.sceneType === 'snow' ||
            chapter.sceneType === 'longwalk'
          }
          injuredArm={chapter.sceneType === 'healing'}
          walkingPhase={walkPhase + 1.6}
        />

        {(chapter.sceneType === 'hunt' ||
          chapter.sceneType === 'sharing' ||
          chapter.sceneType === 'morning') && (
          <HomininFigure
            x={495}
            y={284}
            scale={1.1}
            role="hunter"
            hasSpear={chapter.sceneType === 'hunt'}
            facingLeft
            walkingPhase={walkPhase + 2.2}
          />
        )}

        {showSapiens && (
          <>
            <HomininFigure
              x={555}
              y={284}
              scale={1.1}
              role="sapiens"
              hasSpear={chapter.sceneType === 'strangers'}
              facingLeft
              walkingPhase={walkPhase + 0.5}
            />
            <HomininFigure
              x={618}
              y={288}
              scale={1.04}
              role="sapiens"
              facingLeft
              walkingPhase={walkPhase + 1.4}
            />
          </>
        )}
      </g>

      <rect x="0" y="378" width="800" height="72" fill="rgba(7, 16, 12, 0.84)" />
    </svg>
  );
}

export function DocumentaryPlayer() {
  const [sourceMode, setSourceMode] = useState<SourceMode>('film');
  const [lang, setLang] = useState<LangCode>('en');
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [customVideo, setCustomVideo] = useState<{ url: string; name: string } | null>(null);
  const [mediaError, setMediaError] = useState('');
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);

  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const lastSpokenChapterRef = useRef<string>('');

  const ui = UI_TEXT[lang];
  const activeChapterIndex = Math.min(
    Math.floor(currentTimeSec / CHAPTER_DURATION_SEC),
    STORY_CHAPTERS.length - 1
  );
  const activeChapter = STORY_CHAPTERS[activeChapterIndex];

  const hasNativeOdiaVoice = availableVoices.some((v) =>
    v.lang.toLowerCase().startsWith('or')
  );

  // Load installed browser voices for multilingual speech synthesis
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const syncVoices = () => {
      setAvailableVoices(window.speechSynthesis.getVoices());
    };
    syncVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', syncVoices);
    };
  }, []);

  const stopSpeech = useCallback(() => {
    lastSpokenChapterRef.current = '';
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  const speakChapter = useCallback(
    (chapter: StoryChapter, targetLang: LangCode, force = false) => {
      if (!voiceEnabled || !('speechSynthesis' in window)) return;
      const key = `${targetLang}:${chapter.index}`;
      if (!force && lastSpokenChapterRef.current === key) return;
      lastSpokenChapterRef.current = key;

      window.speechSynthesis.cancel();
      const voices = window.speechSynthesis.getVoices();
      const matchedVoice =
        voices.find((v) => v.lang.toLowerCase().startsWith(targetLang)) ||
        (targetLang === 'or'
          ? voices.find((v) => v.lang.toLowerCase().startsWith('hi'))
          : voices.find((v) => v.lang.toLowerCase().startsWith('en')));

      const textToRead =
        targetLang === 'or' && !voices.some((v) => v.lang.toLowerCase().startsWith('or'))
          ? `${chapter.title.hi}. ${chapter.caption.hi}`
          : `${chapter.title[targetLang]}. ${chapter.caption[targetLang]}`;

      const utterance = new SpeechSynthesisUtterance(textToRead);
      utterance.lang =
        matchedVoice?.lang ??
        (targetLang === 'or' ? 'hi-IN' : getSpeechLangTag(targetLang));
      utterance.rate = 0.93;
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      window.speechSynthesis.speak(utterance);
    },
    [voiceEnabled]
  );

  // Clean up local blob URL on replace or unmount
  useEffect(() => {
    return () => {
      if (customVideo) {
        URL.revokeObjectURL(customVideo.url);
      }
    };
  }, [customVideo]);

  // Cancel speech synthesis when leaving the Documentary tab
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Advance timer in animated storyboard mode
  useEffect(() => {
    if (sourceMode !== 'animated' || !isPlaying) return;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = (now - last) / 1000;
      last = now;
      setCurrentTimeSec((prev) => {
        const next = prev + dt;
        if (next >= TOTAL_DURATION_SEC) {
          setIsPlaying(false);
          return TOTAL_DURATION_SEC;
        }
        return next;
      });
    }, 80);
    return () => window.clearInterval(timer);
  }, [sourceMode, isPlaying]);

  // Sync AI voiceover automatically in film, custom MP4, and animated modes (never overlap cinematic baked-in audio)
  useEffect(() => {
    if (sourceMode === 'cinematic' || !isPlaying || !voiceEnabled) {
      stopSpeech();
      return;
    }
    speakChapter(activeChapter, lang);
  }, [sourceMode, activeChapter, lang, isPlaying, voiceEnabled, speakChapter, stopSpeech]);

  const handleModeSwitch = (nextMode: SourceMode) => {
    if (nextMode === 'custom' && !customVideo) {
      fileInputRef.current?.click();
      return;
    }
    stopSpeech();
    setMediaError('');
    setIsPlaying(false);
    setCurrentTimeSec(0);
    videoRef.current?.pause();
    setSourceMode(nextMode);
  };

  const handleLanguageChange = (nextLang: LangCode) => {
    setLang(nextLang);
    if (sourceMode !== 'cinematic' && isPlaying && voiceEnabled) {
      speakChapter(activeChapter, nextLang, true);
    }
  };

  const handleToggleVoice = () => {
    const nextEnabled = !voiceEnabled;
    setVoiceEnabled(nextEnabled);
    if (!nextEnabled) {
      stopSpeech();
    } else if (isPlaying) {
      lastSpokenChapterRef.current = '';
    }
  };

  const handleJumpToChapter = (chapter: StoryChapter) => {
    setMediaError('');
    setCurrentTimeSec(chapter.startSec);
    if ((sourceMode === 'film' || sourceMode === 'custom') && videoRef.current) {
      videoRef.current.currentTime = chapter.startSec;
      videoRef.current.play().catch(() => {
        // Browser may require explicit interaction
      });
      setIsPlaying(true);
    } else {
      setIsPlaying(true);
    }
    if (voiceEnabled) {
      speakChapter(chapter, lang, true);
    }
  };

  const handleStepChapter = (delta: -1 | 1) => {
    const targetIdx = Math.min(
      Math.max(0, activeChapterIndex + delta),
      STORY_CHAPTERS.length - 1
    );
    handleJumpToChapter(STORY_CHAPTERS[targetIdx]);
  };

  const handleTogglePlay = () => {
    if (sourceMode === 'animated') {
      if (currentTimeSec >= TOTAL_DURATION_SEC) {
        setCurrentTimeSec(0);
      }
      setIsPlaying((prev) => !prev);
      return;
    }

    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() =>
        setMediaError('Press the video play control to start playback.')
      );
    } else {
      el.pause();
    }
  };

  const handleUploadFile = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setMediaError('Choose a valid video file such as MP4 or WebM.');
      return;
    }

    stopSpeech();
    setMediaError('');
    setCurrentTimeSec(0);
    setIsPlaying(false);
    setCustomVideo({ url: URL.createObjectURL(file), name: file.name });
    setSourceMode('custom');
  };

  const handleRestoreOriginal = () => {
    stopSpeech();
    setMediaError('');
    setIsPlaying(false);
    setCustomVideo(null);
    setCurrentTimeSec(0);
    setSourceMode('film');
  };

  const handleFullscreen = () => {
    const node = stageRef.current;
    if (!node || !node.requestFullscreen) return;
    node.requestFullscreen().catch(() => {
      // Ignore fullscreen rejections in restricted frames
    });
  };

  const isCinematicMode = sourceMode === 'cinematic';
  const isVideoMode = sourceMode === 'film' || sourceMode === 'custom' || isCinematicMode;
  const activeVideoSrc = isCinematicMode
    ? CINEMATIC_VIDEO_SRC
    : sourceMode === 'custom' && customVideo
      ? customVideo.url
      : DEFAULT_VIDEO_SRC;

  const activeCinematicSceneIndex = useMemo(() => {
    let idx = 0;
    for (let i = 0; i < CINEMATIC_SCENES.length; i++) {
      if (currentTimeSec >= CINEMATIC_SCENES[i].startSec) idx = i;
    }
    return idx;
  }, [currentTimeSec]);
  const activeCinematicScene = CINEMATIC_SCENES[activeCinematicSceneIndex];

  const handleJumpToCinematicScene = (scene: CinematicScene) => {
    setMediaError('');
    setCurrentTimeSec(scene.startSec);
    if (videoRef.current) {
      videoRef.current.currentTime = scene.startSec;
      videoRef.current.play().catch(() => {
        // Browser may require explicit interaction
      });
      setIsPlaying(true);
    }
  };

  return (
    <section className="expedition-panel space-y-5 rounded-xl p-5 sm:p-6">
      {/* Header, Language Switcher & Voice Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#8a6c4b]/30 pb-4">
        <div className="space-y-1">
          <p className="text-xs text-[#d6cfc2]">
            <span className="font-mono-num text-amber-300">
              {isCinematicMode ? '01:17' : '12:00'}
            </span>
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            <span>
              {isCinematicMode ? '8 narrated scenes' : '16 story chapters'}
            </span>
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            <span>
              {isCinematicMode
                ? 'Synthetic EN audio + original score'
                : 'EN / हिन्दी / ଓଡ଼ିଆ AI voiceover'}
            </span>
          </p>
          <h2 className="text-xl font-semibold tracking-tight text-[#f5f1e8] sm:text-2xl">
            {isCinematicMode
              ? activeCinematicScene.title
              : sourceMode === 'custom' && customVideo
                ? customVideo.name
                : activeChapter.title[lang]}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 3-Language Selector */}
          <div
            role="group"
            aria-label="Documentary language"
            className="flex items-center gap-0.5 rounded-lg border border-[#8a6c4b]/35 bg-[#091812] p-1"
          >
            <Languages className="mx-1.5 h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
            {LANG_OPTIONS.map((item) => (
              <button
                key={item.code}
                type="button"
                onClick={() => handleLanguageChange(item.code)}
                aria-pressed={lang === item.code}
                className={`cursor-pointer whitespace-nowrap rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  lang === item.code
                    ? 'bg-amber-600 text-amber-50'
                    : 'text-[#d6cfc2] hover:text-amber-200'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* AI Voice Narration Toggle (Active for Original Film, Custom MP4 & Animated Mode) */}
          {!isCinematicMode && (
            <button
              type="button"
              onClick={handleToggleVoice}
              aria-pressed={voiceEnabled}
              className={`inline-flex h-9 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border px-3 text-xs font-semibold transition-colors ${
                voiceEnabled
                  ? 'border-emerald-500/60 bg-emerald-950/75 text-emerald-200'
                  : 'border-[#8a6c4b]/45 bg-[#0d2219] text-[#d6cfc2] hover:border-amber-400'
              }`}
            >
              {voiceEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{voiceEnabled ? ui.voiceOn : ui.voiceMute}</span>
            </button>
          )}

          {/* Source Mode Switcher */}
          <div
            role="group"
            aria-label="Documentary playback source"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#8a6c4b]/35 bg-[#091812] p-1"
          >
            <button
              type="button"
              onClick={() => handleModeSwitch('film')}
              className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                sourceMode === 'film'
                  ? 'bg-amber-600 text-amber-50'
                  : 'text-[#d6cfc2] hover:text-amber-200'
              }`}
            >
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.originalFilm}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('cinematic')}
              className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                sourceMode === 'cinematic'
                  ? 'bg-amber-600 text-amber-50'
                  : 'text-[#d6cfc2] hover:text-amber-200'
              }`}
            >
              <Clapperboard className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.cinematicShort}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('animated')}
              className={`inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                sourceMode === 'animated'
                  ? 'bg-amber-600 text-amber-50'
                  : 'text-[#d6cfc2] hover:text-amber-200'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{ui.animatedStoryboard}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold text-[#d6cfc2] transition-colors hover:bg-emerald-950/70 hover:text-amber-200"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{customVideo ? ui.replaceVideo : ui.uploadVideo}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/webm,video/ogg,video/*"
              onChange={handleUploadFile}
              className="sr-only"
              aria-label="Upload custom documentary video"
            />
          </div>
        </div>
      </div>

      {/* 16:9 Screening Stage */}
      <div
        ref={stageRef}
        className="relative aspect-video w-full overflow-hidden rounded-lg border border-[#8a6c4b]/35 bg-[#060f0b]"
      >
        {isVideoMode ? (
          <video
            key={activeVideoSrc}
            ref={videoRef}
            src={activeVideoSrc}
            controls
            preload="metadata"
            onPlay={() => {
              setIsPlaying(true);
              if (!isCinematicMode && voiceEnabled) {
                speakChapter(activeChapter, lang, true);
              }
            }}
            onPause={() => {
              setIsPlaying(false);
              stopSpeech();
            }}
            onEnded={() => {
              setIsPlaying(false);
              stopSpeech();
            }}
            onTimeUpdate={(e) => {
              setCurrentTimeSec(e.currentTarget.currentTime);
            }}
            onError={() =>
              setMediaError(
                'This browser could not play the selected video file. Try an MP4 (H.264) or WebM file, or switch to the Animated Storyboard.'
              )
            }
            className="h-full w-full bg-black object-contain"
          />
        ) : (
          <>
            <AnimatedValleyScene
              chapter={activeChapter}
              currentTimeSec={currentTimeSec}
              isPlaying={isPlaying}
            />
            <div className="pointer-events-none absolute top-4 right-4 left-4 flex items-start justify-between gap-4">
              <div className="rounded-md bg-black/50 px-3 py-1.5 backdrop-blur-sm">
                <p className="text-sm font-semibold text-[#f5f1e8] sm:text-base">
                  {activeChapter.title[lang]}
                </p>
              </div>
              <span className="font-mono-num rounded-md bg-black/50 px-2.5 py-1 text-xs text-amber-200 backdrop-blur-sm">
                {activeChapter.timeRange}
              </span>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 py-3 sm:px-6 sm:py-4">
              <p className="mx-auto max-w-3xl text-center text-xs leading-relaxed text-[#f5f1e8] sm:text-sm">
                {activeChapter.caption[lang]}
              </p>
            </div>
          </>
        )}
      </div>

      {/* Synced Subtitle / Scene Readout for Video Modes */}
      {isVideoMode && (
        <div
          aria-live="polite"
          className="rounded-lg border border-[#8a6c4b]/30 bg-[#0b1f17]/85 px-4 py-3 text-xs leading-relaxed text-[#f0ebe1] sm:text-sm"
        >
          {isCinematicMode ? (
            <>
              <p className="font-mono-num mb-1 text-[11px] font-medium text-amber-300">
                {activeCinematicScene.timeRange} · {activeCinematicScene.index + 1}. {activeCinematicScene.title}
              </p>
              <p>{activeCinematicScene.summary}</p>
            </>
          ) : (
            <>
              <p className="font-mono-num mb-1 text-[11px] font-medium text-amber-300">
                {activeChapter.timeRange} · {activeChapter.index + 1}. {activeChapter.title[lang]}
              </p>
              <p>{activeChapter.caption[lang]}</p>
            </>
          )}
        </div>
      )}

      {/* Animated Timeline Scrubber */}
      {sourceMode === 'animated' && (
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#d6cfc2]">
            <label htmlFor="doc-timeline-range" className="font-medium">
              {activeChapter.index + 1}/{STORY_CHAPTERS.length}: {activeChapter.title[lang]}
            </label>
            <span className="font-mono-num text-amber-300">
              {formatClock(currentTimeSec)} / {formatClock(TOTAL_DURATION_SEC)}
            </span>
          </div>
          <input
            id="doc-timeline-range"
            type="range"
            min={0}
            max={TOTAL_DURATION_SEC}
            step={0.5}
            value={Math.min(currentTimeSec, TOTAL_DURATION_SEC)}
            onChange={(e) => setCurrentTimeSec(Number(e.target.value))}
            className="h-2 w-full cursor-pointer accent-amber-500"
          />
        </div>
      )}

      {/* Compact Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              isCinematicMode
                ? handleJumpToCinematicScene(
                    CINEMATIC_SCENES[Math.max(0, activeCinematicSceneIndex - 1)]
                  )
                : handleStepChapter(-1)
            }
            disabled={isCinematicMode ? activeCinematicSceneIndex === 0 : activeChapterIndex === 0}
            className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-[#8a6c4b]/45 bg-[#0d2219] px-3 text-xs font-semibold text-[#f5f1e8] transition-colors hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-45"
            aria-label="Previous chapter"
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
            <span>{ui.previous}</span>
          </button>

          <button
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-gradient-to-br from-amber-600 to-amber-700 px-4 text-xs font-semibold text-amber-50 transition-colors hover:from-amber-500 hover:to-amber-600 sm:text-sm"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4" aria-hidden="true" />
                <span>{ui.pause}</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden="true" />
                <span>{ui.play}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              isCinematicMode
                ? handleJumpToCinematicScene(
                    CINEMATIC_SCENES[
                      Math.min(CINEMATIC_SCENES.length - 1, activeCinematicSceneIndex + 1)
                    ]
                  )
                : handleStepChapter(1)
            }
            disabled={
              isCinematicMode
                ? activeCinematicSceneIndex === CINEMATIC_SCENES.length - 1
                : activeChapterIndex === STORY_CHAPTERS.length - 1
            }
            className="inline-flex h-10 cursor-pointer items-center gap-1 rounded-lg border border-[#8a6c4b]/45 bg-[#0d2219] px-3 text-xs font-semibold text-[#f5f1e8] transition-colors hover:border-amber-400 disabled:cursor-not-allowed disabled:opacity-45"
            aria-label="Next chapter"
          >
            <span>{ui.next}</span>
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>

          {sourceMode === 'custom' && (
            <button
              type="button"
              onClick={handleRestoreOriginal}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-amber-500/50 bg-amber-950/45 px-3.5 text-xs font-semibold text-amber-200 transition-colors hover:border-amber-400 hover:bg-amber-900/55"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{ui.restoreOriginal}</span>
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={handleFullscreen}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-lg border border-[#8a6c4b]/45 bg-[#0d2219] px-3.5 text-xs font-semibold text-[#d6cfc2] transition-colors hover:border-amber-400 hover:text-amber-200"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{ui.fullScreen}</span>
        </button>
      </div>

      {!isCinematicMode && lang === 'or' && voiceEnabled && availableVoices.length > 0 && !hasNativeOdiaVoice && (
        <p className="rounded-lg border border-amber-500/35 bg-[#13251e]/85 px-3.5 py-2 text-xs text-amber-200">
          {ui.odiaFallbackNote}
        </p>
      )}

      {mediaError && (
        <p
          role="alert"
          className="rounded-lg border border-amber-500/45 bg-amber-950/45 px-4 py-3 text-xs text-amber-200 sm:text-sm"
        >
          {mediaError}
        </p>
      )}

      {/* Scene Index: 8-Scene Outline for Cinematic Short OR 16-Chapter Index for Original Film */}
      {isCinematicMode ? (
        <div className="space-y-4 border-t border-[#8a6c4b]/30 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#f5f1e8]">
              {ui.cinematicHeading}
            </h3>
            <span className="text-xs text-[#a8a296]">{ui.cinematicNote}</span>
          </div>

          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {CINEMATIC_SCENES.map((scene) => {
              const isActive = scene.index === activeCinematicSceneIndex;
              return (
                <li key={scene.index}>
                  <button
                    type="button"
                    onClick={() => handleJumpToCinematicScene(scene)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex h-full w-full cursor-pointer flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-amber-400/80 bg-amber-600/20 text-[#f5f1e8]'
                        : 'border-[#8a6c4b]/30 bg-[#0b1f17]/75 text-[#d6cfc2] hover:border-amber-400/50 hover:text-[#f5f1e8]'
                    }`}
                  >
                    <span className="font-mono-num text-[11px] text-amber-300">
                      {scene.timeRange}
                    </span>
                    <span className="mt-0.5 text-xs font-semibold sm:text-sm">
                      {scene.index + 1}. {scene.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <p className="rounded-lg border border-[#8a6c4b]/30 bg-[#0b1f17]/80 px-4 py-3 text-xs leading-relaxed text-[#d6cfc2]">
            {ui.cinematicProductionNote}
          </p>

          {/* Standalone Audio Stems (WAV) */}
          <div className="space-y-3 border-t border-[#8a6c4b]/25 pt-4">
            <h4 className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5f1e8]">
              <Music className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>{ui.cinematicAudioHeading}</span>
            </h4>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="space-y-2.5 rounded-lg border border-[#8a6c4b]/35 bg-[#091812] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#f5f1e8]">
                    {ui.scoreLabel}
                  </span>
                  <a
                    href={ORIGINAL_SCORE_SRC}
                    download="cadence-original-score.wav"
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-amber-300 hover:text-amber-200"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.downloadWav}</span>
                  </a>
                </div>
                <audio controls preload="metadata" src={ORIGINAL_SCORE_SRC} className="h-9 w-full" />
              </div>

              <div className="space-y-2.5 rounded-lg border border-[#8a6c4b]/35 bg-[#091812] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#f5f1e8]">
                    {ui.narrationLabel}
                  </span>
                  <a
                    href={NARRATION_TRACK_SRC}
                    download="cadence-narration.wav"
                    className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-medium text-amber-300 hover:text-amber-200"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.downloadWav}</span>
                  </a>
                </div>
                <audio controls preload="metadata" src={NARRATION_TRACK_SRC} className="h-9 w-full" />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-3 border-t border-[#8a6c4b]/30 pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#f5f1e8]">
              {ui.chaptersHeading}
            </h3>
            <span className="text-xs text-[#a8a296]">{ui.chaptersNote}</span>
          </div>

          <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {STORY_CHAPTERS.map((chapter) => {
              const isActive = chapter.index === activeChapterIndex;
              return (
                <li key={chapter.index}>
                  <button
                    type="button"
                    onClick={() => handleJumpToChapter(chapter)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`flex h-full w-full cursor-pointer flex-col items-start rounded-lg border px-3.5 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'border-amber-400/80 bg-amber-600/20 text-[#f5f1e8]'
                        : 'border-[#8a6c4b]/30 bg-[#0b1f17]/75 text-[#d6cfc2] hover:border-amber-400/50 hover:text-[#f5f1e8]'
                    }`}
                  >
                    <span className="font-mono-num text-[11px] text-amber-300">
                      {formatClock(chapter.startSec)}
                    </span>
                    <span className="mt-0.5 text-xs font-semibold sm:text-sm">
                      {chapter.index + 1}. {chapter.title[lang]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}

      {/* Cadence Knowledge Journey Showcase (Preserves Ira of the Valley Player Above) */}
      <CadenceJourneyShowcase lang={lang} voiceEnabled={voiceEnabled} />
    </section>
  );
}

interface JourneyStage {
  id: string;
  index: string;
  title: Record<LangCode, string>;
  summary: Record<LangCode, string>;
}

const JOURNEY_GIF_SRC = './assets/aistudio/Ancient_to_Future_Knowledge_Journey_86fcd2ac.gif';
const JOURNEY_POSTER_SRC = './assets/aistudio/Cadence__Ancient_Wisdom__AI_Discovery_c60658d6.png';

const JOURNEY_STAGES: JourneyStage[] = [
  {
    id: 'ancient',
    index: '01',
    title: {
      en: 'Ancient Knowledge',
      hi: 'प्राचीन ज्ञान',
      or: 'ପ୍ରାଚୀନ ଜ୍ଞାନ',
    },
    summary: {
      en: 'Early hominin fire, foraging, and classical Saṃskāra frameworks preserved in oral memory and texts like the Charaka Saṃhitā.',
      hi: 'प्रारंभिक मानव की अग्नि, आहार परंपराएँ और चरक संहिता जैसे ग्रंथों में संरक्षित संस्कार सिद्धांत।',
      or: 'ଆଦିମ ମାନବର ଅଗ୍ନି, ଖାଦ୍ୟ ପରମ୍ପରା ଏବଂ ଚରକ ସଂହିତା ଭଳି ଗ୍ରନ୍ଥରେ ସଂରକ୍ଷିତ ସଂସ୍କାର ଜ୍ଞାନ।',
    },
  },
  {
    id: 'archaeology',
    index: '02',
    title: {
      en: 'Archaeological Evidence',
      hi: 'पुरातत्व प्रमाण',
      or: 'ପ୍ରତ୍ନତାତ୍ତ୍ୱିକ ପ୍ରମାଣ',
    },
    summary: {
      en: 'Excavations from Shivalik Hills, Narmada Valley, Bhimbetka, El Sidrón, and Les Pradelles anchor culinary claims in physical sites.',
      hi: 'शिवालिक पहाड़ियाँ, नर्मदा घाटी, भीमबेटका, एल सिड्रोन और लेस प्रेडेल्स के उत्खनन से ठोस ऐतिहासिक आधार।',
      or: 'ଶିବାଳିକ ପର୍ବତମାଳା, ନର୍ମଦା ଉପତ୍ୟକା, ଭୀମବେଟକା, ଏଲ୍ ସିଡ୍ରୋନ୍ ଏବଂ ଲେସ୍ ପ୍ରାଡେଲ୍ସର ଖନନରୁ ଭୌତିକ ପ୍ରମାଣ।',
    },
  },
  {
    id: 'biochemistry',
    index: '03',
    title: {
      en: 'Biochemical Analysis',
      hi: 'जैव-रासायनिक विश्लेषण',
      or: 'ଜୈବ-ରାସାୟନିକ ବିଶ୍ଳେଷଣ',
    },
    summary: {
      en: 'Temperature, pH, fermentation kinetics, and FooDB/IMPPAT identifiers map how processing transforms bioavailability and metabolites.',
      hi: 'तापमान, pH, किण्वन और FooDB/IMPPAT डेटाबेस पहचानकर्ताओं से जैव-उपलब्धता और मेटाबोलाइट परिवर्तन का मानचित्रण।',
      or: 'ତାପମାତ୍ରା, pH, କିଣ୍ୱନ ଏବଂ FooDB/IMPPAT ପରିଚୟକ ମାଧ୍ୟମରେ ପୋଷକ ତତ୍ତ୍ୱର ପରିବର୍ତ୍ତନ ବିଶ୍ଳେଷଣ।',
    },
  },
  {
    id: 'multiai',
    index: '04',
    title: {
      en: 'Multi-AI Research',
      hi: 'मल्टी-AI शोध',
      or: 'ମଲ୍ଟି-AI ଗବେଷଣା',
    },
    summary: {
      en: 'Cross-check evidence across Gemini, Claude, ChatGPT, Copilot, Google Scholar, PubMed, Crossref, NDLI, and Britannica.',
      hi: 'Gemini, Claude, ChatGPT, Copilot, Google Scholar, PubMed, Crossref, NDLI और Britannica पर प्रमाणों की क्रॉस-जाँच।',
      or: 'Gemini, Claude, ChatGPT, Copilot, Google Scholar, PubMed, Crossref, NDLI ଏବଂ Britannica ମାଧ୍ୟମରେ ତୁଳନାତ୍ମକ ଯାଞ୍ଚ।',
    },
  },
  {
    id: 'discovery',
    index: '05',
    title: {
      en: 'Scientific Discovery',
      hi: 'वैज्ञानिक खोज',
      or: 'ବୈଜ୍ଞାନିକ ଆବିଷ୍କାର',
    },
    summary: {
      en: 'Synthesize traceable hypotheses, comparative charts, and structured JSON/Markdown dossiers ready for academic review.',
      hi: 'स्रोत-आधारित परिकल्पनाएँ, तुलनात्मक चार्ट और अकादमिक समीक्षा के लिए संरचित JSON/Markdown रिपोर्ट तैयार करें।',
      or: 'ଉତ୍ସ-ଆଧାରିତ ତଥ୍ୟ, ତୁଳନାତ୍ମକ ଚାର୍ଟ ଏବଂ ଏକାଡେମିକ୍ ସମୀକ୍ଷା ପାଇଁ JSON/Markdown ରିପୋର୍ଟ ପ୍ରସ୍ତୁତ କରନ୍ତୁ।',
    },
  },
];

function CadenceJourneyShowcase({
  lang,
  voiceEnabled,
}: {
  lang: LangCode;
  voiceEnabled: boolean;
}) {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [showPoster, setShowPoster] = useState(false);
  const [gifFailed, setGifFailed] = useState(false);
  const [posterFailed, setPosterFailed] = useState(false);

  const stage = JOURNEY_STAGES[activeStageIndex];

  const handleSelectStage = (idx: number) => {
    setActiveStageIndex(idx);
    if (!voiceEnabled || !('speechSynthesis' in window)) return;
    const chosen = JOURNEY_STAGES[idx];
    window.speechSynthesis.cancel();
    const voices = window.speechSynthesis.getVoices();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith(lang)) ||
      (lang === 'or'
        ? voices.find((v) => v.lang.toLowerCase().startsWith('hi'))
        : voices.find((v) => v.lang.toLowerCase().startsWith('en')));
    const text =
      lang === 'or' && !voices.some((v) => v.lang.toLowerCase().startsWith('or'))
        ? `${chosen.title.hi}. ${chosen.summary.hi}`
        : `${chosen.title[lang]}. ${chosen.summary[lang]}`;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = matchedVoice?.lang ?? (lang === 'or' ? 'hi-IN' : getSpeechLangTag(lang));
    utterance.rate = 0.94;
    if (matchedVoice) utterance.voice = matchedVoice;
    window.speechSynthesis.speak(utterance);
  };

  const activeSrc = showPoster ? JOURNEY_POSTER_SRC : JOURNEY_GIF_SRC;
  const activeFailed = showPoster ? posterFailed : gifFailed;

  return (
    <div className="space-y-4 border-t border-[#8a6c4b]/30 pt-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <p className="text-xs text-[#d6cfc2]">
            <span className="font-medium text-amber-300">Cadence Introduction</span>
            <span aria-hidden="true" className="mx-2 text-[#8a6c4b]">·</span>
            <span>5-stage research journey</span>
          </p>
          <h3 className="text-base font-semibold text-[#f5f1e8] sm:text-lg">
            From Ancient Wisdom to AI-Powered Discovery
          </h3>
        </div>

        <div
          role="group"
          aria-label="Cadence visual view"
          className="flex items-center gap-1 rounded-lg border border-[#8a6c4b]/35 bg-[#091812] p-1"
        >
          <button
            type="button"
            onClick={() => setShowPoster(false)}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
              !showPoster
                ? 'bg-amber-600 text-amber-50'
                : 'text-[#d6cfc2] hover:text-amber-200'
            }`}
          >
            Animated Loop
          </button>
          <button
            type="button"
            onClick={() => setShowPoster(true)}
            className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
              showPoster
                ? 'bg-amber-600 text-amber-50'
                : 'text-[#d6cfc2] hover:text-amber-200'
            }`}
          >
            Overview Poster
          </button>
        </div>
      </div>

      {/* Widescreen Media Stage */}
      <div className="relative overflow-hidden rounded-lg border border-[#8a6c4b]/35 bg-[#060f0b]">
        {activeFailed ? (
          <div className="flex aspect-video w-full items-center justify-center bg-gradient-to-br from-[#0d241b] via-[#132a21] to-[#1e1a14] p-6 text-center">
            <div className="max-w-md space-y-1.5">
              <p className="text-sm font-semibold text-amber-300">{stage.title[lang]}</p>
              <p className="text-xs leading-relaxed text-[#d6cfc2]">{stage.summary[lang]}</p>
            </div>
          </div>
        ) : (
          <div className="relative aspect-video w-full">
            <img
              key={activeSrc}
              src={activeSrc}
              alt={
                showPoster
                  ? 'Cadence Paleo-Ayurveda Research Workstation poster showing the 5-stage journey from ancient knowledge to scientific discovery'
                  : 'Animated journey from ancient manuscripts and brass armillary sphere to sunrise temple horizon'
              }
              referrerPolicy="no-referrer"
              onError={() =>
                showPoster ? setPosterFailed(true) : setGifFailed(true)
              }
              className="h-full w-full object-cover"
            />
            {!showPoster && (
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-10 pb-3.5 sm:px-6">
                <p className="font-mono-num text-[11px] font-medium text-amber-300">
                  {stage.index}. {stage.title[lang]}
                </p>
                <p className="mt-0.5 max-w-3xl text-xs leading-relaxed text-[#f5f1e8] sm:text-sm">
                  {stage.summary[lang]}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5-Stage Interactive Progression */}
      <ol className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-5">
        {JOURNEY_STAGES.map((item, idx) => {
          const isActive = idx === activeStageIndex;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleSelectStage(idx)}
                aria-current={isActive ? 'step' : undefined}
                className={`flex h-full w-full cursor-pointer flex-col items-start rounded-lg border px-3 py-2.5 text-left transition-colors ${
                  isActive
                    ? 'border-emerald-400/75 bg-emerald-950/65 text-[#f5f1e8]'
                    : 'border-[#8a6c4b]/30 bg-[#0b1f17]/75 text-[#d6cfc2] hover:border-amber-400/50 hover:text-[#f5f1e8]'
                }`}
              >
                <span className="font-mono-num text-[11px] text-amber-300">
                  {item.index}
                </span>
                <span className="mt-0.5 text-xs font-semibold">
                  {item.title[lang]}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}


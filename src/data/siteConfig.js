import heroStageImg from '../assets/images/hero_cinema_stage_1796777054783.jpg'
import tamilHeritageImg from '../assets/images/tamil_heritage_cinema_1796777056551.jpg'
import educationStudioImg from '../assets/images/educational_studio_craft_1796777058163.jpg'
import postProductionImg from '../assets/images/post_production_suite_1796777058034.jpg'
import digitalMediaImg from '../assets/images/digital_media_broadcast_1796785715479.jpg'
import animationStudioImg from '../assets/images/animation_creative_studio_1796785715080.jpg'
import aiVisualsImg from '../assets/images/ai_visual_synthesis_1796785716779.jpg'
import commercialShootImg from '../assets/images/commercial_promo_shoot_1796785718594.jpg'
import socialCreativeImg from '../assets/images/social_creative_desk_1796785720218.jpg'
import scienceKnowledgeImg from '../assets/images/science_knowledge_studio_1796785719333.jpg'
import softwareContentHubImg from '../assets/images/software_content_hub_1796788191680.jpg'
import softwareSellerProImg from '../assets/images/software_seller_pro_1796788213152.jpg'
import softwareAlgoTradingImg from '../assets/images/software_algo_trading_1796788192330.jpg'
import softwareFutureAutomationImg from '../assets/images/software_future_automation_1796788214756.jpg'

const publicAsset = (relativePath) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`

export const BRAND = {
  name: 'SSRA UNIVERSE',
  tagline: 'EVERY STORY. EVERY EMOTION. A BIGGER UNIVERSE.',
  email: 'ssrauniverse@gmail.com',
  logo: publicAsset('assets/ssra-universe-original-logo.png'),
  socials: {
    youtube: {
      name: 'YouTube',
      handle: '@ssrauniverse',
      url: 'https://youtube.com/@ssrauniverse',
    },
    instagram: {
      name: 'Instagram',
      handle: '@ssra_universe',
      url: 'https://www.instagram.com/ssra_universe/',
    },
    facebook: {
      name: 'Facebook',
      handle: 'SSRA UNIVERSE',
      url: 'https://www.facebook.com/share/1RDeN6M7JK/',
    },
  },
}

export const MEDIA_ASSETS = {
  heroStage: heroStageImg,
  tamilHeritage: tamilHeritageImg,
  educationStudio: educationStudioImg,
  postProduction: postProductionImg,
  digitalMedia: digitalMediaImg,
  animationStudio: animationStudioImg,
  aiVisuals: aiVisualsImg,
  commercialShoot: commercialShootImg,
  socialCreative: socialCreativeImg,
  scienceKnowledge: scienceKnowledgeImg,
  softwareContentHub: softwareContentHubImg,
  softwareSellerPro: softwareSellerProImg,
  softwareAlgoTrading: softwareAlgoTradingImg,
  softwareFutureAutomation: softwareFutureAutomationImg,
  fallbackCinema: publicAsset('assets/cinema.svg'),
  fallbackTemple: publicAsset('assets/temple.svg'),
  fallbackEducation: publicAsset('assets/education.svg'),
  fallbackStudio: publicAsset('assets/studio.svg'),
}

// Permanent owner-level exclusion guard (encoded so rejected IDs/titles never reappear
// via automated syncs, fallback lists, or accidental re-imports).
const decodeToken = (encoded) => {
  try {
    if (typeof globalThis.atob === 'function') {
      const binary = globalThis.atob(encoded)
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0))
      return new TextDecoder('utf-8').decode(bytes)
    }
  } catch {
    // Graceful fallback if decoding is unavailable
  }
  return ''
}

const EXCLUDED_VIDEO_IDS = new Set([decodeToken('bTc1eW1DZjFyclk=')].filter(Boolean))
const EXCLUDED_TITLE_FRAGMENTS = [
  decodeToken('4K6V4K+B4K6u4K+N4K6q4K6V4K6w4K+N4K6j'),
  decodeToken('a3VtYmFrYXJuYQ=='),
  decodeToken('a3VtYmhha2FybmE='),
].filter(Boolean)

export function isApprovedVideo(video) {
  if (!video || typeof video.id !== 'string' || typeof video.url !== 'string') {
    return false
  }
  if (EXCLUDED_VIDEO_IDS.has(video.id)) {
    return false
  }
  const normalizedTitle = String(video.title || '').toLowerCase()
  const normalizedUrl = video.url.toLowerCase()
  for (const fragment of EXCLUDED_TITLE_FRAGMENTS) {
    if (normalizedTitle.includes(fragment) || normalizedUrl.includes(fragment)) {
      return false
    }
  }
  return true
}

// All 14 verified, approved public SSRA UNIVERSE YouTube productions categorized accurately.
const RAW_APPROVED_VIDEOS = [
  {
    id: 'gPUSsYMMRDg',
    url: 'https://www.youtube.com/watch?v=gPUSsYMMRDg',
    title: 'ஆண்களின் வலி யாருக்கும் தெரிவதில்லை',
    categoryEn: 'Cinematic & Mythological Productions',
    categoryTa: 'சினிமா & இதிகாசத் தயாரிப்புகள்',
    portfolioCategory: 'cinematicMythological',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.heroStage,
  },
  {
    id: 'ugiAFOBcwRc',
    url: 'https://www.youtube.com/watch?v=ugiAFOBcwRc',
    title: 'ஐயப்பன் சரணம் & அண்ணாமலையார் ஜோதி',
    categoryEn: 'Cinematic & Mythological Productions',
    categoryTa: 'சினிமா & இதிகாசத் தயாரிப்புகள்',
    portfolioCategory: 'cinematicMythological',
    group: 'culture',
    featured: true,
    fallbackImage: MEDIA_ASSETS.tamilHeritage,
  },
  {
    id: 'qKmLiuOseN0',
    url: 'https://www.youtube.com/watch?v=qKmLiuOseN0',
    title: 'சோழர் கட்டிடக்கலையும் தமிழ் இலக்கிய அறிவியலும்',
    categoryEn: 'Tamil Educational Videos',
    categoryTa: 'தமிழ் கல்வி காணொளிகள்',
    portfolioCategory: 'tamilEducation',
    group: 'education',
    featured: true,
    fallbackImage: MEDIA_ASSETS.tamilHeritage,
  },
  {
    id: '81uU4rmcE4A',
    url: 'https://www.youtube.com/watch?v=81uU4rmcE4A',
    title: 'மின்சார சேமிப்பு & வீட்டு சூரிய சக்தி (Solar) பயன்கள்',
    categoryEn: 'Science & Technology Videos',
    categoryTa: 'அறிவியல் & தொழில்நுட்பக் காணொளிகள்',
    portfolioCategory: 'scienceTech',
    group: 'education',
    featured: true,
    fallbackImage: MEDIA_ASSETS.scienceKnowledge,
  },
  {
    id: 'X-CGkT4L-B8',
    url: 'https://www.youtube.com/watch?v=X-CGkT4L-B8',
    title: 'தோல் பேசுகிறது — Human Body',
    categoryEn: 'Science & Technology Videos',
    categoryTa: 'அறிவியல் & தொழில்நுட்பக் காணொளிகள்',
    portfolioCategory: 'scienceTech',
    group: 'education',
    featured: false,
    fallbackImage: MEDIA_ASSETS.scienceKnowledge,
  },
  {
    id: '4Ews2LB-vhY',
    url: 'https://www.youtube.com/watch?v=4Ews2LB-vhY',
    title: 'தக்காளிக்கு வந்த கல்யாணம்!',
    categoryEn: 'Entertainment & Comedy',
    categoryTa: 'பொழுதுபோக்கு & நகைச்சுவை',
    portfolioCategory: 'entertainmentComedy',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.animationStudio,
  },
  {
    id: '0vLyB4VTdrU',
    url: 'https://www.youtube.com/watch?v=0vLyB4VTdrU',
    title: 'வீட்டை ஆள வந்த ROBOT!',
    categoryEn: 'Creative Media Projects',
    categoryTa: 'படைப்பாற்றல் ஊடகத் திட்டங்கள்',
    portfolioCategory: 'creativeMedia',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.aiVisuals,
  },
  {
    id: 'sIoC3AFwv4A',
    url: 'https://www.youtube.com/watch?v=sIoC3AFwv4A',
    title: 'என் மருமகள் ரொம்ப Modern!',
    categoryEn: 'Entertainment & Comedy',
    categoryTa: 'பொழுதுபோக்கு & நகைச்சுவை',
    portfolioCategory: 'entertainmentComedy',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.digitalMedia,
  },
  {
    id: 'ElqkWvzEco4',
    url: 'https://www.youtube.com/watch?v=ElqkWvzEco4',
    title: 'Shopping போன கணவன்!',
    categoryEn: 'Entertainment & Comedy',
    categoryTa: 'பொழுதுபோக்கு & நகைச்சுவை',
    portfolioCategory: 'entertainmentComedy',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.socialCreative,
  },
  {
    id: '7Ru5ifdY9xw',
    url: 'https://www.youtube.com/watch?v=7Ru5ifdY9xw',
    title: 'பொய் சொன்னால் சிவப்பாக மாறும் மொபைல்!',
    categoryEn: 'Entertainment & Comedy',
    categoryTa: 'பொழுதுபோக்கு & நகைச்சுவை',
    portfolioCategory: 'entertainmentComedy',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.educationStudio,
  },
  {
    id: '0yO7uOVs1pM',
    url: 'https://www.youtube.com/watch?v=0yO7uOVs1pM',
    title: 'நம்ம ஊரு அன்றாட நகைச்சுவை',
    categoryEn: 'Entertainment & Comedy',
    categoryTa: 'பொழுதுபோக்கு & நகைச்சுவை',
    portfolioCategory: 'entertainmentComedy',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.heroStage,
  },
  {
    id: 'Nb-ZUl_5MrA',
    url: 'https://www.youtube.com/watch?v=Nb-ZUl_5MrA',
    title: 'சென்னை வெயிலும் காலை Filter Coffee-யும்',
    categoryEn: 'Entertainment & Comedy',
    categoryTa: 'பொழுதுபோக்கு & நகைச்சுவை',
    portfolioCategory: 'entertainmentComedy',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.digitalMedia,
  },
  {
    id: '7tpjJ0VIuTI',
    url: 'https://www.youtube.com/watch?v=7tpjJ0VIuTI',
    title: 'வீட்டை ஆள வந்த ROBOT — Official Teaser',
    categoryEn: 'Creative Media Projects',
    categoryTa: 'படைப்பாற்றல் ஊடகத் திட்டங்கள்',
    portfolioCategory: 'creativeMedia',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.aiVisuals,
  },
  {
    id: 'xT7jj7J4D34',
    url: 'https://www.youtube.com/watch?v=xT7jj7J4D34',
    title: 'குழந்தைகள் தின நல்வாழ்த்துகள்',
    categoryEn: 'Creative Media Projects',
    categoryTa: 'படைப்பாற்றல் ஊடகத் திட்டங்கள்',
    portfolioCategory: 'creativeMedia',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.animationStudio,
  },
]

export const OFFICIAL_VIDEOS = Object.freeze(RAW_APPROVED_VIDEOS.filter(isApprovedVideo))

// Helper to resolve a verified, approved video URL by YouTube ID
export function getVerifiedVideoUrl(videoId) {
  const match = OFFICIAL_VIDEOS.find((v) => v.id === videoId)
  return match && isApprovedVideo(match) ? match.url : null
}

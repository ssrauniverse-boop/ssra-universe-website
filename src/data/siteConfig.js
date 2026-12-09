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
  fallbackCinema: publicAsset('assets/cinema.svg'),
  fallbackTemple: publicAsset('assets/temple.svg'),
  fallbackEducation: publicAsset('assets/education.svg'),
  fallbackStudio: publicAsset('assets/studio.svg'),
}

// Verified public SSRA UNIVERSE YouTube productions categorized accurately by discipline & service
export const OFFICIAL_VIDEOS = [
  {
    id: 'm75ymCf1rrY',
    url: 'https://www.youtube.com/watch?v=m75ymCf1rrY',
    title: 'உலகையே நடுங்க வைத்த கும்பகர்ணன்! | இராமாயணத்தின் இறுதிப் போர்',
    categoryEn: 'Cinematic Video Production',
    categoryTa: 'சினிமா வீடியோ தயாரிப்பு',
    serviceKey: 'cinematic',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.heroStage,
  },
  {
    id: 'qKmLiuOseN0',
    url: 'https://www.youtube.com/watch?v=qKmLiuOseN0',
    title: 'சோழர் கட்டிடக்கலையும் தமிழ் இலக்கிய அறிவியலும்',
    categoryEn: 'Educational Content Production',
    categoryTa: 'கல்வி உள்ளடக்கத் தயாரிப்பு',
    serviceKey: 'educational',
    group: 'education',
    featured: true,
    fallbackImage: MEDIA_ASSETS.tamilHeritage,
  },
  {
    id: '4Ews2LB-vhY',
    url: 'https://www.youtube.com/watch?v=4Ews2LB-vhY',
    title: 'தக்காளிக்கு வந்த கல்யாணம்!',
    categoryEn: 'Creative Media Production',
    categoryTa: 'படைப்பாற்றல் ஊடகத் தயாரிப்பு',
    serviceKey: 'creativeMedia',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.animationStudio,
  },
  {
    id: '81uU4rmcE4A',
    url: 'https://www.youtube.com/watch?v=81uU4rmcE4A',
    title: 'மின்சார சேமிப்பு & வீட்டு சூரிய சக்தி (Solar) பயன்கள்',
    categoryEn: 'Educational Content Production',
    categoryTa: 'கல்வி உள்ளடக்கத் தயாரிப்பு',
    serviceKey: 'educational',
    group: 'education',
    featured: true,
    fallbackImage: MEDIA_ASSETS.scienceKnowledge,
  },
  {
    id: '0vLyB4VTdrU',
    url: 'https://www.youtube.com/watch?v=0vLyB4VTdrU',
    title: 'வீட்டை ஆள வந்த ROBOT!',
    categoryEn: 'AI Assistant Visual Production',
    categoryTa: 'AI உதவியுடன் காட்சி தயாரிப்பு',
    serviceKey: 'aiVisual',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.aiVisuals,
  },
  {
    id: 'X-CGkT4L-B8',
    url: 'https://www.youtube.com/watch?v=X-CGkT4L-B8',
    title: 'தோல் பேசுகிறது — Human Body',
    categoryEn: 'Educational Content Production',
    categoryTa: 'கல்வி உள்ளடக்கத் தயாரிப்பு',
    serviceKey: 'educational',
    group: 'education',
    featured: false,
    fallbackImage: MEDIA_ASSETS.scienceKnowledge,
  },
  {
    id: 'gPUSsYMMRDg',
    url: 'https://www.youtube.com/watch?v=gPUSsYMMRDg',
    title: 'ஆண்களின் வலி யாருக்கும் தெரிவதில்லை',
    categoryEn: 'Cinematic Video Production',
    categoryTa: 'சினிமா வீடியோ தயாரிப்பு',
    serviceKey: 'cinematic',
    group: 'entertainment',
    featured: true,
    fallbackImage: MEDIA_ASSETS.heroStage,
  },
  {
    id: 'sIoC3AFwv4A',
    url: 'https://www.youtube.com/watch?v=sIoC3AFwv4A',
    title: 'என் மருமகள் ரொம்ப Modern!',
    categoryEn: 'Digital Content Creation',
    categoryTa: 'டிஜிட்டல் உள்ளடக்க உருவாக்கம்',
    serviceKey: 'digitalContent',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.digitalMedia,
  },
  {
    id: '7Ru5ifdY9xw',
    url: 'https://www.youtube.com/watch?v=7Ru5ifdY9xw',
    title: 'பொய் சொன்னால் சிவப்பாக மாறும் மொபைல்!',
    categoryEn: 'Storytelling & Creative Development',
    categoryTa: 'கதைசொல்லல் & படைப்பு மேம்பாடு',
    serviceKey: 'storytelling',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.educationStudio,
  },
  {
    id: '7tpjJ0VIuTI',
    url: 'https://www.youtube.com/watch?v=7tpjJ0VIuTI',
    title: 'வீட்டை ஆள வந்த ROBOT — Official Teaser',
    categoryEn: 'AI Assistant Visual Production',
    categoryTa: 'AI உதவியுடன் காட்சி தயாரிப்பு',
    serviceKey: 'aiVisual',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.aiVisuals,
  },
  {
    id: 'ElqkWvzEco4',
    url: 'https://www.youtube.com/watch?v=ElqkWvzEco4',
    title: 'Shopping போன கணவன்!',
    categoryEn: 'Social Media Creative Content',
    categoryTa: 'சமூக ஊடகப் படைப்புகள்',
    serviceKey: 'socialMedia',
    group: 'entertainment',
    featured: false,
    fallbackImage: MEDIA_ASSETS.socialCreative,
  },
  {
    id: 'ugiAFOBcwRc',
    url: 'https://www.youtube.com/watch?v=ugiAFOBcwRc',
    title: 'ஐயப்பன் சரணம் & அண்ணாமலையார் ஜோதி',
    categoryEn: 'Creative Media Production',
    categoryTa: 'படைப்பாற்றல் ஊடகத் தயாரிப்பு',
    serviceKey: 'creativeMedia',
    group: 'culture',
    featured: false,
    fallbackImage: MEDIA_ASSETS.tamilHeritage,
  },
]

// Helper to resolve a verified video by YouTube ID
export function getVerifiedVideoUrl(videoId) {
  const match = OFFICIAL_VIDEOS.find((v) => v.id === videoId)
  return match ? match.url : null
}

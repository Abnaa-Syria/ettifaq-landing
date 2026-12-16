import agreement from '@/assets/screens/agreement_details.webp'
import chat from '@/assets/screens/chat.webp'
import details from '@/assets/screens/post_details.webp'
import home from '@/assets/screens/home_general.webp'
import offer from '@/assets/screens/send_offer.webp'
import profile from '@/assets/screens/public_profile.webp'
import promo from '@/assets/screens/home_promo.webp'
import promote from '@/assets/screens/promote_post.webp'
import publish from '@/assets/screens/publish_offer.webp'
import request from '@/assets/screens/request_details.webp'
import stats from '@/assets/screens/stats.webp'
import subscriptions from '@/assets/screens/subscriptions.webp'

/** Real app screens (390×844, rendered from the app's golden tests). */
export const screenImages = {
  home,
  details,
  offer,
  chat,
  agreement,
  profile,
  promo,
  promote,
  publish,
  request,
  stats,
  subscriptions,
} as const

export type ScreenKey = keyof typeof screenImages

import { Hero } from '../components/home/Hero'
import { PromoFeature } from '../components/home/PromoFeature'
import { AngryClubCrawl } from '../components/home/AngryClubCrawl'
import { OrderLanes } from '../components/home/OrderLanes'
import { ReviewsGallery } from '../components/home/ReviewsGallery'
import { SocialEvents } from '../components/home/SocialEvents'
import { WaveDivider } from '../components/layout/WaveDivider'

export default function Home() {
  return (
    <>
      <Hero />
      <PromoFeature />
      <AngryClubCrawl />
      <OrderLanes />
      <ReviewsGallery />
      <SocialEvents />
      {/* Closing wave — scrolls away with the page, revealing the footer below */}
      <WaveDivider />
    </>
  )
}

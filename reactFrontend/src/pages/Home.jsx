import StoryChain from '../components/StoryChain.jsx'
import { BACK_CHAIN, FEATURED_CHAIN, LEFT_CHAIN, RIGHT_CHAIN } from '../data/testStories.js'
import '../css/home.css'

/** Landing page: four story chains slide up, the featured one last. */
export function Home() {
  return (
    <main className="home">
      <h1 className="visually-hidden">RedString</h1>
      <section className="hero" aria-label="Featured timeline">
        <StoryChain place="back" stories={BACK_CHAIN} />
        <StoryChain place="left" stories={LEFT_CHAIN} />
        <StoryChain place="right" stories={RIGHT_CHAIN} />
        <StoryChain place="featured" stories={FEATURED_CHAIN} />
      </section>
    </main>
  )
}

export default Home

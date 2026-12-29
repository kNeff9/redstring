import { useStoredState } from '../hooks/useStoredState.js'

/**
 * Follow toggle. There are no accounts yet, so the choice is only remembered
 * in this browser.
 * @param {object} props
 * @param {string} props.timelineId
 */
export function FollowButton({ timelineId }) {
  const [following, setFollowing] = useStoredState(`redstring:follow:${timelineId}`, false)

  function handleClick() {
    setFollowing(!following)
  }

  return (
    <button type="button" className="follow" aria-pressed={following} onClick={handleClick}>
      <span className="follow-icon" aria-hidden="true">
        <svg viewBox="0 0 34 26" fill="none" stroke="currentColor" strokeWidth="5">
          {following ? <path d="M2 13 12 23 32 3" /> : <path d="M17 2V24M6 13H28" />}
        </svg>
      </span>
      <span className="follow-label">{following ? 'Following' : 'Follow'}</span>
    </button>
  )
}

export default FollowButton

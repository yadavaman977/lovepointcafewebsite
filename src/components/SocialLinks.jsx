import { cafeInfo } from '../data/cafeInfo.js'

function SocialIcon({ name }) {
  if (name === 'Facebook') {
    return (
      <span
        aria-hidden="true"
        className="font-sans text-[25px] font-bold leading-none text-[#1877F2]"
      >
        f
      </span>
    )
  }

  if (name === 'Instagram') {
    return (
      <svg
        aria-hidden="true"
        className="h-[19px] w-[19px] text-[#E4405F]"
        fill="none"
        viewBox="0 0 24 24"
      >
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17.5" cy="6.8" r="1.2" fill="currentColor" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      className="h-[19px] w-[19px] text-[#111111]"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M14.1 3.5h3.1c.2 2.4 1.6 4 4.1 4.3v3.1a9.1 9.1 0 0 1-4.1-1.3v6.2a5.6 5.6 0 1 1-5.6-5.6c.4 0 .8 0 1.2.1v3.2a2.5 2.5 0 1 0 1.3 2.2V3.5Z" />
    </svg>
  )
}

function SocialLinks() {
  const iconClass =
    'border-white/15 bg-white hover:-translate-y-0.5 hover:shadow-md'

  return (
    <div
      aria-label="Social profiles"
      className="flex flex-wrap gap-2"
      role="group"
    >
      {cafeInfo.socialProfiles.map((profile) => {
        const icon = <SocialIcon name={profile.name} />
        const className = `inline-flex h-10 w-10 items-center justify-center rounded-full border transition duration-200 ${iconClass}`

        return profile.url ? (
          <a
            key={profile.name}
            href={profile.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit Love Point Cafe on ${profile.name}`}
            className={className}
          >
            {icon}
          </a>
        ) : (
          <span
            key={profile.name}
            role="img"
            aria-label={`${profile.name} profile`}
            className={className}
          >
            {icon}
          </span>
        )
      })}
    </div>
  )
}

export default SocialLinks

export function SkillDepthBackground() {
  return (
    <div className="skills-depth__background" aria-hidden="true">
      <span className="skills-depth__ambient-glow" />
      <svg className="skills-depth__rings" viewBox="0 0 800 800" focusable="false">
        <g data-skill-rings>
          <circle cx="400" cy="400" r="148" />
          <circle cx="400" cy="400" r="228" />
          <circle cx="400" cy="400" r="312" />
          <circle cx="400" cy="400" r="388" />
        </g>
      </svg>
    </div>
  )
}

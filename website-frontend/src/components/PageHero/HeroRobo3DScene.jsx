import "./HeroRobo3DScene.css";

export default function HeroRobo3DScene() {
  return (
    <div className="hr3d-stage" aria-hidden="true">
      {/* Background Semicircle */}
      <div className="hr3d-semicircle" />

      {/* Glowing Hologram Panels */}
      <div className="hr3d-holo hr3d-holo-bulb">
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M24 8a10 10 0 0 0-6 18v4h12v-4a10 10 0 0 0-6-18Z"
            stroke="#FAF8F5"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path d="M19 34h10M21 38h6" stroke="#FAF8F5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="hr3d-holo hr3d-holo-chip">
        <svg viewBox="0 0 48 48" fill="none">
          <rect x="14" y="14" width="20" height="20" rx="3" stroke="#FAF8F5" strokeWidth="2.4" />
          <rect x="20" y="20" width="8" height="8" rx="1" fill="#FAF8F5" />
          <path
            d="M20 8v6M28 8v6M20 34v6M28 34v6M8 20h6M8 28h6M34 20h6M34 28h6"
            stroke="#FAF8F5"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Hovering Drone */}
      <div className="hr3d-drone">
        <span className="hr3d-drone-rotor hr3d-rotor-l" />
        <span className="hr3d-drone-body" />
        <span className="hr3d-drone-rotor hr3d-rotor-r" />
      </div>

      {/* Windmill / Wind Turbine */}
      <div className="hr3d-windmill">
        <div className="hr3d-windmill-blades">
          <span className="hr3d-blade hr3d-b1" />
          <span className="hr3d-blade hr3d-b2" />
          <span className="hr3d-blade hr3d-b3" />
        </div>
        <div className="hr3d-windmill-pole" />
      </div>

      {/* Stacked Books */}
      <div className="hr3d-books">
        <div className="hr3d-book hr3d-book-top" />
        <div className="hr3d-book hr3d-book-bottom" />
      </div>

      {/* Autonomous Rover Car */}
      <div className="hr3d-rover">
        <div className="hr3d-rover-sensor">
          <span className="hr3d-rover-eye" />
          <span className="hr3d-rover-eye" />
        </div>
        <div className="hr3d-rover-chassis" />
        <div className="hr3d-rover-wheels">
          <span />
          <span />
        </div>
      </div>

      {/* 3D Robot + Laptop + Platform */}
      <div className="hr3d-robot">
        <div className="hr3d-robot-headset" />
        <div className="hr3d-robot-head">
          <div className="hr3d-robot-visor">
            <span className="hr3d-eye" />
            <span className="hr3d-eye" />
          </div>
        </div>
        <div className="hr3d-robot-torso">
          <span className="hr3d-core" />
        </div>
        <div className="hr3d-laptop">
          <span className="hr3d-laptop-logo">P</span>
        </div>
      </div>

      <div className="hr3d-platform" />
    </div>
  );
}

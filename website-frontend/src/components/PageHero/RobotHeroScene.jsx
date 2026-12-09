import { Bot, CarFront, CircuitBoard, Cpu, Lightbulb, RadioTower } from "lucide-react";
import "./RobotHeroScene.css";

const devices = [
  { className: "robot-device-light", icon: Lightbulb, label: "IDEA LAB" },
  { className: "robot-device-chip", icon: Cpu, label: "MICROCONTROLLER" },
  { className: "robot-device-board", icon: CircuitBoard, label: "BUILD & TEST" },
  { className: "robot-device-rover", icon: CarFront, label: "ROBOTICS" },
];

export default function RobotHeroScene() {
  return (
    <div className="robot-hero-scene" aria-hidden="true">
      <div className="robot-hero-grid" />
      <div className="robot-hero-orbit robot-hero-orbit-outer" />
      <div className="robot-hero-orbit robot-hero-orbit-inner" />
      <div className="robot-hero-platform">
        <span />
      </div>

      <div className="robot-hero-character">
        <span className="robot-hero-antenna" />
        <span className="robot-hero-head">
          <span className="robot-hero-face">
            <i />
            <i />
            <b />
          </span>
        </span>
        <span className="robot-hero-neck" />
        <span className="robot-hero-arm robot-hero-arm-left" />
        <span className="robot-hero-arm robot-hero-arm-right" />
        <span className="robot-hero-body">
          <Bot size={46} strokeWidth={1.8} />
          <i />
        </span>
        <span className="robot-hero-leg robot-hero-leg-left" />
        <span className="robot-hero-leg robot-hero-leg-right" />
        <span className="robot-hero-foot robot-hero-foot-left" />
        <span className="robot-hero-foot robot-hero-foot-right" />
      </div>

      {devices.map(({ className, icon: Icon, label }) => (
        <div className={`robot-device ${className}`} key={label}>
          <span className="robot-device-icon"><Icon size={22} strokeWidth={2} /></span>
          <span>{label}</span>
        </div>
      ))}

      <div className="robot-hero-signal"><RadioTower size={20} /></div>
    </div>
  );
}

import { useState } from "react";
import {
  Activity,
  BookOpen,
  Bot,
  CheckCircle2,
  Code2,
  Cpu,
  GraduationCap,
  Layers,
  Lightbulb,
  Mail,
  MessageSquare,
  Package,
  Radio,
  Search,
  ShieldCheck,
  Sprout,
  Thermometer,
  Users,
  Wifi,
  Wrench,
  Zap,
} from "lucide-react";
import "./HeroScenes.css";

function SceneNode({ icon: Icon, label, detail = "", className = "" }) {
  return (
    <div className={`scene-node ${className}`}>
      <span className="scene-node-icon"><Icon size={20} aria-hidden="true" /></span>
      <span className="scene-node-copy">
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
      <span className="scene-node-status" aria-hidden="true" />
    </div>
  );
}

function CircuitPaths({ className = "" }) {
  return (
    <svg className={`scene-circuit-paths ${className}`} viewBox="0 0 600 420" fill="none" aria-hidden="true">
      <path d="M300 210H180V110H90M300 210H420V105H505M300 210H180V325H82M300 210H430V325H520" />
      <path d="M300 210H420V105H505M300 210H180V325H82" className="scene-path-secondary" />
      <circle cx="300" cy="210" r="4" />
      <circle cx="90" cy="110" r="4" />
      <circle cx="505" cy="105" r="4" />
      <circle cx="82" cy="325" r="4" />
      <circle cx="520" cy="325" r="4" />
    </svg>
  );
}

export function HomeScene() {
  return (
    <div className="hero-illustration hero-scene-home">
      <div className="scene-canvas">
        <CircuitPaths />
        <div className="scene-hub">
          <span><Cpu size={32} aria-hidden="true" /></span>
          <strong>IoT gateway</strong>
          <small>Device network</small>
          <i aria-hidden="true" />
        </div>
        <SceneNode icon={BookOpen} label="Classroom" detail="Learning node" className="home-node home-node-one" />
        <SceneNode icon={Wrench} label="Smart lab" detail="Build node" className="home-node home-node-two" />
        <SceneNode icon={Sprout} label="Garden" detail="Sensor node" className="home-node home-node-three" />
        <SceneNode icon={ShieldCheck} label="Library" detail="Environment node" className="home-node home-node-four" />
      </div>
    </div>
  );
}

export function AboutScene() {
  return (
    <div className="hero-illustration hero-scene-about">
      <div className="scene-canvas">
        <div className="scene-process-line" aria-hidden="true" />
        <SceneNode icon={Lightbulb} label="Idea" detail="Curiosity" className="process-node process-node-one" />
        <SceneNode icon={Cpu} label="Prototype" detail="First circuit" className="process-node process-node-two" />
        <SceneNode icon={Bot} label="Innovation" detail="Working model" className="process-node process-node-three" />
        <div className="scene-process-caption"><Zap size={15} aria-hidden="true" /> From concept to creation</div>
      </div>
    </div>
  );
}

export function CoursesScene() {
  return (
    <div className="hero-illustration hero-scene-courses">
      <div className="scene-canvas">
        <div className="circuit-board">
          <span className="board-chip"><Cpu size={30} aria-hidden="true" /><small>ESP32</small></span>
          <span className="board-pin board-pin-one" />
          <span className="board-pin board-pin-two" />
          <span className="board-pin board-pin-three" />
          <span className="board-port" />
        </div>
        <div className="breadboard">
          {Array.from({ length: 28 }, (_, index) => <i key={index} />)}
        </div>
        <svg className="course-wire-paths" viewBox="0 0 600 420" fill="none" aria-hidden="true">
          <path d="M186 204C246 172 265 168 324 192S397 245 450 211" />
          <path d="M189 224C251 256 298 263 358 232S412 196 470 204" />
        </svg>
        <div className="circuit-component circuit-led"><i /><span>LED</span></div>
        <div className="circuit-component circuit-sensor"><Thermometer size={19} aria-hidden="true" /><span>Sensor</span></div>
        <div className="scene-data-readout"><Activity size={15} aria-hidden="true" /><span>Sample</span><small>sensor interface</small></div>
      </div>
    </div>
  );
}

export function ProductsScene({ children }) {
  return (
    <div className="hero-illustration hero-scene-products">
      <div className="scene-canvas">
        <div className="assembly-core">
          {children || <Cpu size={34} aria-hidden="true" />}
          <small>IoT learning kit</small>
        </div>
        <SceneNode icon={Wifi} label="Wi-Fi module" className="assembly-node assembly-node-one" />
        <SceneNode icon={Thermometer} label="Temp sensor" className="assembly-node assembly-node-two" />
        <SceneNode icon={Radio} label="Signal module" className="assembly-node assembly-node-three" />
        <SceneNode icon={Lightbulb} label="LED output" className="assembly-node assembly-node-four" />
        <span className="assembly-guide guide-one" aria-hidden="true" />
        <span className="assembly-guide guide-two" aria-hidden="true" />
        <span className="assembly-guide guide-three" aria-hidden="true" />
      </div>
    </div>
  );
}

export function PricingScene() {
  return (
    <div className="hero-illustration hero-scene-pricing">
      <div className="scene-canvas">
        <div className="scene-hub pricing-hub">
          <span><Layers size={30} aria-hidden="true" /></span>
          <strong>Learning plan</strong>
          <small>Choose your path</small>
        </div>
        <SceneNode icon={GraduationCap} label="Courses" className="pricing-node pricing-node-one" />
        <SceneNode icon={Wrench} label="Projects" className="pricing-node pricing-node-two" />
        <SceneNode icon={Users} label="Mentors" className="pricing-node pricing-node-three" />
        <SceneNode icon={Package} label="Kits" className="pricing-node pricing-node-four" />
        <CircuitPaths className="pricing-paths" />
      </div>
    </div>
  );
}

export function FaqScene() {
  return (
    <div className="hero-illustration hero-scene-faq">
      <div className="scene-canvas">
        <div className="faq-hub"><Search size={25} aria-hidden="true" /><strong>Answer hub</strong></div>
        <SceneNode icon={MessageSquare} label="Course access" className="faq-node faq-node-one" />
        <SceneNode icon={Package} label="Kit setup" className="faq-node faq-node-two" />
        <SceneNode icon={Users} label="Age & levels" className="faq-node faq-node-three" />
        <svg className="faq-paths" viewBox="0 0 600 420" fill="none" aria-hidden="true">
          <path d="M300 208L139 105M300 208L459 105M300 208L300 338" />
          <circle cx="139" cy="105" r="4" /><circle cx="459" cy="105" r="4" /><circle cx="300" cy="338" r="4" />
        </svg>
      </div>
    </div>
  );
}

export function HelpScene() {
  return (
    <div className="hero-illustration hero-scene-help">
      <div className="scene-canvas">
        <div className="diagnostic-device">
          <div className="diagnostic-device-top"><span /><span /><span /><small>DEVICE CHECK</small></div>
          <div className="diagnostic-device-body">
            <Cpu size={32} aria-hidden="true" />
            <strong>Connection check</strong>
            <span><i /> Connection checklist</span>
            <span><i /> Sensor setup steps</span>
            <span><i /> Troubleshooting guide</span>
          </div>
        </div>
        <SceneNode icon={Wifi} label="Network" detail="Check connection" className="diagnostic-node diagnostic-node-one" />
        <SceneNode icon={Wrench} label="Kit setup" detail="Step-by-step guide" className="diagnostic-node diagnostic-node-two" />
      </div>
    </div>
  );
}

export function ContactScene() {
  return (
    <div className="hero-illustration hero-scene-contact">
      <div className="scene-canvas">
        <div className="contact-gateway"><Wifi size={28} aria-hidden="true" /><strong>ProJenius</strong><small>team gateway</small></div>
        <div className="contact-message"><Mail size={24} aria-hidden="true" /><span>Message</span><i /></div>
        <SceneNode icon={Users} label="Learners" className="contact-node contact-node-one" />
        <SceneNode icon={GraduationCap} label="Institutions" className="contact-node contact-node-two" />
        <svg className="contact-paths" viewBox="0 0 600 420" fill="none" aria-hidden="true">
          <path d="M132 138L294 210L463 127M132 284L294 210L463 284" />
          <circle cx="294" cy="210" r="5" />
        </svg>
      </div>
    </div>
  );
}

export function ProductDetailScene({ image, name = "Learning kit" }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="hero-illustration hero-scene-product-detail">
      <div className="scene-canvas">
        {image && !imageFailed ? (
          <img
            className="detail-scene-image"
            src={image}
            alt={`${name} components`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="detail-scene-placeholder"><Package size={60} aria-hidden="true" /><span>Kit components</span></div>
        )}
        <div className="detail-floating-chip detail-chip-one"><Cpu size={17} aria-hidden="true" /> Controller</div>
        <div className="detail-floating-chip detail-chip-two"><Wifi size={17} aria-hidden="true" /> Connectivity</div>
      </div>
    </div>
  );
}

export function CourseDetailScene({ image, name = "Course project" }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="hero-illustration hero-scene-course-detail">
      <div className="scene-canvas">
        {image && !imageFailed ? (
          <img
            className="detail-scene-image"
            src={image}
            alt={`${name} learning project`}
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="detail-scene-placeholder"><Cpu size={60} aria-hidden="true" /><span>Project circuit</span></div>
        )}
        <div className="detail-floating-chip detail-chip-one"><Code2 size={17} aria-hidden="true" /> Learn</div>
        <div className="detail-floating-chip detail-chip-two"><Lightbulb size={17} aria-hidden="true" /> Build</div>
      </div>
    </div>
  );
}

export function HelpArticleScene() {
  return (
    <div className="hero-illustration hero-scene-help-article">
      <div className="scene-canvas">
        <div className="help-flow">
          <span><Search size={20} aria-hidden="true" /></span>
          <i aria-hidden="true" />
          <span><Wrench size={20} aria-hidden="true" /></span>
          <i aria-hidden="true" />
          <span><CheckCircle2 size={20} aria-hidden="true" /></span>
        </div>
        <div className="help-flow-labels"><small>Check</small><small>Resolve</small><small>Continue</small></div>
      </div>
    </div>
  );
}

export function NotFoundScene() {
  const [connected, setConnected] = useState(false);

  return (
    <div className="hero-illustration hero-scene-not-found">
      <div className={`scene-canvas ${connected ? "is-connected" : ""}`}>
        <div className="disconnected-device"><Cpu size={30} aria-hidden="true" /><span>NODE</span></div>
        <div className="broken-wire" aria-hidden="true"><i /><i /></div>
        <div className="disconnected-device destination-device"><Wifi size={27} aria-hidden="true" /><span>NETWORK</span></div>
        <button type="button" className="scene-reconnect-button" onClick={() => setConnected((value) => !value)}>
          <Zap size={15} aria-hidden="true" />
          {connected ? "Circuit connected" : "Reconnect circuit"}
        </button>
        <div className="scene-status-pill">{connected ? "Connection restored" : "Connection interrupted"}</div>
      </div>
    </div>
  );
}

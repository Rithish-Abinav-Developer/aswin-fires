// Maps icon names stored in /data to lucide components (explicit map keeps the bundle small).
import {
  Award, BellRing, BrickWall, Building2, Cable, Cctv, ClipboardCheck, DoorOpen, Droplets, Eye, Factory, Fan,
  FileText, Flame, Fuel, Gauge, GraduationCap, HardHat, HeartPulse, Hotel, Landmark, Layers, LockKeyhole,
  Megaphone, Radio, Ruler, Server, ShieldAlert, ShieldCheck, Siren, Target, Truck, Waves, Wind, Wrench, Zap,
} from "lucide-react";

const map = {
  Award, BellRing, BrickWall, Building2, Cable, Cctv, ClipboardCheck, DoorOpen, Droplets, Eye, Factory, Fan,
  FileText, Flame, Fuel, Gauge, GraduationCap, HardHat, HeartPulse, Hotel, Landmark, Layers, LockKeyhole,
  Megaphone, Radio, Ruler, Server, ShieldAlert, ShieldCheck, Siren, Target, Truck, Waves, Wind, Wrench, Zap,
};

export default function Icon({ name, size = 24, strokeWidth = 1.6, ...rest }) {
  const Cmp = map[name] || Flame;
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" {...rest} />;
}

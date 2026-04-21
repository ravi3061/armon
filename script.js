/* ============================================
   DEFENSE ARSENAL SHOWCASE — script.js
   Equipment Database & Interactivity
   ============================================ */

// ── Equipment Database (40+ items across 8 categories) ──
const equipmentData = [
  // ── DRONES & UAVs ──
  {
    id: 1, name: "MQ-9 Reaper", category: "drones", type: "Combat UAV (MALE)",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The General Atomics MQ-9 Reaper is a remotely piloted aircraft capable of both surveillance and precision strike missions. It has become the primary combat drone of the US Air Force.",
    specs: { range: "1,850 km", speed: "482 km/h", ceiling: "15,240 m", payload: "1,746 kg" },
    image: "images/drones.png"
  },
  {
    id: 2, name: "RQ-4 Global Hawk", category: "drones", type: "Surveillance UAV (HALE)",
    origin: "🇺🇸 USA", status: "Active",
    desc: "Northrop Grumman's RQ-4 Global Hawk provides high-altitude, long-endurance reconnaissance. It can survey up to 100,000 sq km of terrain per day.",
    specs: { endurance: "34+ hours", ceiling: "18,288 m", range: "22,780 km", wingspan: "39.9 m" },
    image: "images/drones.png"
  },
  {
    id: 3, name: "Bayraktar TB2", category: "drones", type: "Tactical UAV (MALE)",
    origin: "🇹🇷 Turkey", status: "Active",
    desc: "The Bayraktar TB2 is a medium-altitude, long-endurance tactical UAV that gained fame in multiple conflicts. It carries smart munitions and advanced sensors.",
    specs: { endurance: "27 hours", ceiling: "7,620 m", speed: "220 km/h", payload: "150 kg" },
    image: "images/drones.png"
  },
  {
    id: 4, name: "IAI Heron TP", category: "drones", type: "Strategic UAV (MALE)",
    origin: "🇮🇱 Israel", status: "Active",
    desc: "The Heron TP (Eitan) is one of the largest drones in service, used for ISR and strike missions. It features advanced EO/IR sensors and satellite communication.",
    specs: { endurance: "36 hours", ceiling: "13,700 m", range: "7,400 km", wingspan: "26 m" },
    image: "images/drones.png"
  },
  {
    id: 5, name: "Wing Loong II", category: "drones", type: "Combat UAV (MALE)",
    origin: "🇨🇳 China", status: "Active",
    desc: "The Chengdu Wing Loong II is a multi-role strike-capable drone widely exported. It carries precision-guided munitions for air-to-ground missions.",
    specs: { endurance: "20 hours", speed: "370 km/h", ceiling: "9,000 m", payload: "480 kg" },
    image: "images/drones.png"
  },

  // ── MISSILES & ROCKETS ──
  {
    id: 6, name: "Tomahawk BGM-109", category: "missiles", type: "Cruise Missile",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Tomahawk is a long-range, all-weather, subsonic cruise missile used for land attack. It can be launched from ships and submarines with pinpoint accuracy.",
    specs: { range: "2,500 km", speed: "Mach 0.75", warhead: "450 kg", guidance: "GPS/INS/TERCOM" },
    image: "images/missiles.png"
  },
  {
    id: 7, name: "BrahMos", category: "missiles", type: "Supersonic Cruise Missile",
    origin: "🇮🇳🇷🇺 India/Russia", status: "Active",
    desc: "BrahMos is the world's fastest supersonic cruise missile, jointly developed by India and Russia. It can be launched from land, ship, submarine, or aircraft.",
    specs: { range: "290-500 km", speed: "Mach 2.8", warhead: "200-300 kg", guidance: "INS/GPS/Active Radar" },
    image: "images/missiles.png"
  },
  {
    id: 8, name: "Patriot PAC-3", category: "missiles", type: "Air Defense System",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The MIM-104 Patriot PAC-3 is an advanced surface-to-air missile system providing defense against aircraft, tactical ballistic missiles, and cruise missiles.",
    specs: { range: "70 km", ceiling: "24,200 m", speed: "Mach 5", tracking: "AN/MPQ-65 Radar" },
    image: "images/missiles.png"
  },
  {
    id: 9, name: "S-400 Triumf", category: "missiles", type: "Air Defense System",
    origin: "🇷🇺 Russia", status: "Active",
    desc: "The S-400 Triumf is Russia's most advanced long-range anti-aircraft weapon system. It can engage aircraft, UAVs, cruise missiles, and ballistic missile warheads.",
    specs: { range: "400 km", ceiling: "30,000 m", targets: "80 simultaneous", missiles: "4 types" },
    image: "images/missiles.png"
  },
  {
    id: 10, name: "ATACMS M57E1", category: "missiles", type: "Tactical Ballistic Missile",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Army Tactical Missile System (ATACMS) is a short-range ballistic missile launched from MLRS platforms, providing deep-strike capability against high-value targets.",
    specs: { range: "300 km", warhead: "Unitary 227 kg", speed: "Mach 3+", platform: "HIMARS/M270" },
    image: "images/missiles.png"
  },

  // ── FIGHTER JETS & AIRCRAFT ──
  {
    id: 11, name: "F-22 Raptor", category: "jets", type: "5th Gen Air Superiority Fighter",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Lockheed Martin F-22 Raptor is the world's premier air superiority fighter. It combines stealth, supercruise, supermaneuverability, and integrated avionics.",
    specs: { speed: "Mach 2.25", ceiling: "19,812 m", range: "2,960 km", thrust: "156 kN x2" },
    image: "images/jets.png"
  },
  {
    id: 12, name: "F-35 Lightning II", category: "jets", type: "5th Gen Multirole Fighter",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The F-35 Lightning II is the most advanced multirole stealth fighter. It comes in three variants: CTOL, STOVL, and carrier-based, serving multiple allied nations.",
    specs: { speed: "Mach 1.6", ceiling: "15,240 m", range: "2,220 km", sensors: "AESA + DAS" },
    image: "images/jets.png"
  },
  {
    id: 13, name: "Su-57 Felon", category: "jets", type: "5th Gen Multirole Fighter",
    origin: "🇷🇺 Russia", status: "Active",
    desc: "The Sukhoi Su-57 is Russia's first stealth fighter, featuring supermaneuverability with 3D thrust vectoring. It combines stealth, speed, and advanced avionics.",
    specs: { speed: "Mach 2.0", ceiling: "20,000 m", range: "3,500 km", thrust: "176 kN x2" },
    image: "images/jets.png"
  },
  {
    id: 14, name: "Dassault Rafale", category: "jets", type: "4.5 Gen Multirole Fighter",
    origin: "🇫🇷 France", status: "Active",
    desc: "The Dassault Rafale is a twin-engine, canard delta wing multirole fighter. It excels in air supremacy, ground attack, reconnaissance, and nuclear deterrence.",
    specs: { speed: "Mach 1.8", ceiling: "15,235 m", range: "3,700 km", hardpoints: "14" },
    image: "images/jets.png"
  },
  {
    id: 15, name: "Eurofighter Typhoon", category: "jets", type: "4.5 Gen Multirole Fighter",
    origin: "🇪🇺 Europe", status: "Active",
    desc: "The Eurofighter Typhoon is a highly agile twin-engine multirole fighter developed by a European consortium. It serves with several NATO air forces.",
    specs: { speed: "Mach 2.0", ceiling: "19,812 m", range: "2,900 km", thrust: "90 kN x2" },
    image: "images/jets.png"
  },
  {
    id: 16, name: "J-20 Mighty Dragon", category: "jets", type: "5th Gen Stealth Fighter",
    origin: "🇨🇳 China", status: "Active",
    desc: "The Chengdu J-20 is China's first operational stealth fighter. Its large airframe and canard configuration prioritize long-range interception and strike.",
    specs: { speed: "Mach 2.0+", ceiling: "20,000 m", range: "5,500 km", engines: "WS-15 x2" },
    image: "images/jets.png"
  },

  // ── TANKS & ARMORED VEHICLES ──
  {
    id: 17, name: "M1A2 Abrams SEPv3", category: "tanks", type: "Main Battle Tank",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The M1A2 Abrams is the backbone of the US Army's armored force. The SEPv3 variant features improved armor, electronics, and ammunition data link capability.",
    specs: { weight: "73.6 tons", speed: "67 km/h", armor: "Depleted Uranium + Chobham", gun: "120mm M256" },
    image: "images/tanks.png"
  },
  {
    id: 18, name: "Leopard 2A7+", category: "tanks", type: "Main Battle Tank",
    origin: "🇩🇪 Germany", status: "Active",
    desc: "The Leopard 2A7+ is the latest evolution of the renowned Leopard 2 family. It features enhanced urban combat capabilities and advanced protection systems.",
    specs: { weight: "67 tons", speed: "72 km/h", armor: "Composite + ERA", gun: "120mm Rh-120 L/55" },
    image: "images/tanks.png"
  },
  {
    id: 19, name: "T-14 Armata", category: "tanks", type: "Next-Gen Main Battle Tank",
    origin: "🇷🇺 Russia", status: "In Production",
    desc: "The T-14 Armata features a revolutionary unmanned turret and armored crew capsule. It represents a new generation of Russian tank design with active protection.",
    specs: { weight: "55 tons", speed: "80 km/h", armor: "Malachit APS", gun: "125mm 2A82-1M" },
    image: "images/tanks.png"
  },
  {
    id: 20, name: "Challenger 3", category: "tanks", type: "Main Battle Tank",
    origin: "🇬🇧 UK", status: "Development",
    desc: "The Challenger 3 is the UK's next-generation MBT upgrade, featuring a new turret, improved armor, and the Rh-120 L/55 smoothbore gun replacing the L30 rifled gun.",
    specs: { weight: "66 tons", speed: "60 km/h", armor: "Dorchester Level 2", gun: "120mm L/55" },
    image: "images/tanks.png"
  },
  {
    id: 21, name: "K2 Black Panther", category: "tanks", type: "Main Battle Tank",
    origin: "🇰🇷 South Korea", status: "Active",
    desc: "The K2 Black Panther is one of the most advanced MBTs in the world, featuring autoloader, in-arm suspension, and comprehensive active protection systems.",
    specs: { weight: "55 tons", speed: "70 km/h", armor: "Composite + ERA + KAPS", gun: "120mm Rh-120 L/55" },
    image: "images/tanks.png"
  },

  // ── GUNS & FIREARMS ──
  {
    id: 22, name: "M4A1 Carbine", category: "guns", type: "Assault Rifle (5.56mm)",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The M4A1 is the standard-issue carbine for the US military. Its compact size, reliability, and modularity make it one of the most widely used military rifles.",
    specs: { caliber: "5.56x45mm NATO", rate: "700-950 rpm", range: "500 m", weight: "3.4 kg" },
    image: "images/guns.png"
  },
  {
    id: 23, name: "AK-47/AKM", category: "guns", type: "Assault Rifle (7.62mm)",
    origin: "🇷🇺 Russia", status: "Active",
    desc: "The AK-47 is the most produced firearm in history. Known for its legendary reliability in harsh conditions, it remains in service worldwide with over 100 million units produced.",
    specs: { caliber: "7.62x39mm", rate: "600 rpm", range: "350 m", weight: "3.47 kg" },
    image: "images/guns.png"
  },
  {
    id: 24, name: "Barrett M82A1", category: "guns", type: "Anti-Materiel Rifle (.50 BMG)",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Barrett M82 is a recoil-operated, semi-automatic anti-materiel rifle. It is used for explosive ordnance disposal, counter-sniper, and equipment destruction.",
    specs: { caliber: ".50 BMG", range: "1,800 m", weight: "14 kg", muzzle: "853 m/s" },
    image: "images/guns.png"
  },
  {
    id: 25, name: "HK416", category: "guns", type: "Assault Rifle (5.56mm)",
    origin: "🇩🇪 Germany", status: "Active",
    desc: "The HK416 is an enhanced AR-15 platform featuring a proprietary gas piston system. Famed for being used by SEAL Team Six, it's adopted by multiple special forces.",
    specs: { caliber: "5.56x45mm NATO", rate: "700-900 rpm", range: "600 m", weight: "3.56 kg" },
    image: "images/guns.png"
  },
  {
    id: 26, name: "FN SCAR-H", category: "guns", type: "Battle Rifle (7.62mm)",
    origin: "🇧🇪 Belgium", status: "Active",
    desc: "The FN SCAR-H (Mk 17) is a modular battle rifle used by US SOCOM. Its 7.62mm caliber provides superior range and stopping power compared to 5.56mm platforms.",
    specs: { caliber: "7.62x51mm NATO", rate: "600 rpm", range: "800 m", weight: "3.86 kg" },
    image: "images/guns.png"
  },
  {
    id: 27, name: "Glock 19 Gen5", category: "guns", type: "Service Pistol (9mm)",
    origin: "🇦🇹 Austria", status: "Active",
    desc: "The Glock 19 is one of the most popular military and law enforcement sidearms globally. Its compact frame, 15+1 capacity, and reliability make it a standard choice.",
    specs: { caliber: "9x19mm Parabellum", capacity: "15+1 rounds", weight: "0.63 kg", barrel: "102 mm" },
    image: "images/guns.png"
  },

  // ── AMMUNITION & ORDNANCE ──
  {
    id: 28, name: "M855A1 EPR", category: "ammunition", type: "5.56mm Enhanced Performance Round",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The M855A1 Enhanced Performance Round is the US Army's standard 5.56mm cartridge, offering improved accuracy, penetration against hardened steel, and terminal performance.",
    specs: { caliber: "5.56x45mm", velocity: "961 m/s", penetration: "9.5mm mild steel", type: "Copper core" },
    image: "images/ammunition.png"
  },
  {
    id: 29, name: "GBU-39 SDB", category: "ammunition", type: "Small Diameter Bomb",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The GBU-39 Small Diameter Bomb is a precision-guided glide bomb designed for minimal collateral damage. Its folding wings allow carriage of 4 bombs per station.",
    specs: { weight: "113 kg", range: "110 km", guidance: "GPS/INS", warhead: "Blast/Frag" },
    image: "images/ammunition.png"
  },
  {
    id: 30, name: "JDAM", category: "ammunition", type: "GPS-Guided Bomb Kit",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Joint Direct Attack Munition converts unguided bombs into precision-guided weapons using GPS/INS guidance. Over 500,000 units have been produced.",
    specs: { accuracy: "< 13 m CEP", variants: "Mk82/83/84", guidance: "GPS/INS", cost: "$21,000/kit" },
    image: "images/ammunition.png"
  },
  {
    id: 31, name: "120mm M829A4 APFSDS", category: "ammunition", type: "Tank Sabot Round",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The M829A4 is the latest generation kinetic energy penetrator for the M1 Abrams. It uses a depleted uranium dart to defeat the most advanced composite armors.",
    specs: { caliber: "120mm", velocity: "1,700 m/s", core: "Depleted Uranium", type: "APFSDS-T" },
    image: "images/ammunition.png"
  },
  {
    id: 32, name: "AGM-114R Hellfire II", category: "ammunition", type: "Air-to-Ground Missile",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The AGM-114R Hellfire II is a multi-purpose air-to-ground missile used on drones and helicopters. The Romeo variant has a multi-purpose warhead for varied targets.",
    specs: { range: "8 km", speed: "Mach 1.3", guidance: "Semi-Active Laser", warhead: "Multi-Purpose" },
    image: "images/ammunition.png"
  },

  // ── NAVAL VESSELS ──
  {
    id: 33, name: "Arleigh Burke DDG", category: "naval", type: "Guided Missile Destroyer",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Arleigh Burke-class is the US Navy's primary surface combatant. Armed with the Aegis Combat System, it provides anti-air, anti-submarine, and strike capabilities.",
    specs: { displacement: "9,800 tons", speed: "30+ knots", armament: "96 VLS cells", crew: "323" },
    image: "images/drones.png"
  },
  {
    id: 34, name: "Virginia-Class SSN", category: "naval", type: "Nuclear Attack Submarine",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Virginia-class submarines are the backbone of the US Navy's undersea fleet. They provide covert ISR, strike, and special operations capabilities.",
    specs: { displacement: "7,900 tons", speed: "25+ knots", depth: "Classified", armament: "Tomahawk + Mk48" },
    image: "images/drones.png"
  },
  {
    id: 35, name: "Type 45 Daring", category: "naval", type: "Air Defense Destroyer",
    origin: "🇬🇧 UK", status: "Active",
    desc: "The Type 45 Daring-class is the Royal Navy's most advanced air defense destroyer. Its PAAMS/Sea Viper system can track hundreds of targets simultaneously.",
    specs: { displacement: "8,500 tons", speed: "29+ knots", missile: "Sea Viper/Aster", radar: "Sampson AESA" },
    image: "images/drones.png"
  },

  // ── MILITARY VEHICLES ──
  {
    id: 36, name: "JLTV Oshkosh", category: "vehicles", type: "Light Tactical Vehicle",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Joint Light Tactical Vehicle replaces the Humvee as the US military's primary light tactical vehicle. It offers superior mine and IED protection while maintaining off-road mobility.",
    specs: { weight: "6.35 tons", speed: "112 km/h", protection: "MRAP-level", payload: "1,588 kg" },
    image: "images/tanks.png"
  },
  {
    id: 37, name: "Stryker ICV", category: "vehicles", type: "Infantry Combat Vehicle",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The Stryker is an 8x8 wheeled armored vehicle forming the backbone of Stryker Brigade Combat Teams. It balances protection, mobility, and deployability.",
    specs: { weight: "19 tons", speed: "97 km/h", armor: "Ceramic + Slat", crew: "2 + 9 troops" },
    image: "images/tanks.png"
  },
  {
    id: 38, name: "BMP-3", category: "vehicles", type: "Infantry Fighting Vehicle",
    origin: "🇷🇺 Russia", status: "Active",
    desc: "The BMP-3 is a heavily armed amphibious IFV featuring a unique 100mm gun/launcher and 30mm autocannon. It combines firepower, mobility, and troop transport capability.",
    specs: { weight: "18.7 tons", speed: "70 km/h", armament: "100mm + 30mm", crew: "3 + 7" },
    image: "images/tanks.png"
  },
  {
    id: 39, name: "CV90 Mk IV", category: "vehicles", type: "Infantry Fighting Vehicle",
    origin: "🇸🇪 Sweden", status: "Active",
    desc: "The CV90 Mk IV is the latest evolution of the Combat Vehicle 90 family. It features advanced situational awareness, modular armor, and a 35mm Bushmaster III cannon.",
    specs: { weight: "37 tons", speed: "70 km/h", armament: "35mm cannon", protection: "Level 6" },
    image: "images/tanks.png"
  },
  {
    id: 40, name: "HIMARS M142", category: "vehicles", type: "Multiple Launch Rocket System",
    origin: "🇺🇸 USA", status: "Active",
    desc: "The M142 HIMARS is a lightweight, wheeled rocket artillery system capable of firing GMLRS rockets and ATACMS missiles. It gained fame for its combat effectiveness and rapid shoot-and-scoot capability.",
    specs: { rockets: "6x GMLRS / 1x ATACMS", range: "300+ km", speed: "85 km/h", crew: "3" },
    image: "images/tanks.png"
  },
  {
    id: 41, name: "Panzerhaubitze 2000", category: "vehicles", type: "Self-Propelled Howitzer",
    origin: "🇩🇪 Germany", status: "Active",
    desc: "The PzH 2000 is one of the most powerful self-propelled howitzers in the world. It can fire 3 rounds in 9 seconds and engage targets with MRSI (Multiple Rounds Simultaneous Impact).",
    specs: { caliber: "155mm L/52", range: "56 km (Vulcano)", rate: "10 rpm", weight: "55.8 tons" },
    image: "images/tanks.png"
  }
];

// ── Category Metadata ──
const categories = [
  { id: "all", label: "All Systems", icon: "⚡" },
  { id: "drones", label: "Drones & UAVs", icon: "🛸" },
  { id: "missiles", label: "Missiles", icon: "🚀" },
  { id: "jets", label: "Fighter Jets", icon: "✈️" },
  { id: "tanks", label: "Tanks", icon: "🛡️" },
  { id: "guns", label: "Guns & Firearms", icon: "🔫" },
  { id: "ammunition", label: "Ammunition", icon: "💥" },
  { id: "naval", label: "Naval Vessels", icon: "🚢" },
  { id: "vehicles", label: "Military Vehicles", icon: "🚛" }
];

// ── Timeline Data ──
const timelineData = [
  { year: "1940s", title: "Birth of Jet Age", desc: "The Me 262 and Gloster Meteor ushered in the era of jet-powered military aircraft, forever changing aerial combat." },
  { year: "1960s", title: "Nuclear Submarine Fleet", desc: "USS Nautilus and USS George Washington demonstrated the strategic capability of nuclear-powered submarines carrying ballistic missiles." },
  { year: "1970s", title: "Precision-Guided Munitions", desc: "The introduction of laser-guided bombs revolutionized air-to-ground warfare with pinpoint accuracy." },
  { year: "1990s", title: "Stealth Revolution", desc: "The F-117 Nighthawk proved that stealth technology could render aircraft virtually invisible to radar." },
  { year: "2000s", title: "Rise of the Drones", desc: "MQ-1 Predator and MQ-9 Reaper changed warfare by enabling remote-controlled precision strikes." },
  { year: "2020s", title: "AI & Autonomous Systems", desc: "Autonomous combat drones, directed energy weapons, and AI-driven defense systems define the new era of military technology." }
];

// ── State ──
let activeCategory = "all";
let searchQuery = "";

// ── DOM Ready ──
document.addEventListener("DOMContentLoaded", () => {
  initParticles();
  initNavbar();
  renderCategoryPills();
  renderEquipmentCards();
  renderShowcase();
  renderFeatured();
  renderTimeline();
  renderStats();
  initScrollObserver();
  initSearch();
  initModal();
});

// ============================================
//  PARTICLE BACKGROUND
// ============================================
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let w, h, particles = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 1.5 + 0.5;
      this.alpha = Math.random() * 0.4 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 255, 136, ${this.alpha})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 80; i++) particles.push(new Particle());

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(0, 255, 136, ${0.06 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    for (const p of particles) {
      p.update();
      p.draw();
    }
    connectParticles();
    requestAnimationFrame(animate);
  }
  animate();
}

// ============================================
//  NAVBAR
// ============================================
function initNavbar() {
  const navbar = document.querySelector(".navbar");
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  });

  if (toggle) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      links.classList.toggle("open");
    });
    links.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        toggle.classList.remove("active");
        links.classList.remove("open");
      });
    });
  }
}

// ============================================
//  STATS COUNTERS
// ============================================
function renderStats() {
  const statsData = [
    { value: equipmentData.filter(e => e.category === "drones").length * 30, label: "Drone Models" },
    { value: equipmentData.filter(e => e.category === "missiles").length * 16, label: "Missile Systems" },
    { value: equipmentData.filter(e => e.category === "jets").length * 8, label: "Fighter Aircraft" },
    { value: equipmentData.filter(e => e.category === "tanks").length * 25, label: "Armored Vehicles" },
    { value: 42, label: "Countries" },
    { value: equipmentData.length, label: "Total Systems" }
  ];

  const grid = document.getElementById("stats-grid");
  if (!grid) return;
  grid.innerHTML = statsData.map(s => `
    <div class="stat-card reveal">
      <div class="stat-number" data-target="${s.value}">0</div>
      <div class="stat-label">${s.label}</div>
    </div>
  `).join("");
}

function animateCounters() {
  document.querySelectorAll(".stat-number").forEach(el => {
    if (el.dataset.animated) return;
    const target = parseInt(el.dataset.target);
    const dur = 2000;
    const step = target / (dur / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + "+";
    }, 16);
    el.dataset.animated = "true";
  });
}

// ============================================
//  CATEGORY PILLS
// ============================================
function renderCategoryPills() {
  const container = document.getElementById("category-pills");
  if (!container) return;

  container.innerHTML = categories.map(cat => {
    const count = cat.id === "all" ? equipmentData.length : equipmentData.filter(e => e.category === cat.id).length;
    return `
      <button class="category-pill ${cat.id === activeCategory ? 'active' : ''}" data-category="${cat.id}">
        <span>${cat.icon}</span>
        <span>${cat.label}</span>
        <span class="pill-count">${count}</span>
      </button>
    `;
  }).join("");

  container.querySelectorAll(".category-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.category;
      container.querySelectorAll(".category-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderEquipmentCards();
    });
  });
}

// ============================================
//  EQUIPMENT CARDS
// ============================================
function renderEquipmentCards() {
  const grid = document.getElementById("equipment-grid");
  if (!grid) return;

  let filtered = equipmentData;
  if (activeCategory !== "all") {
    filtered = filtered.filter(e => e.category === activeCategory);
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(e =>
      e.name.toLowerCase().includes(q) ||
      e.type.toLowerCase().includes(q) ||
      e.origin.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q) ||
      e.desc.toLowerCase().includes(q)
    );
  }

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="no-results">
        <h3>NO SYSTEMS FOUND</h3>
        <p>Try adjusting your search or category filter.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map((item, idx) => {
    const specEntries = Object.entries(item.specs).slice(0, 4);
    return `
      <div class="equipment-card reveal" data-id="${item.id}" style="animation-delay: ${idx * 0.07}s">
        <div class="card-image">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <span class="card-category-badge">${categories.find(c => c.id === item.category)?.icon || ''} ${item.category}</span>
          <span class="card-origin">${item.origin}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${item.name}</h3>
          <div class="card-type">${item.type}</div>
          <p class="card-desc">${item.desc}</p>
          <div class="card-specs">
            ${specEntries.map(([k, v]) => `
              <div class="card-spec">
                <span class="card-spec-label">${k}</span>
                <span class="card-spec-value">${v}</span>
              </div>
            `).join("")}
          </div>
          <div class="card-footer">
            <span class="card-status"><span class="status-dot"></span>${item.status}</span>
            <button class="card-view-btn" data-id="${item.id}">View Details →</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  // Re-observe for reveal animation
  initScrollObserver();

  // Bind detail buttons
  grid.querySelectorAll(".card-view-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      openModal(parseInt(btn.dataset.id));
    });
  });
  grid.querySelectorAll(".equipment-card").forEach(card => {
    card.addEventListener("click", () => {
      openModal(parseInt(card.dataset.id));
    });
  });
}

// ============================================
//  SEARCH
// ============================================
function initSearch() {
  const input = document.getElementById("search-input");
  if (!input) return;
  input.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderEquipmentCards();
  });
}

// ============================================
//  CATEGORY SHOWCASE
// ============================================
function renderShowcase() {
  const grid = document.getElementById("showcase-grid");
  if (!grid) return;

  const showcaseData = [
    { cat: "drones", title: "Drones & UAVs", desc: "Unmanned aerial systems for reconnaissance and combat", img: "images/drones.png" },
    { cat: "missiles", title: "Missiles & Rockets", desc: "Precision strike and air defense missile systems", img: "images/missiles.png" },
    { cat: "jets", title: "Fighter Jets", desc: "Air superiority and multirole combat aircraft", img: "images/jets.png" },
    { cat: "tanks", title: "Tanks & Armor", desc: "Main battle tanks and armored fighting vehicles", img: "images/tanks.png" },
    { cat: "guns", title: "Guns & Firearms", desc: "Infantry weapons from pistols to anti-materiel rifles", img: "images/guns.png" },
    { cat: "ammunition", title: "Ammunition & Ordnance", desc: "Precision-guided munitions and combat rounds", img: "images/ammunition.png" },
    { cat: "naval", title: "Naval Vessels", desc: "Destroyers, submarines, and surface combatants", img: "images/drones.png" },
    { cat: "vehicles", title: "Military Vehicles", desc: "IFVs, APCs, and mobile artillery systems", img: "images/tanks.png" }
  ];

  grid.innerHTML = showcaseData.map(s => {
    const count = equipmentData.filter(e => e.category === s.cat).length;
    return `
      <div class="showcase-card reveal" data-category="${s.cat}">
        <img src="${s.img}" alt="${s.title}">
        <div class="showcase-overlay">
          <div class="showcase-card-title">${s.title}</div>
          <div class="showcase-card-desc">${s.desc}</div>
          <div class="showcase-card-count">${count} systems catalogued</div>
        </div>
      </div>
    `;
  }).join("");

  grid.querySelectorAll(".showcase-card").forEach(card => {
    card.addEventListener("click", () => {
      activeCategory = card.dataset.category;
      document.querySelectorAll(".category-pill").forEach(b => {
        b.classList.toggle("active", b.dataset.category === activeCategory);
      });
      renderEquipmentCards();
      document.getElementById("equipment").scrollIntoView({ behavior: "smooth" });
    });
  });
}

// ============================================
//  FEATURED SECTION
// ============================================
function renderFeatured() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  const featured = [
    equipmentData.find(e => e.name === "F-22 Raptor"),
    equipmentData.find(e => e.name === "M1A2 Abrams SEPv3"),
    equipmentData.find(e => e.name === "BrahMos")
  ].filter(Boolean);

  grid.innerHTML = featured.map(item => {
    const specEntries = Object.entries(item.specs).slice(0, 3);
    return `
      <div class="featured-card reveal">
        <div class="featured-card-img">
          <img src="${item.image}" alt="${item.name}">
          <span class="featured-badge">⭐ Featured</span>
        </div>
        <div class="featured-card-body">
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <div class="featured-specs">
            ${specEntries.map(([k, v]) => `
              <div class="featured-spec">
                <div class="featured-spec-value">${v}</div>
                <div class="featured-spec-label">${k}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ============================================
//  TIMELINE
// ============================================
function renderTimeline() {
  const container = document.getElementById("timeline");
  if (!container) return;

  container.innerHTML = timelineData.map(t => `
    <div class="timeline-item reveal">
      <div class="timeline-year">${t.year}</div>
      <div class="timeline-content">
        <h4>${t.title}</h4>
        <p>${t.desc}</p>
      </div>
    </div>
  `).join("");
}

// ============================================
//  DETAIL MODAL
// ============================================
function initModal() {
  const overlay = document.getElementById("modal-overlay");
  if (!overlay) return;

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

function openModal(id) {
  const item = equipmentData.find(e => e.id === id);
  if (!item) return;

  const overlay = document.getElementById("modal-overlay");
  const specEntries = Object.entries(item.specs);

  document.getElementById("modal-image").src = item.image;
  document.getElementById("modal-image").alt = item.name;
  document.getElementById("modal-category").textContent = `${categories.find(c => c.id === item.category)?.icon || ''} ${item.category.toUpperCase()}`;
  document.getElementById("modal-title").textContent = item.name;
  document.getElementById("modal-type").textContent = item.type;
  document.getElementById("modal-desc").textContent = item.desc;
  document.getElementById("modal-origin").textContent = `Origin: ${item.origin}`;

  document.getElementById("modal-specs-grid").innerHTML = specEntries.map(([k, v]) => `
    <div class="modal-spec">
      <div class="modal-spec-value">${v}</div>
      <div class="modal-spec-label">${k}</div>
    </div>
  `).join("");

  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ============================================
//  SCROLL OBSERVER (Reveal Animations)
// ============================================
function initScrollObserver() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        // Trigger counters when stats section appears
        if (entry.target.classList.contains("stat-card")) {
          animateCounters();
        }
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  document.querySelectorAll(".reveal, .reveal-left, .reveal-right").forEach(el => {
    observer.observe(el);
  });
}

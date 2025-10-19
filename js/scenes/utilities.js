// Shared helpers (procedural textures, facts, levels)

export function makeRectTexture(scene, key, w, h, fill, stroke){
  const g = scene.add.graphics();
  if (stroke != null) g.lineStyle(4, stroke, 1);
  g.fillStyle(fill, 1); g.fillRoundedRect(0,0,w,h,8);
  if (stroke != null) g.strokeRoundedRect(0,0,w,h,8);
  g.generateTexture(key, w, h); g.destroy();
}
export function makeCircleTexture(scene, key, r, fill, stroke){
  const g = scene.add.graphics();
  if (stroke != null) g.lineStyle(4, stroke, 1);
  g.fillStyle(fill, 1); g.fillCircle(r, r, r);
  if (stroke != null) g.strokeCircle(r, r, r);
  g.generateTexture(key, r*2, r*2); g.destroy();
}
export function makeBottleTexture(scene, key){
  const g = scene.add.graphics();
  g.fillStyle(0x7fd3ff,1); g.fillRoundedRect(8,10,24,40,6);
  g.fillStyle(0x52b3e6,1); g.fillRect(12,18,16,8);
  g.fillStyle(0xffffff,1); g.fillRect(18,6,8,10);
  g.generateTexture(key, 40, 56); g.destroy();
}
export function makeLeafTexture(scene, key){
  const g = scene.add.graphics();
  g.fillStyle(0x1ebd59,1); g.fillEllipse(24,24, 40,26);
  g.lineStyle(4,0x0e7f3a,1); g.beginPath(); g.moveTo(10,24); g.lineTo(38,24); g.strokePath();
  g.generateTexture(key,48,48); g.destroy();
}
export function makeOilTexture(scene, key){
  const g = scene.add.graphics();
  g.fillStyle(0x222222,1); g.fillEllipse(30,16,58,24);
  g.fillEllipse(50,26,26,12); g.fillEllipse(12,26,20,10);
  g.generateTexture(key, 64, 40); g.destroy();
}

export const ECO_FACTS = [
  {topic:'Recycling', text:'Recycling turns old things into new things!'},
  {topic:'Recycling', text:'Plastic bottles belong in the yellow bin.'},
  {topic:'Energy', text:'Turn off lights when you leave a room.'},
  {topic:'Energy', text:'Sunshine can make electricity with solar panels!'},
  {topic:'Water', text:'Short showers save water.'},
  {topic:'Water', text:'Turn off the tap while brushing teeth.'}
];

export const LEVELS = [
  {
    theme: { sky: 0xe8fff0, ground: 0x8fd19e },
    goal: 5,
    platforms: [
      {x: 480, y: 510, w: 960, h: 60},
      {x: 200, y: 420, w: 200, h: 24},
      {x: 500, y: 340, w: 220, h: 24},
      {x: 780, y: 280, w: 180, h: 24}
    ],
    items: [
      {type:'recycle',x:160,y:370},{type:'recycle',x:260,y:370},
      {type:'recycle',x:500,y:290},{type:'recycle',x:600,y:290},
      {type:'recycle',x:780,y:230}
    ],
    hazards: [ {x:370,y:490},{x:640,y:490} ]
  },
  {
    theme: { sky: 0xf0f8ff, ground: 0x9ad0f5 },
    goal: 6,
    platforms: [
      {x: 480, y: 510, w: 960, h: 60},
      {x: 140, y: 430, w: 160, h: 24},
      {x: 380, y: 360, w: 200, h: 24},
      {x: 640, y: 300, w: 220, h: 24},
      {x: 860, y: 240, w: 150, h: 24}
    ],
    items: [
      {type:'leaf',x:120,y:380},{type:'leaf',x:180,y:380},
      {type:'leaf',x:380,y:310},{type:'leaf',x:480,y:310},
      {type:'leaf',x:640,y:250},{type:'leaf',x:860,y:190}
    ],
    hazards: [ {x:300,y:490},{x:560,y:490},{x:780,y:490} ]
  },
  {
    theme: { sky: 0xe8f9ff, ground: 0x81d1e7 },
    goal: 7,
    platforms: [
      {x: 480, y: 510, w: 960, h: 60},
      {x: 180, y: 430, w: 200, h: 24},
      {x: 420, y: 360, w: 180, h: 24},
      {x: 640, y: 300, w: 200, h: 24},
      {x: 840, y: 240, w: 160, h: 24}
    ],
    items: [
      {type:'drop',x:160,y:380},{type:'drop',x:200,y:380},
      {type:'drop',x:420,y:310},{type:'drop',x:500,y:310},
      {type:'drop',x:640,y:250},{type:'drop',x:700,y:250},
      {type:'drop',x:840,y:190}
    ],
    hazards: [ {x:340,y:490},{x:600,y:490},{x:860,y:490} ]
  }
];

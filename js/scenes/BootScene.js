// Title screen / instructions and Start button
export default class BootScene extends window.Phaser.Scene {
  constructor(){ super('Boot'); }
  create(){
    const { width, height } = this.scale;
    this.add.rectangle(width/2, height/2, width*0.86, height*0.76, 0xffffff, 0.98).setStrokeStyle(6, 0x0e7f3a);
    this.add.text(width/2, 140, 'Eco‑Adventure', { fontSize: 56, color:'#0e7f3a', fontStyle:'bold' }).setOrigin(0.5);
    this.add.text(width/2, 200, 'Learn by jumping!', { fontSize: 28, color:'#09522f' }).setOrigin(0.5);
    const list = ['Move with ◀ ▶','Jump with SPACE','Collect items to reveal eco‑tips','Avoid oily puddles','Reach the glowing goal to finish'];
    this.add.text(width/2, 260, 'How to Play', { fontSize: 30, color:'#0e7f3a', fontStyle:'bold' }).setOrigin(0.5);
    const bullets = '\u2022 ' + list.join('\n\u2022 ');
    this.add.text(width/2, 285, bullets, { fontSize: 24, color:'#09522f', align:'left', wordWrap:{ width: width*0.7 } }).setOrigin(0.5,0).setLineSpacing(8);
    const btn = this.add.text(width/2, height-60, 'Start', { fontSize: 32, color:'#ffffff', backgroundColor:'#15a24b', padding:{x:24,y:14} }).setOrigin(0.5).setInteractive({useHandCursor:true});
    btn.on('pointerdown', ()=> this.scene.start('Play'));
  }
}

// HUD scene: score, level, lives, and the tip ribbon just above HUD
export default class HUDScene extends window.Phaser.Scene {
  constructor(){ super({ key: 'HUD', active: false }); }
  create(){
    const { width } = this.scale;
    const HUD_Y = 48;
    this.scoreText = this.add.text(16, HUD_Y, 'Score: 0', { fontSize: 30, color:'#09522f', fontStyle:'bold' });
    this.levelText = this.add.text(width/2, HUD_Y, 'Level 1', { fontSize: 30, color:'#09522f', fontStyle:'bold' }).setOrigin(0.5,0);
    this.lives = 5;
    this.lifeIcons = [];
    for (let i=0;i<this.lives;i++) this.lifeIcons.push(this.add.image(width-24 - i*34, HUD_Y+18, 'heart').setScale(0.6));
    const boxHeight = 36, gap = 6, boxBottom = HUD_Y - gap, centerY = boxBottom - boxHeight/2;
    this.msgBox = this.add.container(width/2, centerY).setVisible(false).setDepth(1000);
    const bg = this.add.rectangle(0,0, width*0.86, boxHeight, 0xffffff, 0.98).setStrokeStyle(3, 0x0f7b3a).setOrigin(0.5);
    const icon = this.add.image(-width*0.86/2 + 20, 0, 'leafIcon').setScale(0.6);
    this.msgText = this.add.text(-width*0.86/2 + 44, -10, 'Tip!', { fontSize: 18, color:'#09522f', wordWrap:{width: width*0.86-70} });
    this.msgBox.add([bg, icon, this.msgText]);

    this.events.on('setScore', v => this.scoreText.setText('Score: '+v));
    this.events.on('setLevel', v => this.levelText.setText('Level '+v));
    this.events.on('setLives', v => { for (let i=0;i<this.lifeIcons.length;i++) this.lifeIcons[i].setVisible(i < v); });
    this.events.on('fact', f => this.showMessage(f.text));
    this.events.on('announce', t => this.showMessage(t));

    this.time.delayedCall(900, ()=> this.showMessage('Collect items to learn eco‑tips!'));
    this.input.keyboard.on('keydown-Q', ()=> this.toggleMessage());
  }
  showMessage(text){ this.msgText.setText(text); this.msgBox.setVisible(true); this.time.delayedCall(2800, ()=> this.msgBox.setVisible(false)); }
  toggleMessage(){ this.msgBox.setVisible(!this.msgBox.visible); }
}

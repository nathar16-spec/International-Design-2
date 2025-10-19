// Main gameplay scene
import { makeRectTexture, makeCircleTexture, makeBottleTexture, makeLeafTexture, makeOilTexture, ECO_FACTS, LEVELS } from './utilities.js';

export default class PlayScene extends window.Phaser.Scene {
  constructor(){ super('Play'); }
  init(){
    this.levelIndex = 0; this.score = 0; this.lives = 5;
    this.controls = {left:false, right:false, jump:false};
    this.coyoteTimeMs = 0;
  }
  preload(){
    makeRectTexture(this, 'ground', 100, 24, 0x2c8f57, 0x0e7f3a);
    makeRectTexture(this, 'platform', 120, 24, 0x43c57a, 0x0e7f3a);
    makeRectTexture(this, 'player', 36, 48, 0x159149, 0x0e7f3a);
    makeRectTexture(this, 'goal', 42, 42, 0xffd93d, 0xe6b800);
    makeBottleTexture(this, 'bottle');
    makeLeafTexture(this, 'leafIcon');
    makeCircleTexture(this, 'drop', 18, 0x7fd3ff, 0x52b3e6);
    makeCircleTexture(this, 'heart', 20, 0xff597b, 0xc81e42);
    makeOilTexture(this, 'oil');
  }
  create(){
    if (!this.scene.isActive('HUD')) this.scene.launch('HUD');
    this.hud = this.scene.get('HUD');
    this.cameras.main.setBackgroundColor(LEVELS[0].theme.sky);
    this.startLevel(0);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(window.Phaser.Input.Keyboard.KeyCodes.SPACE);

    const tc = document.getElementById('touchControls');
    const isTouch = this.sys.game.device.input.touch; tc.style.display = isTouch ? 'flex' : 'none';
    if (isTouch) {
      const bind = (id, prop) => {
        const el = document.getElementById(id);
        el.addEventListener('pointerdown', ()=> this.controls[prop] = true);
        ['pointerup','pointerleave','pointercancel'].forEach(ev=> el.addEventListener(ev, ()=> this.controls[prop] = false));
      };
      bind('btnLeft','left'); bind('btnRight','right'); bind('btnJump','jump');
    }

    const btn = document.getElementById('resetBtn'); if (btn) btn.onclick = () => this.scene.restart();
    if (this.hud && this.hud.events) this.hud.events.emit('setLives', this.lives);
  }

  startLevel(idx){
    this.levelIndex = idx;
    if (this.hud && this.hud.events) this.hud.events.emit('setLevel', idx+1);
    const data = LEVELS[idx];
    this.cameras.main.flash(250);
    this.cameras.main.setBackgroundColor(data.theme.sky);

    if (this.platforms) this.platforms.clear(true, true);
    if (this.items) this.items.clear(true, true);
    if (this.hazards) this.hazards.clear(true, true);
    if (this.goalFlag && this.goalFlag.destroy) this.goalFlag.destroy();

    this.platforms = this.physics.add.staticGroup();
    for (const p of data.platforms){
      const tex = p.h === 60 ? 'ground' : 'platform';
      const tile = this.add.tileSprite(p.x, p.y, p.w, p.h, tex);
      this.physics.add.existing(tile, true);
      this.platforms.add(tile);
    }

    if (!this.player){
      this.player = this.physics.add.sprite(60, 440, 'player');
      this.player.setCollideWorldBounds(true);
      this.player.setBounce(0.05);
      this.player.body.setSize(28, 44).setOffset(4,2);
    } else {
      this.player.setPosition(60, 440); this.player.setVelocity(0,0);
    }

    this.items = this.physics.add.group();
    for (const it of data.items){
      const key = it.type==='recycle'?'bottle': it.type==='leaf'?'leafIcon':'drop';
      const s = this.physics.add.sprite(it.x, it.y, key);
      s.setData('type', it.type);
      s.setBounce(0.2);
      s.body.setAllowGravity(false);
      this.items.add(s);
      this.tweens.add({ targets:s, y: s.y-8, duration: 900, yoyo: true, repeat:-1, ease:'sine.inOut' });
    }

    this.hazards = this.physics.add.staticGroup();
    for (const h of data.hazards){
      const s = this.add.image(h.x, h.y, 'oil');
      this.physics.add.existing(s, true);
      this.hazards.add(s);
    }

    this.goalFlag = this.add.image(920, 470, 'goal').setVisible(false);
    this.physics.add.existing(this.goalFlag, true);

    this.physics.add.collider(this.player, this.platforms);
    this.physics.add.overlap(this.player, this.items, this.collectItem, null, this);
    this.physics.add.overlap(this.player, this.hazards, this.hitHazard, null, this);
    this.physics.add.overlap(this.player, this.goalFlag, this.nextLevel, null, this);

    const topic = idx===0?'Recycling': idx===1?'Energy':'Water';
    if (this.hud && this.hud.events) this.hud.events.emit('announce', 'Level ' + (idx+1) + ': ' + topic + ' — collect the glowing items!');
  }

  collectItem(player, item){
    item.disableBody(true, true);
    this.score += 10;
    if (this.hud && this.hud.events) this.hud.events.emit('setScore', this.score);
    const topic = this.levelIndex===0?'Recycling': this.levelIndex===1?'Energy':'Water';
    const options = ECO_FACTS.filter(f => f.topic===topic);
    const pick = window.Phaser.Utils.Array.GetRandom(options);
    if (this.hud && this.hud.events) this.hud.events.emit('fact', pick);
    const needed = LEVELS[this.levelIndex].goal;
    const prior = this.levelIndex===0 ? 0 : LEVELS.slice(0,this.levelIndex).reduce((s,l)=>s+l.goal*10,0);
    if (this.score >= prior + needed*10){
      this.goalFlag.setVisible(true);
      if (this.hud && this.hud.events) this.hud.events.emit('announce', 'Great job! Head to the glowing goal.');
    }
  }

  hitHazard(player){
    if (this.invulnUntil && this.time.now < this.invulnUntil) return;
    this.invulnUntil = this.time.now + 1200;
    player.setTint(0xff5959);
    this.cameras.main.shake(150, 0.003);
    this.lives -= 1; if (this.hud && this.hud.events) this.hud.events.emit('setLives', this.lives);
    this.time.delayedCall(200, ()=> player.clearTint());
    if (this.lives <= 0){ this.gameOver(); return; }
    this.player.setPosition(60, 440); this.player.setVelocity(0,0);
  }

  nextLevel(){ if (this.levelIndex < LEVELS.length-1){ this.startLevel(this.levelIndex+1); } else { this.winGame(); } }

  gameOver(){
    this.physics.pause();
    this.add.rectangle(480, 260, 740, 220, 0xffffff, 0.98).setStrokeStyle(6, 0x0e7f3a);
    this.add.text(480, 210, 'Try again!', { fontSize: 48, color:'#0e7f3a', fontStyle:'bold' }).setOrigin(0.5);
    this.add.text(480, 260, 'Tip: Avoid oily puddles and keep our world clean.', { fontSize: 24, color:'#09522f' }).setOrigin(0.5);
    const btn = this.add.text(480, 320, 'Restart', { fontSize: 28, color:'#ffffff', backgroundColor:'#15a24b', padding:{x:18,y:10} }).setOrigin(0.5).setInteractive({useHandCursor:true});
    btn.on('pointerdown', ()=> this.scene.restart());
  }

  winGame(){
    this.physics.pause();
    this.add.rectangle(480, 260, 760, 240, 0xffffff, 0.98).setStrokeStyle(6, 0x0e7f3a);
    this.add.text(480, 205, 'You are an Eco‑Hero! 🦸‍♀️🌏', { fontSize: 42, color:'#0e7f3a', fontStyle:'bold' }).setOrigin(0.5);
    this.add.text(480, 250, 'You learned about recycling, energy, and water.', { fontSize: 22, color:'#09522f' }).setOrigin(0.5);
    const btn = this.add.text(480, 300, 'Play again', { fontSize: 28, color:'#ffffff', backgroundColor:'#15a24b', padding:{x:18,y:10} }).setOrigin(0.5).setInteractive({useHandCursor:true});
    btn.on('pointerdown', ()=> this.scene.restart());
  }

  update(){
    const onGround = this.player.body.blocked.down;
    const speed = 180;
    const jumpVel = -430;
    const left = this.cursors.left.isDown || this.controls.left;
    const right = this.cursors.right.isDown || this.controls.right;
    const wantJump = window.Phaser.Input.Keyboard.JustDown(this.spaceKey) || this.controls.jump;

    if (left) this.player.setVelocityX(-speed);
    else if (right) this.player.setVelocityX(speed);
    else this.player.setVelocityX(0);

    if (onGround) { this.coyoteTimeMs = 120; }
    else { this.coyoteTimeMs = Math.max(0, this.coyoteTimeMs - this.game.loop.delta); }
    if (wantJump && (onGround || this.coyoteTimeMs > 0)) { this.player.setVelocityY(jumpVel); this.coyoteTimeMs = 0; }

    if (left) this.player.setFlipX(true); else if (right) this.player.setFlipX(false);
    this.controls.jump = false;
  }
}

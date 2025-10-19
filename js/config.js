// Build Phaser config once we know the scenes
export function createGameConfig(scenes){
  return {
    type: window.Phaser.AUTO,
    parent: 'game',
    width: 960,
    height: 540,
    backgroundColor: '#e8fff0',
    physics: { default: 'arcade', arcade: { gravity: { y: 1000 }, debug: false } },
    scale: { mode: window.Phaser.Scale.FIT, autoCenter: window.Phaser.Scale.CENTER_BOTH },
    scene: scenes
  };
}

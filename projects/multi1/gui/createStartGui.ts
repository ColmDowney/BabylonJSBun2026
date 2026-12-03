import {
  Scene,
  ArcRotateCamera,
  Vector3,
  Engine,
} from "@babylonjs/core";
import * as GUI from "@babylonjs/gui";

import { type GuiData } from "../interfaces";
import setSceneIndex from "./../index";

let buttons: GUI.Button[] = [];

function createSceneButton(
  scene: Scene,
  name: string,
  note: string,
  index: number,
  x: string,
  y: string,
  advtex: GUI.AdvancedDynamicTexture,
) {
  let button = GUI.Button.CreateSimpleButton(name, note);
  button.left = x;
  button.top = y;
  button.width = "95px";
  button.height = "34px";
  button.color = "white";
  button.cornerRadius = 20;
  button.background = index === 1 ? "#8e44ad" : "#4a235a";

  button.onPointerUpObservable.add(function () {
    buttons.forEach((btn, idx) => {
      btn.background = idx === index - 1 ? "#8e44ad" : "#4a235a";
    });
    setSceneIndex(index - 1);
  });
  advtex.addControl(button);
  buttons.push(button);
  return button;
}

function createArcRotateCamera(scene: Scene) {
  let camAlpha = -Math.PI / 2,
    camBeta = Math.PI / 2.5,
    camDist = 10,
    camTarget = new Vector3(0, 0, 0);
  let camera = new ArcRotateCamera(
    "camera1",
    camAlpha,
    camBeta,
    camDist,
    camTarget,
    scene,
  );
  camera.attachControl(false);
  return camera;
}

export default function createStartGui(engine: Engine) {
  buttons = [];
  let guiData: GuiData = { scene: new Scene(engine) };
  guiData.advancedTexture = GUI.AdvancedDynamicTexture.CreateFullscreenUI(
    "myUI",
    true,
  );
  guiData.button1 = createSceneButton(guiData.scene, "but1", "Box", 1, "-165px", "120px", guiData.advancedTexture);
  guiData.button2 = createSceneButton(guiData.scene, "but2", "Cylinder", 2, "-55px", "120px", guiData.advancedTexture);
  guiData.button3 = createSceneButton(guiData.scene, "but3", "Torus", 3, "55px", "120px", guiData.advancedTexture);
  guiData.button4 = createSceneButton(guiData.scene, "but4", "Tube", 4, "165px", "120px", guiData.advancedTexture);
  guiData.camera = createArcRotateCamera(guiData.scene);

  return guiData;
}

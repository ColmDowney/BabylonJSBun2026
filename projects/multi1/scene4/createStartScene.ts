import {
  Scene, ArcRotateCamera, Vector3, HemisphericLight,
  MeshBuilder, Mesh, Engine, StandardMaterial, Texture, Color3,
} from "@babylonjs/core";
import { type SceneData } from "../interfaces";

export default function createStartScene(engine: Engine) {
  let sceneData: SceneData = { scene: new Scene(engine) };

  const myPath = [new Vector3(-0.4, -0.4, 0), new Vector3(0.4, 0.4, 0)];
  const tube = MeshBuilder.CreateTube("tube", { path: myPath, radius: 0.4, sideOrientation: Mesh.DOUBLESIDE }, sceneData.scene);
  tube.position = new Vector3(1.5, 2.2, 0.5);
  const tubeMat = new StandardMaterial("reflective", sceneData.scene);
  tubeMat.ambientTexture = new Texture("./assets/reflectivity.png", sceneData.scene);
  tube.material = tubeMat;

  const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 2, segments: 32 }, sceneData.scene);
  sphere.position.y = 1;
  const sphereMat = new StandardMaterial("amberMat", sceneData.scene);
  sphereMat.diffuseColor = new Color3(0.95, 0.65, 0.15);
  sphere.material = sphereMat;

  const ground = MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, sceneData.scene);
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), sceneData.scene);
  light.intensity = 0.8;

  const camera = new ArcRotateCamera("camera1", -Math.PI / 2, Math.PI / 2.5, 10, new Vector3(0, 0, 0), sceneData.scene);
  camera.attachControl(true);

  sceneData.scene.registerBeforeRender(() => {
    tube.rotation.y += 0.03;
    tube.rotation.z += 0.02;
  });

  sceneData.tube = tube;
  sceneData.sphere = sphere;
  sceneData.ground = ground;
  sceneData.light = light;
  sceneData.camera = camera;
  return sceneData;
}

import {
  Scene, ArcRotateCamera, Vector3, HemisphericLight,
  MeshBuilder, Engine, StandardMaterial, Texture, Color3,
} from "@babylonjs/core";
import { type SceneData } from "../interfaces";

export default function createStartScene(engine: Engine) {
  let sceneData: SceneData = { scene: new Scene(engine) };

  const cylinder = MeshBuilder.CreateCylinder("cylinder", { height: 1.2, diameter: 0.8 }, sceneData.scene);
  cylinder.position = new Vector3(1.5, 2.2, 0.5);
  const cylMat = new StandardMaterial("reflective", sceneData.scene);
  cylMat.ambientTexture = new Texture("./assets/reflectivity.png", sceneData.scene);
  cylinder.material = cylMat;

  const sphere = MeshBuilder.CreateSphere("sphere", { diameter: 2, segments: 32 }, sceneData.scene);
  sphere.position.y = 1;
  const sphereMat = new StandardMaterial("royalBlueMat", sceneData.scene);
  sphereMat.diffuseColor = new Color3(0.2, 0.45, 0.9);
  sphere.material = sphereMat;

  const ground = MeshBuilder.CreateGround("ground", { width: 6, height: 6 }, sceneData.scene);
  const light = new HemisphericLight("light", new Vector3(0, 1, 0), sceneData.scene);
  light.intensity = 0.8;

  const camera = new ArcRotateCamera("camera1", -Math.PI / 2, Math.PI / 2.5, 10, new Vector3(0, 0, 0), sceneData.scene);
  camera.attachControl(true);

  sceneData.scene.registerBeforeRender(() => {
    cylinder.rotation.z += 0.025;
    cylinder.rotation.x += 0.015;
  });

  sceneData.cylinder = cylinder;
  sceneData.sphere = sphere;
  sceneData.ground = ground;
  sceneData.light = light;
  sceneData.camera = camera;
  return sceneData;
}

import { Canvas } from '@react-three/fiber';

const App = () => {
  return (
    <div id="canvas-container">
        <Canvas>
          <pointLight position={ [ 10, 10, 10 ] } />

          <mesh>
            <sphereGeometry />
            <meshStandardMaterial color="hotpink" />
          </mesh>
        </Canvas>
    </div>
  );
};

export default App;

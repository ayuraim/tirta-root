import * as THREE from 'three';

const mount = document.getElementById('potViewer');
let scene, camera, renderer, potGroup, dragging = false, lastX = 0, lastY = 0;
let targetRotX = -0.08, targetRotY = 0.45;
function makeMaterial(color, roughness=.65){return new THREE.MeshStandardMaterial({color,roughness});}
function buildPot(){
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(35, mount.clientWidth / mount.clientHeight, .1, 100);
  camera.position.set(0, 2.1, 7.4);
  renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(mount.clientWidth,mount.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x71836d,2.1));
  const key = new THREE.DirectionalLight(0xffffff,2.5); key.position.set(3,5,4); scene.add(key);
  const fill = new THREE.DirectionalLight(0x8db9c0,1.2); fill.position.set(-4,2,-3); scene.add(fill);
  potGroup = new THREE.Group(); scene.add(potGroup);
  const clay = makeMaterial('#b96b43'), rim = makeMaterial('#7f432f'), water = new THREE.MeshStandardMaterial({color:'#4c9eb0',roughness:.25,metalness:.1});
  const profile = [[0,.08],[.48,.08],[.7,.25],[.88,.65],[.92,1.05],[.78,1.48],[.53,1.78],[.45,1.88],[.48,1.94],[.62,1.94],[.63,2.04],[.42,2.04],[.39,1.94],[.4,1.82],[.65,1.5],[.78,1.08],[.74,.68],[.56,.35],[0,.2]];
  const points=profile.map(p=>new THREE.Vector2(p[0],p[1]));
  const bodyGeo=new THREE.LatheGeometry(points,72);
  const body=new THREE.Mesh(bodyGeo,clay); body.castShadow=true; body.receiveShadow=true; potGroup.add(body);
  const lip=new THREE.Mesh(new THREE.TorusGeometry(.55,.075,16,72),rim); lip.rotation.x=Math.PI/2; lip.position.y=2.0; potGroup.add(lip);
  const waterTop=new THREE.Mesh(new THREE.CircleGeometry(.43,64),water); waterTop.rotation.x=-Math.PI/2; waterTop.position.y=1.91; potGroup.add(waterTop);
  // Decorative speckles suggest the natural, composite-inspired surface; this is illustrative only.
  const dotMat=makeMaterial('#653d2f');
  for(let i=0;i<34;i++){const a=i*2.399, y=.35+(i%9)*.16, r=.77*Math.sin((y/2)*Math.PI);const dot=new THREE.Mesh(new THREE.SphereGeometry(.025+(i%3)*.008,8,8),dotMat);dot.position.set(Math.cos(a)*r,y,Math.sin(a)*r);potGroup.add(dot);}
  const rootMat=makeMaterial('#75563b');
  for(let i=0;i<9;i++){const curve=new THREE.CatmullRomCurve3([new THREE.Vector3((i-4)*.09,.12,0),new THREE.Vector3((i-4)*.13,-.25,0),new THREE.Vector3((i-4)*.2,-.52,Math.sin(i)*.12)]);const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,18,.025,6,false),rootMat);potGroup.add(mesh);}
  // Small leaves around the base.
  const leafMat=makeMaterial('#4d7b50');
  for(let i=0;i<4;i++){const leaf=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),leafMat);leaf.scale.set(.28,.09,.12);leaf.position.set((i<2?-1:1)*(.65+(i%2)*.12),.3,(i%2?-.25:.25));leaf.rotation.z=(i<2?-.35:.35);potGroup.add(leaf);}
  potGroup.rotation.set(targetRotX,targetRotY,0);
  animate();
}
function animate(){requestAnimationFrame(animate);if(!dragging){potGroup.rotation.y+=(targetRotY-potGroup.rotation.y)*.045;potGroup.rotation.x+=(targetRotX-potGroup.rotation.x)*.045;}renderer.render(scene,camera);}
function resize(){if(!renderer)return;camera.aspect=mount.clientWidth/mount.clientHeight;camera.updateProjectionMatrix();renderer.setSize(mount.clientWidth,mount.clientHeight);}
buildPot();window.addEventListener('resize',resize);
renderer.domElement.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
renderer.domElement.addEventListener('pointermove',e=>{if(!dragging)return;targetRotY+=(e.clientX-lastX)*.008;targetRotX+=(e.clientY-lastY)*.006;targetRotX=Math.max(-.65,Math.min(.65,targetRotX));potGroup.rotation.y=targetRotY;potGroup.rotation.x=targetRotX;lastX=e.clientX;lastY=e.clientY;});
renderer.domElement.addEventListener('pointerup',()=>dragging=false);
renderer.domElement.addEventListener('pointercancel',()=>dragging=false);
document.getElementById('resetView').addEventListener('click',()=>{targetRotX=-.08;targetRotY=.45;});

const topics={
 material:{tag:'MATERIAL',title:'Kulit kopi sebagai bahan',text:'Bagian ini akan menjelaskan asal bahan kulit kopi, proses pengolahan, serta komposisi kendi berdasarkan data dan hasil penelitian TIRTA-ROOT.'},
 form:{tag:'DESAIN PRODUK',title:'Bentuk dan struktur kendi',text:'Jelaskan rancangan bentuk, bagian-bagian kendi, serta karakteristik fisik produk. Masukkan ukuran dan spesifikasi hanya setelah data final tersedia.'},
 water:{tag:'PENGELOLAAN AIR',title:'Peran air dalam irigasi',text:'Pelajari bagaimana air ditempatkan dan tersedia bagi tanah di sekitar zona perakaran melalui prinsip irigasi kendi.'},
 roots:{tag:'PERTUMBUHAN TANAMAN',title:'Hubungan kendi dan akar',text:'Bagian ini dapat menjelaskan hubungan area perakaran, kelembapan tanah, dan penempatan kendi berdasarkan hasil pengamatan penelitian.'}
};
document.querySelectorAll('.topic').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelectorAll('.topic').forEach(x=>x.classList.remove('active'));btn.classList.add('active');
  const item=topics[btn.dataset.topic];document.querySelector('.detail-tag').textContent=item.tag;
  document.getElementById('detailTitle').textContent=item.title;document.getElementById('detailText').textContent=item.text;
  document.getElementById('hotspotLabel').textContent='Topik dipilih: '+item.title;
}));
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));

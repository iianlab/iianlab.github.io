(function(){
var c=document.getElementById('scene3d'); if(!c||typeof THREE==='undefined')return;
var renderer=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true});
var scene=new THREE.Scene();
var camera=new THREE.PerspectiveCamera(42,2,0.1,100); camera.position.set(0,0.6,13);
function resize(){var w=c.clientWidth,h=c.clientHeight;renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(devicePixelRatio,2));camera.aspect=w/h;camera.updateProjectionMatrix();}
resize(); addEventListener('resize',resize);
scene.add(new THREE.AmbientLight(0x88aaff,0.7));
var key=new THREE.DirectionalLight(0xffffff,2.2); key.position.set(4,6,6); scene.add(key);
var rim=new THREE.PointLight(0x33ccff,60); rim.position.set(-6,2,-3); scene.add(rim);
var warm=new THREE.PointLight(0xff8866,25); warm.position.set(6,-3,2); scene.add(warm);
var mat=new THREE.MeshStandardMaterial({color:0x9fc4e8,metalness:0.95,roughness:0.22});
function shape(pts){var s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);return s;}
function letter(pts,x,scale){var g=new THREE.ExtrudeGeometry(shape(pts),{depth:0.55,bevelEnabled:true,bevelThickness:0.06,bevelSize:0.05,bevelSegments:3});g.center();var m=new THREE.Mesh(g,mat);m.position.x=x;m.scale.setScalar(scale||1);return m;}
var group=new THREE.Group();
group.add(letter([[0,0],[0.7,0],[0.7,0.35],[0.5,0.35],[0.5,2.05],[0.7,2.05],[0.7,2.4],[0,2.4],[0,2.05],[0.2,2.05],[0.2,0.35],[0,0.35]],-3.1));
group.add(letter([[0,0],[0.45,0],[0.62,0.75],[1.38,0.75],[1.55,0],[2,0],[1.25,2.4],[0.75,2.4]],-0.15));
group.add(letter([[0,0],[0.42,0],[0.42,1.55],[1.5,0],[1.95,0],[1.95,2.4],[1.53,2.4],[1.53,0.85],[0.45,2.4],[0,2.4]],2.15));
var sup=letter([[0,0],[0.55,0],[0.55,0.22],[0.28,0.22],[0.55,0.55],[0.55,0.85],[0,0.85],[0,0.62],[0.3,0.62],[0,0.28]],-1.95,0.85); sup.position.y=0.95; group.add(sup);
scene.add(group);
var ring=new THREE.Mesh(new THREE.TorusGeometry(4.6,0.035,16,140),new THREE.MeshStandardMaterial({color:0x7fb2e5,metalness:0.9,roughness:0.3}));
ring.rotation.x=Math.PI/2.25; scene.add(ring);
var ring2=ring.clone(); ring2.scale.setScalar(1.12); ring2.rotation.x=Math.PI/1.9; ring2.rotation.y=0.4; scene.add(ring2);
// particle network
var N=260,pos=new Float32Array(N*3),pts=[];
for(var i=0;i<N;i++){var th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),r=5.6+Math.random()*1.6;
var x=r*Math.sin(ph)*Math.cos(th),y=r*Math.cos(ph)*0.62,z=r*Math.sin(ph)*Math.sin(th);
pos.set([x,y,z],i*3);pts.push(new THREE.Vector3(x,y,z));}
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
var points=new THREE.Points(pg,new THREE.PointsMaterial({color:0xaad4ff,size:0.055,transparent:true,opacity:0.9}));
scene.add(points);
var lp=[];for(var i=0;i<N;i++)for(var j=i+1;j<N;j++)if(pts[i].distanceTo(pts[j])<1.55)lp.push(pts[i].x,pts[i].y,pts[i].z,pts[j].x,pts[j].y,pts[j].z);
var lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(lp),3));
var lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x4d86c4,transparent:true,opacity:0.28}));
scene.add(lines);
var mx=0,my=0;addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-0.5;my=e.clientY/innerHeight-0.5;});
var t0=performance.now();
(function anim(now){requestAnimationFrame(anim);var t=(now-t0)/1000;
group.rotation.y=Math.sin(t*0.55)*0.55+mx*0.5;
group.rotation.x=Math.cos(t*0.55)*0.12-my*0.3;
group.position.y=Math.sin(t*0.9)*0.14;
ring.rotation.z=t*0.25;ring2.rotation.z=-t*0.18;
points.rotation.y=t*0.05;lines.rotation.y=t*0.05;
camera.position.x=mx*1.4;camera.position.y=0.6-my*1.0;camera.lookAt(0,0,0);
renderer.render(scene,camera);})(t0);
})();

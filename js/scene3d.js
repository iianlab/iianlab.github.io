(function(){
var c=document.getElementById('scene3d'); if(!c||typeof THREE==='undefined')return;
var renderer=new THREE.WebGLRenderer({canvas:c,antialias:true,alpha:true});
var scene=new THREE.Scene();
var camera=new THREE.PerspectiveCamera(42,2,0.1,100); camera.position.set(0,0.6,13);
function resize(){var w=c.clientWidth,h=c.clientHeight;renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(devicePixelRatio,2));camera.aspect=w/h;camera.updateProjectionMatrix();}
resize(); addEventListener('resize',resize);
var pmrem=new THREE.PMREMGenerator(renderer);
var envScene=new THREE.Scene();
envScene.background=new THREE.Color(0x0a1830);
var panel=function(c,x,y,z,w,h){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);envScene.add(m);};
panel(0xffffff,0,8,0,14,5);panel(0x66ccff,-9,2,-4,8,10);panel(0xff9966,9,-3,-4,7,8);panel(0x3366cc,0,-8,3,16,6);
scene.environment=pmrem.fromScene(envScene,0.04).texture;
scene.add(new THREE.AmbientLight(0xbbd6ff,1.4));
var key=new THREE.DirectionalLight(0xffffff,2.2); key.position.set(4,6,6); scene.add(key);
var rim=new THREE.PointLight(0x33ccff,60); rim.position.set(-6,2,-3); scene.add(rim);
var warm=new THREE.PointLight(0xff8866,25); warm.position.set(6,-3,2); scene.add(warm);
var mat=new THREE.MeshPhysicalMaterial({color:0xeaf4ff,metalness:0.9,roughness:0.16,envMapIntensity:1.5,clearcoat:1,clearcoatRoughness:0.12,emissive:0x16365c,emissiveIntensity:0.5});
function shape(pts){var s=new THREE.Shape();s.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)s.lineTo(pts[i][0],pts[i][1]);return s;}
function letter(pts,x,scale,hole){var sh=shape(pts);if(hole){var h=new THREE.Path();h.moveTo(hole[0][0],hole[0][1]);for(var i=1;i<hole.length;i++)h.lineTo(hole[i][0],hole[i][1]);sh.holes.push(h);}var g=new THREE.ExtrudeGeometry(sh,{depth:0.55,bevelEnabled:true,bevelThickness:0.06,bevelSize:0.05,bevelSegments:3});g.center();var m=new THREE.Mesh(g,mat);m.position.x=x;m.scale.setScalar(scale||1);return m;}
var group=new THREE.Group();
group.add(letter([[0,0],[0.7,0],[0.7,0.35],[0.5,0.35],[0.5,2.05],[0.7,2.05],[0.7,2.4],[0,2.4],[0,2.05],[0.2,2.05],[0.2,0.35],[0,0.35]],-3.1));
group.add(letter([[0,0],[0.45,0],[0.62,0.75],[1.38,0.75],[1.55,0],[2,0],[1.25,2.4],[0.75,2.4]],-0.15,1,[[0.78,1.05],[1.22,1.05],[1,1.75]]));
group.add(letter([[0,0],[0.42,0],[0.42,1.55],[1.5,0],[1.95,0],[1.95,2.4],[1.53,2.4],[1.53,0.85],[0.45,2.4],[0,2.4]],2.15));
var sup=letter([[0,0],[0.55,0],[0.55,0.22],[0.28,0.22],[0.55,0.55],[0.55,0.85],[0,0.85],[0,0.62],[0.3,0.62],[0,0.28]],-1.95,0.85); sup.position.y=0.95; group.add(sup);
group.scale.setScalar(1.45);scene.add(group);
var ring=new THREE.Mesh(new THREE.TorusGeometry(5.3,0.03,16,140),new THREE.MeshStandardMaterial({color:0x7fb2e5,metalness:0.9,roughness:0.3}));
ring.position.y=1.05;ring.position.z=-0.9;ring.rotation.x=Math.PI/2.25; /* ring removed */
var ring2=ring.clone(); ring2.scale.setScalar(1.12); ring2.position.y=1.05;ring2.position.z=-0.9;ring2.rotation.x=Math.PI/1.9; ring2.rotation.y=0.4; /* ring2 removed */
// particle network
var N=260,pos=new Float32Array(N*3),pts=[];
for(var i=0;i<N;i++){var th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),r=5.6+Math.random()*1.6;
var x=r*Math.sin(ph)*Math.cos(th),y=r*Math.cos(ph)*0.62,z=r*Math.sin(ph)*Math.sin(th);
pos.set([x,y,z],i*3);pts.push(new THREE.Vector3(x,y,z));}
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
var points=new THREE.Points(pg,new THREE.PointsMaterial({color:0xaad4ff,size:0.055,transparent:true,opacity:0.9}));
/* points removed */
var lp=[];for(var i=0;i<N;i++)for(var j=i+1;j<N;j++)if(pts[i].distanceTo(pts[j])<1.55)lp.push(pts[i].x,pts[i].y,pts[i].z,pts[j].x,pts[j].y,pts[j].z);
var lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(lp),3));
var lines=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:0x4d86c4,transparent:true,opacity:0.28}));
/* lines removed */
var SN=420,spos=new Float32Array(SN*3),sdat=[];
for(var i=0;i<SN;i++){var lane=(Math.floor(Math.random()*25)-12)*0.9;sdat.push({x:lane+(Math.random()-0.5)*0.25,y:(Math.random()-0.5)*13,z:-4-Math.random()*3,v:1.0+Math.random()*2.6});}
var sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.BufferAttribute(spos,3));
var streams=new THREE.Points(sg,new THREE.PointsMaterial({color:0x7fd0ff,size:0.07,transparent:true,opacity:0.85}));
/* streams removed: word rain on sides */
var core=new THREE.Mesh(new THREE.IcosahedronGeometry(3.4,1),new THREE.MeshBasicMaterial({color:0x3d7ac2,wireframe:true,transparent:true,opacity:0.16}));
core.position.y=0.55;
var glow=new THREE.Mesh(new THREE.CircleGeometry(3.1,48),new THREE.MeshBasicMaterial({color:0x2a6ac0,transparent:true,opacity:0.20}));
glow.position.set(0,1.05,-2.2);scene.add(glow);
var mx=0,my=0;addEventListener('mousemove',function(e){mx=e.clientX/innerWidth-0.5;my=e.clientY/innerHeight-0.5;});
var t0=performance.now();
(function anim(now){requestAnimationFrame(anim);var t=(now-t0)/1000;
group.rotation.y=Math.sin(t*0.55)*0.55+mx*0.5;
group.rotation.x=Math.cos(t*0.55)*0.12-my*0.3;
group.position.y=1.05+Math.sin(t*0.9)*0.14;
ring.rotation.z=t*0.25;ring.rotation.y=Math.sin(t*0.4)*0.6;ring.rotation.x=Math.PI/2.25+Math.cos(t*0.33)*0.35;ring2.rotation.z=-t*0.18;ring2.rotation.y=Math.cos(t*0.36)*0.7;ring2.rotation.x=Math.PI/1.9+Math.sin(t*0.29)*0.4;
points.rotation.y=t*0.05;lines.rotation.y=t*0.05;
camera.position.x=mx*1.4;camera.position.y=0.6-my*1.0;camera.lookAt(0,0,0);
for(var i=0;i<SN;i++){var d=sdat[i];d.y-=d.v*0.016;if(d.y<-6.5)d.y=6.5;spos.set([d.x,d.y,d.z],i*3);}
sg.attributes.position.needsUpdate=true;
core.rotation.y=t*0.12;core.rotation.x=t*0.07;renderer.render(scene,camera);})(t0);
})();

gsap.registerPlugin(ScrollTrigger);

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth/window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer({
    antialias:true,
    alpha:true
});

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

document
.getElementById("canvas-container")
.appendChild(renderer.domElement);

/* LIGHTS */

const ambient = new THREE.AmbientLight(
    0xffffff,
    0.8
);

scene.add(ambient);

const point = new THREE.PointLight(
    0x00ffff,
    2
);

point.position.set(5,5,5);
scene.add(point);

/* EARTH */

const earthGeometry =
new THREE.SphereGeometry(
    1.5,
    64,
    64
);

const earthMaterial =
new THREE.MeshStandardMaterial({
    color:0x2266ff,
    emissive:0x0033aa
});

const earth =
new THREE.Mesh(
    earthGeometry,
    earthMaterial
);

scene.add(earth);

/* PORTAL */

const portalGeometry =
new THREE.TorusGeometry(
    3,
    0.15,
    30,
    200
);

const portalMaterial =
new THREE.MeshBasicMaterial({
    color:0x00ffff
});

const portal =
new THREE.Mesh(
    portalGeometry,
    portalMaterial
);

scene.add(portal);

/* PARTICLES */

const particlesGeometry =
new THREE.BufferGeometry();

const count = 5000;

const positions =
new Float32Array(count*3);

for(let i=0;i<count*3;i++){
    positions[i]=(Math.random()-0.5)*100;
}

particlesGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(
        positions,
        3
    )
);

const particlesMaterial =
new THREE.PointsMaterial({
    color:0x00ffff,
    size:0.05
});

const particles =
new THREE.Points(
    particlesGeometry,
    particlesMaterial
);

scene.add(particles);

camera.position.z = 8;

/* SCROLL JOURNEY */

gsap.to(camera.position,{
    z:2,
    scrollTrigger:{
        trigger:"#history",
        start:"top center",
        end:"bottom center",
        scrub:true
    }
});

gsap.to(portal.rotation,{
    z:10,
    scrollTrigger:{
        trigger:"body",
        start:"top top",
        end:"bottom bottom",
        scrub:true
    }
});

gsap.to(earth.rotation,{
    y:20,
    scrollTrigger:{
        trigger:"body",
        start:"top top",
        end:"bottom bottom",
        scrub:true
    }
});

/* MOUSE INTERACTION */

window.addEventListener(
    "mousemove",
    (e)=>{

        let x =
        (e.clientX/window.innerWidth)-0.5;

        let y =
        (e.clientY/window.innerHeight)-0.5;

        gsap.to(earth.rotation,{
            y:x*2,
            x:y*2,
            duration:1
        });
    }
);

/* ANIMATION LOOP */

function animate(){

    requestAnimationFrame(
        animate
    );

    earth.rotation.y += 0.003;

    portal.rotation.x += 0.002;
    portal.rotation.y += 0.002;

    particles.rotation.y += 0.0005;

    renderer.render(
        scene,
        camera
    );
}

animate();

/* RESIZE */

window.addEventListener(
    "resize",
    ()=>{

        camera.aspect =
        window.innerWidth/
        window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );
    }
);

document.getElementById("joinBtn").addEventListener("click", () => {
    window.open("https://ca.techfest.org", "_blank");
});
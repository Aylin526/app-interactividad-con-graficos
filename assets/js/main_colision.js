const canvas2 = document.getElementById("canvas2");
const ctx2 = canvas2.getContext("2d");

// 🔥 ahora toma tamaño real del CSS
canvas2.width = canvas2.offsetWidth;
canvas2.height = canvas2.offsetHeight;

const NUM_CIRCLES = 25;

let circles2 = [];
let particles = [];
let anim2;

// 🎮 GAME
let eliminadosNivel = 0;
let nivel = 0;
let velocidadGlobal = 1;

// MOUSE
let mouseX = 0;
let mouseY = 0;

canvas2.addEventListener("mousemove", e=>{
    const rect = canvas2.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

// CLICK
canvas2.addEventListener("click", ()=>{
    for(let i = circles2.length - 1; i >= 0; i--){
        let c = circles2[i];

        if(detectarMouse(c)){
            crearExplosion(c.x, c.y, c.color);
            circles2.splice(i,1);

            eliminadosNivel++;

            if(eliminadosNivel === 10){
                nivel++;
                eliminadosNivel = 0;

                velocidadGlobal += 0.3;

                crearCirculos();
                mostrarMensajeNivel();
            }

            actualizarUI();
        }
    }
});

// 🔄 CREAR CÍRCULOS
function crearCirculos(){
    circles2 = [];

    for(let i=0;i<NUM_CIRCLES;i++){

        // 🔥 tamaño proporcional al canvas
        let base = canvas2.width / 50;
        let r = Math.random() * base + base/2;

        let x=Math.random()*(canvas2.width-2*r)+r;
        let y=Math.random()*canvas2.height;

        circles2.push(new Circle2(x,y,r));
    }
}

class Circle2 {
    constructor(x,y,r){
        this.x=x;
        this.y=y;
        this.r=r;
        this.color="rgba(0,200,255,0.6)";
        this.dx=(Math.random()-0.5)*2;
        this.dy=-(Math.random()*1+0.5);
    }

    draw(){
        let g=ctx2.createRadialGradient(this.x,this.y,this.r*0.1,this.x,this.y,this.r);
        g.addColorStop(0,"white");
        g.addColorStop(0.3,this.color);
        g.addColorStop(1,"transparent");

        ctx2.beginPath();
        ctx2.fillStyle=g;
        ctx2.arc(this.x,this.y,this.r,0,Math.PI*2);
        ctx2.fill();
    }

    update(){
        if(this.x+this.r>canvas2.width||this.x-this.r<0) this.dx*=-1;

        this.x += this.dx * velocidadGlobal;
        this.y += this.dy * velocidadGlobal;

        if(this.y + this.r < 0){
            this.y = canvas2.height + this.r;
        }

        this.draw();
    }
}

// 💥 PARTÍCULAS
class Particle {
    constructor(x,y,color){
        this.x=x;
        this.y=y;
        this.r=Math.random()*3+2;
        this.color=color;
        this.dx=(Math.random()-0.5)*6;
        this.dy=(Math.random()-0.5)*6;
        this.alpha=1;
    }

    draw(){
        ctx2.beginPath();
        ctx2.fillStyle=this.color.replace(/[\d\.]+\)$/, this.alpha+")");
        ctx2.arc(this.x,this.y,this.r,0,Math.PI*2);
        ctx2.fill();
    }

    update(){
        this.x+=this.dx;
        this.y+=this.dy;
        this.alpha-=0.03;
        this.draw();
    }
}

function crearExplosion(x,y,color){
    for(let i=0;i<15;i++){
        particles.push(new Particle(x,y,color));
    }
}

function detectarMouse(c){
    let dx=mouseX-c.x;
    let dy=mouseY-c.y;
    return Math.sqrt(dx*dx+dy*dy)<c.r;
}

// UI
function actualizarUI(){
    let p=((eliminadosNivel/10)*100).toFixed(0);

    document.getElementById("contador").textContent=`Progreso: ${eliminadosNivel}/10 (${p}%)`;
    document.getElementById("nivel").textContent=`Nivel: ${nivel}`;

    let barra=document.getElementById("barraProgreso");
    barra.style.width=p+"%";
    barra.textContent=p+"%";
}

function mostrarMensajeNivel(){
    let m=document.getElementById("mensajeNivel");
    m.textContent=`🎉 Nivel ${nivel} completado!`;
    setTimeout(()=>m.textContent="",2000);
}

// INICIO
function iniciarColision(){
    cancelAnimationFrame(anim2);

    particles=[];
    eliminadosNivel=0;
    nivel=0;
    velocidadGlobal=1;

    crearCirculos();

    actualizarUI();
    animar2();
}

function animar2(){
    anim2=requestAnimationFrame(animar2);
    ctx2.clearRect(0,0,canvas2.width,canvas2.height);

    circles2.forEach(c=>{
        c.color="rgba(0,200,255,0.6)";
        if(detectarMouse(c)){
            c.color="rgba(0,255,100,0.8)";
        }
    });

    for(let i=particles.length-1;i>=0;i--){
        particles[i].update();
        if(particles[i].alpha<=0){
            particles.splice(i,1);
        }
    }

    circles2.forEach(c=>c.update());
}

iniciarColision();
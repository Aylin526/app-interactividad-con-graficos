const canvas2 = document.getElementById("canvas2");
const ctx2 = canvas2.getContext("2d");

// 🔹 IMPORTANTE: asegurar tamaño correcto
canvas2.width = canvas2.offsetWidth;
canvas2.height = 250;

// 🔹 CANTIDAD DE CÍRCULOS (FALTABA)
const NUM_CIRCLES = 25;

let circles2 = [];
let anim2;

// =============================
// 🔹 MOUSE
// =============================
let mouseX = 0;
let mouseY = 0;

canvas2.addEventListener("mousemove", function(e){
    const rect = canvas2.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
});

// 🔹 CLICK
canvas2.addEventListener("click", function(){
    circles2.forEach(c=>{
        if(detectarMouse(c)){
            c.disappearing = true;
        }
    });
});

class Circle2 {
    constructor(x,y,r){
        this.x=x;
        this.y=y;
        this.r=r;

        this.color="rgba(0,200,255,0.6)";
        this.dx=(Math.random()-0.5)*2;

        // 🔹 movimiento hacia arriba
        this.dy=-(Math.random()*1+0.5);

        // 🔹 desaparición
        this.alpha = 1;
        this.disappearing = false;
    }

    draw(){
        let g=ctx2.createRadialGradient(
            this.x-this.r*0.3,
            this.y-this.r*0.3,
            this.r*0.1,
            this.x,this.y,this.r
        );

        g.addColorStop(0,`rgba(255,255,255,${0.8*this.alpha})`);

        // 🔥 CORRECCIÓN IMPORTANTE (alpha dinámico)
        let colorConAlpha = this.color.replace(/[\d\.]+\)$/, this.alpha + ")");
        g.addColorStop(0.3, colorConAlpha);

        g.addColorStop(1,`rgba(255,255,255,${0.1*this.alpha})`);

        ctx2.beginPath();
        ctx2.fillStyle=g;
        ctx2.arc(this.x,this.y,this.r,0,Math.PI*2);
        ctx2.fill();

        ctx2.strokeStyle=`rgba(255,255,255,${0.4*this.alpha})`;
        ctx2.stroke();
    }

    update(){
        // Rebote horizontal
        if(this.x+this.r>canvas2.width||this.x-this.r<0) this.dx*=-1;

        this.x+=this.dx;
        this.y+=this.dy;

        // 🔹 desaparecer lentamente
        if(this.disappearing){
            this.alpha -= 0.02;
            if(this.alpha <= 0){
                this.alpha = 0;
            }
        }

        // 🔥 REAPARECER ABAJO
        if(this.y + this.r < 0){
            this.y = canvas2.height + this.r;
            this.alpha = 1;
            this.disappearing = false;
        }

        this.draw();
    }
}

function detectar(c1,c2){
    let dx=c1.x-c2.x;
    let dy=c1.y-c2.y;
    return Math.sqrt(dx*dx+dy*dy)<c1.r+c2.r;
}

// 🔹 detectar mouse
function detectarMouse(c){
    let dx = mouseX - c.x;
    let dy = mouseY - c.y;
    return Math.sqrt(dx*dx + dy*dy) < c.r;
}

function iniciarColision(){
    cancelAnimationFrame(anim2);
    circles2=[];

    for(let i=0;i<NUM_CIRCLES;i++){
        let r=Math.random()*20+10;
        let x=Math.random()*(canvas2.width-2*r)+r;

        // 🔥 CAMBIO PARA QUE SÍ SE VEAN DESDE EL INICIO
        let y=Math.random()*canvas2.height;

        circles2.push(new Circle2(x,y,r));
    }

    animar2();
}

function animar2(){
    anim2=requestAnimationFrame(animar2);
    ctx2.clearRect(0,0,canvas2.width,canvas2.height);

    // Color base
    circles2.forEach(c=>c.color="rgba(0,200,255,0.6)");

    // Colisiones
    for(let i=0;i<circles2.length;i++){
        for(let j=i+1;j<circles2.length;j++){
            if(detectar(circles2[i],circles2[j])){
                circles2[i].color="rgba(255,0,0,0.6)";
                circles2[j].color="rgba(255,0,0,0.6)";
            }
        }
    }

    // Mouse
    circles2.forEach(c=>{
        if(detectarMouse(c)){
            c.color="rgba(0,255,100,0.8)";
        }
    });

    circles2.forEach(c=>c.update());
}

iniciarColision();
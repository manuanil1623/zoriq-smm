import React, { useEffect, useRef } from "react";

interface SilkWaveBgProps {
  className?: string;
}

const VS = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
const FS = `precision mediump float;uniform vec2 r;uniform float t;uniform vec2 m;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
vec2 uv=gl_FragCoord.xy/r;float asp=r.x/r.y;
vec2 p=(uv-.5)*vec2(asp,1.);
p+=m*.25;
float T=t*.22;
vec2 q=vec2(fbm(p*1.3+vec2(0.,T)),fbm(p*1.3+vec2(5.2,1.3)-vec2(T,0.)));
vec2 w=p+1.5*(q-.5);
float d=dot(w,vec2(.62,.78));
float band=sin(d*6.0+fbm(w*1.6+T*1.3)*4.5-t*.5)*.5+.5;
float band2=sin(dot(w,vec2(-.4,.9))*3.1+q.x*5.-t*.35)*.5+.5;
float f=band*.75+band2*.3;
f=smoothstep(.22,1.0,f);
float mk=smoothstep(.98,.3,uv.y);
f*=mix(.1,1.,mk);
vec3 col=mix(vec3(.10,.015,.045),vec3(.55,.08,.14),smoothstep(.08,.45,f));
col=mix(col,vec3(.93,.34,.27),smoothstep(.45,.75,f));
col=mix(col,vec3(1.,.6,.3),smoothstep(.66,.92,f)*.9);
col=mix(col,vec3(1.,.86,.55),smoothstep(.9,1.,f)*.5);
col*=mix(.2,1.,smoothstep(1.,.45,uv.y));
col=mix(vec3(.0196,.0078,.0118),col,smoothstep(0.,.22,uv.y));
gl_FragColor=vec4(col,1.);}`;

export const SilkWaveBg: React.FC<SilkWaveBgProps> = ({ className = "" }) => {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    const cv = document.createElement("canvas");
    const g = cv.getContext("webgl", {
      antialias: false,
      alpha: false,
      powerPreference: "low-power",
    });
    if (!g) return;

    const compile = (type: number, src: string) => {
      const sh = g.createShader(type);
      if (!sh) return null;
      g.shaderSource(sh, src);
      g.compileShader(sh);
      return g.getShaderParameter(sh, g.COMPILE_STATUS) ? sh : null;
    };

    const v = compile(g.VERTEX_SHADER, VS);
    const f = compile(g.FRAGMENT_SHADER, FS);
    if (!v || !f) return;

    const pr = g.createProgram();
    if (!pr) return;
    g.attachShader(pr, v);
    g.attachShader(pr, f);
    g.linkProgram(pr);
    if (!g.getProgramParameter(pr, g.LINK_STATUS)) return;

    g.useProgram(pr);
    const buf = g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER, buf);
    g.bufferData(
      g.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      g.STATIC_DRAW
    );
    const loc = g.getAttribLocation(pr, "a");
    g.enableVertexAttribArray(loc);
    g.vertexAttribPointer(loc, 2, g.FLOAT, false, 0, 0);

    const uR = g.getUniformLocation(pr, "r");
    const uT = g.getUniformLocation(pr, "t");
    const uM = g.getUniformLocation(pr, "m");

    box.appendChild(cv);
    box.classList.add("gl");

    let vis = true;
    const io = new IntersectionObserver((entries) => {
      vis = entries[0]?.isIntersecting ?? true;
    });
    io.observe(box);

    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;

    const onMove = (e: PointerEvent | TouchEvent) => {
      const pt = "touches" in e ? e.touches[0] : e;
      if (!pt) return;
      tx = pt.clientX / window.innerWidth - 0.5;
      ty = 0.5 - pt.clientY / window.innerHeight;
    };

    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma != null && e.beta != null) {
        tx = Math.max(-0.5, Math.min(0.5, e.gamma / 60));
        ty = Math.max(-0.5, Math.min(0.5, (e.beta - 45) / -90));
      }
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });
    window.addEventListener("deviceorientation", onOrient);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t0 = performance.now();
    let rafId = 0;

    const frame = (now: number) => {
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      const T = still ? 8 : (now - t0) / 1000 + 8;

      if (vis || still) {
        const w = Math.max(2, Math.round(box.clientWidth * 0.5));
        const h = Math.max(2, Math.round(box.clientHeight * 0.5));
        if (cv.width !== w || cv.height !== h) {
          cv.width = w;
          cv.height = h;
          g.viewport(0, 0, w, h);
        }
        g.uniform2f(uR, cv.width, cv.height);
        g.uniform1f(uT, T);
        g.uniform2f(uM, mx, my);
        g.drawArrays(g.TRIANGLES, 0, 3);
      }

      if (!still) {
        rafId = requestAnimationFrame(frame);
      }
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("deviceorientation", onOrient);
      box.classList.remove("gl");
      if (cv.parentNode === box) {
        box.removeChild(cv);
      }
    };
  }, []);

  return (
    <div ref={boxRef} className={`sw ${className}`} aria-hidden="true">
      <i className="a" />
      <i className="b" />
      <i className="c" />
      <i className="d" />
      <i className="e" />
    </div>
  );
};

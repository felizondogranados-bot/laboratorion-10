(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const a of e)if(a.type==="childList")for(const t of a.addedNodes)t.tagName==="LINK"&&t.rel==="modulepreload"&&o(t)}).observe(document,{childList:!0,subtree:!0});function i(e){const a={};return e.integrity&&(a.integrity=e.integrity),e.referrerPolicy&&(a.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?a.credentials="include":e.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(e){if(e.ep)return;e.ep=!0;const a=i(e);fetch(e.href,a)}})();class r extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){this.shadowRoot.innerHTML=`

        <style>

            :host{

                --blue-bg:#0D3B66;

                --text-color:white;

                display:block;
            }

            .letrero{

                width:320px;

                background:var(--blue-bg);

                color:var(--text-color);

                border-radius:5px;

                overflow:hidden;

                font-family:'Poppins', sans-serif;
            }

            .fila{

                display:flex;

                justify-content:space-between;

                padding:15px;

                cursor:pointer;

                transition:0.3s;
            }

            .fila:hover{

                background:
                    rgba(255,255,255,0.1);
            }

            .flecha{

                transition:0.3s;
            }

            .fila:hover .flecha{

                transform:translateX(10px);
            }

            .linea{

                height:1px;

                background:
                    rgba(255,255,255,0.4);
            }

            .footer{

                background:white;

                text-align:center;

                padding:20px;
            }

            .logo{

                width:80px;
            }

        </style>

        <div class="letrero" part="container">

            <div class="fila" part="row">

                <slot name="fila1">

                    <span>Aulas 5, 6, 7</span>

                </slot>

                <span class="flecha">→</span>

            </div>

            <div class="linea"></div>

            <div class="fila">

                <slot name="fila2">

                    <span>Apoyo Informático</span>

                </slot>

                <span class="flecha">→</span>

            </div>

            <div class="linea"></div>

            <div class="fila">

                <span>Servidores</span>

                <span class="flecha">→</span>

            </div>

            <div class="linea"></div>

            <div class="fila">

                <span>Laboratorio 1 y 2</span>

                <span class="flecha">→</span>

            </div>

            <div class="linea"></div>

            <div class="fila">

                <span>
                    Coordinación<br>
                    Informática Empresarial
                </span>

                <span class="flecha">→</span>

            </div>

            <div class="footer">

                <img src="../assets/ucr.png" class="logo">

            </div>

        </div>

        `}}customElements.define("blue-sign",r);class l extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}connectedCallback(){this.render()}render(){this.shadowRoot.innerHTML=`

        <style>

            :host{

                --yellow-bg:#E8C96B;

                --purple:#8E44AD;

                --blue:#3BB3E4;

                display:block;
            }

            .banner{

                width:400px;

                height:650px;

                background:var(--yellow-bg);

                position:relative;

                overflow:hidden;

                box-shadow:
                    0 0 15px rgba(0,0,0,0.3);

                transition:0.4s;

                font-family:'Poppins', sans-serif;
            }

            .banner:hover{

                transform:
                    scale(1.02)
                    rotate(-1deg);
            }

            .titulo{

                text-align:center;

                margin-top:60px;

                transform:rotate(-5deg);

                transition:0.4s;
            }

            .banner:hover .titulo{

                transform:
                    rotate(-2deg)
                    scale(1.05);
            }

            .titulo span{

                display:inline-block;

                padding:8px 12px;

                margin:5px;

                font-weight:bold;
            }

            .azul{

                background:var(--blue);

                color:white;
            }

            .morado{

                background:var(--purple);

                color:white;
            }

            .blanco{

                background:white;

                color:#555;
            }

            .mensaje{

                text-align:center;

                margin-top:40px;

                color:#5A2A82;
            }

            .subtexto{

                text-align:center;

                font-size:12px;

                margin-top:15px;
            }

            .qr{

                width:55px;

                height:55px;

                background:white;

                margin:10px auto;

                border:2px solid black;

                border-radius:6px;

                display:flex;

                justify-content:center;

                align-items:center;

                overflow:hidden;
            }

            .qr img{

                width:90%;

                height:90%;

                object-fit:contain;
            }

            .imagen{

                position:absolute;

                bottom:10px;

                width:100%;

                text-align:center;
            }

            .imagen img{

                width:280px;

                animation:
                    flotar 3s infinite ease-in-out;

                transition:0.5s;
            }

            .banner:hover .imagen img{

                transform:
                    scale(1.1)
                    rotate(3deg)
                    translateY(-10px);
            }

            @keyframes flotar{

                0%{
                    transform:translateY(0px);
                }

                50%{
                    transform:translateY(-10px);
                }

                100%{
                    transform:translateY(0px);
                }
            }

            .logos{

                position:absolute;

                bottom:20px;

                width:100%;

                display:flex;

                justify-content:space-around;

                font-size:12px;
            }

        </style>

        <div class="banner" part="banner">

            <div class="titulo">

                <span class="azul">LA SEDE</span>

                <span class="blanco">TE</span>

                <span class="morado">ACOMPAÑA</span>

            </div>

            <div class="mensaje">

                <p>El respeto no se negocia</p>

                <p><b>¡Pará ya de acosar!</b></p>

            </div>

            <div class="subtexto">

                Si necesitas ayuda,<br>

                escanea este QR

            </div>

            <div class="qr">

                <img src="../assets/qr.png">

            </div>

            <div class="imagen">

                <img src="../assets/minecraft.png">

            </div>

            <div class="logos">

                <span>UCR</span>

                <span>UCR Libre de Acoso Sexual</span>

                <span>SG Sede Guanacaste</span>

            </div>

        </div>

        `}}customElements.define("yellow-banner",l);

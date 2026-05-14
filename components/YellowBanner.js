class YellowBanner extends HTMLElement {

    constructor(){

        super();

        this.attachShadow({ mode:"open" });
    }

    connectedCallback(){

        this.render();
    }

    render(){

        this.shadowRoot.innerHTML = `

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

        `;
    }
}

customElements.define("yellow-banner", YellowBanner);
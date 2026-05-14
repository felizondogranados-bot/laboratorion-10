class BlueSign extends HTMLElement {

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

        `;
    }
}

customElements.define("blue-sign", BlueSign);
import button_2 from "./assets/gif/button_2.mp4"
import button_3 from "./assets/gif/button_3.mp4"
import button_4 from "./assets/gif/button_4.mp4"
import button_5 from "./assets/gif/button_5.mp4"
import button_6 from "./assets/gif/button_6.mp4"
import button_7 from "./assets/gif/button_7.mp4"
import button_8 from "./assets/gif/button_8.mp4"
import button_9 from "./assets/gif/button_9.mp4"
import button_10 from "./assets/gif/button_10.mp4"
import button_1 from "./assets/gif/button_1.mp4"




export const button_list = [
    {
        id: 1,
        vid: button_2,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    padding: 10px 60px;
    font-size: 1.2rem;
    border: 2px solid #000;
    background-color: #000;
    color: #fff;
    position: relative;
    overflow: hidden;
    cursor: pointer;
}
.btn::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 0;
    height: 100%;
    background: #fff;
    transition: 0.5s;
    opacity: 0;
    overflow: hidden;
    mix-blend-mode: difference;
}
.btn:hover::before {
    width: 100%;
    opacity: 1;
}
        `,
        js: ''
    },
    {
        id: 2,
        vid: button_3,
        html: `    <div class="button">
        <button class="btn">Book Now</button>              
    </div>`,
        css: `
.btn {
    padding: 10px 60px;
    font-size: 1.2rem;
    border: 2px solid #2B384C;
    color: #2B384C;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    background-color: transparent;
    transition: 0.5s;
}

.btn:hover{
    border-radius: 30px;
}
        `
    },
    {
        id: 3,
        vid: button_4,
        html: `<div class="button">
    <button class="btn">Book Now</button>              
</div>`,
        css: `
.btn {
    padding: 10px 60px;
    font-size: 1.2rem;
    border: 2px solid #000000;
    background-color: #000000;
    color: #fff;
    position: relative;
    overflow: hidden;
    cursor: pointer;
}
.btn::before{
    content: "";
    position: absolute;
    left: 0;
    bottom: -150px;
    height: 100%;
    background: #fff;
    transition: 0.5s;
    opacity: 0;
    overflow: hidden;
    mix-blend-mode: difference;
    width: 100%;
}
.btn:hover::before{
    opacity: 1;
    bottom: 0;
}
        `,
        js: ''
    }, 
    {
        id: 4,
        vid: button_5,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    padding: 10px 60px;
    font-size: 1.2rem;
    border: 2px solid #000000;
    background-color: #000000;
    color: #fff;
    position: relative;
    overflow: hidden;
    cursor: pointer;
}
.btn::before{
    content: "";
    position: absolute;
    left: -15px;
    bottom: -210px;
    height: 100%;
    background: #fff;
    transition: 0.5s;
    mix-blend-mode: difference;
    width: 200px;
    height: 200px;
    border-radius: 50%;
}
.btn:hover::before{
    bottom: -100px;
}
        `,
        js: ''
    },  
    {
        id: 5,
        vid: button_6,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
  font-size: 16px;
  font-weight: 200;
  letter-spacing: 1px;
  padding: 13px 40px;
  outline: 0;
  border: 1px solid black;
  cursor: pointer;
  position: relative;
  background-color: rgba(0, 0, 0, 0);
  touch-action: manipulation;
}

.btn:after {
  content: "";
  background-color: #ffe54c;
  width: 100%;
  z-index: -1;
  position: absolute;
  height: 100%;
  top: 7px;
  left: 7px;
  transition: 0.2s;
}

.btn:hover:after {
  top: 0px;
  left: 0px;
}
        `,
        js: ''
    }, 
    {
        id: 6,
        vid: button_7,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    font-size: 16px;
    font-weight: 200;
    letter-spacing: 1px;
    padding: 13px 40px;
    outline: 0;
    border: 2px solid #fdbb41;
    cursor: pointer;
    position: relative;
    background: #000000;
    border-radius: 30px;
    color: beige;
    transition: 0.1s;
}

.btn:hover{
    border: 0px solid #fdbb41;
    padding: 15px 42px;
}
        `,
        js: ''
    },
    {
        id: 7,
        vid: button_8,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    outline: 0;
    border: none;
    font-size: 16px;
    font-weight: 200;
    letter-spacing: 1px;
    padding: 13px 40px;
    cursor: pointer;
    position: relative;
    background: #f42f2c;
    color: beige;
    transition: 0.5s;
}

.btn:hover{
    box-shadow: 5px 5px 5px #f42f2c;
}

        `,
        js: ''
    },
    {
        id: 8,
        vid: button_9,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    position: relative;
    padding: 10px 40px;
    font-size: 16px;
    color: black;
    background: white; /* ღილაკის შიდა ფონი */
    border: none;
    cursor: pointer;
    z-index: 1;
    transform: 0.5s;
}

.btn::before {
    content: "";
    position: absolute;
    top: -2px;
    left: -2px;
    right: -2px;
    bottom: -2px;
    background: linear-gradient(270deg, pink, purple, blue, pink);
    background-size: 600% 600%;
    animation: gradientMove 6s ease infinite;
    z-index: -1;
    border-radius: 8px;
}
@keyframes gradientMove {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
}
.btn::after {
    content: "";
    position: absolute;
    top: 0.5px;
    left: 0.5px;
    right: 0.5px;
    bottom: 0.5px;
    background: white; 
    border-radius: 6px;
    z-index: -1;
    opacity: 1;
    transition: 0.5s;
}

.btn:hover::after {
    opacity: 0;
}

.btn:hover{
    color: #fff;
}
        `,
        js: ''
    },
    {
        id: 9,
        vid: button_10,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    background-color: #fff;
    padding: 10px 50px;
    border-radius: 12px;
    color: #121212;
    cursor: pointer;
    font-size: 1.2rem;
    margin: 0;
    outline: none;
    transition: box-shadow .2s,-webkit-box-shadow .2s;
    white-space: nowrap;
    border: 0;
    box-shadow: transparent 0 0 0 3px,rgba(18, 18, 18, .1) 0 6px 20px;
}

.btn:hover {
    box-shadow: #121212 0 0 0 1px, transparent 0 0 0 0;
}
        `,
        js: ''
    },
    {
        id: 10,
        vid: button_1,
        html: `<div class="button">
    <button class="btn">Hover</button>              
</div>`,
        css: `
.btn {
    background-color: #fff;
    border-radius: 12px;
    color: #3b3b3b;
    cursor: pointer;
    font-size: 1.2rem;
    margin: 0;
    padding: 10px 60px;
    outline: none;
    transition: box-shadow .2s,-webkit-box-shadow .2s;
    white-space: nowrap;
    border: 0;
    border: 1px solid #d3d3d3;
}

.btn:hover {
    box-shadow: transparent 0 0 0 3px,rgba(18, 18, 18, .1) 0 6px 20px;
}
        `,
        js: ''
    },

];

export const shadow_list = [
    {
        id: 1,
        text: "shadow 1",
        css: "0 2px 8px rgba(0, 0, 0, 0.15)",
        copy: "box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);"
    },
    {
        id: 2,
        text: "shadow 2",
        css: "0 4px 20px rgba(0, 0, 0, 0.25)",
        copy: "box-shadow: 0 4px 20px rgba(0, 0, 0, 0.25);"
    },
    {
        id: 3,
        text: "shadow 3",
        css: "0 4px 12px rgba(255, 0, 0, 0.4)",
        copy: "box-shadow: 0 4px 12px rgba(255, 0, 0, 0.4);"
    },
    {
        id: 4,
        text: "shadow 4",
        css: "0 8px 24px rgba(0, 0, 0, 0.3)",
        copy: "box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);"
    },
    {
        id: 5,
        text: "shadow 5",
        css: "0 0 15px rgba(255, 0, 150, 0.6), 0 0 30px rgba(255, 0, 150, 0.4",
        copy: "box-shadow: 0 0 2px rgba(255, 0, 150, 0.6), 0 0 1px rgba(255, 0, 150, 0.4);"
    },
    {
        id: 6,
        text: "shadow 6",
        css: "inset 0 4px 10px rgba(0, 0, 0, 0.2)",
        copy: "box-shadow: inset 0 4px 10px rgba(0, 0, 0, 0.2);"
    },
        {
        id: 7,
        text: "shadow 7",
        css: "0 6px 15px -4px rgba(0,0,0,0.3)",
        copy: "box-shadow: 0 6px 15px -4px rgba(0,0,0,0.3);"
    },
    {
        id: 8,
        text: "shadow 8",
        css: "0 4px 20px rgba(0, 89, 255, 0.3), 0 2px 6px rgba(0, 0, 0, 0.15)",
        copy: "box-shadow: 0 4px 20px rgba(0, 89, 255, 0.3), 0 2px 6px rgba(0, 0, 0, 0.15);"
    },
    {
        id: 9,
        text: "shadow 9",
        css: "rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px",
        copy: "box-shadow: rgba(0, 0, 0, 0.25) 0px 54px 55px, rgba(0, 0, 0, 0.12) 0px -12px 30px, rgba(0, 0, 0, 0.12) 0px 4px 6px, rgba(0, 0, 0, 0.17) 0px 12px 13px, rgba(0, 0, 0, 0.09) 0px -3px 5px;"
    },
    {
        id: 10,
        text: "shadow 10",
        css: "rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset",
        copy: "box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px, rgba(10, 37, 64, 0.35) 0px -2px 6px 0px inset;"
    },
    {
        id: 11,
        text: "shadow 11",
        css: "rgba(50, 50, 93, 0.25) 0px 30px 60px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px inset",
        copy: "box-shadow: rgba(50, 50, 93, 0.25) 0px 30px 60px -12px inset, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px inset;"
    },
    {
        id: 12,
        text: "shadow 12",
        css: "rgba(0, 0, 0, 0.05) 0px 1px 2px 0px",
        copy: "box-shadow: rgba(0, 0, 0, 0.05) 0px 1px 2px 0px;"
    },
    {
        id: 13,
        text: "shadow 13",
        css: "rgba(9, 30, 66, 0.25) 0px 1px 1px, rgba(9, 30, 66, 0.13) 0px 0px 1px 1px",
        copy: "box-shadow: rgba(9, 30, 66, 0.25) 0px 1px 1px, rgba(9, 30, 66, 0.13) 0px 0px 1px 1px;"
    },
]

import text_1 from './assets/textimg/text_1.png'
import text_2 from './assets/textimg/text_2.png'


export const text_list = [
    {
        id: 100,
        img: text_1,
        html: `<div>
    <h1>TEMPLATE</h1>
</div>`,
        css: `
h1{
    font-size: 8vw;
    font-family: Arial, Helvetica, sans-serif;
    font-weight: 900;
    background: linear-gradient(120deg, red,blue);
    background-size: cover;
    background-clip: text;
    color: transparent;
}
        `,
        js: ''
    },
    {
        id: 101,
        img: text_2,
        html: `<div>
    <h1>TEMPLATE</h1>
</div>`,
        css: `
h1{
    font-size: 8vw;
    font-family: Arial, Helvetica, sans-serif;
    font-weight: 900;
    background: url('./back.jpg');
    background-size: cover;
    background-clip: text;
    color: transparent;
}
        `,
        js: ''
    },

]






// Constant variables
const CONTAINER_SIZE = 512;
const DEFAULT_MODE = 'color';
const DEFAULT_SIZE = 4;
const DEFAULT_ITEM_COLOR = '#ffffff';
const DEFAULT_PAINT_COLOR = '#000000';

// Variables
let isMouseDown = false;
let color = DEFAULT_PAINT_COLOR;
let size = DEFAULT_SIZE;
let currentMode = DEFAULT_MODE;

// Element Variables
let clearBtn = document.querySelector('#clear');
let container = document.querySelector('#container');
let modeSelect = document.querySelector('#mode-select');
let colorInput = document.querySelector('#color-picker');
let range = document.querySelector('#size-range');
let rangeDisplay = document.querySelector('#size-display');


// Core functions
function initialize(){
    container.style.width = `${CONTAINER_SIZE}px`;
    container.style.height = `${CONTAINER_SIZE}px`;
    range.value = size;
    selectMode(DEFAULT_MODE);
    
    clearBtn.addEventListener('click', clear);
    range.addEventListener('mousemove', updateSize);
    range.addEventListener('change', updateGrid);
    colorInput.addEventListener('input', setColor);
    document.body.addEventListener('mousedown', () => isMouseDown = true)
    document.body.addEventListener('mouseup', () => isMouseDown = false);
    modeSelect.addEventListener('click', (event) => selectMode(event.target.dataset.mode))
    
    updateSize();
    updateGrid();
}

function clear(){
    for(let child of container.children){
        child.style.backgroundColor = DEFAULT_ITEM_COLOR;
    }
}

function selectMode(mode){
    if(!mode) return;
    currentMode = mode;

    colorInput.disabled = (mode !== 'color');

    //styling

    for(let modeEl of modeSelect.children){
        let isActive = modeEl.dataset.mode === mode;
        if(isActive) modeEl.classList.add('active');
        else modeEl.classList.remove('active');
    }
}

function updateSize(event)
{
    size = !event? size : event.target.value;
    rangeDisplay.innerText = `${size}x${size}`;
}

function updateGrid()
{
    clearGridItems();
    createAndAppendGridItems(size * size);
}

function updateSelectedColor(event){
    color = event.target.value;
}

function clearGridItems()
{
    while(container.firstChild) container.removeChild(container.firstChild);
}

function createAndAppendGridItems(requiredCount)
{
    let itemSize = CONTAINER_SIZE / size;
    for(let i = 0; i < requiredCount; i++){
        let item = document.createElement('div');
        item.classList.add('grid-item');
        let sizeString = `${itemSize}px`;
        item.style.width = sizeString;
        item.style.height = sizeString;
        item.style.backgroundColor = DEFAULT_ITEM_COLOR;
        item.addEventListener('mouseenter', changeColor);
        item.addEventListener('mousedown', changeColor);
        container.appendChild(item);
    }
}

function setColor(event){
    color = event.target.value;
}

function changeColor(event){
    if(event.type === 'mouseenter' && !isMouseDown) return;
    
    switch(currentMode){
        case 'color':
            event.target.style.backgroundColor = color;
            break;
        case 'rainbow':
            let rainbowColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
            event.target.style.backgroundColor = rainbowColor;
            break;
        case 'darken':
            let colorStr = event.target.style.backgroundColor;
            let [r,g,b] = colorStr.match(/\d+(\.\d+)?/g).map((val) => Math.max(0 ,Number(val) - 25.5));
            event.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            break;
        case 'eraser':
            event.target.style.backgroundColor = '#ffffff';
            break;
    }
}
    
                
initialize();
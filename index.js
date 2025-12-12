const CONTAINER_SIZE = 512;
let container = document.querySelector('#container');

let modeSelect = document.querySelector('#mode');

let currentMode = modeSelect.value;


container.style.width = `${CONTAINER_SIZE}px`;
container.style.height = `${CONTAINER_SIZE}px`;

let isMouseDown = false;

document.body.addEventListener('mousedown', () => isMouseDown = true)
document.body.addEventListener('mouseup', () => isMouseDown = false);



let color = '#000000';

let colorInput = document.querySelector('#color-picker');

let range = document.querySelector('#size-range');
let rangeDisplay = document.querySelector('#size-display');

let size = range.value;
updateSize();
updateGrid();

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
        item.style.backgroundColor = '#ffffff';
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

    switch(modeSelect.value){
        case 'color':
            event.target.style.backgroundColor = color;
            break;
        case 'rainbow':
            let rainbowColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
            event.target.style.backgroundColor = rainbowColor;
            break;
        case 'darken':
            let colorStr = event.target.style.backgroundColor;
            let [r,g,b] = colorStr.match(/\d+(\.\d+)?/g).map((val) => Number(val) * 0.9);
            event.target.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
            break;
        case 'eraser':
            event.target.style.backgroundColor = '#ffffff';
            break;
    }
}

range.addEventListener('mousemove', updateSize);
range.addEventListener('change', updateGrid);
colorInput.addEventListener('input', setColor)



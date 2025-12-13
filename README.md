# etch-a-sketch

A browser-based Etch-A-Sketch drawing app built with __vanilla HTML, CSS, and JavaScript.__
Users can draw on a dynamic grid using multiple paint modes, adjust grid density, and clear the canvas — all without any external libraries.

## Live Demo

[View on GitHub Pages](https://sai-eshwar-supreet.github.io/etch-a-sketch/)

## Preview
![Project Screenshot](./Assets/demo-images/etch-a-sketch-preview.png)

## Features
- Dynamic grid generation
- Multiple drawing modes
    - Color: paint using selected color
    - Rainbow: random RGB color per stroke
    - Darken: progressively darkens existing cells
    - Eraser - resets cell to default color
- Click and drag style drawing
- Responsive viewport

## What I Practiced
- DOM querying and event handling
- Managing application state using plain JavaScript variables
- Dynamic element creation and cleanup
- Handling mouse interaction logic (`mousedown`, `mouseup`, `mouseenter`)
- Using `data-*` attributes for mode selection
- CSS Flexbox for layout and grid wrapping
- Conditional UI behavior (enabling/disabling inputs based on state)

## Technical Notes
- Grid logic
    - Grid is rebuilt by clearing child nodes and regenerating size × size divs
    - Cell size is calculated using a fixed container size (512px)
- Drawing control
    - Painting only occurs when the mouse button is held down
    - Prevents unintended drawing during hover
- Darken mode
    - Uses RGB subtraction (−25.5) per interaction to simulate gradual shading
    - Relies on parsing inline rgb() values
- Mode handling
    - Modes are selected via event delegation on the mode container
    - Active mode is tracked with a single state variable
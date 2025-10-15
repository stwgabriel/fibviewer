# Fibonacci Sequence Visualizer

A beautiful web application that visualizes the Fibonacci sequence with interactive controls and multiple visualization modes.

## Features

- **Real-time Fibonacci Generation**: Watch as the sequence unfolds number by number
- **Interactive Controls**: Start, stop, and reset the visualization at any time
- **Speed Control**: Adjust the visualization speed with a slider
- **Multiple Visualizations**:
  - Current number display with full sequence
  - Bar chart showing relative heights of recent numbers
  - Fibonacci spiral using squares and arcs
- **Responsive Design**: Works on desktop and mobile devices
- **Educational Info**: Learn about Fibonacci patterns in nature

## How to Run

1. **Simple Method (using Python):**
   ```bash
   python3 -m http.server 8000
   ```
   Then open your browser and navigate to `http://localhost:8000`

2. **Alternative (using Node.js):**
   ```bash
   npx http-server
   ```

3. **Or any other static file server of your choice**

## Usage

1. Open the web application in your browser
2. Click "Start Visualization" to begin the Fibonacci sequence animation
3. Use the speed slider to control how fast numbers appear (100ms to 2000ms)
4. Click "Stop" to pause the visualization
5. Click "Reset" to start over from the beginning
6. Watch the bar chart and spiral visualizations update in real-time!

## Technical Details

- **Pure HTML, CSS, and JavaScript** - No external dependencies
- **Responsive CSS Grid Layout** - Adapts to different screen sizes  
- **SVG Graphics** - Smooth spiral visualization with animated arcs
- **Mathematical Accuracy** - Correctly calculates Fibonacci numbers up to large values
- **Performance Optimized** - Automatically stops at very large numbers to prevent browser lag

## Files Structure

- `index.html` - Main HTML structure and layout
- `style.css` - All styling including animations and responsive design
- `fibonacci.js` - JavaScript logic for sequence generation and visualizations

The application is completely self-contained and runs entirely in the browser!
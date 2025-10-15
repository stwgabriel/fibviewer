class FibonacciVisualizer {
    constructor() {
        this.sequence = [0, 1];
        this.currentIndex = 0;
        this.isRunning = false;
        this.intervalId = null;
        this.speed = 800;
        
        this.initializeElements();
        this.bindEvents();
        this.updateDisplay();
    }
    
    initializeElements() {
        this.startBtn = document.getElementById('startBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.speedSlider = document.getElementById('speedSlider');
        this.currentNumberSpan = document.getElementById('currentNumber');
        this.sequenceSpan = document.getElementById('sequence');
        this.barChart = document.getElementById('barChart');
        this.spiralSvg = document.getElementById('spiralSvg');
    }
    
    bindEvents() {
        this.startBtn.addEventListener('click', () => this.toggleVisualization());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.speedSlider.addEventListener('input', (e) => {
            this.speed = parseInt(e.target.value);
            if (this.isRunning) {
                this.stop();
                this.start();
            }
        });
    }
    
    toggleVisualization() {
        if (this.isRunning) {
            this.stop();
        } else {
            this.start();
        }
    }
    
    start() {
        this.isRunning = true;
        this.startBtn.textContent = 'Stop';
        this.startBtn.style.background = 'linear-gradient(45deg, #ff4757, #ff3838)';
        
        this.intervalId = setInterval(() => {
            this.nextStep();
        }, this.speed);
    }
    
    stop() {
        this.isRunning = false;
        this.startBtn.textContent = 'Start Visualization';
        this.startBtn.style.background = 'linear-gradient(45deg, #ff6b6b, #ffa500)';
        
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
    
    reset() {
        this.stop();
        this.sequence = [0, 1];
        this.currentIndex = 0;
        this.updateDisplay();
        this.clearVisualizations();
    }
    
    nextStep() {
        if (this.currentIndex < this.sequence.length - 1) {
            this.currentIndex++;
        } else {
            // Generate next Fibonacci number
            const nextNum = this.sequence[this.sequence.length - 1] + this.sequence[this.sequence.length - 2];
            this.sequence.push(nextNum);
            this.currentIndex = this.sequence.length - 1;
        }
        
        this.updateDisplay();
        this.updateBarChart();
        this.updateSpiral();
        
        // Stop if numbers get too large
        if (this.sequence[this.currentIndex] > 1000000) {
            this.stop();
        }
    }
    
    updateDisplay() {
        const current = this.sequence[this.currentIndex];
        this.currentNumberSpan.textContent = current.toLocaleString();
        this.sequenceSpan.textContent = this.sequence.slice(0, this.currentIndex + 1).join(', ');
    }
    
    updateBarChart() {
        // Clear existing bars
        this.barChart.innerHTML = '';
        
        // Show last 10 numbers to keep chart readable
        const visibleSequence = this.sequence.slice(Math.max(0, this.currentIndex - 9), this.currentIndex + 1);
        const maxValue = Math.max(...visibleSequence);
        
        visibleSequence.forEach((value, index) => {
            const bar = document.createElement('div');
            bar.className = 'fibonacci-bar';
            bar.setAttribute('data-value', value);
            
            // Calculate height as percentage of max value
            const height = maxValue > 0 ? (value / maxValue) * 250 : 0;
            bar.style.height = `${height}px`;
            
            // Add different colors for variety
            const hue = (index * 30) % 360;
            bar.style.background = `linear-gradient(to top, hsl(${hue}, 70%, 60%), hsl(${hue}, 70%, 80%))`;
            
            this.barChart.appendChild(bar);
        });
    }
    
    updateSpiral() {
        if (this.currentIndex < 5) return; // Need at least a few numbers to draw spiral
        
        // Clear existing spiral elements
        this.spiralSvg.innerHTML = '';
        
        // Draw Fibonacci spiral using squares and arcs
        let x = 200, y = 200; // Center of SVG
        let size = 1;
        let direction = 0; // 0: right, 1: up, 2: left, 3: down
        
        const visibleCount = Math.min(this.currentIndex + 1, 8); // Show last 8 for visibility
        const startIndex = Math.max(0, this.currentIndex - 7);
        
        for (let i = startIndex; i <= this.currentIndex && i < startIndex + visibleCount; i++) {
            const fibNum = Math.min(this.sequence[i], 50); // Cap size for visualization
            
            // Draw square
            const square = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
            square.setAttribute('class', 'spiral-square');
            square.setAttribute('x', x - fibNum);
            square.setAttribute('y', y - fibNum);
            square.setAttribute('width', fibNum * 2);
            square.setAttribute('height', fibNum * 2);
            square.style.stroke = `hsl(${(i * 45) % 360}, 70%, 50%)`;
            square.style.animationDelay = `${(i - startIndex) * 0.2}s`;
            
            this.spiralSvg.appendChild(square);
            
            // Draw arc for spiral
            if (i > startIndex) {
                const arc = this.createArc(x, y, fibNum, direction);
                arc.style.stroke = `hsl(${(i * 45) % 360}, 70%, 60%)`;
                arc.style.animationDelay = `${(i - startIndex) * 0.2 + 0.3}s`;
                this.spiralSvg.appendChild(arc);
            }
            
            // Update position for next square
            switch (direction % 4) {
                case 0: x += fibNum; break; // right
                case 1: y -= fibNum; break; // up
                case 2: x -= fibNum; break; // left
                case 3: y += fibNum; break; // down
            }
            
            direction++;
            size = fibNum;
        }
    }
    
    createArc(centerX, centerY, radius, direction) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('class', 'spiral-arc');
        
        let startX, startY, endX, endY;
        const r = radius;
        
        switch (direction % 4) {
            case 0: // right arc (top-right quadrant)
                startX = centerX + r;
                startY = centerY - r;
                endX = centerX + r;
                endY = centerY + r;
                break;
            case 1: // up arc (top-left quadrant)
                startX = centerX + r;
                startY = centerY - r;
                endX = centerX - r;
                endY = centerY - r;
                break;
            case 2: // left arc (bottom-left quadrant)
                startX = centerX - r;
                startY = centerY - r;
                endX = centerX - r;
                endY = centerY + r;
                break;
            case 3: // down arc (bottom-right quadrant)
                startX = centerX - r;
                startY = centerY + r;
                endX = centerX + r;
                endY = centerY + r;
                break;
        }
        
        const pathData = `M ${startX} ${startY} A ${r} ${r} 0 0 1 ${endX} ${endY}`;
        path.setAttribute('d', pathData);
        
        return path;
    }
    
    clearVisualizations() {
        this.barChart.innerHTML = '';
        this.spiralSvg.innerHTML = '';
    }
}

// Initialize the visualizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new FibonacciVisualizer();
});

// Add some mathematical info on hover
document.addEventListener('DOMContentLoaded', () => {
    const info = document.createElement('div');
    info.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 15px;
        border-radius: 10px;
        font-size: 12px;
        max-width: 250px;
        z-index: 1000;
    `;
    info.innerHTML = `
        <strong>Did you know?</strong><br>
        The Fibonacci sequence appears everywhere in nature!<br>
        • Flower petals<br>
        • Spiral shells<br>
        • Pinecone patterns<br>
        • Galaxy formations
    `;
    document.body.appendChild(info);
});
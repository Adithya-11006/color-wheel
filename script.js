function changeColor() {
    // generate random RGB values using Math.random()
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    // apply to body background
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}

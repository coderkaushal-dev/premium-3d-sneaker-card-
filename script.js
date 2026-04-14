/**
 * PROJECT: 3D E-commerce Card
 * DEV: Coder Kaushal
 * Logic: Handles size selection active states
 */

document.addEventListener("DOMContentLoaded", () => {
    const sizeButtons = document.querySelectorAll('.size-btn');

    sizeButtons.forEach(button => {
        button.addEventListener('click', () => {
            sizeButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
    const _0x1a2b = "JWMgRGV2ZWxvcGVyOiBDb2RlciBLYXVzaGFsIHwgVmlzaXQ6IGh0dHBzOi8vY29kZXJrYXVzaGFsLm5ldGxpZnkuYXBw";
    console.log(
        atob(_0x1a2b), 
        "color: #00ff00; font-size: 16px; font-weight: bold; background: #222; padding: 10px; border-radius: 5px; border: 1px solid #00ff00;"
    );
});
export function about(d) { if (d.firstChild) return; d.innerHTML = `<button class="x">Close</button><h2>About</h2><p>To be written.</p>`; d.querySelector('.x').onclick = () => d.close(); }

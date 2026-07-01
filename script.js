
  function updateCurvePath() {
    var img = document.querySelector('.curve-img');
    const w = window.innerWidth;
    const h = window.innerHeight;


    const path = `M ${w * 0.05} ${h * 0.95} 
                   C ${w * 0.05} ${h * 0.4}, ${w * 0.5} ${h * 0.6}, ${w * 0.95} ${h * 0.05}`;

    img.style.offsetPath = `path("${path.replace(/\s+/g, ' ')}")`;
  }

  updateCurvePath();
  window.addEventListener('resize', updateCurvePath);

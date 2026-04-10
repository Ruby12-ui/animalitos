var c = 0;

function go(n) {
  c = n;
  document.getElementById('slides').style.transform = 'translateX(-' + c * 100 + '%)';
  document.querySelectorAll('.dot').forEach(function(d, i) {
    d.classList.toggle('on', i === c);
  });
}

function mv(dir) {
  go((c + dir + 3) % 3);
}

setInterval(function() { mv(1); }, 3500);

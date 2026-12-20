document.querySelector('.burger').addEventListener('click', function(){
  document.querySelector('.links').classList.toggle('open');
});
document.querySelectorAll('.tab').forEach(function(t){
  t.addEventListener('click', function(){
    document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
    document.querySelectorAll('.menu-list').forEach(function(x){x.classList.remove('active')});
    t.classList.add('active');
    document.getElementById(t.dataset.tab).classList.add('active');
  });
});
document.querySelectorAll('.links a').forEach(function(a){
  a.addEventListener('click', function(){document.querySelector('.links').classList.remove('open')});
});
document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault(); this.reset();
  document.getElementById('msg').style.display = 'block';
});
document.getElementById('yr').textContent = new Date().getFullYear();
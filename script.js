// Small script for UI niceties
document.getElementById('year').textContent = new Date().getFullYear();

// Smooth scroll for nav links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Download resume link (optional: link to a file named resume.pdf in root)
const dl = document.getElementById('downloadResume');
if(dl){
  dl.addEventListener('click', (e)=>{
    e.preventDefault();
    // If you have resume.pdf, place it in the root of the folder and uncomment this:
    // window.location.href = 'resume.pdf';
    alert('Place your resume as resume.pdf in the portfolio folder. Then click this link again or open resume.pdf.');
  });
}

 /* <script>
 // Language switcher
 const buttons = document.querySelectorAll('.lang-btn');
 const sections = {
   en: document.getElementById('lang-en'),
   es: document.getElementById('lang-es')
 };

 buttons.forEach(btn => {
   btn.addEventListener('click', () => {
     const lang = btn.dataset.lang;
     buttons.forEach(b => b.classList.remove('active'));
     btn.classList.add('active');
     Object.keys(sections).forEach(k => {
       sections[k].classList.toggle('active', k === lang);
     });
     document.documentElement.lang = lang;
   });
 });

 // Year
 document.getElementById('year').textContent = new Date().getFullYear();
</script> */



 
  const toggleDarkMode = () => {
      
       document.body.classList.toggle('dark-mode');
       
       const isDarkMode = document.body.classList.contains('dark-mode');
     
       localStorage.setItem('dark-mode', isDarkMode);
     
     };
     
     // Aplicar el modo oscuro si estaba habilitado anteriormente
     if (localStorage.getItem('dark-mode') === 'true') {
       document.body.classList.add('dark-mode');
      
     }
     

     const darkModeToggle = document.getElementById('dark-mode-toggle');
     darkModeToggle.addEventListener('click', toggleDarkMode);
   
   




 function copiarEmail() {
   navigator.clipboard.writeText('leoprone@gmail.com');
   this.textContent = '✅ Copiado!';
   setTimeout(() => this.textContent = '📧 Copiar email', 2000);
 }

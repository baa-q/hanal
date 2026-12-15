// Keep the book index compact each time the grown-up settings are opened.
const adultBook=document.getElementById('world-drawer');
adultBook.addEventListener('close',()=>{
 for(const page of adultBook.querySelectorAll('.adult-fold[open]'))page.open=false;
 adultBook.scrollTop=0;
});

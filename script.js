const faqItem = document.querySelectorAll('.faq-item');
faqItem.forEach(function(item){
    const questions = item.querySelector('.faq-questions');
    const icon = item.querySelector('.faq-questions img');
    const answer = item.querySelector('.faq-answer');


    questions.addEventListener('click', function(){
               faqItem.forEach(function(otheritem){
               const otherAnswer = otheritem.querySelector('.faq-answer');
               const otherIcon = otheritem.querySelector('.faq-questions img ');
               otherAnswer.style.display ='none';
               otherIcon.src = 'assets/images/icon-plus.svg';
         });       
               answer.style.display = 'block';
               icon.src = 'assets/images/icon-minus.svg';
    });
});





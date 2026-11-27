/**
* PHP Email Form Validation - v3.6
* URL: https://bootstrapmade.com/php-email-form/
* Author: BootstrapMade.com
*/

(function () {
  "use strict";

  let forms = document.querySelectorAll('.email-form');

  forms.forEach( function(e) {
    e.addEventListener('submit', function(event) {
      event.preventDefault();

      let thisForm = this;

      // let action = thisForm.getAttribute('action');
      let recaptcha = thisForm.getAttribute('data-recaptcha-site-key');      
      // if( ! action ) {
      //   displayError(thisForm, 'The form action property is not set!');
      //   return;
      // }
      // thisForm.querySelector('.loading').classList.add('d-block');
      // thisForm.querySelector('.error-message').classList.remove('d-block');
      // thisForm.querySelector('.sent-message').classList.remove('d-block');

      let formData = new FormData( thisForm );

      if ( recaptcha ) {
        if(typeof grecaptcha !== "undefined" ) {
          grecaptcha.ready(function() {
            try {
              grecaptcha.execute(recaptcha)
              .then(token => {
                formData.set('recaptcha-response', token);
                email_form_submit(thisForm, formData);
              })
            } catch (error) {
              displayError(thisForm, error);
            }
          });
        } else {
          displayError(thisForm, 'The reCaptcha javascript API url is not loaded!')
        }
      } else {
       email_form_submit(thisForm, formData);
      }
    });
  });

  function email_form_submit(thisForm, formData) {
    const encodedSubject = encodeURIComponent(formData.get("subject") || ''); 
    const encodedBody = encodeURIComponent(`${formData.get("name")} sent: ${formData.get("message")} from email ${formData.get("email")}` || '');
    // Construct the mailto link
    let mailtoUrl = `mailto:jenn.tillman55@gmail.com`;
    if(encodedSubject || encodedBody) {
      mailtoUrl += `&`;
      if(encodedSubject) {
        mailtoUrl += `subject=${encodedSubject}`;
      }
      if(encodedBody) {
        if(encodedSubject) {
          mailtoUrl += `&`;
        }
        mailtoUrl += `body=${encodedBody}`;
  }
    }
  
    window.open(mailtoUrl, '_blank');
  }

  function displayError(thisForm, error) {
    thisForm.querySelector('.loading').classList.remove('d-block');
    thisForm.querySelector('.error-message').innerHTML = error;
    thisForm.querySelector('.error-message').classList.add('d-block');
  }

})();

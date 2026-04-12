(function () {
  'use strict';

  const EMAILJS_PUBLIC_KEY  = atob('dWotVEtNQmVlMThrV1did18=');
  const EMAILJS_SERVICE_ID  = atob('c2VydmljZV9hajh3OGx3');
  const EMAILJS_TEMPLATE_ID = atob('dGVtcGxhdGVfeW90N2Fkaw==');
  const EMAILJS_CONFIRM_TEMPLATE_ID = atob('dGVtcGxhdGVfM2QwcHh3bA==');

  let comprovanteBase64 = null;

  window.handleFileChange = function (input) {
    const icon = document.getElementById('uploadIcon');
    const text = document.getElementById('uploadText');
    const zone = document.getElementById('uploadZone');

    if (!input.files || !input.files[0]) return;

    const file = input.files[0];

    const reader = new FileReader();
    reader.onload = function (e) {
      const img = new Image();
      img.onload = function () {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        const MAX_DIM = 600;
        if (width > height && width > MAX_DIM) {
          height *= MAX_DIM / width;
          width = MAX_DIM;
        } else if (height > MAX_DIM) {
          width *= MAX_DIM / height;
          height = MAX_DIM;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, width, height);

        let base64 = canvas.toDataURL('image/jpeg', 0.4);
        
        if (base64.length > 45000) {
          base64 = canvas.toDataURL('image/jpeg', 0.2);
        }

        comprovanteBase64 = base64;
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);

    const shortName = file.name.length > 30 ? file.name.substring(0, 27) + '...' : file.name;
    icon.textContent = '✅';
    text.innerHTML   = `<strong>${shortName}</strong><br><span style="color:#28a745;font-size:0.72rem;">Arquivo selecionado com sucesso!</span>`;
    zone.style.borderColor = '#28a745';
    zone.style.background  = '#f0fff4';
  };

  function initForm() {
    const form       = document.getElementById('mainForm');
    const submitBtn  = document.getElementById('submitBtn');
    const successMsg = document.getElementById('successMsg');
    const errorMsg   = document.getElementById('errorMsg');

    if (!form) return;

    emailjs.init(EMAILJS_PUBLIC_KEY);

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      if (!comprovanteBase64) {
        alert('Por favor, selecione o comprovante de pagamento antes de enviar.');
        return;
      }

      submitBtn.disabled     = true;
      submitBtn.textContent  = 'Enviando...';
      if (errorMsg) errorMsg.style.display = 'none';

      const templateParams = {
        from_name:    document.getElementById('nome').value.trim(),
        from_email:   document.getElementById('email').value.trim(),
        whatsapp:     document.getElementById('whatsapp').value.trim() || 'Não informado',
        message:      'Nova compra do e-book Estratégia ENEM 2026. Comprovante em anexo.',
        comprovante:  comprovanteBase64, 
      };

      try {
        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);

        await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_CONFIRM_TEMPLATE_ID, {
          to_name: templateParams.from_name,   
          from_name: templateParams.from_name, 
          nome: templateParams.from_name,      
          to_email: templateParams.from_email  
        });

        submitBtn.style.display = 'none';
        successMsg.style.display = 'block';
        successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
        form.reset();
        comprovanteBase64 = null;

      } catch (err) {
        console.error('EmailJS error:', err);

        submitBtn.disabled    = false;
        submitBtn.textContent = 'Enviar e Receber o E-book';

        if (errorMsg) errorMsg.style.display = 'block';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initForm);
  } else {
    initForm();
  }
})();

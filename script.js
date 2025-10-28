let editMode = false;

      function toggleEditMode() {
        editMode = !editMode;
        const btn = document.querySelector('.edit-btn');
        const editables = document.querySelectorAll('.editable');
        const inputs = document.querySelectorAll('.detail-input, .bio-textarea');

        if (editMode) {
          btn.textContent = 'Guardar Cambios';
          btn.classList.add('save-btn');
          editables.forEach(el => {
            if (el.tagName === 'SPAN') {
              const input = document.createElement('input');
              input.type = el.dataset.field === 'email' || el.dataset.field === 'phone' ? 'text' : 'text';
              input.value = el.textContent.trim();
              input.classList.add('detail-input');
              input.dataset.field = el.dataset.field;
              el.parentNode.replaceChild(input, el);
            } else if (el.tagName === 'SELECT') {
              el.style.display = 'block';
              const span = el.nextElementSibling;
              if (span) span.style.display = 'none';
            }
            el.style.display = el.classList.contains('detail-input') || el.classList.contains('bio-textarea') ? 'block' : 'none';
          });
          inputs.forEach(input => input.style.display = 'block');
        } else {
          btn.textContent = 'Editar Perfil';
          btn.classList.remove('save-btn');
          // Simular guardado - en una app real, enviar al servidor
          console.log('Guardando cambios...');
          alert('¡Cambios guardados! (Simulado)');
          location.reload(); // Recargar para resetear vista
        }
      }

      function editAvatar() {
        const newAvatar = prompt('Ingresa la nueva URL del avatar:');
        if (newAvatar) {
          document.querySelector('.avatar').src = newAvatar;
        }
      }

      function togglePassword(btn) {
        const input = btn.previousElementSibling;
        if (input.type === 'password') {
          input.type = 'text';
          btn.textContent = '🙈';
        } else {
          input.type = 'password';
          btn.textContent = '👁️';
        }
      }

      // Manejar entrada de intereses
      document.addEventListener('DOMContentLoaded', () => {
        const interestsInput = document.querySelector('[data-field="interests"]');
        if (interestsInput) {
          interestsInput.addEventListener('keypress', (e) => {
            if (e.key === ',') {
              e.preventDefault();
              const value = interestsInput.value.trim().replace(',', '');
              if (value) {
                const tag = document.createElement('span');
                tag.className = 'interest-tag';
                tag.textContent = value;
                document.getElementById('interestsTags').appendChild(tag);
                interestsInput.value = '';
              }
            }
          });
        }
      });
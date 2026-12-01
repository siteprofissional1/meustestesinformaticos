/**
 * LAVANDERIA VILLE DE FRANCE — SCRIPT PRINCIPAL (Vanilla JS)
 * Responsável por:
 * 1. Menu mobile acessível (abertura, fechamento, foco e tecla ESC)
 * 2. Dropdown desktop de serviços acessível (mouse, teclado e ESC)
 * 3. Accordion de perguntas frequentes (FAQ)
 * 4. Formulário de orçamento integrado diretamente ao WhatsApp (sem backend)
 * 5. Atualização automática do ano no rodapé
 *
 * Segurança: manipulação segura do DOM sem uso de innerHTML para dados do usuário.
 */

(function () {
  'use strict';

  // Marca que o JavaScript está ativo para componentes progressivos (ex.: FAQ)
  document.documentElement.classList.add('js-enabled');

  var WHATSAPP_PHONE = '5514998521062';

  /* ------------------------------------------------------------------------
     1. ATUALIZAÇÃO DO ANO NO RODAPÉ
     ------------------------------------------------------------------------ */
  function initFooterYear() {
    var yearElements = document.querySelectorAll('[data-current-year]');
    var currentYear = String(new Date().getFullYear());
    yearElements.forEach(function (el) {
      el.textContent = currentYear;
    });
  }

  /* ------------------------------------------------------------------------
     2. DROPDOWN DESKTOP DE SERVIÇOS (ACESSÍVEL POR TECLADO E MOUSE)
     ------------------------------------------------------------------------ */
  function initDesktopDropdown() {
    var dropdownItems = document.querySelectorAll('[data-dropdown]');

    dropdownItems.forEach(function (item) {
      var trigger = item.querySelector('[data-dropdown-trigger]');
      var menu = item.querySelector('[data-dropdown-menu]');
      if (!trigger || !menu) return;

      var closeTimer = null;

      function openMenu() {
        window.clearTimeout(closeTimer);
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }

      function closeMenu() {
        item.classList.remove('is-open');
        trigger.setAttribute('aria-expanded', 'false');
      }

      // Alterna ao clicar no botão de serviços
      trigger.addEventListener('click', function (event) {
        event.preventDefault();
        var isOpen = item.classList.contains('is-open');
        if (isOpen) {
          closeMenu();
        } else {
          openMenu();
        }
      });

      // Suporte suave ao mouse no desktop
      item.addEventListener('mouseenter', function () {
        if (window.innerWidth >= 1024) {
          openMenu();
        }
      });

      item.addEventListener('mouseleave', function () {
        if (window.innerWidth >= 1024) {
          closeTimer = window.setTimeout(closeMenu, 140);
        }
      });

      // Navegação por teclado (ArrowDown abre e foca o primeiro item; ESC fecha)
      trigger.addEventListener('keydown', function (event) {
        if (event.key === 'ArrowDown') {
          event.preventDefault();
          openMenu();
          var firstLink = menu.querySelector('a');
          if (firstLink) firstLink.focus();
        } else if (event.key === 'Escape') {
          closeMenu();
          trigger.focus();
        }
      });

      menu.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeMenu();
          trigger.focus();
        }
      });

      // Fecha ao clicar fora do dropdown
      document.addEventListener('click', function (event) {
        if (!item.contains(event.target)) {
          closeMenu();
        }
      });

      // Fecha se o foco sair do container do dropdown
      item.addEventListener('focusout', function (event) {
        if (!item.contains(event.relatedTarget)) {
          closeMenu();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     3. MENU MOBILE E SUBMENU DE SERVIÇOS
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var drawer = document.querySelector('[data-mobile-drawer]');
    if (!toggle || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.setAttribute('aria-label', 'Fechar menu de navegação');
      document.body.classList.add('nav-open');
    }

    function closeDrawer(restoreFocus) {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Abrir menu de navegação');
      document.body.classList.remove('nav-open');
      if (restoreFocus) {
        toggle.focus();
      }
    }

    toggle.addEventListener('click', function () {
      var isOpen = drawer.classList.contains('is-open');
      if (isOpen) {
        closeDrawer(false);
      } else {
        openDrawer();
      }
    });

    // Fecha ao pressionar ESC
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer(true);
      }
    });

    // Fecha ao clicar em qualquer link dentro do menu mobile
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeDrawer(false);
      });
    });

    // Fecha automaticamente se a tela for redimensionada para desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 1024 && drawer.classList.contains('is-open')) {
        closeDrawer(false);
      }
    });

    // Submenu expansível de Serviços no mobile
    var submenuToggle = drawer.querySelector('[data-mobile-submenu-toggle]');
    var submenu = drawer.querySelector('[data-mobile-submenu]');
    if (submenuToggle && submenu) {
      submenuToggle.addEventListener('click', function () {
        var expanded = submenuToggle.getAttribute('aria-expanded') === 'true';
        submenuToggle.setAttribute('aria-expanded', String(!expanded));
        submenu.classList.toggle('is-open', !expanded);
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. ACCORDION DE PERGUNTAS FREQUENTES (FAQ)
     ------------------------------------------------------------------------ */
  function initFaqAccordion() {
    var faqItems = document.querySelectorAll('.faq-item');
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      var trigger = item.querySelector('.faq-trigger');
      if (!trigger) return;

      trigger.addEventListener('click', function () {
        var isCurrentlyOpen = item.classList.contains('is-open');

        // Fecha os demais itens da mesma lista para manter leitura limpa
        var list = item.closest('.faq-list');
        if (list) {
          list.querySelectorAll('.faq-item').forEach(function (sibling) {
            sibling.classList.remove('is-open');
            var siblingTrigger = sibling.querySelector('.faq-trigger');
            if (siblingTrigger) {
              siblingTrigger.setAttribute('aria-expanded', 'false');
            }
          });
        }

        if (!isCurrentlyOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     5. FORMULÁRIO DE CONTATO INTEGRADO AO WHATSAPP (SEM BACKEND)
     ------------------------------------------------------------------------ */
  function initWhatsAppQuoteForm() {
    var form = document.querySelector('[data-whatsapp-form]');
    if (!form) return;

    var nameInput = form.querySelector('#contato-nome');
    var cityInput = form.querySelector('#contato-cidade');
    var serviceInput = form.querySelector('#contato-servico');
    var profileInput = form.querySelector('#contato-perfil');
    var messageInput = form.querySelector('#contato-mensagem');
    var feedbackBox = form.querySelector('[data-form-feedback]');

    function setFieldError(input, message) {
      if (!input) return;
      var errorEl = form.querySelector('[data-error-for="' + input.id + '"]');
      if (message) {
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) errorEl.textContent = message;
      } else {
        input.removeAttribute('aria-invalid');
        if (errorEl) errorEl.textContent = '';
      }
    }

    function showFeedback(text, type) {
      if (!feedbackBox) return;
      feedbackBox.textContent = text;
      feedbackBox.className = 'form-feedback is-visible form-feedback--' + type;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var name = nameInput ? nameInput.value.trim() : '';
      var city = cityInput ? cityInput.value.trim() : '';
      var service = serviceInput ? serviceInput.value.trim() : '';
      var profile = profileInput ? profileInput.value.trim() : '';
      var details = messageInput ? messageInput.value.trim() : '';

      var firstInvalid = null;

      // Validação acessível dos campos obrigatórios
      if (name.length < 2) {
        setFieldError(nameInput, 'Informe seu nome para continuarmos o atendimento.');
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, '');
      }

      if (city.length < 2) {
        setFieldError(cityInput, 'Informe sua cidade (ex.: Ourinhos – SP).');
        firstInvalid = firstInvalid || cityInput;
      } else {
        setFieldError(cityInput, '');
      }

      if (!service) {
        setFieldError(serviceInput, 'Selecione o serviço desejado.');
        firstInvalid = firstInvalid || serviceInput;
      } else {
        setFieldError(serviceInput, '');
      }

      if (!profile) {
        setFieldError(profileInput, 'Selecione se o atendimento é para pessoa física ou empresa.');
        firstInvalid = firstInvalid || profileInput;
      } else {
        setFieldError(profileInput, '');
      }

      if (details.length < 5) {
        setFieldError(messageInput, 'Descreva brevemente as peças ou sua necessidade.');
        firstInvalid = firstInvalid || messageInput;
      } else {
        setFieldError(messageInput, '');
      }

      if (firstInvalid) {
        showFeedback('Verifique os campos destacados antes de abrir o WhatsApp.', 'error');
        firstInvalid.focus();
        return;
      }

      // Monta mensagem estruturada e codificada com encodeURIComponent
      var lines = [
        'Olá! Acessei a página de contato da Lavanderia Ville de France e gostaria de solicitar um orçamento.',
        '',
        'Nome: ' + name,
        'Cidade: ' + city,
        'Perfil: ' + profile,
        'Serviço desejado: ' + service,
        'Detalhes: ' + details
      ];

      var encodedMessage = encodeURIComponent(lines.join('\n'));
      var whatsappUrl = 'https://wa.me/' + WHATSAPP_PHONE + '?text=' + encodedMessage;

      // Informa claramente que o envio é concluído no aplicativo WhatsApp (sem falso sucesso)
      showFeedback(
        'Abrindo o WhatsApp com sua mensagem preenchida. Conclua o envio diretamente na conversa com a Lavanderia Ville de France.',
        'info'
      );

      // Abre em nova aba com segurança (noopener/noreferrer)
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     6. SUPORTE A ABERTURA LOCAL POR CLIQUE NO ARQUIVO (protocolo file://)
     Mantém URLs limpas no servidor/GitHub Pages e resolve pastas para
     index.html automaticamente quando o usuário abre localmente via file://.
     ------------------------------------------------------------------------ */
  function initLocalFileProtocolLinks() {
    if (window.location.protocol !== 'file:') return;

    document.querySelectorAll('a[href]').forEach(function (link) {
      var href = link.getAttribute('href');
      if (!href) return;
      // Ignora links externos, âncoras, telefone, mailto ou que já terminam em .html
      if (
        href.indexOf('http://') === 0 ||
        href.indexOf('https://') === 0 ||
        href.indexOf('tel:') === 0 ||
        href.indexOf('mailto:') === 0 ||
        href.indexOf('#') === 0
      ) {
        return;
      }

      var parts = href.split('#');
      var path = parts[0];
      var hash = parts.length > 1 ? '#' + parts[1] : '';

      if (path === './' || path === '.') {
        link.setAttribute('href', 'index.html' + hash);
      } else if (path.slice(-1) === '/') {
        link.setAttribute('href', path + 'index.html' + hash);
      }
    });
  }

  /* ------------------------------------------------------------------------
     INICIALIZAÇÃO
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initFooterYear();
    initDesktopDropdown();
    initMobileMenu();
    initFaqAccordion();
    initWhatsAppQuoteForm();
    initLocalFileProtocolLinks();
  });
})();

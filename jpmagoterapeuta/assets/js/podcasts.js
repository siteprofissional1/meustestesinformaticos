/**
 * ============================================================================
 * JP MAGO & TERAPEUTA — INTERATIVIDADE DA PÁGINA DE PODCASTS (/podcasts/)
 * Filtra em tempo real por texto ou canal os 25 episódios já presentes no HTML.
 * O HTML inicial já contém todos os títulos e links para SEO e acessibilidade.
 * ============================================================================
 */

(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var searchInput = document.getElementById('podcastSearch');
    var channelSelect = document.getElementById('podcastChannelFilter');
    var cards = Array.prototype.slice.call(document.querySelectorAll('#podcastCatalog .video-card'));
    var countEl = document.getElementById('podcastCount');
    var emptyEl = document.getElementById('podcastEmptyState');

    if (!cards.length) return;

    // Popula lista de canais dinamicamente com base nos cards renderizados
    if (channelSelect) {
      var channelsMap = {};
      cards.forEach(function (card) {
        var ch = card.getAttribute('data-channel');
        if (ch) channelsMap[ch] = (channelsMap[ch] || 0) + 1;
      });

      Object.keys(channelsMap)
        .sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); })
        .forEach(function (ch) {
          var opt = document.createElement('option');
          opt.value = ch;
          opt.textContent = ch + ' (' + channelsMap[ch] + ')';
          channelSelect.appendChild(opt);
        });
    }

    function normalizeText(str) {
      return (str || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
    }

    function applyFilters() {
      var query = normalizeText(searchInput ? searchInput.value.trim() : '');
      var selectedChannel = channelSelect ? channelSelect.value : 'all';
      var visibleCount = 0;

      cards.forEach(function (card) {
        var title = normalizeText(card.getAttribute('data-title'));
        var channel = card.getAttribute('data-channel') || '';
        var channelNorm = normalizeText(channel);

        var matchesQuery = !query || title.indexOf(query) !== -1 || channelNorm.indexOf(query) !== -1;
        var matchesChannel = selectedChannel === 'all' || channel === selectedChannel;
        var shouldShow = matchesQuery && matchesChannel;

        card.hidden = !shouldShow;
        if (shouldShow) visibleCount += 1;
      });

      if (countEl) {
        countEl.textContent =
          visibleCount === cards.length
            ? 'Exibindo todos os ' + cards.length + ' episódios'
            : 'Exibindo ' + visibleCount + ' de ' + cards.length + ' episódios';
      }

      if (emptyEl) {
        emptyEl.hidden = visibleCount > 0;
      }
    }

    if (searchInput) {
      searchInput.addEventListener('input', applyFilters);
    }

    if (channelSelect) {
      channelSelect.addEventListener('change', applyFilters);
    }

    // Botão "Assistir aqui" abaixo de cada card ativa a fachada do respectivo vídeo
    document.querySelectorAll('.video-play-link[data-target-video]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var card = btn.closest('.video-card, .podcast-card');
        if (!card) return;
        var facade = card.querySelector('.yt-facade');
        if (facade) facade.click();
      });
    });

    applyFilters();
  });
})();

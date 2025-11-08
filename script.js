$(document).ready(function () {
  // === Filter Kategori ===
  $('.nav-link, .navbar-brand').click(function (e) {
    e.preventDefault();

    const category = $(this).data('category');
    $('.nav-link').removeClass('active text-warning');
    $(`.nav-link[data-category="${category}"]`).addClass('active text-warning');

    if (category === 'all') {
      $('[data-category]').fadeIn(400);
    } else {
      $('[data-category]').hide();
      $(`[data-category="${category}"]`).fadeIn(400);
    }
  });

  // === Search News ===
  $('#searchBtn').click(function () {
    const searchTerm = $('#searchInput').val().toLowerCase().trim();

    if (searchTerm === '') {
      $('[data-category]').fadeIn(300);
      return;
    }

    $('[data-category]').each(function () {
      const title = $(this).find('.card-title').text().toLowerCase();
      const text = $(this).find('.card-text').text().toLowerCase();

      if (title.includes(searchTerm) || text.includes(searchTerm)) {
        $(this).fadeIn(300);
      } else {
        $(this).hide();
      }
    });
  });

  // Tekan Enter untuk Search
  $('#searchInput').keypress(function (e) {
    if (e.which === 13) {
      $('#searchBtn').click();
    }
  });

  // === Modal Detail ===
  $('.read-more').click(function () {
    const title = $(this).data('title');
    const image = $(this).data('image');
    const content = $(this).data('content');

    $('#newsModal .modal-title').text(title);
    $('#newsModal img').attr('src', image);
    $('#newsModal .modal-text').text(content);
    $('#newsModal').modal('show');
  });
});

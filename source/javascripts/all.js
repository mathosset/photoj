//= require_tree .

$(document).ready(function() {

  // === Protection email ===
  document.querySelectorAll('.email-protected').forEach(function(el) {
    var email = el.dataset.user + '@' + el.dataset.domain;
    el.innerHTML = '<a href="mailto:' + email + '">' + email + '</a>';
  });

  // === GLightbox galeries locales ===
  if ($('.glightbox').length) {
    GLightbox({ selector: '.glightbox' });
  }

  document.querySelectorAll('.phone-protected').forEach(function(el) {
    var phone = el.dataset.part1 + ' ' + el.dataset.part2 + ' ' + el.dataset.part3 + ' ' + el.dataset.part4 + ' ' + el.dataset.part5;
    el.innerHTML = '<a href="tel:+33' + el.dataset.part1.substring(1) + el.dataset.part2 + el.dataset.part3 + el.dataset.part4 + el.dataset.part5 + '">' + phone + '</a>';
  });

  // JSPane hover effect
  if ($('.jspane').length) {
    $('.jspane').each(function() {
      var $jspane = $(this);
      $jspane.find('.text').hide();
      $jspane.hover(
        function() { $jspane.find('.text').stop(true, true).fadeIn(); },
        function() { $jspane.find('.text').stop(true, true).fadeOut(); }
      );
    });
  }

  // Grid/List toggle
  $('#btn-grid').click(function() {
    $("section div:nth-child(n)").removeClass("col-sm-12").addClass("col-xs-12 col-sm-4");
    $('#btn-grid').addClass('disabled');
    $('#btn-list').removeClass('disabled');
  });

  $('#btn-list').click(function() {
    $("section div:nth-child(n)").removeClass("col-xs-12 col-sm-4").addClass("col-sm-12");
    $('#btn-list').addClass('disabled');
    $('#btn-grid').removeClass('disabled');
  });

  // Unhide button
  $('#hide').click(function() {
    $('#unhide').removeClass('hide');
  });

  // Bootstrap carousel
  $('.carousel').carousel({
    interval: 6000,
    keyboard: true,
    wrap: true,
    items: 9
  });

  // === Photos d'ouverture de l'accueil : fondu toutes les 6 secondes ===
  var $photos = $('.home-hero-photo');
  if ($photos.length > 1) {
    $(window).on('load', function() {
      // les photos suivantes ne sont chargées qu'une fois la page affichée
      $photos.find('img[data-srcset]').each(function() {
        this.srcset = this.dataset.srcset;
        this.src = this.dataset.src;
      });
      var $points = $('.home-hero-points').addClass('actif').find('button');
      var courante = 0;
      var afficher = function(n) {
        courante = n;
        $photos.removeClass('visible').eq(n).addClass('visible');
        $points.attr('aria-pressed', 'false').eq(n).attr('aria-pressed', 'true');
      };
      var minuterie = null;
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        minuterie = setInterval(function() {
          var suivante = (courante + 1) % $photos.length;
          var img = $photos.eq(suivante).find('img')[0];
          if (img.complete && img.naturalWidth > 0) { afficher(suivante); }
        }, 6000);
      }
      // un clic sur un point affiche la photo et arrête le défilement
      $points.on('click', function() {
        clearInterval(minuterie);
        afficher($points.index(this));
      });
    });
  }

  // === Onglets de l'accueil : état lu par les lecteurs d'écran ===
  $('.home-onglets a[data-toggle="tab"]').on('shown.bs.tab', function(e) {
    $(e.target).attr('aria-selected', 'true');
    $(e.relatedTarget).attr('aria-selected', 'false');
  });

  // Navbar color for homepage
  if (window.location.pathname === '/') {
    $("#transparent").css("background-color", "transparent");
    $(".navbar-default .navbar-nav>li>a").css("color", "white");
    $(".navbar-default .navbar-brand").css("color", "white");
    $(".navbar-default .navbar-toggle .icon-bar").css("background-color", "white");

    $(window).on('scroll.navbar', function() {
      if ($(this).scrollTop() > window.innerHeight) {
        $('#transparent').addClass('navbar-scrolled');
      } else {
        $('#transparent').removeClass('navbar-scrolled');
      }
    });
  }

  // === Masonry (blog) ===
  var $blogGrid = $('.blog-grid');
  if ($blogGrid.length) {
    $blogGrid.imagesLoaded(function() {
      $blogGrid.masonry({
        itemSelector: 'article',
        percentPosition: true,
        horizontalOrder: true
      });
    });
  }

  // === Masonry (publications) ===
  var $grid = $('.masonry-grid');
  if ($grid.length) {
    $grid.masonry({
      itemSelector: '.grid-item',
      columnWidth: '.grid-sizer',
      percentPosition: true,
      initLayout: false
    });
    $grid.imagesLoaded().progress(function() {
      $grid.masonry('layout');
    });
  }

  // === Masonry (galeries locales #grid) ===
  var $galleryGrid = $('#grid');
  if ($galleryGrid.length) {
    $galleryGrid.imagesLoaded(function() {
      $galleryGrid.masonry({
        itemSelector: '[class*="col-"]',
        percentPosition: true
      });
    });
  }

  // === Galerie tirage (page template) ===
  if ($('.tirage-gallery').length) {

    // 1) Clic sur le carré de vignette => changer l’image principale
    $('.tirage-thumbs').on('click', '.thumb-wrapper', function(e) {
      e.preventDefault();
      e.stopPropagation();

      var $img = $(this).find('img.thumb');
      var largeUrl = $img.data('large');
      var webpUrl = $img.data('large-webp');

      $('.tirage-main .main-image').attr('src', largeUrl);
      $('.tirage-main .main-lightbox').attr('href', largeUrl);
      if (webpUrl) { $('.tirage-main picture source.js-tirage-webp').attr('srcset', webpUrl); }

      $('.tirage-thumbs .thumb-wrapper').removeClass('active');
      $(this).addClass('active');

      return false;
    });

    // 2) Clic sur l’image principale => ouvrir une lightbox NAVIGABLE
    $('.main-lightbox').on('click', function(e) {
      e.preventDefault();

      var elements = [];
      $('.tirage-thumbs img.thumb').each(function() {
        elements.push({
          href: $(this).data('large'),
          type: 'image'
        });
      });

      var currentSrc = $('.tirage-main .main-image').attr('src');
      var startIndex = 0;
      for (var i = 0; i < elements.length; i++) {
        if (elements[i].href === currentSrc) { startIndex = i; break; }
      }

      var lightbox = GLightbox({ elements: elements });
      lightbox.openAt(startIndex);
    });
  }

  // 3) Pré-remplir le champ Message si on arrive avec ?tirage=xxx (page contact)
  const urlParams = new URLSearchParams(window.location.search);
  const tirage = urlParams.get('tirage');
  const versionLabel = urlParams.get('label');
  const versionPrice = urlParams.get('prix');

  if (tirage) {
    const messageField = document.getElementById('Message');
    if (messageField) {
      let message = "Bonjour,\n\n";
      message += "Je souhaite faire l'acquisition du tirage \"" + tirage + "\".\n";

      if (versionLabel && versionPrice) {
        message += "Version : " + versionLabel + " — " + versionPrice + "\n";
      }

      message += "\nMerci de me confirmer la disponibilité et les modalités de commande.\n\nCordialement,";

      messageField.value = message;
    }
  }

  // === Mettre à jour le lien du bouton Commander ===
  const commanderBtn = document.getElementById('commander-btn');
  if ($('#price-options').length && commanderBtn) {

    function updateCommanderUrl(radio) {
      const tirageName = document.querySelector('h1#upper').innerText;
      const versionLabel = radio.dataset.label || "";
      const versionPrice = radio.value || "";

      // Met à jour le prix affiché sous le H1
      $('#selected-price').text(versionPrice);

      // Met à jour le bouton Commander
      const newUrl = `/demande-de-contact?tirage=${encodeURIComponent(tirageName)}&label=${encodeURIComponent(versionLabel)}&prix=${encodeURIComponent(versionPrice)}`;
      commanderBtn.setAttribute('href', newUrl);
    }

    // 1) Initialiser avec la valeur par défaut (radio checked)
    const defaultRadio = document.querySelector('#price-options input[type="radio"]:checked');
    if (defaultRadio) {
      updateCommanderUrl(defaultRadio);
    }

    // 2) Mettre à jour au changement
    $('#price-options input[type="radio"]').on('change', function() {
      updateCommanderUrl(this);
    });
  }

  // === Formulaire de contact : indicateur de chargement ===
  // FormSubmit peut prendre jusqu'à une minute à répondre, on rassure l'utilisateur pendant l'attente.
  var $contactForm = $('#contactForm form');
  if ($contactForm.length) {
    $contactForm.on('submit', function() {
      var $btn = $contactForm.find('button[type="submit"]');
      $btn.prop('disabled', true).html('<i class="fa fa-spinner fa-spin"></i> Envoi en cours...');
    });
  }

});

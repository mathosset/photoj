module CustomHelpers
  def page_title
    current_page.data.title || data.site.title
  end

  def page_description
    current_page.data.description || data.site.description
  end

  def page_image
    current_page.data.image_path || data.site.logo_image_path
  end

  # URL absolue de la page courante, sans .html ni /index.html (l'accueil = ".../").
  def current_page_url
    "#{data.site.url.to_s.chomp('/')}#{clean_url(current_page.url)}"
  end

  # URL canonique : preferred_url du frontmatter si présent (normalisée),
  # sinon URL de la page courante. Sert au canonical, à og:url et au JSON-LD.
  def canonical_url
    base = data.site.url.to_s.chomp('/')
    pref = current_page.data.preferred_url.to_s
    return current_page_url if pref.empty?
    url = pref.sub(%r{/index\.html\z}, '/').sub(/\.html\z/, '')
    url == base ? "#{base}/" : url
  end

  # Retire l'extension .html (et /index.html) d'une URL interne.
  # Les URLs externes, mailto:, tel:, ancres seules et assets sont laissés tels quels.
  def clean_url(url)
    url = url.to_s
    return url if url =~ %r{\A(?:[a-z][a-z0-9+.-]*:|//|#)}i
    path, rest = url.split(/(?=[?#])/, 2)
    path = path.to_s.sub(%r{(?:\A|/)index\.html\z}) { |m| m.start_with?('/') ? '/' : '' }
    path = path.sub(/\.html\z/, '')
    path = '/' if path.empty? && url.start_with?('index')
    "#{path}#{rest}"
  end

  # Tous les liens internes (link_to, form_tag…) passent par url_for :
  # on force des URLs absolues sans extension .html, au format du sitemap.
  def url_for(path_or_resource, options = {})
    options = { relative: false }.merge(options) if path_or_resource.is_a?(String) || path_or_resource.respond_to?(:url)
    clean_url(super(path_or_resource, options))
  end
end

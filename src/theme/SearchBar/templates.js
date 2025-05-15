const prefix = 'algolia-docsearch';
const suggestionPrefix = `${prefix}-suggestion`;
const footerPrefix = `${prefix}-footer`;

const templates = {
  suggestion: `
  {{#isSimpleCategoryHeader}}
    <div class="${suggestionPrefix}--category-header algolia-docsearch-suggestion--category-header">
      <span class="${suggestionPrefix}--category-header-lvl0">{{categoryName}}</span>
    </div>
  {{/isSimpleCategoryHeader}}

  {{^isSimpleCategoryHeader}}
    {{#isFederalTrigger}}
      <a class="federal-search-trigger-item" href="javascript:void(0);" data-query="{{query}}" data-url="{{{url}}}" onclick="console.log('Federal trigger clicked from template');">
        <span class="federal-trigger-icon">
          <svg class="aa-SubmitIcon" style="width: 1.2em; height: 1.2em; vertical-align: middle; margin-right: 0.5em;" viewBox="0 0 24 24" fill="currentColor"><path d="M16.041 15.856c-0.034 0.026-0.067 0.055-0.099 0.087s-0.060 0.064-0.087 0.099c-1.258 1.213-2.969 1.958-4.855 1.958-1.933 0-3.682-0.782-4.95-2.050s-2.050-3.017-2.050-4.95 0.782-3.682 2.050-4.95 3.017-2.050 4.95-2.050 3.682 0.782 4.95 2.050 2.050 3.017 2.050 4.95c0 1.886-0.745 3.597-1.959 4.856zM21.707 20.293l-3.675-3.675c1.231-1.54 1.968-3.493 1.968-5.618 0-2.485-1.008-4.736-2.636-6.364s-3.879-2.636-6.364-2.636-4.736 1.008-6.364 2.636-2.636 3.879-2.636 6.364 1.008 4.736 2.636 6.364 3.879 2.636 6.364 2.636c2.125 0 4.078-0.737 5.618-1.968l3.675 3.675c0.391 0.391 1.024 0.391 1.414 0s0.391-1.024 0-1.414z"></path></svg>
        </span>
        <span class="federal-trigger-text">{{title}}</span>
      </a>
    {{/isFederalTrigger}}

    {{#isBackToLocalTrigger}}
      <a class="federal-search-trigger-item back-to-local-trigger" href="javascript:void(0);" data-query="{{query}}" data-url="{{{url}}}" onclick="console.log('Back to local trigger clicked from template'); var event = new CustomEvent('backToLocalSearch', { detail: { query: '{{query}}' } }); document.dispatchEvent(event); return false;">
        <span class="federal-trigger-icon">
          <svg style="width: 1.2em; height: 1.2em; vertical-align: middle; margin-right: 0.5em;" viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"></path></svg>
        </span>
        <span class="federal-trigger-text">{{title}}</span>
      </a>
    {{/isBackToLocalTrigger}}

    {{#isFederalLoading}}
      <div class="federal-search-loading">
        <div class="federal-search-loading-spinner"></div>
        <div class="federal-search-loading-title">{{title}}</div>
        {{#text}}<div class="federal-search-loading-text">{{text}}</div>{{/text}}
      </div>
    {{/isFederalLoading}}

    {{#isFederalNoResults}}
      <div class="federal-search-no-results">
        <div class="federal-search-no-results-title">{{title}}</div>
        {{#text}}<div class="federal-search-no-results-text">{{text}}</div>{{/text}}
      </div>
    {{/isFederalNoResults}}

    {{#isFederalResult}}
      <a class="${suggestionPrefix} ${suggestionPrefix}__main isFederalResult" href="{{{url}}}" target="_blank" rel="noopener noreferrer" onclick="console.log('Federal result clicked from template: {{url}}'); window.open('{{{url}}}', '_blank'); return false;">
        <div class="${suggestionPrefix}--wrapper">
          <div class="${suggestionPrefix}--subcategory-column">
            <span class="${suggestionPrefix}--subcategory-column-text">{{subcategory}}</span>
          </div>
          <div class="${suggestionPrefix}--content">
            <div class="${suggestionPrefix}--title">{{title}}</div>
            {{#text}}
              <div class="${suggestionPrefix}--text" onclick="event.stopPropagation();">{{{text}}}</div>
            {{/text}}
          </div>
        </div>
      </a>
    {{/isFederalResult}}

    {{^isFederalTrigger}}
      {{^isBackToLocalTrigger}}
        {{^isFederalLoading}}
          {{^isFederalNoResults}}
            {{^isFederalResult}}
              <a class="${suggestionPrefix}
                {{#isCategoryHeader}}${suggestionPrefix}__main{{/isCategoryHeader}}
                {{#isSubCategoryHeader}}${suggestionPrefix}__secondary{{/isSubCategoryHeader}}
              "
              aria-label="Link to the result"
              href="{{{url}}}"
              >
              {{#isCategoryHeader}}
                <div class="${suggestionPrefix}--category-header algolia-docsearch-suggestion--category-header">
                    <span class="${suggestionPrefix}--category-header-lvl0">{{category}}</span>
                </div>
              {{/isCategoryHeader}}
              <div class="${suggestionPrefix}--wrapper">
                <div class="${suggestionPrefix}--subcategory-column">
                  <span class="${suggestionPrefix}--subcategory-column-text">{{subcategory}}</span>
                </div>
                {{#isTextOrSubcategoryNonEmpty}}
                <div class="${suggestionPrefix}--content">
                  <div class="${suggestionPrefix}--title">{{title}}</div>
                  {{#text}}<div class="${suggestionPrefix}--text">{{{text}}}</div>{{/text}}
                </div>
                {{/isTextOrSubcategoryNonEmpty}}
              </div>
            </a>
            {{/isFederalResult}}
          {{/isFederalNoResults}}
        {{/isFederalLoading}}
      {{/isBackToLocalTrigger}}
    {{/isFederalTrigger}}
  {{/isSimpleCategoryHeader}}
  `,
  suggestionSimple: `
  <div class="${suggestionPrefix}
    {{#isCategoryHeader}}${suggestionPrefix}__main{{/isCategoryHeader}}
    {{#isSubCategoryHeader}}${suggestionPrefix}__secondary{{/isSubCategoryHeader}}
    suggestion-layout-simple
  ">
    <div class="${suggestionPrefix}--category-header {{#isCategoryHeader}}algolia-docsearch-suggestion--category-header{{/isCategoryHeader}}">
        {{^isLvl0}}
        <span class="${suggestionPrefix}--category-header-lvl0 ${suggestionPrefix}--category-header-item">{{category}}</span>
          {{^isLvl1}}
          {{^isLvl1EmptyOrDuplicate}}
          <span class="${suggestionPrefix}--category-header-lvl1 ${suggestionPrefix}--category-header-item">
              {{subcategory}}
          </span>
          {{/isLvl1EmptyOrDuplicate}}
          {{/isLvl1}}
        {{/isLvl0}}
        <div class="${suggestionPrefix}--title ${suggestionPrefix}--category-header-item">
            {{#isLvl2}}
                {{title}}
            {{/isLvl2}}
            {{#isLvl1}}
                {{subcategory}}
            {{/isLvl1}}
            {{#isLvl0}}
                {{category}}
            {{/isLvl0}}
        </div>
    </div>
    <div class="${suggestionPrefix}--wrapper">
      {{#text}}
      <div class="${suggestionPrefix}--content">
        <div class="${suggestionPrefix}--text">{{text}}</div>
      </div>
      {{/text}}
    </div>
  </div>
  `,
  footer: `
    <div class="${footerPrefix}">
    </div>
  `,
  empty: `
  <div class="${suggestionPrefix}">
    <div class="${suggestionPrefix}--wrapper">
        <div class="${suggestionPrefix}--content ${suggestionPrefix}--no-results">
            <div class="${suggestionPrefix}--title">
                <div class="${suggestionPrefix}--text">
                    Keine Ergebnisse gefunden für <b>"{{query}}"</b>
                </div>
            </div>
        </div>
    </div>
  </div>
  `,
  searchBox: `
  <form novalidate="novalidate" onsubmit="return false;" class="searchbox">
    <div role="search" class="searchbox__wrapper">
      <input id="docsearch" type="search" name="search" placeholder="Dokumentation durchsuchen" autocomplete="off" required="required" class="searchbox__input"/>
      <button type="submit" title="Suchanfrage absenden" class="searchbox__submit" >
        <svg width=12 height=12 role="img" aria-label="Search">
          <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#sbx-icon-search-13"></use>
        </svg>
      </button>
      <button type="reset" title="Suchanfrage löschen" class="searchbox__reset hide">
        <svg width=12 height=12 role="img" aria-label="Reset">
          <use xmlns:xlink="http://www.w3.org/1999/xlink" xlink:href="#sbx-icon-clear-3"></use>
        </svg>
      </button>
    </div>
</form>

<div class="svg-icons" style="height: 0; width: 0; position: absolute; visibility: hidden">
  <svg xmlns="http://www.w3.org/2000/svg">
    <symbol id="sbx-icon-clear-3" viewBox="0 0 40 40"><path d="M16.228 20L1.886 5.657 0 3.772 3.772 0l1.885 1.886L20 16.228 34.343 1.886 36.228 0 40 3.772l-1.886 1.885L23.772 20l14.342 14.343L40 36.228 36.228 40l-1.885-1.886L20 23.772 5.657 38.114 3.772 40 0 36.228l1.886-1.885L16.228 20z" fill-rule="evenodd"></symbol>
    <symbol id="sbx-icon-search-13" viewBox="0 0 40 40"><path d="M26.806 29.012a16.312 16.312 0 0 1-10.427 3.746C7.332 32.758 0 25.425 0 16.378 0 7.334 7.333 0 16.38 0c9.045 0 16.378 7.333 16.378 16.38 0 3.96-1.406 7.593-3.746 10.426L39.547 37.34c.607.608.61 1.59-.004 2.203a1.56 1.56 0 0 1-2.202.004L26.807 29.012zm-10.427.627c7.322 0 13.26-5.938 13.26-13.26 0-7.324-5.938-13.26-13.26-13.26-7.324 0-13.26 5.936-13.26 13.26 0 7.322 5.936 13.26 13.26 13.26z" fill-rule="evenodd"></symbol>
  </svg>
</div>
  `,
};

export default templates;

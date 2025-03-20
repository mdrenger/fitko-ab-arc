/*
  insite-index-filtering.js
  Version 1.0

 The MIT License (MIT)

 Copyright (c) 2013 BiZZdesign B.V.

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights
 to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all
 copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 SOFTWARE.
*/
function clearSearch(){$("#search").val("");filterViews("");$(window).scrollTop(0);$(window).scrollLeft(0)}$("#search").on("keyup",function(){filterViews(this.value);$(window).scrollTop(0);$(window).scrollLeft(0)});
function filterViews(a){0<a.length?$(".search-remove-icon-sidebar").css("display","inline"):$(".search-remove-icon-sidebar").css("display","none");var b=0,e=0;$(".model-searchable").each(function(){var g=0,c=0;$(this).find(".view-searchable").each(function(){g+=1;var b=$(this);-1!=$(this).text().toLowerCase().indexOf(a.toLowerCase())?(c+=1,b.toggle(!0)):b.toggle(!1)});0<a.length?1==c?$(this).find("h2 > small").html("("+i18n.t("filter_result")+": <span>"+c+"</span> "+i18n.t("filter_1_diagram")+")"):
$(this).find("h2 > small").html("("+i18n.t("filter_result")+": <span>"+c+"</span> "+i18n.t("filter_x_diagrams")+")"):1==c?$(this).find("h2 > small").html("("+c+" "+i18n.t("filter_1_diagram")+")"):$(this).find("h2 > small").html("("+c+" "+i18n.t("filter_x_diagrams")+")");b+=c;e+=g});var d=$(".all-models"),f=d.find(".model-searchable").sort(function(a,c){if(b==e)return $(a).find("h2").text().toUpperCase().localeCompare($(c).find("h2").text().toUpperCase());var d=parseInt($(a).find("h2 > small > span").text(),
10),f=parseInt($(c).find("h2 > small > span").text(),10);return d<f?1:d>f?-1:$(a).find("h2").text().toUpperCase().localeCompare($(c).find("h2").text().toUpperCase())});d.find(".model-searchable").remove();d.append(f)}
function sortDiagrams(){for(var a=$(".all-models").find(".model-searchable"),b=0;b<a.length;b++){var e=$(a[b]).find(".diagram-preview").sort(function(a,b){return $(a).find(".diagram-title").text().toUpperCase().localeCompare($(b).find(".diagram-title").text().toUpperCase())});$(a[b]).find(".diagram-preview").remove();$(a[b]).find(".row").append(e)}};

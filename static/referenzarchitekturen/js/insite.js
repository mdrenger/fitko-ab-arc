/*
  insite.js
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
var orgValue=null;function brandMouseOver(a){orgValue=document.getElementById("navbar-location").innerHTML;document.getElementById("navbar-location").innerHTML=i18n.t(a)}function brandMouseOut(){document.getElementById("navbar-location").innerHTML=orgValue}function componentToHex(a){a=a.toString(16);return 1==a.length?"0"+a:a}var InSiteState=Backbone.Model.extend({}),InSite=new Backbone.Marionette.Application,storage=new Persist.Store("InSite");
InSite.addRegions({header:"#header",main:"#main",viewpoints:"#viewpointsTarget",objectDetails:"#objectDetails"});InSite.addInitializer(function(a){Handlebars.registerHelper("t",function(a){a=i18n.t(a);return new Handlebars.SafeString(a)});FastClick&&$(function(){FastClick.attach(document.body)})});function InsiteUtils(){}InsiteUtils.getUrlToInsiteRoot=function(){return"undefined"==typeof insiteRootUrl?"":insiteRootUrl};
InsiteUtils.createUrl=function(a){return"undefined"==typeof insiteRootUrl?a:insiteRootUrl+a};InsiteUtils.language=availableLanguages[0].id;InsiteUtils.getLanguageData=function(a){return(a=objectData[a])?_.find(a.data,function(a){return a.lang==InsiteUtils.language}):null};InsiteUtils.hasInfo=function(a){return(a=InsiteUtils.getLanguageData(a))&&a.categories&&0<Object.keys(a.categories).length};InsiteUtils.hasRelations=function(a){return(a=objectRelations[a])&&0<a.length};
InsiteUtils.hasViews=function(a){return(a=objectsOnViews[a])&&0<a.length};
InsiteUtils.getSectionsForObject=function(a,g){var e=[];if(g){var b=[];b.id="diagram";b.title=i18n.t("view");e.push(b)}var c=InsiteUtils.getLanguageData(a);if(c){if(c.categories)for(var f in c.categories){var d=c.categories[f],b=[];b.id="section"+f;0==d.title.localeCompare("__is_translate_properties_title__")?(d=i18n.t("properties_message"),b.title=d.charAt(0).toUpperCase()+d.substr(1)):b.title=d.title.charAt(0).toUpperCase()+d.title.substr(1);e.push(b)}c=objectRelations[a];(b=objectsOnViews[a])&&
0<b.length&&(b=[],b.id="relatedViews",b.title=i18n.t("object_views"),e.push(b));c&&0<c.length&&(b=[],b.id="object_relations",b.title=i18n.t("object_relations"),e.push(b))}return e};

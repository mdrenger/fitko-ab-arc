/*
  insite-diagram-view.js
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
function idv_isFunction(a){var b={};return a&&"[object Function]"===b.toString.call(a)}
var ViewpointsModel=Backbone.Model.extend({initialize:function(){var a=[],b=[],c=[];_.each(this.get("viewpoints"),function(d){"FmtColourView"==d.presentationType?a.push(d):"FmtLabelView"==d.presentationType?b.push(d):"FmtHighlightView"==d.presentationType&&c.push(d)});this.set("colourViews",a);this.set("labelViews",b);this.set("highlightViews",c);var d=storage.get("colorViewpointPinned");d&&this.set("activeColorViewpoint",d);(d=storage.get("labelViewpointPinned"))&&this.set("activeLabelViewpoint",
d);(d=storage.get("highlightViewpointPinned"))&&this.set("activeHighlightViewpoint",d)},getActiveViewpoints:function(){var a=this.get("activeColorViewpoint"),b=this.get("activeLabelViewpoint"),c=this.get("activeHighlightViewpoint");return _.filter(this.get("viewpoints"),function(d){return d.id==a||d.id==b||d.id==c})}}),DiagramView=Backbone.View.extend({el:$("svg"),initialize:function(){this.listenTo(this.model,"change:activeColorViewpoint",this.updateViewpoint);this.listenTo(this.model,"change:activeLabelViewpoint",
this.updateViewpoint);this.listenTo(this.model,"change:activeHighlightViewpoint",this.updateViewpoint);this.updateViewpoint();$("#main").css("min-width",this.$el.innerWidth());var a=_.bind(this.viewClick,this);$("#main").click(a)},viewClick:function(a){var b=$(a.target);b.attr("correspondingUseElement")&&(b=$(b.attr("correspondingUseElement")));if(!(0<b.parents("#selection").length)&&((a=b.attr("bizzsemantic"))||(b=b.parents("[bizzsemantic]").first()),a=null!=b.context.parentElement&&null!=b.context.parentElement.nodeName?
"a"==b.context.parentElement.nodeName:!1,0<b.length&&!a))if(a=b.attr("bizzsemantic"),b=b.attr("bizzid"),null!=b&&null!=a&&null==viewReferences[b]&&null==objectReferences[b]&&(b=null),b){a=viewData.id==b;var c=this.getViewLink(b);if(!a&&c)window.location.href=c;else if(a=objectReferences[b],null!=a&&(b=objectDataMapping[a]))window.location.href=InsiteUtils.createUrl("object_"+b+".html?object="+a)}else if(this.isView(a))window.location.href=InsiteUtils.createUrl("views/view_"+a+".html");else if(this.hasDiagram(a))window.location.href=
InsiteUtils.createUrl("views/view_"+a+".html");else if(b=objectDataMapping[a])window.location.href=InsiteUtils.createUrl("object_"+b+".html?object="+a)},isView:function(a){return void 0!==_.find(insite_models,function(b){return _.find(b.views,function(b){return b.id==a})})},hasDiagram:function(a){return void 0!==insiteViews[a]},getViewLink:function(a){return viewReferences[a]?InsiteUtils.createUrl("views/view_"+viewReferences[a]+".html"):null},updateViewpoint:function(){this.$el.removeAttr("class");
var a=[];_.each(this.model.getActiveViewpoints(),function(b){a.push(b.id)});0<a.length&&this.$el.attr("class",a.join(" "))}}),ViewpointsView=Backbone.Marionette.ItemView.extend({template:Handlebars.compile($("#viewpointsTemplate").html()),events:{"click .viewpointButton":"viewpointButtonClicked"},localViewIds:{color:"none",label:"none",highlight:"none"},applyActiveViewpoints:function(){var a=this.model.get("activeColorViewpoint"),b=this.model.get("activeLabelViewpoint"),c=this.model.get("activeHighlightViewpoint");
a&&this.processSelectedViewpoint(a,"color",!0);b&&this.processSelectedViewpoint(b,"label",!0);c&&this.processSelectedViewpoint(c,"highlight",!0)},viewpointButtonClicked:function(a){var b=a.currentTarget.getAttribute("viewpointId"),c=a.currentTarget.getAttribute("viewpointType");this.processSelectedViewpoint(b,c,!1);a.preventDefault()},VIEWPOINT_STATE:{OFF:{value:0,name:"Off"},ON:{value:1,name:"On"},PINNED:{value:2,name:"Pinned"}},getViewpointState:function(a,b){var c=c=this.VIEWPOINT_STATE.OFF;if(this.localViewIds[b]==
a){var c=this.VIEWPOINT_STATE.ON,d=storage.get(b+"ViewpointPinned");"undefined"!=typeof d&&d==a&&(c=this.VIEWPOINT_STATE.PINNED)}return c},activateViewpoint:function(a,b){"none"!=this.localViewIds[b]&&this.localViewIds[b]!=a&&this.deactivateViewpoint(this.localViewIds[b],b);var c=$(".viewpointButton[viewpointId='"+a+"']");$(c).toggleClass("btn-viewpoint-off");$(c).toggleClass("btn-viewpoint-on");this.localViewIds[b]=a;"color"==b?this.model.set("activeColorViewpoint",a):"label"==b?this.model.set("activeLabelViewpoint",
a):"highlight"==b&&this.model.set("activeHighlightViewpoint",a);this.hasLegendData(a)&&(c=$(".viewpointLegend[viewpointId='"+a+"']"),$("#"+a+"LegendContent").html(this.buildLegendHtml(a,b)),$(c).toggle(),$("#"+b+"ViewpointLegendFiller").toggle())},pinViewpoint:function(a,b){var c=$(".viewpointButton[viewpointId='"+a+"']");$(c).append(' <span class="btn-viewpoint-on-right-section"></span><i class="fa fa-thumb-tack fa-fw"></i>');storage.set(b+"ViewpointPinned",a)},deactivateViewpoint:function(a,b){var c=
$(".viewpointButton[viewpointId='"+a+"']");$(c).toggleClass("btn-viewpoint-on");$(c).toggleClass("btn-viewpoint-off");this.localViewIds[b]="none";"color"==b?($(c).html('<i class="fa fa-adjust fa-fw"></i>'),this.model.unset("activeColorViewpoint")):"label"==b?($(c).html('<i class="fa fa-tag fa-fw"></i>'),this.model.unset("activeLabelViewpoint")):"highlight"==b&&($(c).html('<i class="fa fa-lightbulb-o fa-fw"></i>'),this.model.unset("activeHighlightViewpoint"));storage.set(b+"ViewpointPinned","");this.hasLegendData(a)&&
(c=$(".viewpointLegend[viewpointId='"+a+"']"),$(c).toggle(),$("#"+b+"ViewpointLegendFiller").toggle())},processSelectedViewpoint:function(a,b,c){"label"!=b&&"color"!=b||this.hasLegendData(a);var d=this.getViewpointState(a,b);d.value==this.VIEWPOINT_STATE.OFF.value?(this.activateViewpoint(a,b),c&&this.pinViewpoint(a,b)):d.value==this.VIEWPOINT_STATE.ON.value?this.pinViewpoint(a,b):d.value==this.VIEWPOINT_STATE.PINNED.value&&this.deactivateViewpoint(a,b)},hasLegendData:function(a){return"undefined"!==
typeof vp_legends&&"undefined"!==typeof vp_legends[a]},buildLegendHtml:function(a,b){var c="";if(this.hasLegendData(a))if(0<vp_legends[a].labels.length)for(var d=0;d<vp_legends[a].labels.length;d++)if(1<vp_legends[a].labels.length&&(c+=vp_legends[a].labels[d]),0<vp_legends[a].content[d].length)for(var e=0;e<vp_legends[a].content[d].length;e++)"color"==b?c+="<i class='fa fa-square' style='margin-left:5px;margin-right:1px;color:rgb("+vp_legends[a].content[d][e].value1+");'></i>"+vp_legends[a].content[d][e].value2:
"label"==b&&(c+="<b>"+vp_legends[a].content[d][e].value1+"</b> "+vp_legends[a].content[d][e].value2+" ");else c+=i18n.t("viewpoint_legend_no_info");else c+=i18n.t("viewpoint_legend_no_info");return c}});
InSite.addInitializer(function(a){a=new ViewpointsModel({viewpoints:viewpointsData});var b=new DiagramView({model:a});InSite.main.attachView(b);InSite.main.ensureEl();InSite.main.$el.css("visibility","inherit");b.$el.attr("style","margin-left:auto;margin-right:auto;display:block;");a=new ViewpointsView({model:a});InSite.viewpoints.show(a);a.applyActiveViewpoints()});

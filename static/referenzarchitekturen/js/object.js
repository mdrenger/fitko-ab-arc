/*
  object.js

  Views and models for the object page,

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
var RelationsModel=Backbone.Model.extend({}),ViewsModel=Backbone.Model.extend({}),ObjectInfoModel=Backbone.Model.extend({}),ObjectInfoView=Backbone.View.extend({template:Handlebars.templates.objectInfo,render:function(){var a=this.model.toJSON(),b={};b.name=a.name;b.categories=[];for(var d in a.categories){var c=a.categories[d],e={};e.id="category"+d;e.type=c.type;if(0==c.title.localeCompare("__is_translate_properties_title__")){var f=i18n.t("properties_message");e.title=f.charAt(0).toUpperCase()+
f.substr(1)}else e.title=c.title.charAt(0).toUpperCase()+c.title.substr(1);e.content=this.createContent(c);b.categories.push(e)}this.$el.html(this.template(b));for(d in b.categories)c=b.categories[d],"documentation"==c.type&&this.$("#"+c.id).append(c.content),"table"==c.type&&this.renderTable(c);return this},createContent:function(a){if("documentation"==a.type)return this.createValue(a.content).rtfValue;if("table"==a.type){var b={groups:[]},d;for(d in a.content){var c={name:d,properties:[]};b.groups.push(c);
var e=a.content[d],f;for(f in e){var g={};g.name=f;g.value=this.createValue(e[f]);c.properties.push(g)}}return b}},createValue:function(a){var b={};if(_.isObject(a))if("collection"==a.type){b.isCollection=!0;b.collection=[];for(var d=0;d<a.value.length;d++){var c=a.value[d],e={};e.value=this.createValue(c);b.collection.push(e)}}else if("structure"==a.type||"pair"==a.type)for(d in b.isStruct=!0,b.struct=[],a.value)c={},c.name=d,c.value=this.createValue(a.value[d]),b.struct.push(c);else"link"==a.type?
(b.isLink=!0,b.title=a.value.title,b.location=a.value.location):"object"==a.type?(b.isObject=!0,b.objectId=a.value.id,b.objectUrl=ObjectUtils.createUrl(a.value.id),b.objectIconUrl=InsiteUtils.createUrl(a.value.typeIconPath),b.objectName=a.value.name):"time"==a.type?(b.isTime=!0,b.number=a.value.number,b.unit=a.value.unit):"rtf"==a.type&&(b.isRtf=!0,b.rtfValue=a.value.replace(/_INSITE_ROOT_FOLDER_/g,InsiteUtils.getUrlToInsiteRoot()));else _.isBoolean(a)?(b.isBoolean=!0,b.booleanValue=a):(b.isString=
!0,b.stringValue=a);return b},renderTable:function(a){this.$("#"+a.id).append(Handlebars.templates.propertyTable(a.content))}}),RelationsView=Backbone.View.extend({template:Handlebars.templates.objectRelations,render:function(){this.$el.html(this.template(this.model.toJSON()));return this}}),ViewsListView=Backbone.View.extend({template:Handlebars.templates.relatedViews,render:function(){var a=this.model.toJSON(),b;for(b in a.views){var d=a.views[b];d.thumbnailUrl=InsiteUtils.createUrl("png/view_"+
d.id+".png");d.viewUrl=InsiteUtils.createUrl("views/view_"+d.id+".html")}this.$el.html(this.template(a));return this}}),InsiteObjectLayout=Backbone.Marionette.Layout.extend({template:Handlebars.compile($("#layout-template").html()),regions:{info:"#info",views:"#views",relations:"#relations"}});function ModelFactory(a){this.language=a}
ModelFactory.prototype={getIconUrl:function(a){return(a=objectData[a])?InsiteUtils.createUrl(a.typeIconPath):null},createInfoModel:function(a){a=InsiteUtils.getLanguageData(a);return new ObjectInfoModel({name:a.name,categories:a.categories})},createViewsModel:function(a){var b=InsiteUtils.getLanguageData(a).name;a=objectsOnViews[a];for(var d=[],c=0;c<a.length;c++)d.push(insiteViews[a[c]]);return new ViewsModel({name:b,views:d})},createRelationsModel:function(a){var b={};if(a=objectRelations[a])for(var d=
0;d<a.length;d++){var c=a[d].via;b[c]=[];for(var e=0;e<a[d].to.length;e++){var f=a[d].to[e],g=InsiteUtils.getLanguageData(f),h=this.getIconUrl(f),k=ObjectUtils.createUrl(f);b[c].push({id:f,name:g.name,iconUrl:h,objectUrl:k})}}return new RelationsModel({relations:b})}};
InSite.addInitializer(function(a){var b=a.get("objectId"),d=new ModelFactory(availableLanguages[0].id);if(b){a=new InsiteObjectLayout;InSite.objectDetails.show(a);if(InsiteUtils.hasInfo(b)){var c=d.createInfoModel(b),c=new ObjectInfoView({model:c});a.info.show(c)}InsiteUtils.hasRelations(b)&&(c=d.createRelationsModel(b),c=new RelationsView({model:c}),a.relations.show(c));InsiteUtils.hasViews(b)&&(b=d.createViewsModel(b),b=new ViewsListView({model:b}),a.views.show(b))}});function ObjectUtils(){}
ObjectUtils.createUrl=function(a){if(insiteViews[a])return InsiteUtils.createUrl("views/view_"+a+".html");var b=objectDataMapping[a];if(b)return InsiteUtils.createUrl("object_"+b+".html?object="+a)};
